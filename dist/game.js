(()=>{var Mf=0,dd=1,yf=2;var Pr=1,_f=2,Ao=3,fs=0,je=1,oe=2,Wi=0,Ri=1,ae=2,ud=3,fd=4,Ef=5;var Bs=100,vf=101,Sf=102,bf=103,wf=104,Tf=200,Rf=201,Af=202,Cf=203,pd=204,md=205,Pf=206,If=207,zf=208,Lf=209,Df=210,Nf=211,Hf=212,Bf=213,Uf=214,qa=0,Ya=1,Za=2,uo=3,Ja=4,$a=5,Ka=6,Qa=7,Ir=0,Ff=1,kf=2,Ai=0,zr=1,Lr=2,Dr=3,Us=4,Nr=5,Hr=6,Br=7;var gd=300,Xi=301,ps=302,Ur=303,Fr=304,Ls=1e3,jn=1001,ja=1002,Ze=1003,Al=1004;var xd=1005;var Ln=1006,Of=1007;var Fs=1008;var Fn=1009,Md=1010,yd=1011,Co=1012,Cl=1013,fi=1014,Hn=1015,_n=1016,Pl=1017,Il=1018,ks=1020,_d=35902,Ed=35899,vd=1021,Sd=1022,pi=1023,Si=1026,Ci=1027,zl=1028,Ll=1029,ms=1030,Dl=1031;var Nl=1033,kr=33776,Or=33777,Gr=33778,Vr=33779,Hl=35840,Bl=35841,Ul=35842,Fl=35843,kl=36196,Ol=37492,Gl=37496,Vl=37488,Wl=37489,Wr=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,Ql=37814,jl=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,oc=37821,rc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Xr=36285,dc=36286;var ar=2300,tl=2301,Wa=2302,nd=2303,id=2400,sd=2401,od=2402;var Gf=3200;var Po=0,Vf=1,qi="",qe="srgb",lr="srgb-linear",cr="linear",be="srgb";var Xa=7680;var Wf=519,Xf=512,qf=513,Yf=514,bd=515,Zf=516,Jf=517,wd=518,Td=519,$f=35044,gs=35048;var Rd="300 es",ti=2e3,fo=2001;function bp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Tp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kf(){let s=hr("canvas");return s.style.display="block",s}var Lu={},po=null;function Ad(...s){let t="THREE."+s.shift();po?po("log",t,...s):console.log(t,...s)}function Qf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Kt(...s){s=Qf(s);let t="THREE."+s.shift();if(po)po("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Qf(s);let t="THREE."+s.shift();if(po)po("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vi(...s){let t=s.join(" ");t in Lu||(Lu[t]=!0,Kt(...s))}function jf(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}var t0={[qa]:qa,[Za]:Ka,[Ja]:Ja,[uo]:$a,[Ya]:Ya,[Ka]:Za,[Qa]:Qa,[$a]:uo},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,co=Math.PI/180,mo=180/Math.PI;function Io(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Cd(s,t){return(s%t+t)%t}function Rp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ap(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function Cp(s,t,e,n){return sr(s,t,1-Math.exp(-e*n))}function Pp(s,t=1){return t-Math.abs(Cd(s,t*2)-t)}function Ip(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Lp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Dp(s,t){return s+Math.random()*(t-s)}function Np(s){return s*(.5-Math.random())}function Hp(s){s!==void 0&&(Du=s);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bp(s){return s*co}function Up(s){return s*mo}function Fp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function kp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function qr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Op(s,t,e,n,i){let o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),g=r((t-n)/2),y=o((n-t)/2),_=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*g,a*c);break;case"YZY":s.set(l*g,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*g,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*y,a*c);break;case"YXY":s.set(l*y,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*y,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Pd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function n0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Pd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var mn={DEG2RAD:co,RAD2DEG:mo,generateUUID:Io,clamp:fe,euclideanModulo:Cd,mapLinear:Rp,inverseLerp:Ap,lerp:sr,damp:Cp,pingpong:Pp,smoothstep:Ip,smootherstep:zp,randInt:Lp,randFloat:Dp,randFloatSpread:Np,seededRandom:Hp,degToRad:Bp,radToDeg:Up,isPowerOfTwo:Fp,ceilPowerOfTwo:kp,floorPowerOfTwo:qr,setQuaternionFromProperEuler:Op,normalize:n0,denormalize:e0},Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],g=o[r+0],y=o[r+1],_=o[r+2],w=o[r+3];if(u!==w||l!==g||c!==y||h!==_){let S=l*g+c*y+h*_+u*w;S<0&&(g=-g,y=-y,_=-_,w=-w,S=-S);let b=1-a;if(S<.9995){let P=Math.acos(S),N=Math.sin(P);b=Math.sin(b*P)/N,a=Math.sin(a*P)/N,l=l*b+g*a,c=c*b+y*a,h=h*b+_*a,u=u*b+w*a}else{l=l*b+g*a,c=c*b+y*a,h=h*b+_*a,u=u*b+w*a;let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],g=o[r+1],y=o[r+2],_=o[r+3];return t[e]=a*_+h*u+l*y-c*g,t[e+1]=l*_+h*g+c*u-a*y,t[e+2]=c*_+h*y+a*g-l*u,t[e+3]=h*_-a*u-l*g-c*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),g=l(n/2),y=l(i/2),_=l(o/2);switch(r){case"XYZ":this._x=g*h*u+c*y*_,this._y=c*y*u-g*h*_,this._z=c*h*_+g*y*u,this._w=c*h*u-g*y*_;break;case"YXZ":this._x=g*h*u+c*y*_,this._y=c*y*u-g*h*_,this._z=c*h*_-g*y*u,this._w=c*h*u+g*y*_;break;case"ZXY":this._x=g*h*u-c*y*_,this._y=c*y*u+g*h*_,this._z=c*h*_+g*y*u,this._w=c*h*u-g*y*_;break;case"ZYX":this._x=g*h*u-c*y*_,this._y=c*y*u+g*h*_,this._z=c*h*_-g*y*u,this._w=c*h*u+g*y*_;break;case"YZX":this._x=g*h*u+c*y*_,this._y=c*y*u+g*h*_,this._z=c*h*_-g*y*u,this._w=c*h*u-g*y*_;break;case"XZY":this._x=g*h*u-c*y*_,this._y=c*y*u-g*h*_,this._z=c*h*_+g*y*u,this._w=c*h*u+g*y*_;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],g=n+a+u;if(g>0){let y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(h-l)*y,this._y=(o-c)*y,this._z=(r-i)*y}else if(n>a&&n>u){let y=2*Math.sqrt(1+n-a-u);this._w=(h-l)/y,this._x=.25*y,this._y=(i+r)/y,this._z=(o+c)/y}else if(a>u){let y=2*Math.sqrt(1+a-n-u);this._w=(o-c)/y,this._x=(i+r)/y,this._y=.25*y,this._z=(l+h)/y}else{let y=2*Math.sqrt(1+u-n-a);this._w=(r-i)/y,this._x=(o+c)/y,this._y=(l+h)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new L,Nu=new Qe,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],g=n[2],y=n[5],_=n[8],w=i[0],S=i[3],b=i[6],P=i[1],N=i[4],D=i[7],F=i[2],z=i[5],R=i[8];return o[0]=r*w+a*P+l*F,o[3]=r*S+a*N+l*z,o[6]=r*b+a*D+l*R,o[1]=c*w+h*P+u*F,o[4]=c*S+h*N+u*z,o[7]=c*b+h*D+u*R,o[2]=g*w+y*P+_*F,o[5]=g*S+y*N+_*z,o[8]=g*b+y*D+_*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,g=a*l-h*o,y=c*o-r*l,_=e*u+n*g+i*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=u*w,t[1]=(i*c-h*n)*w,t[2]=(a*n-i*r)*w,t[3]=g*w,t[4]=(h*e-i*l)*w,t[5]=(i*o-a*e)*w,t[6]=y*w,t[7]=(n*l-c*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new le,Hu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let s={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===be&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[lr]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Hu,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Hu,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}var xe=Gp();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ho(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Js,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=hr("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Fi(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Ih(i[r].image)):o.push(Ih(i[r]))}else o=Ih(i);n.url=o}return e||(t.images[this.uuid]=n),n}};function Ih(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?el.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Wp=0,zh=new L,Dn=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=jn,i=jn,o=Ln,r=Fs,a=pi,l=Fn,c=s.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Io(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=gd;Dn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o,l=t.elements,c=l[0],h=l[4],u=l[8],g=l[1],y=l[5],_=l[9],w=l[2],S=l[6],b=l[10];if(Math.abs(h-g)<.01&&Math.abs(u-w)<.01&&Math.abs(_-S)<.01){if(Math.abs(h+g)<.1&&Math.abs(u+w)<.1&&Math.abs(_+S)<.1&&Math.abs(c+y+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,D=(y+1)/2,F=(b+1)/2,z=(h+g)/4,R=(u+w)/4,M=(_+S)/4;return N>D&&N>F?N<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(N),i=z/n,o=R/n):D>F?D<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(D),n=z/i,o=M/i):F<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(F),n=R/o,i=M/o),this.set(n,i,o,e),this}let P=Math.sqrt((S-_)*(S-_)+(u-w)*(u-w)+(g-h)*(g-h));return Math.abs(P)<.001&&(P=1),this.x=(S-_)/P,this.y=(u-w)/P,this.z=(g-h)/P,this.w=Math.acos((c+y+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let o=0;o<i;o++)this.textures[o]=new Dn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,r=this.textures.length;o<r;o++){let a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new go(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,o,r,a,l,c,h,u,g,y,_,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,g,y,_,w,S)}set(t,e,n,i,o,r,a,l,c,h,u,g,y,_,w,S){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=o,b[5]=r,b[9]=a,b[13]=l,b[2]=c,b[6]=h,b[10]=u,b[14]=g,b[3]=y,b[7]=_,b[11]=w,b[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),o=1/$s.setFromMatrixColumn(t,1).length(),r=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let g=r*h,y=r*u,_=a*h,w=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=y+_*c,e[5]=g-w*c,e[9]=-a*l,e[2]=w-g*c,e[6]=_+y*c,e[10]=r*l}else if(t.order==="YXZ"){let g=l*h,y=l*u,_=c*h,w=c*u;e[0]=g+w*a,e[4]=_*a-y,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=y*a-_,e[6]=w+g*a,e[10]=r*l}else if(t.order==="ZXY"){let g=l*h,y=l*u,_=c*h,w=c*u;e[0]=g-w*a,e[4]=-r*u,e[8]=_+y*a,e[1]=y+_*a,e[5]=r*h,e[9]=w-g*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let g=r*h,y=r*u,_=a*h,w=a*u;e[0]=l*h,e[4]=_*c-y,e[8]=g*c+w,e[1]=l*u,e[5]=w*c+g,e[9]=y*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let g=r*l,y=r*c,_=a*l,w=a*c;e[0]=l*h,e[4]=w-g*u,e[8]=_*u+y,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=y*u+_,e[10]=g-w*u}else if(t.order==="XZY"){let g=r*l,y=r*c,_=a*l,w=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=g*u+w,e[5]=r*h,e[9]=y*u-_,e[2]=_*u-y,e[6]=a*h,e[10]=w*u+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let i=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ns.crossVectors(n,Gn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ns.crossVectors(n,Gn)),ns.normalize(),da.crossVectors(Gn,ns),i[0]=ns.x,i[4]=da.x,i[8]=Gn.x,i[1]=ns.y,i[5]=da.y,i[9]=Gn.y,i[2]=ns.z,i[6]=da.z,i[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],g=n[9],y=n[13],_=n[2],w=n[6],S=n[10],b=n[14],P=n[3],N=n[7],D=n[11],F=n[15],z=i[0],R=i[4],M=i[8],H=i[12],k=i[1],W=i[5],Q=i[9],tt=i[13],G=i[2],X=i[6],Z=i[10],O=i[14],it=i[3],st=i[7],ot=i[11],K=i[15];return o[0]=r*z+a*k+l*G+c*it,o[4]=r*R+a*W+l*X+c*st,o[8]=r*M+a*Q+l*Z+c*ot,o[12]=r*H+a*tt+l*O+c*K,o[1]=h*z+u*k+g*G+y*it,o[5]=h*R+u*W+g*X+y*st,o[9]=h*M+u*Q+g*Z+y*ot,o[13]=h*H+u*tt+g*O+y*K,o[2]=_*z+w*k+S*G+b*it,o[6]=_*R+w*W+S*X+b*st,o[10]=_*M+w*Q+S*Z+b*ot,o[14]=_*H+w*tt+S*O+b*K,o[3]=P*z+N*k+D*G+F*it,o[7]=P*R+N*W+D*X+F*st,o[11]=P*M+N*Q+D*Z+F*ot,o[15]=P*H+N*tt+D*O+F*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],g=t[10],y=t[14],_=t[3],w=t[7],S=t[11],b=t[15],P=l*y-c*g,N=a*y-c*u,D=a*g-l*u,F=r*y-c*h,z=r*g-l*h,R=r*u-a*h;return e*(w*P-S*N+b*D)-n*(_*P-S*F+b*z)+i*(_*N-w*F+b*R)-o*(_*D-w*z+S*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-n*(o*h-a*l)+i*(o*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],g=t[10],y=t[11],_=t[12],w=t[13],S=t[14],b=t[15],P=e*a-n*r,N=e*l-i*r,D=e*c-o*r,F=n*l-i*a,z=n*c-o*a,R=i*c-o*l,M=h*w-u*_,H=h*S-g*_,k=h*b-y*_,W=u*S-g*w,Q=u*b-y*w,tt=g*b-y*S,G=P*tt-N*Q+D*W+F*k-z*H+R*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=(a*tt-l*Q+c*W)*X,t[1]=(i*Q-n*tt-o*W)*X,t[2]=(w*R-S*z+b*F)*X,t[3]=(g*z-u*R-y*F)*X,t[4]=(l*k-r*tt-c*H)*X,t[5]=(e*tt-i*k+o*H)*X,t[6]=(S*D-_*R-b*N)*X,t[7]=(h*R-g*D+y*N)*X,t[8]=(r*Q-a*k+c*M)*X,t[9]=(n*k-e*Q-o*M)*X,t[10]=(_*z-w*D+b*P)*X,t[11]=(u*D-h*z-y*P)*X,t[12]=(a*H-r*W-l*M)*X,t[13]=(e*W-n*H+i*M)*X,t[14]=(w*N-_*F-S*P)*X,t[15]=(h*F-u*N+g*P)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,g=o*c,y=o*h,_=o*u,w=r*h,S=r*u,b=a*u,P=l*c,N=l*h,D=l*u,F=n.x,z=n.y,R=n.z;return i[0]=(1-(w+b))*F,i[1]=(y+D)*F,i[2]=(_-N)*F,i[3]=0,i[4]=(y-D)*z,i[5]=(1-(g+b))*z,i[6]=(S+P)*z,i[7]=0,i[8]=(_+N)*R,i[9]=(S-P)*R,i[10]=(1-(g+w))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();o<0&&(r=-r),li.copy(this);let c=1/r,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,i,o,r,a=ti,l=!1){let c=this.elements,h=2*o/(e-t),u=2*o/(n-i),g=(e+t)/(e-t),y=(n+i)/(n-i),_,w;if(l)_=o/(r-o),w=r*o/(r-o);else if(a===ti)_=-(r+o)/(r-o),w=-2*r*o/(r-o);else if(a===fo)_=-r/(r-o),w=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=u,c[9]=y,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),g=-(e+t)/(e-t),y=-(n+i)/(n-i),_,w;if(l)_=1/(r-o),w=r/(r-o);else if(a===ti)_=-2/(r-o),w=-(r+o)/(r-o);else if(a===fo)_=-1/(r-o),w=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=u,c[9]=0,c[13]=y,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new L,li=new ye,Xp=new L(0,0,0),qp=new L(1,1,1),ns=new L,da=new L,Gn=new L,Uu=new ye,Fu=new Qe,yn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],g=i[6],y=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,y),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,y),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-u,y),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,y));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,y),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,ku=new L,Ks=new Qe,Di=new ye,ua=new L,Ko=new L,Zp=new L,Jp=new Qe,Ou=new L(1,0,0),Gu=new L(0,1,0),Vu=new L(0,0,1),Wu={type:"added"},$p={type:"removed"},Qs={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Nh=!0,fn=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new yn,n=new Qe,i=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ye},normalMatrix:{value:new le}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ko,ua,this.up):Di.lookAt(ua,Ko,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(Di),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*i,o[13]+=n-o[1]*e-o[5]*n-o[9]*i,o[14]+=i-o[2]*e-o[6]*n-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),g=r(t.skeletons),y=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),g.length>0&&(n.skeletons=g),y.length>0&&(n.animations=y),_.length>0&&(n.nodes=_)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};fn.DEFAULT_UP=new L(0,1,0);var Xt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let w of t.hand.values()){let S=e.getJointPose(w,n),b=this._getHandJoint(c,w);S!==null&&(b.matrix.fromArray(S.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=S.radius),b.visible=S!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],g=h.position.distanceTo(u.position),y=.02,_=.005;c.inputState.pinching&&g>y+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=y-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},As={h:0,s:0,l:0};function Hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Cd(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Hh(r,o,t+1/3),this.g=Hh(r,o,t),this.b=Hh(r,o,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(o){o!==void 0&&parseFloat(o)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=i0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return xe.workingToColorSpace(Tn.copy(this),t),Math.round(fe(Tn.r*255,0,255))*65536+Math.round(fe(Tn.g*255,0,255))*256+Math.round(fe(Tn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,o=Tn.b,r=Math.max(n,i,o),a=Math.min(n,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=qe){xe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(As),ci.s===0&&(ci.h=As.h),As.s===0&&(As.h=ci.h);let n=sr(ci.h,As.h,e),i=sr(ci.s,As.s,e),o=sr(ci.l,As.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ft;ft.NAMES=i0;var fr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new L,Ni=new L,Bh=new L,Hi=new L,js=new L,to=new L,Xu=new L,Uh=new L,Fh=new L,kh=new L,Oh=new Ne,Gh=new Ne,Vh=new Ne,Mo=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){hi.subVectors(i,e),Ni.subVectors(n,e),Bh.subVectors(t,e);let r=hi.dot(hi),a=hi.dot(Ni),l=hi.dot(Bh),c=Ni.dot(Ni),h=Ni.dot(Bh),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let g=1/u,y=(c*l-a*h)*g,_=(r*h-a*l)*g;return o.set(1-y-_,_,y)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Hi.x),l.addScaledVector(r,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Oh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Oh,o.x),r.addScaledVector(Gh,o.y),r.addScaledVector(Vh,o.z),r}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),Ni.subVectors(t,e),hi.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),hi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,o=this.c,r,a;js.subVectors(i,n),to.subVectors(o,n),Uh.subVectors(t,n);let l=js.dot(Uh),c=to.dot(Uh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,i);let h=js.dot(Fh),u=to.dot(Fh);if(h>=0&&u<=h)return e.copy(i);let g=l*u-h*c;if(g<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(js,r);kh.subVectors(t,o);let y=js.dot(kh),_=to.dot(kh);if(_>=0&&y<=_)return e.copy(o);let w=y*c-l*_;if(w<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(to,a);let S=h*_-y*u;if(S<=0&&u-h>=0&&y-_>=0)return Xu.subVectors(o,i),a=(u-h)/(u-h+(y-_)),e.copy(i).addScaledVector(Xu,a);let b=1/(S+w+g);return r=w*b,a=g*b,e.copy(n).addScaledVector(js,r).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,di):di.fromBufferAttribute(o,r),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qo),pa.subVectors(this.max,Qo),eo.subVectors(t.a,Qo),no.subVectors(t.b,Qo),io.subVectors(t.c,Qo),!Wh(Qp,eo,no,io,pa)))return!1;is.subVectors(no,eo),ss.subVectors(io,no),Cs.subVectors(eo,io);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return Wh(e,eo,no,io,pa)?(ma.crossVectors(is,ss),e=[ma.x,ma.y,ma.z],Wh(e,eo,no,io,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new L,new L,new L,new L,new L,new L,new L,new L],di=new L,fa=new wi,eo=new L,no=new L,io=new L,is=new L,ss=new L,Cs=new L,Qo=new L,pa=new L,ma=new L,Ps=new L,Qp=[1,0,0,0,1,0,0,0,1];function Wh(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Ps.fromArray(s,o);let a=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new L,ga=new Rt,jp=0,Ye=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$f,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Pd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var yo=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=new wi,jo=new L,Xh=new L,Ti=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);let e=jo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(jo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(Xh)),this.expandByPoint(jo.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Qn=new ye,qh=new fn,so=new L,Vn=new wi,tr=new wi,_i=new L,xa=new L,Ma=new L,ve=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?_o:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new le().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,o=t.length;i<o;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let o=e[n];Vn.setFromBufferAttribute(o),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,Vn.min),Ma.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(xa.addVectors(Vn.min,tr.min),Ma.addVectors(Vn.max,tr.max),Vn.expandByPoint(xa),Vn.expandByPoint(Ma)):(Vn.expandByPoint(tr.min),Vn.expandByPoint(tr.max))}Vn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)_i.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(_i));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_i.fromBufferAttribute(a,c),l&&(so.fromBufferAttribute(t,c),_i.add(so)),i=Math.max(i,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new L,l[H]=new L;let h=new L,u=new L,g=new L,y=new Rt,_=new Rt,w=new Rt,S=new L,b=new L;function P(H,k,W){c[H]=c[k]=c[W]=1,h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,k),g.fromBufferAttribute(n,W),y.fromBufferAttribute(o,H),_.fromBufferAttribute(o,k),w.fromBufferAttribute(o,W),u.sub(h),g.sub(h),_.sub(y),w.sub(y);let Q=1/(_.x*w.y-w.x*_.y);isFinite(Q)&&(S.copy(u).multiplyScalar(w.y).addScaledVector(g,-_.y).multiplyScalar(Q),b.copy(g).multiplyScalar(_.x).addScaledVector(u,-w.x).multiplyScalar(Q),a[H].add(S),a[k].add(S),a[W].add(S),l[H].add(b),l[k].add(b),l[W].add(b))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let H=0,k=N.length;H<k;++H){let W=N[H],Q=W.start,tt=W.count;for(let G=Q,X=Math.min(t.count,Q+tt);G<X;G+=3)P(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let D=new L,F=new L,z=new L,R=new L;function M(H){z.fromBufferAttribute(i,H),R.copy(z);let k=a[H];D.copy(k),D.sub(z.multiplyScalar(z.dot(k))).normalize(),D.lengthSq()===0&&(Math.abs(R.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(R,D).normalize()),F.crossVectors(R,k);let Q=F.dot(l[H])<0?-1:1;r.setXYZW(H,D.x,D.y,D.z,Q)}for(let H=0,k=n.count;H<k;++H)c[H]&&M(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,y=n.count;g<y;g++)n.setXYZ(g,0,0,0);let i=new L,o=new L,r=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let g=0,y=t.count;g<y;g+=3){let _=t.getX(g+0),w=t.getX(g+1),S=t.getX(g+2);i.fromBufferAttribute(e,_),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,S),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,S),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let g=0,y=e.count;g<y;g+=3)i.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),r.fromBufferAttribute(e,g+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,g=new c.constructor(l.length*h),y=0,_=0;for(let w=0,S=l.length;w<S;w++){a.isInterleavedBufferAttribute?y=l[w]*a.data.stride+a.offset:y=l[w]*h;for(let b=0;b<h;b++)g[_++]=c[y++]}return new Ye(g,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let g=c[h],y=t(g,n);l.push(y)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,g=c.length;u<g;u++){let y=c[u];h.push(y.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],u=o[c];for(let g=0,y=u.length;g<y;g++)h.push(u[g].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yh=new L,nm=new L,im=new le,ui=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yh.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Yh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),i=this.coplanarPoint(Yh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,ei=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=Ri,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new L,Zh=new L,ya=new L,_a=new L,Eo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zh.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(Zh);let o=t.distanceTo(e)*.5,r=-this.direction.dot(ya),a=_a.dot(this.direction),l=-_a.dot(ya),c=_a.lengthSq(),h=Math.abs(1-r*r),u,g,y,_;if(h>0)if(u=r*l-a,g=r*a-l,_=o*h,u>=0)if(g>=-_)if(g<=_){let w=1/h;u*=w,g*=w,y=u*(u+r*g+2*a)+g*(r*u+g+2*l)+c}else g=o,u=Math.max(0,-(r*g+a)),y=-u*u+g*(g+2*l)+c;else g=-o,u=Math.max(0,-(r*g+a)),y=-u*u+g*(g+2*l)+c;else g<=-_?(u=Math.max(0,-(-r*o+a)),g=u>0?-o:Math.min(Math.max(-o,-l),o),y=-u*u+g*(g+2*l)+c):g<=_?(u=0,g=Math.min(Math.max(-o,-l),o),y=g*(g+2*l)+c):(u=Math.max(0,-(r*o+a)),g=u>0?o:Math.min(Math.max(-o,-l),o),y=-u*u+g*(g+2*l)+c);else g=r>0?-o:o,u=Math.max(0,-(r*g+a)),y=-u*u+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zh).addScaledVector(ya,g),y}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,o=t.radius*t.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,i=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,i=(t.min.x-g.x)*c),h>=0?(o=(t.min.y-g.y)*h,r=(t.max.y-g.y)*h):(o=(t.max.y-g.y)*h,r=(t.min.y-g.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-g.z)*u,l=(t.max.z-g.z)*u):(a=(t.max.z-g.z)*u,l=(t.min.z-g.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,i,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-r.x,g=t.y-r.y,y=t.z-r.z,_=e.x-r.x,w=e.y-r.y,S=e.z-r.z,b=n.x-r.x,P=n.y-r.y,N=n.z-r.z,D=Math.abs(l),F=Math.abs(c),z=Math.abs(h),R,M,H,k,W,Q,tt,G,X,Z,O,it;if(D>=F&&D>=z?(H=l,Q=u,X=_,it=b,l>=0?(R=c,M=h,k=g,W=y,tt=w,G=S,Z=P,O=N):(R=h,M=c,k=y,W=g,tt=S,G=w,Z=N,O=P)):F>=z?(H=c,Q=g,X=w,it=P,c>=0?(R=h,M=l,k=y,W=u,tt=S,G=_,Z=N,O=b):(R=l,M=h,k=u,W=y,tt=_,G=S,Z=b,O=N)):(H=h,Q=y,X=S,it=N,h>=0?(R=l,M=c,k=u,W=g,tt=_,G=w,Z=b,O=P):(R=c,M=l,k=g,W=u,tt=w,G=_,Z=P,O=b)),H===0)return null;let st=R/H,ot=M/H,K=1/H,Ut=k-st*Q,$t=W-ot*Q,dt=tt-st*X,Tt=G-ot*X,kt=Z-st*it,Mt=O-ot*it,xt=kt*Tt-Mt*dt,re=Ut*Mt-$t*kt,Xe=dt*$t-Tt*Ut;if(i){if(xt<0||re<0||Xe<0)return null}else if((xt<0||re<0||Xe<0)&&(xt>0||re>0||Xe>0))return null;let Zt=xt+re+Xe;if(Zt===0)return null;let _e=K*(xt*Q+re*X+Xe*it);return(Zt>0?_e<0:_e>0)?null:this.at(_e/Zt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new ye,Is=new Eo,Ea=new Ti,Yu=new L,va=new L,Sa=new L,ba=new L,Zu=new L,Ju=new L,$u=new L,wa=new Rt,Ta=new Rt,Ra=new Rt,Jh=new Ne,Aa=new Ne,Ku=new L,Ca=new L,V=class extends fn{constructor(t=new ve,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,o=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(o,e);let l=this.morphTargetInfluences;if(r&&l){Aa.setScalar(0);for(let c=0,h=r.length;c<h;c++){let u=l[c];u!==0&&(Jh.fromBufferAttribute(r[c],e),a?Aa.addScaledVector(Jh,u):Aa.addScaledVector(Jh.sub(n),u))}n.add(Aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(o),Is.copy(t.ray).recast(t.near),!(Ea.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ea,Yu)===null||Is.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(o).invert(),Is.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,g=o.groups,y=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,w=g.length;_<w;_++){let S=g[_],b=r[S.materialIndex],P=Math.max(S.start,y.start),N=Math.min(a.count,Math.min(S.start+S.count,y.start+y.count));for(let D=P,F=N;D<F;D+=3){let z=a.getX(D),R=a.getX(D+1),M=a.getX(D+2);i=Pa(this,b,t,n,c,h,u,z,R,M),i&&(i.faceIndex=Math.floor(D/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let _=Math.max(0,y.start),w=Math.min(a.count,y.start+y.count);for(let S=_,b=w;S<b;S+=3){let P=a.getX(S),N=a.getX(S+1),D=a.getX(S+2);i=Pa(this,r,t,n,c,h,u,P,N,D),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,w=g.length;_<w;_++){let S=g[_],b=r[S.materialIndex],P=Math.max(S.start,y.start),N=Math.min(l.count,Math.min(S.start+S.count,y.start+y.count));for(let D=P,F=N;D<F;D+=3){let z=D,R=D+1,M=D+2;i=Pa(this,b,t,n,c,h,u,z,R,M),i&&(i.faceIndex=Math.floor(D/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let _=Math.max(0,y.start),w=Math.min(l.count,y.start+y.count);for(let S=_,b=w;S<b;S+=3){let P=S,N=S+1,D=S+2;i=Pa(this,r,t,n,c,h,u,P,N,D),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}}};function om(s,t,e,n,i,o,r,a){let l;if(t.side===je?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===fs,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:s}}function Pa(s,t,e,n,i,o,r,a,l,c){s.getVertexAttribute("position",a,va),s.getVertexAttribute("position",l,Sa),s.getVertexAttribute("position",c,ba);let h=om(s,t,e,n,va,Sa,ba,Ku);if(h){let u=new L;Mo.getBarycoord(Ku,va,Sa,ba,u),i&&(s.getVertexAttribute("uv",a,wa),s.getVertexAttribute("uv",l,Ta),s.getVertexAttribute("uv",c,Ra),h.uv=new Rt().addScaledVector(wa,u.x).addScaledVector(Ta,u.y).addScaledVector(Ra,u.z)),o&&(s.getVertexAttribute("uv1",a,wa),s.getVertexAttribute("uv1",l,Ta),s.getVertexAttribute("uv1",c,Ra),h.uv1=new Rt().addScaledVector(wa,u.x).addScaledVector(Ta,u.y).addScaledVector(Ra,u.z)),r&&(s.getVertexAttribute("normal",a,Zu),s.getVertexAttribute("normal",l,Ju),s.getVertexAttribute("normal",c,$u),h.normal=new L().addScaledVector(Zu,u.x).addScaledVector(Ju,u.y).addScaledVector($u,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let g={a,b:l,c,normal:new L,materialIndex:0};Mo.getNormal(va,Sa,ba,g.normal),h.face=g,h.barycoord=u}return h}var pr=class extends Dn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=Ze,h=Ze,u,g){super(null,r,a,l,c,h,i,o,u,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new ye,Qu=new ye,Ia=[],ju=new wi,rm=new ye,er=new V,nr=new Ti,Nn=class extends V{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),ju.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oo),nr.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,oo),Qu.multiplyMatrices(n,oo),er.matrixWorld=Qu,er.raycast(t,Ia);for(let r=0,a=Ia.length;r<a;r++){let l=Ia[r];l.instanceId=o,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(i*this.count),i,this.count,zl,Hn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new Ti,am=new Rt(.5,.5),za=new L,rs=class{constructor(t=new ui,e=new ui,n=new ui,i=new ui,o=new ui,r=new ui){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],u=o[5],g=o[6],y=o[7],_=o[8],w=o[9],S=o[10],b=o[11],P=o[12],N=o[13],D=o[14],F=o[15];if(i[0].setComponents(c-r,y-h,b-_,F-P).normalize(),i[1].setComponents(c+r,y+h,b+_,F+P).normalize(),i[2].setComponents(c+a,y+u,b+w,F+N).normalize(),i[3].setComponents(c-a,y-u,b-w,F-N).normalize(),n)i[4].setComponents(l,g,S,D).normalize(),i[5].setComponents(c-l,y-g,b-S,F-D).normalize();else if(i[4].setComponents(c-l,y-g,b-S,F-D).normalize(),e===ti)i[5].setComponents(c+l,y+g,b+S,F+D).normalize();else if(e===fo)i[5].setComponents(l,g,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=am.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(za.x=i.normal.x>0?t.max.x:t.min.x,za.y=i.normal.y>0?t.max.y:t.min.y,za.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new ye,sl=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let o=e[i];tf.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[i]===void 0&&(n[i]=new rs),n[i].setFromProjectionMatrix(tf,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new rs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Wn=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ol=new L,rl=new L,ef=new ye,ir=new Eo,La=new Ti,$h=new L,nf=new L,as=class extends fn{constructor(t=new ve,e=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)ol.fromBufferAttribute(e,i-1),rl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ol.distanceTo(rl);t.setAttribute("lineDistance",new Qt(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=o,t.ray.intersectsSphere(La)===!1)return;ef.copy(i).invert(),ir.copy(t.ray).applyMatrix4(ef);let a=o/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,g=n.attributes.position;if(h!==null){let y=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let w=y,S=_-1;w<S;w+=c){let b=h.getX(w),P=h.getX(w+1),N=Da(this,t,ir,l,b,P,w);N&&e.push(N)}if(this.isLineLoop){let w=h.getX(_-1),S=h.getX(y),b=Da(this,t,ir,l,w,S,_-1);b&&e.push(b)}}else{let y=Math.max(0,r.start),_=Math.min(g.count,r.start+r.count);for(let w=y,S=_-1;w<S;w+=c){let b=Da(this,t,ir,l,w,w+1,w);b&&e.push(b)}if(this.isLineLoop){let w=Da(this,t,ir,l,_-1,y,_-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Da(s,t,e,n,i,o,r){let a=s.geometry.attributes.position;if(ol.fromBufferAttribute(a,i),rl.fromBufferAttribute(a,o),e.distanceSqToSegment(ol,rl,$h,nf)>n)return;$h.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo($h);if(!(c<t.near||c>t.far))return{distance:c,point:nf.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}var sf=new L,of=new L,ls=class extends as{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)sf.fromBufferAttribute(e,i),of.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sf.distanceTo(of);t.setAttribute("lineDistance",new Qt(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var al=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rf=new ye,rd=new Eo,Na=new Ti,Ha=new L,vo=class extends fn{constructor(t=new ve,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=o,t.ray.intersectsSphere(Na)===!1)return;rf.copy(i).invert(),rd.copy(t.ray).applyMatrix4(rf);let a=o/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let g=Math.max(0,r.start),y=Math.min(c.count,r.start+r.count);for(let _=g,w=y;_<w;_++){let S=c.getX(_);Ha.fromBufferAttribute(u,S),af(Ha,S,l,i,t,e,this)}}else{let g=Math.max(0,r.start),y=Math.min(u.count,r.start+r.count);for(let _=g,w=y;_<w;_++)Ha.fromBufferAttribute(u,_),af(Ha,_,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function af(s,t,e,n,i,o,r){let a=rd.distanceSqToPoint(s);if(a<e){let l=new L;rd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var mr=class extends Dn{constructor(t=[],e=Xi,n,i,o,r,a,l,c,h){super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xn=class extends Dn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Dn{constructor(t,e,n=fi,i,o,r,a=Ze,l=Ze,c,h=Si,u=1){if(h!==Si&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:u};super(g,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends Oi{constructor(t,e=fi,n=Xi,i,o,r=Ze,a=Ze,l,c=Si){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,o,r,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mt=class s extends ve{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],g=0,y=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,i,r,2),_("x","z","y",1,-1,t,n,-e,i,r,3),_("x","y","z",1,-1,t,e,n,i,o,4),_("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function _(w,S,b,P,N,D,F,z,R,M,H){let k=D/R,W=F/M,Q=D/2,tt=F/2,G=z/2,X=R+1,Z=M+1,O=0,it=0,st=new L;for(let ot=0;ot<Z;ot++){let K=ot*W-tt;for(let Ut=0;Ut<X;Ut++){let $t=Ut*k-Q;st[w]=$t*P,st[S]=K*N,st[b]=G,c.push(st.x,st.y,st.z),st[w]=0,st[S]=0,st[b]=z>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ut/R),u.push(1-ot/M),O+=1}}for(let ot=0;ot<M;ot++)for(let K=0;K<R;K++){let Ut=g+K+X*ot,$t=g+K+X*(ot+1),dt=g+(K+1)+X*(ot+1),Tt=g+(K+1)+X*ot;l.push(Ut,$t,Tt),l.push($t,dt,Tt),it+=6}a.addGroup(y,it,H),y+=it,g+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gi=class s extends ve{constructor(t=1,e=1,n=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));let r=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,g=e,y=2*u+g,_=n*2+o,w=i+1,S=new L,b=new L;for(let P=0;P<=_;P++){let N=0,D=0,F=0,z=0;if(P<=n){let H=P/n,k=H*Math.PI/2;D=-h-t*Math.cos(k),F=t*Math.sin(k),z=-t*Math.cos(k),N=H*u}else if(P<=n+o){let H=(P-n)/o;D=-h+H*e,F=t,z=0,N=u+H*g}else{let H=(P-n-o)/n,k=H*Math.PI/2;D=h+t*Math.sin(k),F=t*Math.cos(k),z=t*Math.sin(k),N=u+g+H*u}let R=Math.max(0,Math.min(1,N/y)),M=0;P===0?M=-.5/i:P===_&&(M=.5/i);for(let H=0;H<=i;H++){let k=H/i,W=k*Math.PI*2,Q=Math.sin(W),tt=Math.cos(W);b.x=-F*tt,b.y=D,b.z=F*Q,a.push(b.x,b.y,b.z),S.set(-F*tt,z,F*Q),S.normalize(),l.push(S.x,S.y,S.z),c.push(k+M,R)}if(P>0){let H=(P-1)*w;for(let k=0;k<i;k++){let W=H+k,Q=H+k+1,tt=P*w+k,G=P*w+k+1;r.push(W,Q,tt),r.push(Q,G,tt)}}}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},He=class s extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new L,h=new Rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,g=3;u<=e;u++,g+=3){let y=n+u/e*i;c.x=t*Math.cos(y),c.y=t*Math.sin(y),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[g]/t+1)/2,h.y=(r[g+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ne=class s extends ve{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],u=[],g=[],y=[],_=0,w=[],S=n/2,b=0;P(),r===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(y,2));function P(){let D=new L,F=new L,z=0,R=(e-t)/n;for(let M=0;M<=o;M++){let H=[],k=M/o,W=k*(e-t)+t;for(let Q=0;Q<=i;Q++){let tt=Q/i,G=tt*l+a,X=Math.sin(G),Z=Math.cos(G);F.x=W*X,F.y=-k*n+S,F.z=W*Z,u.push(F.x,F.y,F.z),D.set(X,R,Z).normalize(),g.push(D.x,D.y,D.z),y.push(tt,1-k),H.push(_++)}w.push(H)}for(let M=0;M<i;M++)for(let H=0;H<o;H++){let k=w[H][M],W=w[H+1][M],Q=w[H+1][M+1],tt=w[H][M+1];(t>0||H!==0)&&(h.push(k,W,tt),z+=3),(e>0||H!==o-1)&&(h.push(W,Q,tt),z+=3)}c.addGroup(b,z,0),b+=z}function N(D){let F=_,z=new Rt,R=new L,M=0,H=D===!0?t:e,k=D===!0?1:-1;for(let Q=1;Q<=i;Q++)u.push(0,S*k,0),g.push(0,k,0),y.push(.5,.5),_++;let W=_;for(let Q=0;Q<=i;Q++){let G=Q/i*l+a,X=Math.cos(G),Z=Math.sin(G);R.x=H*Z,R.y=S*k,R.z=H*X,u.push(R.x,R.y,R.z),g.push(0,k,0),z.x=X*.5+.5,z.y=Z*.5*k+.5,y.push(z.x,z.y),_++}for(let Q=0;Q<i;Q++){let tt=F+Q,G=W+Q;D===!0?h.push(G,G+1,tt):h.push(G+1,G,tt),M+=3}c.addGroup(b,M,D===!0?1:2),b+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jt=class s extends ne{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mr=class s extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(o.slice(),3)),this.setAttribute("uv",new Qt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let N=new L,D=new L,F=new L;for(let z=0;z<e.length;z+=3)y(e[z+0],N),y(e[z+1],D),y(e[z+2],F),l(N,D,F,P)}function l(P,N,D,F){let z=F+1,R=[];for(let M=0;M<=z;M++){R[M]=[];let H=P.clone().lerp(D,M/z),k=N.clone().lerp(D,M/z),W=z-M;for(let Q=0;Q<=W;Q++)Q===0&&M===z?R[M][Q]=H:R[M][Q]=H.clone().lerp(k,Q/W)}for(let M=0;M<z;M++)for(let H=0;H<2*(z-M)-1;H++){let k=Math.floor(H/2);H%2===0?(g(R[M][k+1]),g(R[M+1][k]),g(R[M][k])):(g(R[M][k+1]),g(R[M+1][k+1]),g(R[M+1][k]))}}function c(P){let N=new L;for(let D=0;D<o.length;D+=3)N.x=o[D+0],N.y=o[D+1],N.z=o[D+2],N.normalize().multiplyScalar(P),o[D+0]=N.x,o[D+1]=N.y,o[D+2]=N.z}function h(){let P=new L;for(let N=0;N<o.length;N+=3){P.x=o[N+0],P.y=o[N+1],P.z=o[N+2];let D=S(P)/2/Math.PI+.5,F=b(P)/Math.PI+.5;r.push(D,1-F)}_(),u()}function u(){for(let P=0;P<r.length;P+=6){let N=r[P+0],D=r[P+2],F=r[P+4],z=Math.max(N,D,F),R=Math.min(N,D,F);z>.9&&R<.1&&(N<.2&&(r[P+0]+=1),D<.2&&(r[P+2]+=1),F<.2&&(r[P+4]+=1))}}function g(P){o.push(P.x,P.y,P.z)}function y(P,N){let D=P*3;N.x=t[D+0],N.y=t[D+1],N.z=t[D+2]}function _(){let P=new L,N=new L,D=new L,F=new L,z=new Rt,R=new Rt,M=new Rt;for(let H=0,k=0;H<o.length;H+=9,k+=6){P.set(o[H+0],o[H+1],o[H+2]),N.set(o[H+3],o[H+4],o[H+5]),D.set(o[H+6],o[H+7],o[H+8]),z.set(r[k+0],r[k+1]),R.set(r[k+2],r[k+3]),M.set(r[k+4],r[k+5]),F.copy(P).add(N).add(D).divideScalar(3);let W=S(F);w(z,k+0,P,W),w(R,k+2,N,W),w(M,k+4,D,W)}}function w(P,N,D,F){F<0&&P.x===1&&(r[N]=P.x-1),D.x===0&&D.z===0&&(r[N]=F/2/Math.PI+.5)}function S(P){return Math.atan2(P.z,-P.x)}function b(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ba=new L,Ua=new L,Kh=new L,Fa=new Mo,So=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),o=Math.cos(co*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),g=new Map,y=[];for(let _=0;_<l;_+=3){r?(c[0]=r.getX(_),c[1]=r.getX(_+1),c[2]=r.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:w,b:S,c:b}=Fa;if(w.fromBufferAttribute(a,c[0]),S.fromBufferAttribute(a,c[1]),b.fromBufferAttribute(a,c[2]),Fa.getNormal(Kh),u[0]=`${Math.round(w.x*i)},${Math.round(w.y*i)},${Math.round(w.z*i)}`,u[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,u[2]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let P=0;P<3;P++){let N=(P+1)%3,D=u[P],F=u[N],z=Fa[h[P]],R=Fa[h[N]],M=`${D}_${F}`,H=`${F}_${D}`,k=g.get(H);k?(Kh.dot(k.normal)<=o&&(y.push(z.x,z.y,z.z),y.push(R.x,R.y,R.z)),g.set(H,null)):g.has(M)||g.set(M,{index0:c[P],index1:c[N],normal:Kh.clone()})}}for(let _ of g.values())if(_){let{index0:w,index1:S}=_;Ba.fromBufferAttribute(a,w),Ua.fromBufferAttribute(a,S),y.push(Ba.x,Ba.y,Ba.z),y.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Qt(y,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,o=n.length,r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);let h=n[i],g=n[i+1]-h,y=(r-h)/g;return(i+y)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new Rt:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],o=[],r=[],a=new L,l=new ye;for(let y=0;y<=t;y++){let _=y/t;i[y]=this.getTangentAt(_,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),g=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),g<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let y=1;y<=t;y++){if(o[y]=o[y-1].clone(),r[y]=r[y-1].clone(),a.crossVectors(i[y-1],i[y]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(fe(i[y-1].dot(i[y]),-1,1));o[y].applyMatrix4(l.makeRotationAxis(a,_))}r[y].crossVectors(i[y],o[y])}if(e===!0){let y=Math.acos(fe(o[0].dot(o[t]),-1,1));y/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(y=-y);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(i[_],y*_)),r[_].crossVectors(i[_],o[_])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends ni{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),g=l-this.aX,y=c-this.aY;l=g*h-y*u+this.aX,c=g*u+y*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ll=class extends yr{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Id(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let g=(r-o)/c-(a-o)/(c+h)+(a-r)/h,y=(a-r)/h-(l-r)/(h+u)+(l-a)/u;g*=h,y*=h,i(r,a,g,y)},calc:function(o){let r=o*o,a=r*o;return s+t*o+e*r+n*a}}}var lf=new L,cf=new L,Qh=new Id,jh=new Id,td=new Id,Vi=class extends ni{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(cf.subVectors(i[0],i[1]).add(i[0]),c=cf);let u=i[a%o],g=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(lf.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=lf),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),y),w=Math.pow(u.distanceToSquared(g),y),S=Math.pow(g.distanceToSquared(h),y);w<1e-4&&(w=1),_<1e-4&&(_=w),S<1e-4&&(S=w),Qh.initNonuniformCatmullRom(c.x,u.x,g.x,h.x,_,w,S),jh.initNonuniformCatmullRom(c.y,u.y,g.y,h.y,_,w,S),td.initNonuniformCatmullRom(c.z,u.z,g.z,h.z,_,w,S)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,u.x,g.x,h.x,this.tension),jh.initCatmullRom(c.y,u.y,g.y,h.y,this.tension),td.initCatmullRom(c.z,u.z,g.z,h.z,this.tension));return n.set(Qh.calc(l),jh.calc(l),td.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hf(s,t,e,n,i){let o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function lm(s,t){let e=1-s;return e*e*t}function cm(s,t){return 2*(1-s)*s*t}function hm(s,t){return s*s*t}function or(s,t,e,n){return lm(s,t)+cm(s,e)+hm(s,n)}function dm(s,t){let e=1-s;return e*e*e*t}function um(s,t){let e=1-s;return 3*e*e*s*t}function fm(s,t){return 3*(1-s)*s*s*t}function pm(s,t){return s*s*s*t}function rr(s,t,e,n,i){return dm(s,t)+um(s,e)+fm(s,n)+pm(s,i)}var cl=class extends ni{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(rr(t,i.x,o.x,r.x,a.x),rr(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends ni{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(rr(t,i.x,o.x,r.x,a.x),rr(t,i.y,o.y,r.y,a.y),rr(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends ni{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends ni{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(or(t,i.x,o.x,r.x),or(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends ni{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(or(t,i.x,o.x,r.x),or(t,i.y,o.y,r.y),or(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(hf(a,l.x,c.x,h.x,u.x),hf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},mm=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:Vi,CubicBezierCurve:cl,CubicBezierCurve3:hl,EllipseCurve:yr,LineCurve:dl,LineCurve3:ul,QuadraticBezierCurve:fl,QuadraticBezierCurve3:_r,SplineCurve:pl});var pn=class s extends Mr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Er=class s extends ve{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let o=[],r=[],a=[],l=[],c=[],h=1/e,u=new L,g=new Rt,y=new L,_=new L,w=new L,S=0,b=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:S=t[P+1].x-t[P].x,b=t[P+1].y-t[P].y,y.x=b*1,y.y=-S,y.z=b*0,w.copy(y),y.normalize(),l.push(y.x,y.y,y.z);break;case t.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:S=t[P+1].x-t[P].x,b=t[P+1].y-t[P].y,y.x=b*1,y.y=-S,y.z=b*0,_.copy(y),y.x+=w.x,y.y+=w.y,y.z+=w.z,y.normalize(),l.push(y.x,y.y,y.z),w.copy(_)}for(let P=0;P<=e;P++){let N=n+P*h*i,D=Math.sin(N),F=Math.cos(N);for(let z=0;z<=t.length-1;z++){u.x=t[z].x*D,u.y=t[z].y,u.z=t[z].x*F,r.push(u.x,u.y,u.z),g.x=P/e,g.y=z/(t.length-1),a.push(g.x,g.y);let R=l[3*z+0]*D,M=l[3*z+1],H=l[3*z+0]*F;c.push(R,M,H)}}for(let P=0;P<e;P++)for(let N=0;N<t.length-1;N++){let D=N+P*t.length,F=D,z=D+t.length,R=D+t.length+1,M=D+1;o.push(F,z,M),o.push(R,M,z)}this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},bo=class s extends Mr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},we=class s extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,g=e/l,y=[],_=[],w=[],S=[];for(let b=0;b<h;b++){let P=b*g-r;for(let N=0;N<c;N++){let D=N*u-o;_.push(D,-P,0),w.push(0,0,1),S.push(N/a),S.push(1-b/l)}}for(let b=0;b<l;b++)for(let P=0;P<a;P++){let N=P+c*b,D=P+c*(b+1),F=P+1+c*(b+1),z=P+1+c*b;y.push(N,D,z),y.push(D,F,z)}this.setIndex(y),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ue=class s extends ve{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,g=(e-t)/i,y=new L,_=new Rt;for(let w=0;w<=i;w++){for(let S=0;S<=n;S++){let b=o+S/n*r;y.x=u*Math.cos(b),y.y=u*Math.sin(b),l.push(y.x,y.y,y.z),c.push(0,0,1),_.x=(y.x/e+1)/2,_.y=(y.y/e+1)/2,h.push(_.x,_.y)}u+=g}for(let w=0;w<i;w++){let S=w*(n+1);for(let b=0;b<n;b++){let P=b+S,N=P,D=P+n+1,F=P+n+2,z=P+1;a.push(N,D,z),a.push(D,F,z)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bt=class s extends ve{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new L,g=new L,y=[],_=[],w=[],S=[];for(let b=0;b<=n;b++){let P=[],N=b/n,D=r+N*a,F=t*Math.cos(D),z=Math.sqrt(t*t-F*F),R=0;b===0&&r===0?R=.5/e:b===n&&l===Math.PI&&(R=-.5/e);for(let M=0;M<=e;M++){let H=M/e,k=i+H*o;u.x=-z*Math.cos(k),u.y=F,u.z=z*Math.sin(k),_.push(u.x,u.y,u.z),g.copy(u).normalize(),w.push(g.x,g.y,g.z),S.push(H+R,1-N),P.push(c++)}h.push(P)}for(let b=0;b<n;b++)for(let P=0;P<e;P++){let N=h[b][P+1],D=h[b][P],F=h[b+1][P],z=h[b+1][P+1];(b!==0||r>0)&&y.push(N,D,z),(b!==n-1||l<Math.PI)&&y.push(D,F,z)}this.setIndex(y),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ie=class s extends ve{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],g=new L,y=new L,_=new L;for(let w=0;w<=n;w++){let S=r+w/n*a;for(let b=0;b<=i;b++){let P=b/i*o;y.x=(t+e*Math.cos(S))*Math.cos(P),y.y=(t+e*Math.cos(S))*Math.sin(P),y.z=e*Math.sin(S),c.push(y.x,y.y,y.z),g.x=t*Math.cos(P),g.y=t*Math.sin(P),_.subVectors(y,g).normalize(),h.push(_.x,_.y,_.z),u.push(b/i),u.push(w/n)}}for(let w=1;w<=n;w++)for(let S=1;S<=i;S++){let b=(i+1)*w+S-1,P=(i+1)*(w-1)+S-1,N=(i+1)*(w-1)+S,D=(i+1)*w+S;l.push(b,P,D),l.push(P,N,D)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cs=class s extends ve{constructor(t=new _r(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new L,l=new L,c=new Rt,h=new L,u=[],g=[],y=[],_=[];w(),this.setIndex(_),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(y,2));function w(){for(let N=0;N<e;N++)S(N);S(o===!1?e:0),P(),b()}function S(N){h=t.getPointAt(N/e,h);let D=r.normals[N],F=r.binormals[N];for(let z=0;z<=i;z++){let R=z/i*Math.PI*2,M=Math.sin(R),H=-Math.cos(R);l.x=H*D.x+M*F.x,l.y=H*D.y+M*F.y,l.z=H*D.z+M*F.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function b(){for(let N=1;N<=e;N++)for(let D=1;D<=i;D++){let F=(i+1)*(N-1)+(D-1),z=(i+1)*N+(D-1),R=(i+1)*N+D,M=(i+1)*(N-1)+D;_.push(F,z,M),_.push(z,R,M)}}function P(){for(let N=0;N<=e;N++)for(let D=0;D<=i;D++)c.x=N/e,c.y=D/i,y.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new mm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(df(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(df(i[0])){let o=[];for(let r=0,a=i.length;r<a;r++)o[r]=i[r].clone();t[e][n]=o}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function df(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Yi={clone:Os,merge:An},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(i.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ns=class extends ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ft(16777215),this.specular=new ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vr=class extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ml=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ro(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ka(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,n){let i=this.parameterPositions,o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case sd:o=t,a=2*e-n;break;case od:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:r=t,l=2*n-e;break;case od:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,g=this._weightPrev,y=this._weightNext,_=(n-e)/(i-e),w=_*_,S=w*_,b=-g*S+2*g*w-g*_,P=(1+g)*S+(-1.5-2*g)*w+(-.5+g)*_+1,N=(-1-y)*S+(1.5+y)*w+.5*_,D=y*S-y*w;for(let F=0;F!==a;++F)o[F]=b*r[h+F]+P*r[c+F]+N*r[l+F]+D*r[u+F];return o}},Ml=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let g=0;g!==a;++g)o[g]=r[c+g]*u+r[l+g]*h;return o}},yl=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends hs{interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(i-e),w=1-_;for(let S=0;S!==a;++S)o[S]=r[c+S]*w+r[l+S]*_;return o}let g=a*2,y=t-1;for(let _=0;_!==a;++_){let w=r[c+_],S=r[l+_],b=y*g+_*2,P=u[b],N=u[b+1],D=t*g+_*2,F=h[D],z=h[D+1],R=_m(n,e,P,F,i);o[_]=s0(R,w,N,z,S)}return o}};function s0(s,t,e,n,i){let o=1-s;return o*o*o*t+3*o*o*s*e+3*o*s*s*n+s*s*s*i}function ym(s,t,e,n,i){let o=1-s;return 3*o*o*(e-t)+6*o*s*(n-e)+3*s*s*(i-n)}function _m(s,t,e,n,i){let o=(s-t)/(i-t);for(let r=0;r<8;r++){let a=s0(o,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=ym(o,t,e,n,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var qn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ka(t.settings)&&(n.settings={inTangents:ro(t.settings.inTangents,Array),outTangents:ro(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case nd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ka(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ka(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,o=n.length;o===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){ee("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Tp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,g=u-n,y=u+n;for(let _=0;_!==n;++_){let w=e[u+_];if(w!==e[g+_]||w!==e[y+_]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*n,g=r*n;for(let y=0;y!==n;++y)e[g+y]=e[u+y]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ka(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function uf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ff(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=tl;var ds=class extends qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ar;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};El.prototype.ValueTypeName="color";var vl=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};vl.prototype.ValueTypeName="number";var Sl=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qe.slerpFlat(o,0,r,c-a,r,c,l);return o}},Sr=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends qn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ar;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends qn{constructor(t,e,n,i){super(t,e,n,i)}};bl.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,n){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,g=c.length;u<g;u+=2){let y=c[u],_=c[u+1];if(y.global&&(y.lastIndex=0),y.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new wl,Tl=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},br=class extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ed=new ye,pf=new L,mf=new L,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,r=i?i.z/o.x:1,a=i?i.w/o.y:1,l=i?i.x/o.x:0,c=i?i.y/o.y:0;t.coordinateSystem===fo||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ed)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new L,Ga=new Qe,Ei=new L,Tr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ga,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ga,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oa,Ga,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ga,Ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},os=new L,gf=new Rt,xf=new Rt,Rn=class extends Tr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ad=class extends wr{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Yn=class extends To{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hs=class extends Tr{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ld=class extends wr{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new ld}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ao=-90,lo=1,Ro=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rn(ao,lo,t,e);i.layers=this.layers,this.add(i);let o=new Rn(ao,lo,t,e);o.layers=this.layers,this.add(o);let r=new Rn(ao,lo,t,e);r.layers=this.layers,this.add(r);let a=new Rn(ao,lo,t,e);a.layers=this.layers,this.add(a);let l=new Rn(ao,lo,t,e);l.layers=this.layers,this.add(l);let c=new Rn(ao,lo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),g=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,g,y),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Rl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ar=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var Ld="\\[\\]\\.:\\/",vm=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",Sm="[^"+Ld.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Dd),wm=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),Am=new RegExp("^"+bm+wm+Tm+Rm+"$"),Cm=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],cd=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=n.nodeName.substring(i+1);Cm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,o=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(e.objectIndex)||Va.includes(i)||Va.includes(o)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(r[o]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=cd;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yE=new Float32Array(1);var Cr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Kt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var hd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=i,this}};function Nd(s,t,e,n){let i=Pm(n);switch(e){case vd:return s*t;case zl:return s*t/i.components*i.byteLength;case Ll:return s*t/i.components*i.byteLength;case ms:return s*t*2/i.components*i.byteLength;case Dl:return s*t*2/i.components*i.byteLength;case Sd:return s*t*3/i.components*i.byteLength;case pi:return s*t*4/i.components*i.byteLength;case Nl:return s*t*4/i.components*i.byteLength;case kr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Fl:return Math.max(s,16)*Math.max(t,8)/4;case Hl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case kl:case Ol:case Vl:case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Wr:case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rc:case ac:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xr:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(s){switch(s){case Fn:case Md:return{byteLength:1,components:1};case Co:case yd:case _n:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case fi:case Cl:case Hn:return{byteLength:4,components:1};case _d:case Ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function R0(){let s=null,t=!1,e=null,n=null;function i(o,r){n=s.requestAnimationFrame(i),e(o,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Bm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,g=h.byteLength,y=s.createBuffer();s.bindBuffer(c,y),s.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:y,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,h){let u=c.array,g=c.updateRanges;if(s.bindBuffer(h,l),g.length===0)s.bufferSubData(h,0,u);else{g.sort(i);let y=0;for(let _=1;_<g.length;_++){let w=g[y],S=g[_];S.start<=w.start+w.count+1?w.count=Math.max(w.count,S.start+S.count-w.start):(++y,g[y]=S)}g.length=y+1;for(let _=0,w=g.length;_<w;_++){let S=g[_];s.bufferSubData(h,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:o,remove:r,update:a}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ng=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:km,alphamap_pars_fragment:Om,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:Qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:og,color_vertex:rg,common:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:dg,emissivemap_pars_fragment:ug,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Cg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:Eg,fog_fragment:vg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Ag,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:zg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Hg,lights_fragment_maps:Bg,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Vg,map_fragment:Wg,map_pars_fragment:Xg,map_particle_fragment:qg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:$g,morphcolor_vertex:Kg,morphnormal_vertex:Qg,morphtarget_pars_vertex:jg,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:ox,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:dx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:_x,shadowmap_vertex:Ex,shadowmask_pars_fragment:vx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Rx,specularmap_pars_fragment:Ax,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:zx,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Hx,background_vert:Bx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:kx,cube_vert:Ox,cube_frag:Gx,depth_vert:Vx,depth_frag:Wx,distance_vert:Xx,distance_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:Kx,meshbasic_frag:Qx,meshlambert_vert:jx,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:o1,meshphong_frag:r1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:d1,points_frag:u1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},Jr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mt(5,5,5),o=new Ve({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Wi});o.uniforms.tEquirect.value=e;let r=new V(i,o),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Ln),new Ro(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new V(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,o=this._cubeCamera;i.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(s,t,e){return new Jr(s,{minFilter:Fs,generateMipmaps:t,type:_n,colorSpace:lr,depthBuffer:e})}function Do(s,t,e){return new Ve({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:je,blending:Wi,depthTest:!1,depthWrite:!1})}function r0(s){return Do(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(s){return Do(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x1=256,l0=256,M1=512,Ud=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,o=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(qr(6/o),16),x1),a=Math.min(2*r,l0),l=2/a,c=2/r,h=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=mc(r,!1,!1),n.texture.minFilter=Ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y1());let g=this._blurMaterial.uniforms;return g.envMap.value=u.texture,g.falloff.value=-.5/(h*h),g.level.value=Math.log2(u.width/a),g.sourceSize.value=a,g.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Xi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(qr(i),l0),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y1(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Nt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ii={basic:{uniforms:An([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:An([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:An([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:An([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:An([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ft(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:An([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:An([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:An([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:An([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:An([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:An([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:An([Nt.common,Nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:An([Nt.lights,Nt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ii.physical={uniforms:An([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var uc={r:0,b:0,g:0},_1=new ye,A0=new le;A0.set(-1,0,0,0,1,0,0,0,1);function E1(s,t,e,n,i,o){let r=new ft(0),a=i===!0?0:1,l,c,h=null,u=0,g=null,y=new WeakMap,_=null;function w(F){let z=F.isScene===!0?F.background:null;if(z&&z.isTexture){let R=z.mapping;(R===Xi||R===ps||R===Ur||R===Fr)&&F.backgroundBlurriness>0&&z.isPMREMTexture===!1?z=S(F):z=t.get(z)}return z}function S(F){let z=F.background,R=y.get(F);R===void 0&&(R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},y.set(F,R));let M=F.backgroundBlurriness;if(R.texture!==z||R.version!==z.pmremVersion||R.blurriness!==M){let H=z.image;if(!(H&&(z.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;_===null&&(_=new Ud(s)),R.renderTarget=_.fromTexture(z,M,R.renderTarget),R.texture!==z&&(R.texture!==null&&R.texture.removeEventListener("dispose",R.onTextureDispose),z.addEventListener("dispose",R.onTextureDispose),R.texture=z),R.version=z.pmremVersion,R.blurriness=M}return R.renderTarget.texture}function b(F){let z=!1,R=w(F);R===null?N(r,a):R&&R.isColor&&(N(R,1),z=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(s.autoClear||z)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(F,z){let R=w(z);R&&R.isCubeTexture?(c===void 0&&(c=new V(new mt(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Os(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,H,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(z.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=xe.getTransfer(R.colorSpace)!==be,(h!==R||u!==R.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,g=s.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new V(new we(2,2),new Ve({name:"BackgroundMaterial",uniforms:Os(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,l.material.toneMapped=xe.getTransfer(R.colorSpace)!==be,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||g!==s.toneMapping)&&(l.material.needsUpdate=!0,h=R,u=R.version,g=s.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null))}function N(F,z){F.getRGB(uc,zd(s)),e.buffers.color.setClear(uc.r,uc.g,uc.b,z,o)}function D(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),y=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(F,z=1){r.set(F),a=z,N(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(F){a=F,N(r,a)},render:b,addToRenderList:P,dispose:D}}function v1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=g(null),o=i,r=!1;function a(W,Q,tt,G,X){let Z=!1,O=u(W,G,tt,Q);o!==O&&(o=O,c(o.object)),Z=y(W,G,tt,X),Z&&_(W,G,tt,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,D(W,Q,tt,G),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(W){return s.bindVertexArray(W)}function h(W){return s.deleteVertexArray(W)}function u(W,Q,tt,G){let X=G.wireframe===!0,Z=n[Q.id];Z===void 0&&(Z={},n[Q.id]=Z);let O=W.isInstancedMesh===!0?W.id:0,it=Z[O];it===void 0&&(it={},Z[O]=it);let st=it[tt.id];st===void 0&&(st={},it[tt.id]=st);let ot=st[X];return ot===void 0&&(ot=g(l()),st[X]=ot),ot}function g(W){let Q=[],tt=[],G=[];for(let X=0;X<e;X++)Q[X]=0,tt[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:tt,attributeDivisors:G,object:W,attributes:{},index:null}}function y(W,Q,tt,G){let X=o.attributes,Z=Q.attributes,O=0,it=tt.getAttributes();for(let st in it)if(it[st].location>=0){let K=X[st],Ut=Z[st];if(Ut===void 0&&(st==="instanceMatrix"&&W.instanceMatrix&&(Ut=W.instanceMatrix),st==="instanceColor"&&W.instanceColor&&(Ut=W.instanceColor)),K===void 0||K.attribute!==Ut||Ut&&K.data!==Ut.data)return!0;O++}return o.attributesNum!==O||o.index!==G}function _(W,Q,tt,G){let X={},Z=Q.attributes,O=0,it=tt.getAttributes();for(let st in it)if(it[st].location>=0){let K=Z[st];K===void 0&&(st==="instanceMatrix"&&W.instanceMatrix&&(K=W.instanceMatrix),st==="instanceColor"&&W.instanceColor&&(K=W.instanceColor));let Ut={};Ut.attribute=K,K&&K.data&&(Ut.data=K.data),X[st]=Ut,O++}o.attributes=X,o.attributesNum=O,o.index=G}function w(){let W=o.newAttributes;for(let Q=0,tt=W.length;Q<tt;Q++)W[Q]=0}function S(W){b(W,0)}function b(W,Q){let tt=o.newAttributes,G=o.enabledAttributes,X=o.attributeDivisors;tt[W]=1,G[W]===0&&(s.enableVertexAttribArray(W),G[W]=1),X[W]!==Q&&(s.vertexAttribDivisor(W,Q),X[W]=Q)}function P(){let W=o.newAttributes,Q=o.enabledAttributes;for(let tt=0,G=Q.length;tt<G;tt++)Q[tt]!==W[tt]&&(s.disableVertexAttribArray(tt),Q[tt]=0)}function N(W,Q,tt,G,X,Z,O){O===!0?s.vertexAttribIPointer(W,Q,tt,X,Z):s.vertexAttribPointer(W,Q,tt,G,X,Z)}function D(W,Q,tt,G){w();let X=G.attributes,Z=tt.getAttributes(),O=Q.defaultAttributeValues;for(let it in Z){let st=Z[it];if(st.location>=0){let ot=X[it];if(ot===void 0&&(it==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),it==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor)),ot!==void 0){let K=ot.normalized,Ut=ot.itemSize,$t=t.get(ot);if($t===void 0)continue;let dt=$t.buffer,Tt=$t.type,kt=$t.bytesPerElement,Mt=Tt===s.INT||Tt===s.UNSIGNED_INT||ot.gpuType===Cl;if(ot.isInterleavedBufferAttribute){let xt=ot.data,re=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Xe=ot.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Zt=0;Zt<st.locationSize;Zt++)b(st.location+Zt,xt.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Zt=0;Zt<st.locationSize;Zt++)S(st.location+Zt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let Zt=0;Zt<st.locationSize;Zt++)N(st.location+Zt,Ut/st.locationSize,Tt,K,re*kt,(Xe+Ut/st.locationSize*Zt)*kt,Mt)}else{if(ot.isInstancedBufferAttribute){for(let xt=0;xt<st.locationSize;xt++)b(st.location+xt,ot.meshPerAttribute);W.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<st.locationSize;xt++)S(st.location+xt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let xt=0;xt<st.locationSize;xt++)N(st.location+xt,Ut/st.locationSize,Tt,K,Ut*kt,Ut/st.locationSize*xt*kt,Mt)}}else if(O!==void 0){let K=O[it];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(st.location,K);break;case 3:s.vertexAttrib3fv(st.location,K);break;case 4:s.vertexAttrib4fv(st.location,K);break;default:s.vertexAttrib1fv(st.location,K)}}}}P()}function F(){H();for(let W in n){let Q=n[W];for(let tt in Q){let G=Q[tt];for(let X in G){let Z=G[X];for(let O in Z)h(Z[O].object),delete Z[O];delete G[X]}}delete n[W]}}function z(W){if(n[W.id]===void 0)return;let Q=n[W.id];for(let tt in Q){let G=Q[tt];for(let X in G){let Z=G[X];for(let O in Z)h(Z[O].object),delete Z[O];delete G[X]}}delete n[W.id]}function R(W){for(let Q in n){let tt=n[Q];for(let G in tt){let X=tt[G];if(X[W.id]===void 0)continue;let Z=X[W.id];for(let O in Z)h(Z[O].object),delete Z[O];delete X[W.id]}}}function M(W){for(let Q in n){let tt=n[Q],G=W.isInstancedMesh===!0?W.id:0,X=tt[G];if(X!==void 0){for(let Z in X){let O=X[Z];for(let it in O)h(O[it].object),delete O[it];delete X[Z]}delete tt[G],Object.keys(tt).length===0&&delete n[Q]}}}function H(){k(),r=!0,o!==i&&(o=i,c(o.object))}function k(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:H,resetDefaultState:k,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:w,enableAttribute:S,disableUnusedAttributes:P}}function S1(s,t,e){let n;function i(l){n=l}function o(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let g=0;for(let y=0;y<h;y++)g+=c[y];e.update(g,n,1)}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function b1(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==pi&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let M=R===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Fn&&R!==Hn&&!M&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),z=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:u,maxTextures:y,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:S,maxAttributes:b,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:D,maxSamples:F,samples:z}}function w1(s){let t=this,e=null,n=0,i=!1,o=!1,r=new ui,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,g){let y=u.length!==0||g||n!==0||i;return i=g,n=u.length,y},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,g){e=h(u,g,0)},this.setState=function(u,g,y){let _=u.clippingPlanes,w=u.clipIntersection,S=u.clipShadows,b=s.get(u);if(!i||_===null||_.length===0||o&&!S)o?h(null):c();else{let P=o?0:n,N=P*4,D=b.clippingState||null;l.value=D,D=h(_,g,N,y);for(let F=0;F!==N;++F)D[F]=e[F];b.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,g,y,_){let w=u!==null?u.length:0,S=null;if(w!==0){if(S=l.value,_!==!0||S===null){let b=y+w*4,P=g.matrixWorldInverse;a.getNormalMatrix(P),(S===null||S.length<b)&&(S=new Float32Array(b));for(let N=0,D=y;N!==w;++N,D+=4)r.copy(u[N]).applyMatrix4(P,a),r.normal.toArray(S,D),S[D+3]=r.constant}l.value=S,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,S}}var c0=256,T1=3,R1=20,C0=256,P0=16,A1=3,C1=new L,P1=new ft,Lo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,o={}){let{size:r=256,position:a=C1}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,g=l.autoClearColor,y=l.autoClearDepth,_=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(P1));let S=new Ro(n,i,h);return S.position.copy(a),S.update(l,t),l.autoClear=u,l.autoClearColor=g,l.autoClearDepth=y,l.autoClearStencil=_,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(c0,qr(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===ps?this._setSize(t.image.length===0?c0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),n=Math.log2(t)-T1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/P0);for(let r=0;r<=n;r++){let a=s.lodToRoughness(r,n);if(r>n-A1)o.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(C0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L1());let n=this._blurMaterial,i=n.uniforms,o=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};function I1(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C0}u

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
	`)}function z1(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P0}},`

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
	`)}function L1(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R1}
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
	`)}function D1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(g,y=!1){return g==null?null:y?r(g):o(g)}function o(g){if(g&&g.isTexture){let y=g.mapping;if(y===Ur||y===Fr)if(t.has(g)){let _=t.get(g).texture;return a(_,g.mapping)}else{let _=g.image;if(_&&_.height>0){let w=new Jr(_.height);return w.fromEquirectangularTexture(s,g),t.set(g,w),g.addEventListener("dispose",c),a(w.texture,g.mapping)}else return null}}return g}function r(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let y=g.mapping,_=y===Ur||y===Fr,w=y===Xi||y===ps;if(_||w){let S=e.get(g),b=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==b)return n===null&&(n=new Lo(s)),S=_?n.fromEquirectangular(g,S):n.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,e.set(g,S),S.texture;if(S!==void 0)return S.texture;{let P=g.image;return _&&P&&P.height>0||w&&P&&l(P)?(n===null&&(n=new Lo(s)),S=_?n.fromEquirectangular(g):n.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,e.set(g,S),g.addEventListener("dispose",h),S.texture):null}}}return g}function a(g,y){return y===Ur?g.mapping=Xi:y===Fr&&(g.mapping=ps),g}function l(g){let y=0,_=6;for(let w=0;w<_;w++)g[w]!==void 0&&y++;return y===_}function c(g){let y=g.target;y.removeEventListener("dispose",c);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function h(g){let y=g.target;y.removeEventListener("dispose",h);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function N1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vi("WebGLRenderer: "+n+" extension not supported."),i}}}function H1(s,t,e,n){let i={},o=new WeakMap,r=new FinalizationRegistry(_=>delete i[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let S in _.attributes)t.remove(_.attributes[S]);_.removeEventListener("dispose",a),delete i[_.id],r.unregister(_);let w=o.get(_);w&&(t.remove(w),o.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,w){return i[w.id]!==void 0||(w.addEventListener("dispose",a),i[w.id]=new WeakRef(w),r.register(w,w.id,w),e.memory.geometries++),w}function h(_){let w=_.attributes;for(let S in w)t.update(w[S],s.ARRAY_BUFFER)}function u(_){let w=_.index,S=_.attributes.position,b=0;if(S===void 0)return;let P=w!==null?w.count:S.count-1,N=S.count>=65535?_o:yo,D=new N(Math.ceil(P/3)*6,1),F=D.array;if(w!==null){let R=w.array;b=w.version;for(let M=0,H=0;M<P;M+=3){let k=R[M+0],W=R[M+1],Q=R[M+2];F[H++]=k,F[H++]=W,F[H++]=W,F[H++]=Q,F[H++]=Q,F[H++]=k}}else{b=S.version;for(let R=0,M=0;R<P;R+=3){let H=R+0,k=R+1,W=R+2;F[M++]=H,F[M++]=k,F[M++]=k,F[M++]=W,F[M++]=W,F[M++]=H}}D.version=b;let z=o.get(_);z&&t.remove(z),o.set(_,D)}function g(_){let w=o.get(_);if(w){let S=_.index;S!==null&&w.version<S.version&&u(_)}else u(_);return o.get(_)}function y(){for(let _ in i){let w=i[_].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:g,dispose:y}}function B1(s,t,e){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,g){s.drawElements(n,g,o,u*r),e.update(g,n,1)}function c(u,g,y){y!==0&&(s.drawElementsInstanced(n,g,o,u*r,y),e.update(g,n,y))}function h(u,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,u,0,y);let w=0;for(let S=0;S<y;S++)w+=g[S];e.update(w,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:ee("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F1(s,t,e){let n=new WeakMap,i=new Ne;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,g=n.get(a);if(g===void 0||g.count!==u){let H=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",H)};g!==void 0&&g.texture.dispose();let y=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,S=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],N=0;y===!0&&(N=1),_===!0&&(N=2),w===!0&&(N=3);let D=a.attributes.position.count*N,F=1;D>t.maxTextureSize&&(F=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let z=new Float32Array(D*F*4*u),R=new dr(z,D,F,u);R.type=Hn,R.needsUpdate=!0;let M=N*4;for(let k=0;k<u;k++){let W=S[k],Q=b[k],tt=P[k],G=D*F*4*k;for(let X=0;X<W.count;X++){let Z=X*M;y===!0&&(i.fromBufferAttribute(W,X),z[G+Z+0]=i.x,z[G+Z+1]=i.y,z[G+Z+2]=i.z,z[G+Z+3]=0),_===!0&&(i.fromBufferAttribute(Q,X),z[G+Z+4]=i.x,z[G+Z+5]=i.y,z[G+Z+6]=i.z,z[G+Z+7]=0),w===!0&&(i.fromBufferAttribute(tt,X),z[G+Z+8]=i.x,z[G+Z+9]=i.y,z[G+Z+10]=i.z,z[G+Z+11]=tt.itemSize===4?i.w:1)}}g={count:u,texture:R,size:new Rt(D,F)},n.set(a,g),a.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let y=0;for(let w=0;w<c.length;w++)y+=c[w];let _=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:o}}function k1(s,t,e,n,i){let o=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,g=t.get(c,u);if(o.get(g)!==h&&(t.update(g),o.set(g,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let y=c.skeleton;o.get(y)!==h&&(y.update(),o.set(y,h))}return g}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var O1={[zr]:"LINEAR_TONE_MAPPING",[Lr]:"REINHARD_TONE_MAPPING",[Dr]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[Hr]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Nr]:"CUSTOM_TONE_MAPPING"};function G1(s,t,e,n,i,o){let r=new ln(t,e,{type:s,depthBuffer:i,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new V(h,u),y=new Hs(-1,1,1,-1,0,1),_=null,w=null,S=!1,b,P=null,N=[],D=!1,F=performance.now();this.setSize=function(z,R){r.setSize(z,R),a!==null&&a.setSize(z,R),l!==null&&l.setSize(z,R);for(let M=0;M<N.length;M++){let H=N[M];H.setSize&&H.setSize(z,R)}},this.setEffects=function(z){N=z,D=N.length>0&&N[0].isRenderPass===!0;let R=r.width,M=r.height;N.length>0&&a===null&&(a=new ln(R,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new ln(R,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let H=i===!0&&N.some(k=>k.needsDepthTexture===!0);H!==(r.depthTexture!==null)&&(H===!0&&c===null&&(c=new Oi(R,M),o===!0&&(c.format=Ci,c.type=ks)),r.dispose(),r.depthTexture=H?c:null,r.resolveDepthBuffer=H,r.storeMultisampledDepthBuffer=H);for(let k=0;k<N.length;k++){let W=N[k];W.setSize&&W.setSize(R,M),H&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(z,R){if(S||z.toneMapping===Ai&&N.length===0)return!1;if(P=R,R!==null){let M=R.width,H=R.height;(r.width!==M||r.height!==H)&&this.setSize(M,H)}return D===!1&&z.setRenderTarget(r),b=z.toneMapping,z.toneMapping=Ai,!0},this.hasRenderPass=function(){return D},this.end=function(z){z.toneMapping=b,S=!0;let R=performance.now(),M=(R-F)/1e3;F=R;let H=r,k=a;for(let W=0;W<N.length;W++){let Q=N[W];Q.enabled!==!1&&(Q.render(z,k,H,M),Q.needsSwap!==!1&&(H=k,k=k===a?l:a))}if(_!==z.outputColorSpace||w!==z.toneMapping){_=z.outputColorSpace,w=z.toneMapping,u.defines={},xe.getTransfer(_)===be&&(u.defines.SRGB_TRANSFER="");let W=O1[w];W&&(u.defines[W]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=H.texture,z.setRenderTarget(P),z.render(g,y),P=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var I0=new Dn,z0=new Oi(1,1),L0=new gr(1),D0=new dr,N0=new il,H0=new mr,h0=[],d0=[],u0=new Float32Array(16),f0=new Float32Array(9),p0=new Float32Array(4);function No(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,o=h0[i];if(o===void 0&&(o=new Float32Array(i),h0[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xc(s,t){let e=d0[t];e===void 0&&(e=new Int32Array(t),d0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function V1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function W1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function X1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function Y1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;p0.set(n),s.uniformMatrix2fv(this.addr,!1,p0),hn(e,n)}}function Z1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;f0.set(n),s.uniformMatrix3fv(this.addr,!1,f0),hn(e,n)}}function J1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;u0.set(n),s.uniformMatrix4fv(this.addr,!1,u0),hn(e,n)}}function $1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function K1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function Q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function j1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function tM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function eM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function nM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function iM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function Mc(s){return s.version===0&&(s.compareFunction=Td,s.needsUpdate=!0),s}function sM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?o=Mc(z0):o=I0,e.setTexture2D(t||o,i)}function oM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||N0,i)}function rM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Mc(L0):o=H0,e.setTextureCube(t||o,i)}function aM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||D0,i)}function lM(s){switch(s){case 5126:return V1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return j1;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}function cM(s,t){s.uniform1fv(this.addr,t)}function hM(s,t){let e=No(t,this.size,2);s.uniform2fv(this.addr,e)}function dM(s,t){let e=No(t,this.size,3);s.uniform3fv(this.addr,e)}function uM(s,t){let e=No(t,this.size,4);s.uniform4fv(this.addr,e)}function fM(s,t){let e=No(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function pM(s,t){let e=No(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function mM(s,t){let e=No(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gM(s,t){s.uniform1iv(this.addr,t)}function xM(s,t){s.uniform2iv(this.addr,t)}function MM(s,t){s.uniform3iv(this.addr,t)}function yM(s,t){s.uniform4iv(this.addr,t)}function _M(s,t){s.uniform1uiv(this.addr,t)}function EM(s,t){s.uniform2uiv(this.addr,t)}function vM(s,t){s.uniform3uiv(this.addr,t)}function SM(s,t){s.uniform4uiv(this.addr,t)}function bM(s,t,e){let n=this.cache,i=t.length,o=xc(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));let r;this.type===s.SAMPLER_2D_SHADOW?r=Mc(z0):r=I0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||r,o[a])}function wM(s,t,e){let n=this.cache,i=t.length,o=xc(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||N0,o[r])}function TM(s,t,e){let n=this.cache,i=t.length,o=xc(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Mc(L0):r=H0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||r,o[a])}function RM(s,t,e){let n=this.cache,i=t.length,o=xc(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||D0,o[r])}function AM(s){switch(s){case 5126:return cM;case 35664:return hM;case 35665:return dM;case 35666:return uM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return MM;case 35669:case 35673:return yM;case 5125:return _M;case 36294:return EM;case 36295:return vM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return RM}}var Fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lM(e.type)}},kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AM(e.type)}},Od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(t,e[a.id],n)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function m0(s,t){s.seq.push(t),s.map[t.id]=t}function CM(s,t,e){let n=s.name,i=n.length;for(Hd.lastIndex=0;;){let o=Hd.exec(n),r=Hd.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){m0(e,c===void 0?new Fd(a,s,t):new kd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Od(a),m0(e,u)),e=u}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);CM(a,l,this)}let i=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):o.push(r);i.length>0&&(this.seq=i.concat(o))}setValue(t,e,n,i){let o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,o=t.length;i!==o;++i){let r=t[i];r.id in e&&n.push(r)}return n}};function g0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var PM=37297,IM=0;function zM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var x0=new le;function LM(s){xe._getMatrix(x0,xe.workingColorSpace,s);let t=`mat3( ${x0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function M0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+zM(s.getShaderSource(t),a)}else return o}function DM(s,t){let e=LM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NM={[zr]:"Linear",[Lr]:"Reinhard",[Dr]:"Cineon",[Us]:"ACESFilmic",[Hr]:"AgX",[Br]:"Neutral",[Nr]:"Custom"};function HM(s,t){let e=NM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new L;function BM(){xe.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function FM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let o=s.getActiveAttrib(t,i),r=o.name,a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Zr(s){return s!==""}function y0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(s){return s.replace(OM,GM)}function GM(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gd(e)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(s){return s.replace(VM,WM)}function WM(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function v0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var XM={[Pr]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function qM(s){return XM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YM={[ps]:"ENVMAP_MODE_REFRACTION"};function ZM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":YM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JM={[Ir]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function $M(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":JM[s.combine]||"ENVMAP_BLENDING_NONE"}function KM(s,t,e,n){let i=s.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=qM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ZM(e),u=$M(e),g=UM(e),y=FM(o),_=i.createProgram(),w,S,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Zr).join(`
`),w.length>0&&(w+=`
`),S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Zr).join(`
`),S.length>0&&(S+=`
`)):(w=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),S=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ai?HM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,DM("linearToOutputTexel",e.outputColorSpace),BM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),r=Gd(r),r=y0(r,e),r=_0(r,e),a=Gd(a),a=y0(a,e),a=_0(a,e),r=E0(r),a=E0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,S=["#define varying in",e.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let P=b+w+r,N=b+S+a,D=g0(i,i.VERTEX_SHADER,P),F=g0(i,i.FRAGMENT_SHADER,N);i.attachShader(_,D),i.attachShader(_,F),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function z(k){if(s.debug.checkShaderErrors){let W=i.getProgramInfoLog(_)||"",Q=i.getShaderInfoLog(D)||"",tt=i.getShaderInfoLog(F)||"",G=W.trim(),X=Q.trim(),Z=tt.trim(),O=!0,it=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,F);else{let st=M0(i,D,"vertex"),ot=M0(i,F,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+st+`
`+ot)}else G!==""?Kt("WebGLProgram: Program Info Log:",G):(X===""||Z==="")&&(it=!1);it&&(k.diagnostics={runnable:O,programLog:G,vertexShader:{log:X,prefix:w},fragmentShader:{log:Z,prefix:S}})}i.deleteShader(D),i.deleteShader(F),R=new zo(i,_),M=kM(i,_)}let R;this.getUniforms=function(){return R===void 0&&z(this),R};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(_,PM)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=F,this}var QM=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wd(t),e.set(t,n)),n}},Wd=class{constructor(t){this.id=QM++,this.code=t,this.usedTimes=0}};function jM(s){return s===ms||s===Wr||s===Xr}function ty(s,t,e,n,i,o){let r=new ur,a=new Vd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return l.add(R),R===0?"uv":`uv${R}`}function _(R,M,H,k,W,Q){let tt=k.fog,G=W.geometry,X=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,Z=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,O=t.get(R.envMap||X,Z),it=g[R.type],st=n.precision;R.precision!==null&&(st=n.getMaxPrecision(R.precision),st!==R.precision&&Kt("WebGLProgram.getParameters:",R.precision,"not supported, using",st,"instead."));let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=ot!==void 0?ot.length:0,Ut=0;G.morphAttributes.position!==void 0&&(Ut=1),G.morphAttributes.normal!==void 0&&(Ut=2),G.morphAttributes.color!==void 0&&(Ut=3);let $t,dt,Tt,kt;if(it){let Dt=Ii[it];$t=Dt.vertexShader,dt=Dt.fragmentShader}else{$t=R.vertexShader,dt=R.fragmentShader;let Dt=a.getVertexShaderStage(R),ue=a.getFragmentShaderStage(R);a.update(R,Dt,ue),Tt=Dt.id,kt=ue.id}let Mt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),re=W.isInstancedMesh===!0,Xe=W.isBatchedMesh===!0,Zt=!!R.map,_e=!!R.matcap,Re=!!O,ce=Re&&O.isPMREMTexture===!0,Le=!!R.aoMap,ke=!!R.lightMap,Se=!!R.bumpMap&&R.wireframe===!1,Ie=!!R.normalMap,In=!!R.displacementMap,Ke=!!R.emissiveMap,Mn=!!R.metalnessMap,d=!!R.roughnessMap,v=R.anisotropy>0,f=R.clearcoat>0,E=R.diffuseRoughness>0,x=R.dispersion>0,p=R.retroreflectivity>0,m=R.iridescence>0,T=R.sheen>0,C=R.transmission>0,B=v&&!!R.anisotropyMap,I=f&&!!R.clearcoatMap,A=f&&!!R.clearcoatNormalMap,q=f&&!!R.clearcoatRoughnessMap,at=E&&!!R.diffuseRoughnessMap,lt=m&&!!R.iridescenceMap,yt=m&&!!R.iridescenceThicknessMap,vt=T&&!!R.sheenColorMap,ct=T&&!!R.sheenRoughnessMap,ut=!!R.specularMap,Ct=!!R.specularColorMap,Ot=!!R.specularIntensityMap,$=C&&!!R.transmissionMap,ht=C&&!!R.thicknessMap,_t=!!R.gradientMap,bt=!!R.alphaMap,zt=R.alphaTest>0,Lt=!!R.alphaHash,te=!!R.extensions,Et=Ai;R.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Et=s.toneMapping);let he=ce?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:it,shaderType:R.type,shaderName:R.name,vertexShader:$t,fragmentShader:dt,defines:R.defines,customVertexShaderID:Tt,customFragmentShaderID:kt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:st,batching:Xe,batchingColor:Xe&&W._colorsTexture!==null,instancing:re,instancingColor:re&&W.instanceColor!==null,instancingMorph:re&&W.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:Zt,matcap:_e,envMap:Re,envMapMode:Re&&O.mapping,envMapPMREM:ce,envMapMaxLod:ce?he.length-1:null,envMapSize:ce?he[0].width:null,aoMap:Le,lightMap:ke,bumpMap:Se,normalMap:Ie,displacementMap:In,emissiveMap:Ke,normalMapObjectSpace:Ie&&R.normalMapType===Vf,normalMapTangentSpace:Ie&&R.normalMapType===Po,packedNormalMap:Ie&&R.normalMapType===Po&&jM(R.normalMap.format),metalnessMap:Mn,roughnessMap:d,anisotropy:v,anisotropyMap:B,clearcoat:f,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:E,diffuseRoughnessMap:at,dispersion:x,retroreflection:p,iridescence:m,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:T,sheenColorMap:vt,sheenRoughnessMap:ct,specularMap:ut,specularColorMap:Ct,specularIntensityMap:Ot,transmission:C,transmissionMap:$,thicknessMap:ht,gradientMap:_t,opaque:R.transparent===!1&&R.blending===Ri&&R.alphaToCoverage===!1,alphaMap:bt,alphaTest:zt,alphaHash:Lt,combine:R.combine,mapUv:Zt&&y(R.map.channel),aoMapUv:Le&&y(R.aoMap.channel),lightMapUv:ke&&y(R.lightMap.channel),bumpMapUv:Se&&y(R.bumpMap.channel),normalMapUv:Ie&&y(R.normalMap.channel),displacementMapUv:In&&y(R.displacementMap.channel),emissiveMapUv:Ke&&y(R.emissiveMap.channel),metalnessMapUv:Mn&&y(R.metalnessMap.channel),roughnessMapUv:d&&y(R.roughnessMap.channel),anisotropyMapUv:B&&y(R.anisotropyMap.channel),clearcoatMapUv:I&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:A&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&y(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&y(R.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:ct&&y(R.sheenRoughnessMap.channel),specularMapUv:ut&&y(R.specularMap.channel),specularColorMapUv:Ct&&y(R.specularColorMap.channel),specularIntensityMapUv:Ot&&y(R.specularIntensityMap.channel),transmissionMapUv:$&&y(R.transmissionMap.channel),thicknessMapUv:ht&&y(R.thicknessMap.channel),alphaMapUv:bt&&y(R.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ie||v),vertexNormals:!!G.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(Zt||bt),fog:!!tt,useFog:R.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||G.attributes.normal===void 0&&Ie===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ut,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:Zt&&R.map.isVideoTexture===!0&&xe.getTransfer(R.map.colorSpace)===be,decodeVideoTextureEmissive:Ke&&R.emissiveMap.isVideoTexture===!0&&xe.getTransfer(R.emissiveMap.colorSpace)===be,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===oe,flipSided:R.side===je,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:te&&R.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&R.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function w(R){let M=[];if(R.shaderID?M.push(R.shaderID):(M.push(R.customVertexShaderID),M.push(R.customFragmentShaderID)),R.defines!==void 0)for(let H in R.defines)M.push(H),M.push(R.defines[H]);return R.isRawShaderMaterial===!1&&(S(M,R),b(M,R)),M.push(R.customProgramCacheKey),M.join()}function S(R,M){R.push(M.precision),R.push(M.outputColorSpace),R.push(M.envMapMode),R.push(M.envMapPMREM),R.push(M.envMapMaxLod),R.push(M.envMapSize),R.push(M.mapUv),R.push(M.alphaMapUv),R.push(M.lightMapUv),R.push(M.aoMapUv),R.push(M.bumpMapUv),R.push(M.normalMapUv),R.push(M.displacementMapUv),R.push(M.emissiveMapUv),R.push(M.metalnessMapUv),R.push(M.roughnessMapUv),R.push(M.anisotropyMapUv),R.push(M.clearcoatMapUv),R.push(M.clearcoatNormalMapUv),R.push(M.clearcoatRoughnessMapUv),R.push(M.diffuseRoughnessMapUv),R.push(M.iridescenceMapUv),R.push(M.iridescenceThicknessMapUv),R.push(M.sheenColorMapUv),R.push(M.sheenRoughnessMapUv),R.push(M.specularMapUv),R.push(M.specularColorMapUv),R.push(M.specularIntensityMapUv),R.push(M.transmissionMapUv),R.push(M.thicknessMapUv),R.push(M.combine),R.push(M.fogExp2),R.push(M.sizeAttenuation),R.push(M.morphTargetsCount),R.push(M.numSunLights),R.push(M.numDirLights),R.push(M.numPointLights),R.push(M.numSpotLights),R.push(M.numSpotLightMaps),R.push(M.numHemiLights),R.push(M.numRectAreaLights),R.push(M.numSunLightShadows),R.push(M.numDirLightShadows),R.push(M.numPointLightShadows),R.push(M.numSpotLightShadows),R.push(M.numSpotLightShadowsWithMaps),R.push(M.numLightProbeGrids),R.push(M.shadowMapType),R.push(M.toneMapping),R.push(M.numClippingPlanes),R.push(M.numClipIntersection),R.push(M.depthPacking)}function b(R,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),R.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),R.push(r.mask)}function P(R){let M=g[R.type],H;if(M){let k=Ii[M];H=Yi.clone(k.uniforms)}else H=R.uniforms;return H}function N(R,M){let H=h.get(M);return H!==void 0?++H.usedTimes:(H=new KM(s,M,R,i),c.push(H),h.set(M,H)),H}function D(R){if(--R.usedTimes===0){let M=c.indexOf(R);c[M]=c[c.length-1],c.pop(),h.delete(R.cacheKey),R.destroy()}}function F(R){a.remove(R)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:P,acquireProgram:N,releaseProgram:D,releaseShaderCache:F,programs:c,dispose:z}}function ey(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function ny(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function S0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function b0(){let s=[],t=0,e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function a(g,y,_,w,S,b){let P=s[t];return P===void 0?(P={id:g.id,object:g,geometry:y,material:_,materialVariant:r(g),groupOrder:w,renderOrder:g.renderOrder,z:S,group:b},s[t]=P):(P.id=g.id,P.object=g,P.geometry=y,P.material=_,P.materialVariant=r(g),P.groupOrder=w,P.renderOrder=g.renderOrder,P.z=S,P.group=b),t++,P}function l(g,y,_,w,S,b,P){P.reversedDepth===!0&&(S=-S);let N=a(g,y,_,w,S,b);_.transmission>0?n.push(N):_.transparent===!0?i.push(N):e.push(N)}function c(g,y,_,w,S,b){let P=a(g,y,_,w,S,b);_.transmission>0?n.unshift(P):_.transparent===!0?i.unshift(P):e.unshift(P)}function h(g,y){e.length>1&&e.sort(g||ny),n.length>1&&n.sort(y||S0),i.length>1&&i.sort(y||S0)}function u(){for(let g=t,y=s.length;g<y;g++){let _=s[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:l,unshift:c,finish:u,sort:h}}function iy(){let s=new WeakMap;function t(n,i){let o=s.get(n),r;return o===void 0?(r=new b0,s.set(n,[r])):i>=o.length?(r=new b0,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function sy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ft};break;case"SpotLight":e={position:new L,direction:new L,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function oy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ry=0;function ay(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ly(s){let t=new sy,e=oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,o=new ye,r=new ye;function a(c){let h=0,u=0,g=0,y=0,_=0,w=0,S=0,b=0,P=0,N=0,D=0,F=0,z=0,R=0,M=0,H=0;c.sort(ay);for(let W=0,Q=c.length;W<Q;W++){let tt=c[W],G=tt.color,X=tt.intensity,Z=tt.distance,O=null;if(tt.shadow&&tt.shadow.map&&(tt.shadow.map.texture.format===ms?O=tt.shadow.map.texture:O=tt.shadow.map.depthTexture||tt.shadow.map.texture),tt.isAmbientLight)h+=G.r*X,u+=G.g*X,g+=G.b*X;else if(tt.isSunLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=O;let K=st.getViewportCount();for(let Ut=0;Ut<K;Ut++)n.sunShadowMatrix[w+Ut]=st.getMatrix(Ut),n.sunShadowCascade[w+Ut]=st._cascadeData[Ut];w+=K,_++}n.sun[y]=it,y++}else if(tt.isDirectionalLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.directionalShadow[S]=ot,n.directionalShadowMap[S]=O,n.directionalShadowMatrix[S]=tt.shadow.matrix,F++}n.directional[S]=it,S++}else if(tt.isSpotLight){let it=t.get(tt);it.position.setFromMatrixPosition(tt.matrixWorld),it.color.copy(G).multiplyScalar(X),it.distance=Z,it.coneCos=Math.cos(tt.angle),it.penumbraCos=Math.cos(tt.angle*(1-tt.penumbra)),it.decay=tt.decay,n.spot[P]=it;let st=tt.shadow;if(tt.map&&(n.spotLightMap[M]=tt.map,M++,st.updateMatrices(tt),tt.castShadow&&H++),n.spotLightMatrix[P]=st.matrix,tt.castShadow){let ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.spotShadow[P]=ot,n.spotShadowMap[P]=O,R++}P++}else if(tt.isRectAreaLight){let it=t.get(tt);it.color.copy(G).multiplyScalar(X),it.halfWidth.set(tt.width*.5,0,0),it.halfHeight.set(0,tt.height*.5,0),n.rectArea[N]=it,N++}else if(tt.isPointLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),it.distance=tt.distance,it.decay=tt.decay,tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,ot.shadowCameraNear=st.camera.near,ot.shadowCameraFar=st.camera.far,n.pointShadow[b]=ot,n.pointShadowMap[b]=O,n.pointShadowMatrix[b]=tt.shadow.matrix,z++}n.point[b]=it,b++}else if(tt.isHemisphereLight){let it=t.get(tt);it.skyColor.copy(tt.color).multiplyScalar(X),it.groundColor.copy(tt.groundColor).multiplyScalar(X),n.hemi[D]=it,D++}}N>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=g;let k=n.hash;(k.sunLength!==y||k.directionalLength!==S||k.pointLength!==b||k.spotLength!==P||k.rectAreaLength!==N||k.hemiLength!==D||k.numSunShadows!==_||k.numDirectionalShadows!==F||k.numPointShadows!==z||k.numSpotShadows!==R||k.numSpotMaps!==M)&&(n.sun.length=y,n.directional.length=S,n.spot.length=P,n.rectArea.length=N,n.point.length=b,n.hemi.length=D,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=z,n.pointShadowMap.length=z,n.pointShadowMatrix.length=z,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+M-H,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=H,k.sunLength=y,k.directionalLength=S,k.pointLength=b,k.spotLength=P,k.rectAreaLength=N,k.hemiLength=D,k.numSunShadows=_,k.numDirectionalShadows=F,k.numPointShadows=z,k.numSpotShadows=R,k.numSpotMaps=M,n.version=ry++)}function l(c,h){let u=0,g=0,y=0,_=0,w=0,S=0,b=h.matrixWorldInverse;for(let P=0,N=c.length;P<N;P++){let D=c[P];if(D.isSunLight){let F=n.sun[u];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(b),u++}else if(D.isDirectionalLight){let F=n.directional[g];F.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(i),F.direction.transformDirection(b),g++}else if(D.isSpotLight){let F=n.spot[_];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),F.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(i),F.direction.transformDirection(b),_++}else if(D.isRectAreaLight){let F=n.rectArea[w];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),r.identity(),o.copy(D.matrixWorld),o.premultiply(b),r.extractRotation(o),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),F.halfWidth.applyMatrix4(r),F.halfHeight.applyMatrix4(r),w++}else if(D.isPointLight){let F=n.point[y];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),y++}else if(D.isHemisphereLight){let F=n.hemi[S];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(b),S++}}}return{setup:a,setupView:l,state:n}}function w0(s){let t=new ly(s),e=[],n=[],i=[];function o(u){h.camera=u,e.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,g)=>u.priority-g.priority||u.id-g.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function cy(s){let t=new WeakMap;function e(i,o=0){let r=t.get(i),a;return r===void 0?(a=new w0(s),t.set(i,[a])):o>=r.length?(a=new w0(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],fy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],T0=new ye,Yr=new L,Bd=new L;function py(s,t,e){let n=new rs,i=new Rt,o=new Rt,r=new Ne,a=new ml,l=new gl,c={},h=e.maxTextureSize,u={[fs]:je,[je]:fs,[oe]:oe},g=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:hy,fragmentShader:dy}),y=g.clone();y.defines.HORIZONTAL_PASS=1;let _=new ve;_.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new V(_,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let b=this.type;this.render=function(z,R,M){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;this.type===_f&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let H=s.getRenderTarget(),k=s.getActiveCubeFace(),W=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Wi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let tt=b!==this.type;tt&&R.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=z.length;G<X;G++){let Z=z[G],O=Z.shadow;if(O===void 0){Kt("WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let it=O.getFrameExtents();i.multiply(it),o.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/it.x),i.x=o.x*it.x,O.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/it.y),i.y=o.y*it.y,O.mapSize.y=o.y));let st=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=st,O.map===null||tt===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ao){if(Z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ln(i.x,i.y,{format:ms,type:_n,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),O.map.texture.name=Z.name+".shadowMap",O.map.depthTexture=new Oi(i.x,i.y,Hn),O.map.depthTexture.name=Z.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze}else Z.isPointLight?(O.map=new Jr(i.x),O.map.depthTexture=new gr(i.x,fi)):(O.map=new ln(i.x,i.y),O.map.depthTexture=new Oi(i.x,i.y,fi)),O.map.depthTexture.name=Z.name+".shadowMap",O.map.depthTexture.format=Si,this.type===Pr?(O.map.depthTexture.compareFunction=st?wd:bd,O.map.depthTexture.minFilter=Ln,O.map.depthTexture.magFilter=Ln):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let ot=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Z.isPointLight!==!0&&O.updateMatrices(Z,M);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Ut=0;Ut<ot;Ut++){let $t=O.getCamera(Ut);if(Z.isPointLight){let dt=O.camera,Tt=O.matrix,kt=Z.distance||dt.far;kt!==dt.far&&(dt.far=kt,dt.updateProjectionMatrix()),Yr.setFromMatrixPosition(Z.matrixWorld),dt.position.copy(Yr),Bd.copy(dt.position),Bd.add(uy[Ut]),dt.up.copy(fy[Ut]),dt.lookAt(Bd),dt.updateMatrixWorld(),Tt.makeTranslation(-Yr.x,-Yr.y,-Yr.z),T0.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(T0,dt.coordinateSystem,dt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(O.map),s.clear());let dt=O.getViewport(Ut);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),Q.viewport(r)}n=O.getFrustum(Ut),D(R,M,$t,Z,K,this.type)}O.isPointLightShadow!==!0&&this.type===Ao&&P(O,M),O.needsUpdate=!1}b=this.type,S.needsUpdate=!1,s.setRenderTarget(H,k,W)};function P(z,R){let M=t.update(w);g.defines.VSM_SAMPLES!==z.blurSamples&&(g.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null?z.mapPass=new ln(i.x,i.y,{format:ms,type:_n}):(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)&&z.mapPass.setSize(z.map.width,z.map.height),g.uniforms.shadow_pass.value=z.map.depthTexture,g.uniforms.resolution.value.set(z.map.width,z.map.height),g.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(R,null,M,g,w,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value.set(z.map.width,z.map.height),y.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(R,null,M,y,w,null)}function N(z,R,M,H){let k=null,W=M.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(W!==void 0)k=W;else if(k=M.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let Q=k.uuid,tt=R.uuid,G=c[Q];G===void 0&&(G={},c[Q]=G);let X=G[tt];X===void 0&&(X=k.clone(),G[tt]=X,R.addEventListener("dispose",F)),k=X}if(k.visible=R.visible,k.wireframe=R.wireframe,H===Ao?k.side=R.shadowSide!==null?R.shadowSide:R.side:k.side=R.shadowSide!==null?R.shadowSide:u[R.side],k.alphaMap=R.alphaMap,k.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,k.map=R.map,k.clipShadows=R.clipShadows,k.clippingPlanes=R.clippingPlanes,k.clipIntersection=R.clipIntersection,k.displacementMap=R.displacementMap,k.displacementScale=R.displacementScale,k.displacementBias=R.displacementBias,k.wireframeLinewidth=R.wireframeLinewidth,k.linewidth=R.linewidth,M.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let Q=s.properties.get(k);Q.light=M}return k}function D(z,R,M,H,k,W){if(z.visible===!1)return;if(z.layers.test(k)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&W===Ao)&&(!z.frustumCulled||z.intersectsFrustum(n))){z.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,z.matrixWorld);let G=t.update(z),X=z.material;if(Array.isArray(X)){let Z=G.groups;for(let O=0,it=Z.length;O<it;O++){let st=Z[O],ot=X[st.materialIndex];if(ot&&ot.visible){let K=N(z,ot,H,W);z.onBeforeShadow(s,z,R,M,G,K,st),s.renderBufferDirect(M,null,G,K,z,st),z.onAfterShadow(s,z,R,M,G,K,st)}}}else if(X.visible){let Z=N(z,X,H,W);z.onBeforeShadow(s,z,R,M,G,Z,null),s.renderBufferDirect(M,null,G,Z,z,null),z.onAfterShadow(s,z,R,M,G,Z,null)}}let tt=z.children;for(let G=0,X=tt.length;G<X;G++)D(tt[G],R,M,H,k,W)}function F(z){z.target.removeEventListener("dispose",F);for(let M in c){let H=c[M],k=z.target.uuid;k in H&&(H[k].dispose(),delete H[k])}}}function my(s,t){function e(){let $=!1,ht=new Ne,_t=null,bt=new Ne(0,0,0,0);return{setMask:function(zt){_t!==zt&&!$&&(s.colorMask(zt,zt,zt,zt),_t=zt)},setLocked:function(zt){$=zt},setClear:function(zt,Lt,te,Et,he){he===!0&&(zt*=Et,Lt*=Et,te*=Et),ht.set(zt,Lt,te,Et),bt.equals(ht)===!1&&(s.clearColor(zt,Lt,te,Et),bt.copy(ht))},reset:function(){$=!1,_t=null,bt.set(-1,0,0,0)}}}function n(){let $=!1,ht=!1,_t=null,bt=null,zt=null;return{setReversed:function(Lt){if(ht!==Lt){let te=t.get("EXT_clip_control");Lt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ht=Lt;let Et=zt;zt=null,this.setClear(Et)}},getReversed:function(){return ht},setTest:function(Lt){Lt?xt(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(Lt){_t!==Lt&&!$&&(s.depthMask(Lt),_t=Lt)},setFunc:function(Lt){if(ht&&(Lt=t0[Lt]),bt!==Lt){switch(Lt){case qa:s.depthFunc(s.NEVER);break;case Ya:s.depthFunc(s.ALWAYS);break;case Za:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case $a:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=Lt}},setLocked:function(Lt){$=Lt},setClear:function(Lt){zt!==Lt&&(zt=Lt,ht&&(Lt=1-Lt),s.clearDepth(Lt))},reset:function(){$=!1,_t=null,bt=null,zt=null,ht=!1}}}function i(){let $=!1,ht=null,_t=null,bt=null,zt=null,Lt=null,te=null,Et=null,he=null;return{setTest:function(Yt){$||(Yt?xt(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(Yt){ht!==Yt&&!$&&(s.stencilMask(Yt),ht=Yt)},setFunc:function(Yt,Dt,ue){(_t!==Yt||bt!==Dt||zt!==ue)&&(s.stencilFunc(Yt,Dt,ue),_t=Yt,bt=Dt,zt=ue)},setOp:function(Yt,Dt,ue){(Lt!==Yt||te!==Dt||Et!==ue)&&(s.stencilOp(Yt,Dt,ue),Lt=Yt,te=Dt,Et=ue)},setLocked:function(Yt){$=Yt},setClear:function(Yt){he!==Yt&&(s.clearStencil(Yt),he=Yt)},reset:function(){$=!1,ht=null,_t=null,bt=null,zt=null,Lt=null,te=null,Et=null,he=null}}}let o=new e,r=new n,a=new i,l={},c=new WeakMap,h={},u={},g={},y=new WeakMap,_=[],w=null,S=!1,b=null,P=null,N=null,D=null,F=null,z=null,R=null,M=new ft(0,0,0),H=0,k=!1,W=null,Q=null,tt=null,G=null,X=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,it=0,st=s.getParameter(s.VERSION);st.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(st)[1]),O=it>=1):st.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),O=it>=2);let ot=null,K={},Ut=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),dt=new Ne().fromArray(Ut),Tt=new Ne().fromArray($t);function kt($,ht,_t,bt){let zt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture($,Lt),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<_t;te++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,zt):s.texImage2D(ht+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,zt);return Lt}let Mt={};Mt[s.TEXTURE_2D]=kt(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),r.setFunc(uo),Ie(!1),In(dd),xt(s.CULL_FACE),ke(Wi);function xt($){h[$]!==!0&&(s.enable($),h[$]=!0)}function re($){h[$]!==!1&&(s.disable($),h[$]=!1)}function Xe($,ht){return $===s.FRAMEBUFFER?g[s.DRAW_FRAMEBUFFER]===ht&&g[s.READ_FRAMEBUFFER]===ht?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ht),g[s.DRAW_FRAMEBUFFER]=ht,g[s.READ_FRAMEBUFFER]=ht,!0):g[$]===ht?!1:(s.bindFramebuffer($,ht),g[$]=ht,!0)}function Zt($){return $===s.FRAMEBUFFER&&($=s.DRAW_FRAMEBUFFER),g[$]||null}function _e($,ht){let _t=_,bt=!1;if($){_t=y.get(ht),_t===void 0&&(_t=[],y.set(ht,_t));let zt=$.textures;if(_t.length!==zt.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,te=zt.length;Lt<te;Lt++)_t[Lt]=s.COLOR_ATTACHMENT0+Lt;_t.length=zt.length,bt=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,bt=!0);bt&&s.drawBuffers(_t)}function Re($){return w!==$?(s.useProgram($),w=$,!0):!1}let ce={[Bs]:s.FUNC_ADD,[vf]:s.FUNC_SUBTRACT,[Sf]:s.FUNC_REVERSE_SUBTRACT};ce[bf]=s.MIN,ce[wf]=s.MAX;let Le={[Tf]:s.ZERO,[Rf]:s.ONE,[Af]:s.SRC_COLOR,[pd]:s.SRC_ALPHA,[Df]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Pf]:s.DST_ALPHA,[Cf]:s.ONE_MINUS_SRC_COLOR,[md]:s.ONE_MINUS_SRC_ALPHA,[Lf]:s.ONE_MINUS_DST_COLOR,[If]:s.ONE_MINUS_DST_ALPHA,[Nf]:s.CONSTANT_COLOR,[Hf]:s.ONE_MINUS_CONSTANT_COLOR,[Bf]:s.CONSTANT_ALPHA,[Uf]:s.ONE_MINUS_CONSTANT_ALPHA};function ke($,ht,_t,bt,zt,Lt,te,Et,he,Yt){if($===Wi){S===!0&&(re(s.BLEND),S=!1);return}if(S===!1&&(xt(s.BLEND),S=!0),$!==Ef){if($!==b||Yt!==k){if((P!==Bs||F!==Bs)&&(s.blendEquation(s.FUNC_ADD),P=Bs,F=Bs),Yt)switch($){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFunc(s.ONE,s.ONE);break;case ud:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",$);break}else switch($){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ud:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",$);break}N=null,D=null,z=null,R=null,M.set(0,0,0),H=0,b=$,k=Yt}return}zt=zt||ht,Lt=Lt||_t,te=te||bt,(ht!==P||zt!==F)&&(s.blendEquationSeparate(ce[ht],ce[zt]),P=ht,F=zt),(_t!==N||bt!==D||Lt!==z||te!==R)&&(s.blendFuncSeparate(Le[_t],Le[bt],Le[Lt],Le[te]),N=_t,D=bt,z=Lt,R=te),(Et.equals(M)===!1||he!==H)&&(s.blendColor(Et.r,Et.g,Et.b,he),M.copy(Et),H=he),b=$,k=!1}function Se($,ht){$.side===oe?re(s.CULL_FACE):xt(s.CULL_FACE);let _t=$.side===je;ht&&(_t=!_t),Ie(_t),$.blending===Ri&&$.transparent===!1?ke(Wi):ke($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);let bt=$.stencilWrite;a.setTest(bt),bt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Mn($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie($){W!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),W=$)}function In($){$!==Mf?(xt(s.CULL_FACE),$!==Q&&($===dd?s.cullFace(s.BACK):$===yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),Q=$}function Ke($){$!==tt&&(O&&s.lineWidth($),tt=$)}function Mn($,ht,_t){$?(xt(s.POLYGON_OFFSET_FILL),(G!==ht||X!==_t)&&(G=ht,X=_t,r.getReversed()&&(ht=-ht,_t=-_t),s.polygonOffset(ht,_t))):re(s.POLYGON_OFFSET_FILL)}function d($){$?xt(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function v($){$===void 0&&($=s.TEXTURE0+Z-1),ot!==$&&(s.activeTexture($),ot=$)}function f($,ht,_t){_t===void 0&&(ot===null?_t=s.TEXTURE0+Z-1:_t=ot);let bt=K[_t];bt===void 0&&(bt={type:void 0,texture:void 0},K[_t]=bt),(bt.type!==$||bt.texture!==ht)&&(ot!==_t&&(s.activeTexture(_t),ot=_t),s.bindTexture($,ht||Mt[$]),bt.type=$,bt.texture=ht)}function E(){let $=K[ot];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function p(){try{s.compressedTexImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function m(){try{s.texSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function T(){try{s.texSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function C(){try{s.compressedTexSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function B(){try{s.compressedTexSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function I(){try{s.texStorage2D(...arguments)}catch($){ee("WebGLState:",$)}}function A(){try{s.texStorage3D(...arguments)}catch($){ee("WebGLState:",$)}}function q(){try{s.texImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function at(){try{s.texImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function lt($){return u[$]!==void 0?u[$]:s.getParameter($)}function yt($,ht){u[$]!==ht&&(s.pixelStorei($,ht),u[$]=ht)}function vt($){dt.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),dt.copy($))}function ct($){Tt.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),Tt.copy($))}function ut($,ht){let _t=c.get(ht);_t===void 0&&(_t=new WeakMap,c.set(ht,_t));let bt=_t.get($);bt===void 0&&(bt=s.getUniformBlockIndex(ht,$.name),s.uniformBlockBinding(ht,bt,bt),_t.set($,bt))}function Ct($,ht,_t){let zt=c.get(ht).get($);l[zt]!==_t&&(s.bindBufferBase(s.UNIFORM_BUFFER,zt,_t),l[zt]=_t)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ot=null,K={},g={},l={},y=new WeakMap,_=[],w=null,S=!1,b=null,P=null,N=null,D=null,F=null,z=null,R=null,M=new ft(0,0,0),H=0,k=!1,W=null,Q=null,tt=null,G=null,X=null,dt.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:re,bindFramebuffer:Xe,getBoundFramebuffer:Zt,drawBuffers:_e,useProgram:Re,setBlending:ke,setMaterial:Se,setFlipSided:Ie,setCullFace:In,setLineWidth:Ke,setPolygonOffset:Mn,setScissorTest:d,activeTexture:v,bindTexture:f,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:p,texImage2D:q,texImage3D:at,pixelStorei:yt,getParameter:lt,updateUBOMapping:ut,uniformBlockBinding:Ct,texStorage2D:I,texStorage3D:A,texSubImage2D:m,texSubImage3D:T,compressedTexSubImage2D:C,compressedTexSubImage3D:B,scissor:vt,viewport:ct,reset:Ot}}function gy(s,t,e,n,i,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,g,y=new WeakMap,_=new Set,w=new FinalizationRegistry(I=>_.delete(I)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,A){return S?new OffscreenCanvas(I,A):hr("canvas")}function P(I,A,q){let at=1,lt=B(I);if((lt.width>q||lt.height>q)&&(at=q/Math.max(lt.width,lt.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let yt=Math.floor(at*lt.width),vt=Math.floor(at*lt.height);g===void 0&&(g=b(yt,vt));let ct=A?b(yt,vt):g;return ct.width=yt,ct.height=vt,ct.getContext("2d").drawImage(I,0,0,yt,vt),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+vt+")."),ct}else return"data"in I&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function N(I){return I.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function D(I){s.generateMipmap(I)}function F(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function z(I,A,q,at,lt,yt=!1){if(I!==null){if(s[I]!==void 0)return s[I];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=A;if(A===s.RED&&(q===s.FLOAT&&(ct=s.R32F),q===s.HALF_FLOAT&&(ct=s.R16F),q===s.UNSIGNED_BYTE&&(ct=s.R8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.R16_EXT),q===s.SHORT&&vt&&(ct=vt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.R8UI),q===s.UNSIGNED_SHORT&&(ct=s.R16UI),q===s.UNSIGNED_INT&&(ct=s.R32UI),q===s.BYTE&&(ct=s.R8I),q===s.SHORT&&(ct=s.R16I),q===s.INT&&(ct=s.R32I)),A===s.RG&&(q===s.FLOAT&&(ct=s.RG32F),q===s.HALF_FLOAT&&(ct=s.RG16F),q===s.UNSIGNED_BYTE&&(ct=s.RG8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RG16_EXT),q===s.SHORT&&vt&&(ct=vt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RG8UI),q===s.UNSIGNED_SHORT&&(ct=s.RG16UI),q===s.UNSIGNED_INT&&(ct=s.RG32UI),q===s.BYTE&&(ct=s.RG8I),q===s.SHORT&&(ct=s.RG16I),q===s.INT&&(ct=s.RG32I)),A===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),q===s.UNSIGNED_INT&&(ct=s.RGB32UI),q===s.BYTE&&(ct=s.RGB8I),q===s.SHORT&&(ct=s.RGB16I),q===s.INT&&(ct=s.RGB32I)),A===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),q===s.UNSIGNED_INT&&(ct=s.RGBA32UI),q===s.BYTE&&(ct=s.RGBA8I),q===s.SHORT&&(ct=s.RGBA16I),q===s.INT&&(ct=s.RGBA32I)),A===s.RGB&&(q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RGB16_EXT),q===s.SHORT&&vt&&(ct=vt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),A===s.RGBA){let ut=yt?cr:xe.getTransfer(lt);q===s.FLOAT&&(ct=s.RGBA32F),q===s.HALF_FLOAT&&(ct=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ct=ut===be?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RGBA16_EXT),q===s.SHORT&&vt&&(ct=vt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function R(I,A){let q;return I?A===null||A===fi||A===ks?q=s.DEPTH24_STENCIL8:A===Hn?q=s.DEPTH32F_STENCIL8:A===Co&&(q=s.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===ks?q=s.DEPTH_COMPONENT24:A===Hn?q=s.DEPTH_COMPONENT32F:A===Co&&(q=s.DEPTH_COMPONENT16),q}function M(I,A){return N(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function H(I){let A=new WeakRef(I);n.get(I).__ref=A,_.add(A),w.register(I,A,A)}function k(I){let A=n.get(I).__ref;A!==void 0&&(_.delete(A),w.unregister(A))}function W(I){tt(I.target)}function Q(I){G(I.target)}function tt(I){I.removeEventListener("dispose",W),k(I),Z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function G(I){I.removeEventListener("dispose",Q),k(I),it(I)}function X(){for(let I of _){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):tt(A))}_.clear(),u.clear()}function Z(I){let A=n.get(I);if(A.__webglInit===void 0)return;let q=I.source,at=y.get(q);if(at){let lt=at[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&O(I),Object.keys(at).length===0&&y.delete(q)}n.remove(I)}function O(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let q=I.source,at=y.get(q);delete at[A.__cacheKey],r.memory.textures--}function it(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&tt(q),I.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let yt=0;yt<A.__webglFramebuffer[lt].length;yt++)s.deleteFramebuffer(A.__webglFramebuffer[lt][yt]);else s.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)s.deleteFramebuffer(A.__webglFramebuffer[lt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let at=I.textures;for(let lt=0,yt=at.length;lt<yt;lt++){let vt=n.get(at[lt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(at[lt])}n.remove(I)}let st=0;function ot(){st=0}function K(){return st}function Ut(I){st=I}function $t(){let I=st;return I>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),st+=1,I}function dt(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Tt(I,A){let q=n.get(I);if(I.isVideoTexture&&T(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let at=I.image;if(at===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+A)}function kt(I,A){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ke(q,I,A);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+A)}function Mt(I,A){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ke(q,I,A);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+A)}function xt(I,A){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Se(q,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+A)}let re={[Ls]:s.REPEAT,[jn]:s.CLAMP_TO_EDGE,[ja]:s.MIRRORED_REPEAT},Xe={[Ze]:s.NEAREST,[Al]:s.NEAREST_MIPMAP_NEAREST,[xd]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[Of]:s.LINEAR_MIPMAP_NEAREST,[Fs]:s.LINEAR_MIPMAP_LINEAR},Zt={[Xf]:s.NEVER,[Td]:s.ALWAYS,[qf]:s.LESS,[bd]:s.LEQUAL,[Yf]:s.EQUAL,[wd]:s.GEQUAL,[Zf]:s.GREATER,[Jf]:s.NOTEQUAL};function _e(I,A){let q=A.magFilter,at=A.minFilter;if(A.type===Hn&&A.format!==Si&&A.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((q!==Ze||at!==Ze&&at!==Al)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ze,at=at!==Ze&&at!==Ln&&A.mipmaps.length>0?Al:Ze),s.texParameteri(I,s.TEXTURE_WRAP_S,re[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,re[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,re[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Xe[q]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Xe[at]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ze||A.minFilter!==xd&&A.minFilter!==Fs||A.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Re(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",W),H(A));let at=A.source,lt=y.get(at);lt===void 0&&(lt={},y.set(at,lt));let yt=dt(A);if(yt!==I.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,q=!0),lt[yt].usedTimes++;let vt=lt[I.__cacheKey];vt!==void 0&&(lt[I.__cacheKey].usedTimes--,vt.usedTimes===0&&O(A)),I.__cacheKey=yt,I.__webglTexture=lt[yt].texture}return q}function ce(I,A,q){return Math.floor(Math.floor(I/q)/A)}function Le(I,A,q,at){let yt=I.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,q,at,A.data);else{yt.sort((Ot,$)=>Ot.start-$.start);let vt=0;for(let Ot=1;Ot<yt.length;Ot++){let $=yt[vt],ht=yt[Ot],_t=$.start+$.count,bt=ce(ht.start,A.width,4),zt=ce($.start,A.width,4);ht.start<=_t+1&&bt===zt&&ce(ht.start+ht.count-1,A.width,4)===bt?$.count=Math.max($.count,ht.start+ht.count-$.start):(++vt,yt[vt]=ht)}yt.length=vt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ot=0,$=yt.length;Ot<$;Ot++){let ht=yt[Ot],_t=Math.floor(ht.start/4),bt=Math.ceil(ht.count/4),zt=_t%A.width,Lt=Math.floor(_t/A.width),te=bt,Et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,zt,Lt,te,Et,q,at,A.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function ke(I,A,q){let at=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=s.TEXTURE_3D);let lt=Re(I,A),yt=A.source;e.bindTexture(at,I.__webglTexture,s.TEXTURE0+q);let vt=n.get(yt);if(yt.version!==vt.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Et=xe.getPrimaries(xe.workingColorSpace),he=A.colorSpace===qi?null:xe.getPrimaries(A.colorSpace),Yt=A.colorSpace===qi||Et===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ut=P(A.image,!1,i.maxTextureSize);ut=C(A,ut);let Ct=o.convert(A.format,A.colorSpace),Ot=o.convert(A.type),$=z(A.internalFormat,Ct,Ot,A.normalized,A.colorSpace,A.isVideoTexture);_e(at,A);let ht,_t=A.mipmaps,bt=A.isVideoTexture!==!0,zt=vt.__version===void 0||lt===!0,Lt=yt.dataReady,te=M(A,ut);if(A.isDepthTexture)$=R(A.format===Ci,A.type),zt&&(bt?e.texStorage2D(s.TEXTURE_2D,1,$,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,$,ut.width,ut.height,0,Ct,Ot,null));else if(A.isDataTexture)if(_t.length>0){bt&&zt&&e.texStorage2D(s.TEXTURE_2D,te,$,_t[0].width,_t[0].height);for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],bt?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,Ot,ht.data):e.texImage2D(s.TEXTURE_2D,Et,$,ht.width,ht.height,0,Ct,Ot,ht.data);A.generateMipmaps=!1}else bt?(zt&&e.texStorage2D(s.TEXTURE_2D,te,$,ut.width,ut.height),Lt&&Le(A,ut,Ct,Ot)):e.texImage2D(s.TEXTURE_2D,0,$,ut.width,ut.height,0,Ct,Ot,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,$,_t[0].width,_t[0].height,ut.depth);for(let Et=0,he=_t.length;Et<he;Et++)if(ht=_t[Et],A.format!==pi)if(Ct!==null)if(bt){if(Lt)if(A.layerUpdates.size>0){let Yt=Nd(ht.width,ht.height,A.format,A.type);for(let Dt of A.layerUpdates){let ue=ht.data.subarray(Dt*Yt/ht.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,Dt,ht.width,ht.height,1,Ct,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,ut.depth,Ct,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,$,ht.width,ht.height,ut.depth,0,ht.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,ut.depth,Ct,Ot,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,$,ht.width,ht.height,ut.depth,0,Ct,Ot,ht.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{bt&&zt&&e.texStorage2D(s.TEXTURE_2D,te,$,_t[0].width,_t[0].height);for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],A.format!==pi?Ct!==null?bt?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,$,ht.width,ht.height,0,ht.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,Ot,ht.data):e.texImage2D(s.TEXTURE_2D,Et,$,ht.width,ht.height,0,Ct,Ot,ht.data)}else if(A.isDataArrayTexture)if(bt){if(zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,$,ut.width,ut.height,ut.depth),Lt)if(A.layerUpdates.size>0){let Et=Nd(ut.width,ut.height,A.format,A.type);for(let he of A.layerUpdates){let Yt=ut.data.subarray(he*Et/ut.data.BYTES_PER_ELEMENT,(he+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ut.width,ut.height,1,Ct,Ot,Yt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Ot,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,ut.width,ut.height,ut.depth,0,Ct,Ot,ut.data);else if(A.isData3DTexture)bt?(zt&&e.texStorage3D(s.TEXTURE_3D,te,$,ut.width,ut.height,ut.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Ot,ut.data)):e.texImage3D(s.TEXTURE_3D,0,$,ut.width,ut.height,ut.depth,0,Ct,Ot,ut.data);else if(A.isFramebufferTexture){if(zt)if(bt)e.texStorage2D(s.TEXTURE_2D,te,$,ut.width,ut.height);else{let Et=ut.width,he=ut.height;for(let Yt=0;Yt<te;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,$,Et,he,0,Ct,Ot,null),Et>>=1,he>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Et=s.canvas;if(Et.getAttribute("content")!=="drawable"&&Et.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Et){Et.appendChild(ut),u.add(A),Et.onpaint=ue=>{let en=ue.changedElements;for(let ri of u)en.includes(ri.image)&&(ri.needsUpdate=!0)},Et.requestPaint();return}let he;try{he=Et.getElementImageDefaultSize(ut)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;Et.requestPaint();return}let Yt=Math.ceil(he.width),Dt=Math.ceil(he.height);if(Yt===0||Dt===0)return;(zt||I.__width!==Yt||I.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Yt,I.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ut,{width:Yt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&zt){let Et=B(_t[0]);e.texStorage2D(s.TEXTURE_2D,te,$,Et.width,Et.height)}for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],bt?Lt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ct,Ot,ht):e.texImage2D(s.TEXTURE_2D,Et,$,Ct,Ot,ht);A.generateMipmaps=!1}else if(bt){if(zt){let Et=B(ut);e.texStorage2D(s.TEXTURE_2D,te,$,Et.width,Et.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Ot,ut)}else e.texImage2D(s.TEXTURE_2D,0,$,Ct,Ot,ut);N(A)&&A.mipmapsAutoUpdate===!0&&D(at),vt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Se(I,A,q){if(A.image.length!==6)return;let at=Re(I,A),lt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+q);let yt=n.get(lt);if(lt.version!==yt.__version||at===!0){e.activeTexture(s.TEXTURE0+q);let vt=xe.getPrimaries(xe.workingColorSpace),ct=A.colorSpace===qi?null:xe.getPrimaries(A.colorSpace),ut=A.colorSpace===qi||vt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Ot=A.image[0]&&A.image[0].isDataTexture,$=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!Ot?$[Dt]=P(A.image[Dt],!0,i.maxCubemapSize):$[Dt]=Ot?A.image[Dt].image:A.image[Dt],$[Dt]=C(A,$[Dt]);let ht=$[0],_t=o.convert(A.format,A.colorSpace),bt=o.convert(A.type),zt=z(A.internalFormat,_t,bt,A.normalized,A.colorSpace),Lt=A.isVideoTexture!==!0,te=yt.__version===void 0||at===!0,Et=lt.dataReady,he=M(A,ht);_e(s.TEXTURE_CUBE_MAP,A);let Yt;if(A.isDepthTexture){if(zt=R(A.format===Ci,A.type),te)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,zt,ht.width,ht.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,zt,ht.width,ht.height,0,_t,bt,null)}else if(Ct){Lt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,zt,ht.width,ht.height);for(let Dt=0;Dt<6;Dt++){Yt=$[Dt].mipmaps;for(let ue=0;ue<Yt.length;ue++){let en=Yt[ue];A.format!==pi?_t!==null?Lt?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,en.width,en.height,_t,en.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,zt,en.width,en.height,0,en.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,en.width,en.height,_t,bt,en.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,zt,en.width,en.height,0,_t,bt,en.data)}}}else{if(Yt=A.mipmaps,Lt&&te){Yt.length>0&&he++;let Dt=B($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,zt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Ot){Lt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,$[Dt].width,$[Dt].height,_t,bt,$[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,zt,$[Dt].width,$[Dt].height,0,_t,bt,$[Dt].data);for(let ue=0;ue<Yt.length;ue++){let ri=Yt[ue].image[Dt].image;Lt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,ri.width,ri.height,_t,bt,ri.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,zt,ri.width,ri.height,0,_t,bt,ri.data)}}else{Lt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t,bt,$[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,zt,_t,bt,$[Dt]);for(let ue=0;ue<Yt.length;ue++){let en=Yt[ue];Lt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,_t,bt,en.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,zt,_t,bt,en.image[Dt])}}}N(A)&&A.mipmapsAutoUpdate===!0&&D(s.TEXTURE_CUBE_MAP),yt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ie(I,A,q,at,lt,yt){let vt=o.convert(q.format,q.colorSpace),ct=o.convert(q.type),ut=z(q.internalFormat,vt,ct,q.normalized,q.colorSpace),Ct=n.get(A),Ot=n.get(q);if(Ot.__renderTarget=A,!Ct.__hasExternalTextures){let $=Math.max(1,A.width>>yt),ht=Math.max(1,A.height>>yt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,ut,$,ht,A.depth,0,vt,ct,null):e.texImage2D(lt,yt,ut,$,ht,0,vt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,lt,Ot.__webglTexture,0,p(A)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,lt,Ot.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function In(I,A,q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let at=A.depthTexture,lt=at&&at.isDepthTexture?at.type:null,yt=R(A.stencilBuffer,lt),vt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;m(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,p(A),yt,A.width,A.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,p(A),yt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,yt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,I)}else{let at=A.textures;for(let lt=0;lt<at.length;lt++){let yt=at[lt],vt=o.convert(yt.format,yt.colorSpace),ct=o.convert(yt.type),ut=z(yt.internalFormat,vt,ct,yt.normalized,yt.colorSpace);m(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,p(A),ut,A.width,A.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,p(A),ut,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ut,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ke(I,A,q){let at=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(A.depthTexture);lt.__renderTarget=A;let yt=at?A.depthTexture.image[0]:A.depthTexture.image;(!lt.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),at?xt(A.depthTexture,0):Tt(A.depthTexture,0);let vt=lt.__webglTexture,ct=p(A),ut=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Ct=A.depthTexture.format===Ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Si)m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,vt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,vt,0);else if(A.depthTexture.format===Ci)m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,vt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(I){let A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){let lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",lt)};at.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=at}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)Ke(A.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?Ke(A.__webglFramebuffer[0],I,0):Ke(A.__webglFramebuffer,I,0);else if(q){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=s.createRenderbuffer(),In(A.__webglDepthbuffer[at],I,!1);else{let lt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),In(A.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function d(I,A,q){let at=n.get(I);A!==void 0&&Ie(at.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Mn(I)}function v(I){let A=I.texture,q=n.get(I),at=n.get(A);I.addEventListener("dispose",Q),H(I);let lt=I.textures,yt=I.isWebGLCubeRenderTarget===!0,vt=lt.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=A.version,r.memory.textures++),yt){q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps.length>0){q.__webglFramebuffer[ct]=[];for(let ut=0;ut<A.mipmaps.length;ut++)q.__webglFramebuffer[ct][ut]=s.createFramebuffer()}else q.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)q.__webglFramebuffer[ct]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(vt)for(let ct=0,ut=lt.length;ct<ut;ct++){let Ct=n.get(lt[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),r.memory.textures++)}if(I.samples>0&&m(I)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ct=0;ct<lt.length;ct++){let ut=lt[ct];q.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let Ct=o.convert(ut.format,ut.colorSpace),Ot=o.convert(ut.type),$=z(ut.internalFormat,Ct,Ot,ut.normalized,ut.colorSpace,I.isXRRenderTarget===!0),ht=p(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,$,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,q.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),In(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),_e(s.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)Ie(q.__webglFramebuffer[ct][ut],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else Ie(q.__webglFramebuffer[ct],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);N(A)?D(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let ct=0,ut=lt.length;ct<ut;ct++){let Ct=lt[ct],Ot=n.get(Ct),$=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,Ot.__webglTexture),_e($,Ct),Ie(q.__webglFramebuffer,I,Ct,s.COLOR_ATTACHMENT0+ct,$,0),N(Ct)&&D($)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,at.__webglTexture),_e(ct,A),A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)Ie(q.__webglFramebuffer[ut],I,A,s.COLOR_ATTACHMENT0,ct,ut);else Ie(q.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,ct,0);N(A)?D(ct):A.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Mn(I)}function f(I){let A=I.textures;for(let q=0,at=A.length;q<at;q++){let lt=A[q];if(N(lt)&&lt.mipmapsAutoUpdate===!0){let yt=F(I),vt=n.get(lt).__webglTexture;e.bindTexture(yt,vt),D(yt),e.unbindTexture()}}}let E=[];function x(I){if(I.samples>0){if(m(I)===!1){let A=I.textures,q=I.width,at=I.height,lt=s.COLOR_BUFFER_BIT,yt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(I),ct=A.length>1;if(ct)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ot=n.get(A[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,q,at,0,0,q,at,lt,s.NEAREST),l===!0&&(E.length=0,E.push(s.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&E.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,E))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ot=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function p(I){return Math.min(i.maxSamples,I.samples)}function m(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function T(I){let A=r.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function C(I,A){let q=I.colorSpace,at=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==lr&&q!==qi&&(xe.getTransfer(q)===be?(at!==pi||lt!==Fn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",q)),A}function B(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=ot,this.getTextureUnits=K,this.setTextureUnits=Ut,this.setTexture2D=Tt,this.setTexture2DArray=kt,this.setTexture3D=Mt,this.setTextureCube=xt,this.rebindTextures=d,this.setupRenderTarget=v,this.updateRenderTargetMipmap=f,this.updateMultisampleRenderTarget=x,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=m,this.dispose=X}function xy(s,t){function e(n,i=qi){let o,r=xe.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return s.BYTE;if(n===yd)return s.SHORT;if(n===Co)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===fi)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===vd)return s.ALPHA;if(n===Sd)return s.RGB;if(n===pi)return s.RGBA;if(n===Si)return s.DEPTH_COMPONENT;if(n===Ci)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===Ll)return s.RED_INTEGER;if(n===ms)return s.RG;if(n===Dl)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===kr||n===Or||n===Gr||n===Vr)if(r===be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===kr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===kr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Bl||n===Ul||n===Fl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Hl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Ol||n===Gl||n===Vl||n===Wl||n===Wr||n===Xl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===kl||n===Ol)return r===be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Gl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return o.COMPRESSED_R11_EAC;if(n===Wl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return o.COMPRESSED_RG11_EAC;if(n===Xl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===oc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ql)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===lc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===rc)return r===be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Xr||n===dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===cc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:My,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new V(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends bi{constructor(t,e){super();let n=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,g=null,y=null,_=null,w=typeof XRWebGLBinding<"u",S=new Xd,b={},P=e.getContextAttributes(),N=null,D=null,F=[],z=[],R=new Rt,M=null,H=null,k=new Rn;k.viewport=new Ne;let W=new Rn;W.viewport=new Ne;let Q=[k,W],tt=new Rl,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new xo,F[dt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new xo,F[dt]=Tt),Tt.getGripSpace()},this.getHand=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new xo,F[dt]=Tt),Tt.getHandSpace()};function Z(dt){let Tt=z.indexOf(dt.inputSource);if(Tt===-1)return;let kt=F[Tt];kt!==void 0&&(kt.update(dt.inputSource,dt.frame,c||r),kt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function O(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",it);for(let dt=0;dt<F.length;dt++){let Tt=z[dt];Tt!==null&&(z[dt]=null,F[dt].disconnect(Tt))}G=null,X=null,S.reset();for(let dt in b)delete b[dt];if(t.setRenderTarget(N),y=null,g=null,u=null,i=null,D=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(R.width,R.height,!1),H!==null){let dt=H.camera;dt.fov=H.fov,dt.zoom=H.zoom,dt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){o=dt,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){a=dt,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(dt){c=dt},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(dt){if(i=dt,i!==null){if(N=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",it),P.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(R),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Mt=null,xt=null;P.depth&&(xt=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=P.stencil?Ci:Si,Mt=P.stencil?ks:fi);let re={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};u=this.getBinding(),g=u.createProjectionLayer(re),i.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),D=new ln(g.textureWidth,g.textureHeight,{format:pi,type:Fn,depthTexture:new Oi(g.textureWidth,g.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let kt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(i,e,kt),i.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new ln(y.framebufferWidth,y.framebufferHeight,{format:pi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function it(dt){for(let Tt=0;Tt<dt.removed.length;Tt++){let kt=dt.removed[Tt],Mt=z.indexOf(kt);Mt>=0&&(z[Mt]=null,F[Mt].disconnect(kt))}for(let Tt=0;Tt<dt.added.length;Tt++){let kt=dt.added[Tt],Mt=z.indexOf(kt);if(Mt===-1){for(let re=0;re<F.length;re++)if(re>=z.length){z.push(kt),Mt=re;break}else if(z[re]===null){z[re]=kt,Mt=re;break}if(Mt===-1)break}let xt=F[Mt];xt&&xt.connect(kt)}}function st(dt,Tt){Tt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(Tt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(i===null)return;let Tt=dt.near,kt=dt.far;S.texture!==null&&(S.depthNear>0&&(Tt=S.depthNear),S.depthFar>0&&(kt=S.depthFar)),tt.near=W.near=k.near=Tt,tt.far=W.far=k.far=kt,(G!==tt.near||X!==tt.far)&&(i.updateRenderState({depthNear:tt.near,depthFar:tt.far}),G=tt.near,X=tt.far),tt.layers.mask=dt.layers.mask|6,k.layers.mask=tt.layers.mask&-5,W.layers.mask=tt.layers.mask&-3;let Mt=dt.parent,xt=tt.cameras;st(tt,Mt);for(let re=0;re<xt.length;re++)st(xt[re],Mt);tt.projectionMatrix.copy(k.projectionMatrix),tt.projectionMatrixInverse.copy(k.projectionMatrixInverse),H===null&&dt.isPerspectiveCamera&&(H={camera:dt,fov:dt.fov,zoom:dt.zoom}),ot(dt,tt,Mt)};function ot(dt,Tt,kt){kt===null?dt.matrix.copy(Tt.matrixWorld):(dt.matrix.copy(kt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Tt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Tt.projectionMatrix),dt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=mo*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(g===null&&y===null))return l},this.setFoveation=function(dt){l=dt,g!==null&&(g.fixedFoveation=dt),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=dt)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(tt)},this.getCameraTexture=function(dt){return b[dt]};let K=null;function Ut(dt,Tt){if(h=Tt.getViewerPose(c||r),_=Tt,h!==null){let kt=h.views;y!==null&&(t.setRenderTargetFramebuffer(D,y.framebuffer),t.setRenderTarget(D));let Mt=!1;kt.length!==tt.cameras.length&&(tt.cameras.length=0,Mt=!0);for(let Zt=0;Zt<kt.length;Zt++){let _e=kt[Zt],Re=null;if(y!==null)Re=y.getViewport(_e);else{let Le=u.getViewSubImage(g,_e);Re=Le.viewport,Zt===0&&(t.setRenderTargetTextures(D,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(D))}let ce=Q[Zt];ce===void 0&&(ce=new Rn,ce.layers.enable(Zt),ce.viewport=new Ne,Q[Zt]=ce),ce.matrix.fromArray(_e.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(_e.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Re.x,Re.y,Re.width,Re.height),Zt===0&&(tt.matrix.copy(ce.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Mt===!0&&tt.cameras.push(ce)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let Zt=u.getDepthInformation(kt[0]);Zt&&Zt.isValid&&Zt.texture&&S.init(Zt,i.renderState)}if(xt&&xt.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let Zt=0;Zt<kt.length;Zt++){let _e=kt[Zt].camera;if(_e){let Re=b[_e];Re||(Re=new xr,b[_e]=Re);let ce=u.getCameraImage(_e);Re.sourceTexture=ce}}}}for(let kt=0;kt<F.length;kt++){let Mt=z[kt],xt=F[kt];Mt!==null&&xt!==void 0&&xt.update(Mt,Tt,c||r)}K&&K(dt,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),_=null}let $t=new R0;$t.setAnimationLoop(Ut),this.setAnimationLoop=function(dt){K=dt},this.dispose=function(){}}},_y=new ye,B0=new le;B0.set(-1,0,0,0,1,0,0,0,1);function Ey(s,t){function e(S,b){S.matrixAutoUpdate===!0&&S.updateMatrix(),b.value.copy(S.matrix)}function n(S,b){b.color.getRGB(S.fogColor.value,zd(s)),b.isFog?(S.fogNear.value=b.near,S.fogFar.value=b.far):b.isFogExp2&&(S.fogDensity.value=b.density)}function i(S,b,P,N,D){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?o(S,b):b.isMeshLambertMaterial?(o(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(o(S,b),u(S,b)):b.isMeshPhongMaterial?(o(S,b),h(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(o(S,b),g(S,b),b.isMeshPhysicalMaterial&&y(S,b,D)):b.isMeshMatcapMaterial?(o(S,b),_(S,b)):b.isMeshDepthMaterial?o(S,b):b.isMeshDistanceMaterial?(o(S,b),w(S,b)):b.isMeshNormalMaterial?o(S,b):b.isLineBasicMaterial?(r(S,b),b.isLineDashedMaterial&&a(S,b)):b.isPointsMaterial?l(S,b,P,N):b.isSpriteMaterial?c(S,b):b.isShadowMaterial?(S.color.value.copy(b.color),S.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function o(S,b){S.opacity.value=b.opacity,b.color&&S.diffuse.value.copy(b.color),b.emissive&&S.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(S.map.value=b.map,e(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.bumpMap&&(S.bumpMap.value=b.bumpMap,e(b.bumpMap,S.bumpMapTransform),S.bumpScale.value=b.bumpScale,b.side===je&&(S.bumpScale.value*=-1)),b.normalMap&&(S.normalMap.value=b.normalMap,e(b.normalMap,S.normalMapTransform),S.normalScale.value.copy(b.normalScale),b.side===je&&S.normalScale.value.negate()),b.displacementMap&&(S.displacementMap.value=b.displacementMap,e(b.displacementMap,S.displacementMapTransform),S.displacementScale.value=b.displacementScale,S.displacementBias.value=b.displacementBias),b.emissiveMap&&(S.emissiveMap.value=b.emissiveMap,e(b.emissiveMap,S.emissiveMapTransform)),b.specularMap&&(S.specularMap.value=b.specularMap,e(b.specularMap,S.specularMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest);let P=t.get(b),N=P.envMap,D=P.envMapRotation;N&&(S.envMap.value=N,S.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(D)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(B0),S.reflectivity.value=b.reflectivity,S.ior.value=b.ior,S.refractionRatio.value=b.refractionRatio),b.lightMap&&(S.lightMap.value=b.lightMap,S.lightMapIntensity.value=b.lightMapIntensity,e(b.lightMap,S.lightMapTransform)),b.aoMap&&(S.aoMap.value=b.aoMap,S.aoMapIntensity.value=b.aoMapIntensity,e(b.aoMap,S.aoMapTransform))}function r(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,b.map&&(S.map.value=b.map,e(b.map,S.mapTransform))}function a(S,b){S.dashSize.value=b.dashSize,S.totalSize.value=b.dashSize+b.gapSize,S.scale.value=b.scale}function l(S,b,P,N){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.size.value=b.size*P,S.scale.value=N*.5,b.map&&(S.map.value=b.map,e(b.map,S.uvTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function c(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.rotation.value=b.rotation,b.map&&(S.map.value=b.map,e(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function h(S,b){S.specular.value.copy(b.specular),S.shininess.value=Math.max(b.shininess,1e-4)}function u(S,b){b.gradientMap&&(S.gradientMap.value=b.gradientMap)}function g(S,b){S.metalness.value=b.metalness,b.metalnessMap&&(S.metalnessMap.value=b.metalnessMap,e(b.metalnessMap,S.metalnessMapTransform)),S.roughness.value=b.roughness,b.roughnessMap&&(S.roughnessMap.value=b.roughnessMap,e(b.roughnessMap,S.roughnessMapTransform)),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)}function y(S,b,P){S.ior.value=b.ior,b.diffuseRoughness>0&&(S.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=b.diffuseRoughnessMap,e(b.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),b.sheen>0&&(S.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),S.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(S.sheenColorMap.value=b.sheenColorMap,e(b.sheenColorMap,S.sheenColorMapTransform)),b.sheenRoughnessMap&&(S.sheenRoughnessMap.value=b.sheenRoughnessMap,e(b.sheenRoughnessMap,S.sheenRoughnessMapTransform))),b.clearcoat>0&&(S.clearcoat.value=b.clearcoat,S.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(S.clearcoatMap.value=b.clearcoatMap,e(b.clearcoatMap,S.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,e(b.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(S.clearcoatNormalMap.value=b.clearcoatNormalMap,e(b.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===je&&S.clearcoatNormalScale.value.negate())),b.dispersion>0&&(S.dispersion.value=b.dispersion),b.retroreflectivity>0&&(S.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(S.iridescence.value=b.iridescence,S.iridescenceIOR.value=b.iridescenceIOR,S.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(S.iridescenceMap.value=b.iridescenceMap,e(b.iridescenceMap,S.iridescenceMapTransform)),b.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=b.iridescenceThicknessMap,e(b.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),b.transmission>0&&(S.transmission.value=b.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),b.transmissionMap&&(S.transmissionMap.value=b.transmissionMap,e(b.transmissionMap,S.transmissionMapTransform)),S.thickness.value=b.thickness,b.thicknessMap&&(S.thicknessMap.value=b.thicknessMap,e(b.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=b.attenuationDistance,S.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(S.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(S.anisotropyMap.value=b.anisotropyMap,e(b.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=b.specularIntensity,S.specularColor.value.copy(b.specularColor),b.specularColorMap&&(S.specularColorMap.value=b.specularColorMap,e(b.specularColorMap,S.specularColorMapTransform)),b.specularIntensityMap&&(S.specularIntensityMap.value=b.specularIntensityMap,e(b.specularIntensityMap,S.specularIntensityMapTransform))}function _(S,b){b.matcap&&(S.matcap.value=b.matcap)}function w(S,b){let P=t.get(b).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vy(s,t,e,n){let i={},o={};function r(P,N){let D=N.program;n.uniformBlockBinding(P,D,i[P.id])}function a(P,N){let D=i[P.id];D===void 0&&(_(P),D=l(P),i[P.id]=D,P.addEventListener("dispose",S));let F=N.program;n.updateUBOMapping(P,F);let z=t.render.frame;o[P.id]!==z&&(c(P),o[P.id]=z)}function l(P){let N=s.createBuffer(),D=P.__size,F=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,D,F),s.bindBuffer(s.UNIFORM_BUFFER,null),N}function c(P){let N=i[P.id],D=P.uniforms,F=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let z=0,R=D.length;z<R;z++){let M=D[z];if(Array.isArray(M))for(let H=0,k=M.length;H<k;H++)h(M[H],z,H,F);else h(M,z,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(P,N,D,F){if(g(P,N,D,F)===!0){let z=P.__offset,R=P.value;if(Array.isArray(R)){let M=0;for(let H=0;H<R.length;H++){let k=R[H],W=w(k,!0);u(k,P.__data,M),M+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else u(R,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}function u(P,N,D){typeof P=="number"||typeof P=="boolean"?N[D]=P:P.isMatrix3?(N[D]=P.elements[0],N[D+1]=P.elements[1],N[D+2]=P.elements[2],N[D+3]=0,N[D+4]=P.elements[3],N[D+5]=P.elements[4],N[D+6]=P.elements[5],N[D+7]=0,N[D+8]=P.elements[6],N[D+9]=P.elements[7],N[D+10]=P.elements[8],N[D+11]=0):ArrayBuffer.isView(P)?N.set(P.subarray(0,N.length-D),D):P.toArray(N,D)}function g(P,N,D,F){let z=P.value,R=N+"_"+D;if(Array.isArray(z)){F[R]===void 0&&(F[R]=[]);let M=F[R],H=!1;for(let k=0;k<z.length;k++)y(z[k],M,k)===!0&&(H=!0);return H}return y(z,F,R)}function y(P,N,D){if(N[D]===void 0)return typeof P=="number"||typeof P=="boolean"?N[D]=P:ArrayBuffer.isView(P)?N[D]=P.slice():N[D]=P.clone(),!0;{let F=N[D];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return N[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(F.equals(P)===!1)return F.copy(P),!0}}return!1}function _(P){let N=P.uniforms,D=0,F=16;for(let R=0,M=N.length;R<M;R++){let H=Array.isArray(N[R])?N[R]:[N[R]];for(let k=0,W=H.length;k<W;k++){let Q=H[k],tt=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(N[R])||Array.isArray(Q.value),X=D;for(let O=0,it=tt.length;O<it;O++){let st=tt[O],ot=w(st,G),K=D%F,Ut=K%ot.boundary,$t=K+Ut;D+=Ut,$t!==0&&F-$t<ot.storage&&(D+=F-$t),O===0&&(X=D),D+=ot.storage}let Z=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new Z((D-X)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=X}}let z=D%F;return z>0&&(D+=F-z),P.__size=D,P.__cache={},this}function w(P,N){let D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",P),N===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function S(P){let N=P.target;N.removeEventListener("dispose",S),s.deleteBuffer(i[N.id]),delete i[N.id],delete o[N.id]}function b(){for(let P in i)s.deleteBuffer(i[P]);i={},o={}}return{bind:r,update:a,dispose:b}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function by(){return Pi===null&&(Pi=new pr(Sy,16,16,ms,_n),Pi.name="DFG_LUT",Pi.minFilter=Ln,Pi.magFilter=Ln,Pi.wrapS=jn,Pi.wrapT=jn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var gc=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Fn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let w=y,S=new Set([Nl,Dl,Ll]),b=new Set([Fn,fi,Co,ks,Pl,Il]),P=new Uint32Array(4),N=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,z=null,R=[],M=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,W=!1,Q=null,tt=null,G=null,X=null;this._outputColorSpace=qe;let Z=0,O=0,it=null,st=-1,ot=null,K=new Ne,Ut=new Ne,$t=null,dt=new ft(0),Tt=0,kt=e.width,Mt=e.height,xt=1,re=null,Xe=null,Zt=new Ne(0,0,kt,Mt),_e=new Ne(0,0,kt,Mt),Re=!1,ce=new rs,Le=new sl,ke=!1,Se=!1,Ie=new ye,In=new L,Ke=new Ne,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},d=!1;function v(){return it===null?xt:1}let f=n;function E(U,j){return e.getContext(U,j)}let x,p,m,T,C,B,I,A,q,at,lt,yt,vt,ct,ut,Ct,Ot,$,ht,_t,bt,zt,Lt;try{let U={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),f===null){let j="webgl2";if(f=E(j,U),f===null)throw E(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(U){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+U.message),U}function te(){x=new N1(f),x.init(),bt=new xy(f,x),p=new b1(f,x,t,bt),m=new my(f,x),p.reversedDepthBuffer&&g&&m.buffers.depth.setReversed(!0),tt=f.createFramebuffer(),G=f.createFramebuffer(),X=f.createFramebuffer(),T=new U1(f),C=new ey,B=new gy(f,x,m,C,p,bt,T),I=new D1(k),A=new Bm(f),zt=new v1(f,A),q=new H1(f,A,T,zt),at=new k1(f,q,A,zt,T),$=new F1(f,p,B),ut=new w1(C),lt=new ty(k,I,x,p,zt,ut),yt=new Ey(k,C),vt=new iy,ct=new cy(x),Ot=new E1(k,I,m,at,_,l),Ct=new py(k,at,p),Lt=new vy(f,T,p,m),ht=new S1(f,x,T),_t=new B1(f,x,T),T.programs=lt.programs,k.capabilities=p,k.extensions=x,k.properties=C,k.renderLists=vt,k.shadowMap=Ct,k.state=m,k.info=T}w!==Fn&&(H=new G1(w,e.width,e.height,a,i,o));let Et=new qd(k,f);this.xr=Et,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let U=x.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=x.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(U){U===void 0||U===xt||(xt=U,this.setSize(kt,Mt,!1))},this.getSize=function(U){return U.set(kt,Mt)},this.setSize=function(U,j,rt=!0){if(Et.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=U,Mt=j,e.width=Math.floor(U*xt),e.height=Math.floor(j*xt),rt===!0&&(e.style.width=U+"px",e.style.height=j+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,U,j)},this.getDrawingBufferSize=function(U){return U.set(kt*xt,Mt*xt).floor()},this.setDrawingBufferSize=function(U,j,rt){kt=U,Mt=j,xt=rt,e.width=Math.floor(U*rt),e.height=Math.floor(j*rt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,U,j)},this.setEffects=function(U){if(w===Fn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let j=0;j<U.length;j++)if(U[j].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(K)},this.getViewport=function(U){return U.copy(Zt)},this.setViewport=function(U,j,rt,et){U.isVector4?Zt.set(U.x,U.y,U.z,U.w):Zt.set(U,j,rt,et),m.viewport(K.copy(Zt).multiplyScalar(v()).round())},this.getScissor=function(U){return U.copy(_e)},this.setScissor=function(U,j,rt,et){U.isVector4?_e.set(U.x,U.y,U.z,U.w):_e.set(U,j,rt,et),m.scissor(Ut.copy(_e).multiplyScalar(v()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){m.setScissorTest(Re=U)},this.setOpaqueSort=function(U){re=U},this.setTransparentSort=function(U){Xe=U},this.getClearColor=function(U){return U.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(U=!0,j=!0,rt=!0){let et=0;if(U){let nt=!1;if(it!==null){let Pt=it.texture.format;nt=S.has(Pt)}if(nt){let Pt=it.texture.type,Vt=b.has(Pt),It=Ot.getClearColor(),Ht=Ot.getClearAlpha(),Jt=It.r,se=It.g,Me=It.b;Vt?(P[0]=Jt,P[1]=se,P[2]=Me,P[3]=Ht,f.clearBufferuiv(f.COLOR,0,P)):(N[0]=Jt,N[1]=se,N[2]=Me,N[3]=Ht,f.clearBufferiv(f.COLOR,0,N))}else et|=f.COLOR_BUFFER_BIT}j&&(et|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&f.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),Q=U},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H!==null&&H.dispose(),Ot.dispose(),vt.dispose(),ct.dispose(),B.dispose(),C.dispose(),I.dispose(),at.dispose(),q.dispose(),zt.dispose(),Lt.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Su),Et.removeEventListener("sessionend",bu),ws.stop()};function he(U){U.preventDefault(),Ad("WebGLRenderer: Context Lost."),W=!0}function Yt(){Ad("WebGLRenderer: Context Restored."),W=!1;let U=T.autoReset,j=Ct.enabled,rt=Ct.autoUpdate,et=Ct.needsUpdate,nt=Ct.type;te(),T.autoReset=U,Ct.enabled=j,Ct.autoUpdate=rt,Ct.needsUpdate=et,Ct.type=nt}function Dt(U){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ue(U){let j=U.target;j.removeEventListener("dispose",ue),en(j)}function en(U){ri(U),C.remove(U)}function ri(U){let j=C.get(U).programs;j!==void 0&&(j.forEach(function(rt){lt.releaseProgram(rt)}),(U.isShaderMaterial||U.isNodeMaterial)&&lt.releaseShaderCache(U))}this.renderBufferDirect=function(U,j,rt,et,nt,Pt){j===null&&(j=Mn);let Vt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,It=Ep(U,j,rt,et,nt);m.setMaterial(et,Vt);let Ht=rt.index,Jt=1;if(et.wireframe===!0){if(Ht=q.getWireframeAttribute(rt),Ht===void 0)return;Jt=2}let se=rt.drawRange,Me=rt.attributes.position,qt=se.start*Jt,ge=(se.start+se.count)*Jt;Pt!==null&&(qt=Math.max(qt,Pt.start*Jt),ge=Math.min(ge,(Pt.start+Pt.count)*Jt)),Ht!==null?(qt=Math.max(qt,0),ge=Math.min(ge,Ht.count)):Me!=null&&(qt=Math.max(qt,0),ge=Math.min(ge,Me.count));let Je=ge-qt;if(Je<0||Je===1/0)return;zt.setup(nt,et,It,rt,Ht);let Be,De=ht;if(Ht!==null&&(Be=A.get(Ht),De=_t,De.setIndex(Be)),nt.isMesh)et.wireframe===!0?(m.setLineWidth(et.wireframeLinewidth*v()),De.setMode(f.LINES)):De.setMode(f.TRIANGLES);else if(nt.isLine){let Sn=et.linewidth;Sn===void 0&&(Sn=1),m.setLineWidth(Sn*v()),nt.isLineSegments?De.setMode(f.LINES):nt.isLineLoop?De.setMode(f.LINE_LOOP):De.setMode(f.LINE_STRIP)}else nt.isPoints?De.setMode(f.POINTS):nt.isSprite&&De.setMode(f.TRIANGLES);if(nt.isBatchedMesh)if(x.get("WEBGL_multi_draw"))De.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Sn=nt._multiDrawStarts,Wt=nt._multiDrawCounts,zn=nt._multiDrawCount,Te=Ht?A.get(Ht).bytesPerElement:1,Ts=C.get(et).currentProgram.getUniforms();for(let bn=0;bn<zn;bn++)Ts.setValue(f,"_gl_DrawID",bn),De.render(Sn[bn]/Te,Wt[bn])}else if(nt.isInstancedMesh)De.renderInstances(qt,Je,nt.count);else if(rt.isInstancedBufferGeometry){let Sn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,Sn);De.renderInstances(qt,Je,Wt)}else De.render(qt,Je)};function vu(U,j,rt,et){Q!==null&&U.isNodeMaterial&&Q.setObject(et,U),ke===!0&&ut.setState(U,rt,!1),U.transparent===!0&&U.side===oe&&U.forceSinglePass===!1?(U.side=je,U.needsUpdate=!0,$o(U,j,et),U.side=fs,U.needsUpdate=!0,$o(U,j,et),U.side=oe):$o(U,j,et)}this.compile=function(U,j,rt=null){rt===null&&(rt=U),Q!==null&&Q.renderStart(U,j,rt),z=ct.get(rt),z.init(j),M.push(z),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(z.pushLight(nt),nt.castShadow&&z.pushShadow(nt))}),U!==rt&&U.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(z.pushLight(nt),nt.castShadow&&z.pushShadow(nt))}),z.setupLights(),Q!==null&&Q.updateLights(z.state.lightsArray),Se=this.localClippingEnabled,ke=ut.init(this.clippingPlanes,Se),ke===!0&&ut.setGlobalState(this.clippingPlanes,j),Q!==null&&Ct.render(z.state.shadowsArray,rt,j);let et=new Set;return U.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Pt=nt.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let It=Pt[Vt];vu(It,rt,j,nt),et.add(It)}else vu(Pt,rt,j,nt),et.add(Pt)}),z=M.pop(),Q!==null&&Q.renderEnd(),et},this.compileAsync=function(U,j,rt=null){let et=this.compile(U,j,rt);return new Promise(nt=>{function Pt(){if(et.forEach(function(Vt){let Ht=C.get(Vt).currentProgram;(Ht===void 0||Ht.isReady())&&et.delete(Vt)}),et.size===0){nt(U);return}setTimeout(Pt,10)}x.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Rh=null;function yp(U){Rh&&Rh(U)}function Su(){ws.stop()}function bu(){ws.start()}let ws=new R0;ws.setAnimationLoop(yp),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(U){Rh=U,Et.setAnimationLoop(U),U===null?ws.stop():ws.start()},Et.addEventListener("sessionstart",Su),Et.addEventListener("sessionend",bu),this.render=function(U,j){if(j!==void 0&&j.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Q!==null&&Q.renderStart(U,j);let rt=Et.enabled===!0&&Et.isPresenting===!0,et=H!==null&&(it===null||rt)&&H.begin(k,it);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(j),j=Et.getCamera()),U.isScene===!0&&U.onBeforeRender(k,U,j,it),z=ct.get(U,M.length),z.init(j),z.state.textureUnits=B.getTextureUnits(),M.push(z),Ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Le.setFromArrayCamera(j):ce.setFromProjectionMatrix(Ie,ti,j.reversedDepth),Se=this.localClippingEnabled,ke=ut.init(this.clippingPlanes,Se),F=vt.get(U,R.length),F.init(),R.push(F),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Vt=k.xr.getDepthSensingMesh();Vt!==null&&Ah(Vt,j,-1/0,k.sortObjects)}Ah(U,j,0,k.sortObjects),F.finish(),Q!==null&&Q.updateLights(z.state.lightsArray),k.sortObjects===!0&&F.sort(re,Xe),d=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,d&&Ot.addToRenderList(F,U),this.info.autoReset===!0&&this.info.reset(),ke===!0&&ut.beginShadows();let nt=z.state.shadowsArray;if(Ct.render(nt,U,j),ke===!0&&ut.endShadows(),(et&&H.hasRenderPass())===!1){let Vt=F.opaque,It=F.transmissive;if(z.setupLights(),j.isArrayCamera){let Ht=j.cameras;if(It.length>0)for(let Jt=0,se=Ht.length;Jt<se;Jt++){let Me=Ht[Jt];Tu(Vt,It,U,Me)}d&&Ot.render(U);for(let Jt=0,se=Ht.length;Jt<se;Jt++){let Me=Ht[Jt];wu(F,U,Me,Me.viewport)}}else It.length>0&&Tu(Vt,It,U,j),d&&Ot.render(U),wu(F,U,j)}it!==null&&O===0&&(B.updateMultisampleRenderTarget(it),B.updateRenderTargetMipmap(it)),et&&H.end(k),U.isScene===!0&&U.onAfterRender(k,U,j),zt.resetDefaultState(),st=-1,ot=null,M.pop(),M.length>0?(z=M[M.length-1],B.setTextureUnits(z.state.textureUnits),ke===!0&&ut.setGlobalState(k.clippingPlanes,z.state.camera)):z=null,R.pop(),R.length>0?F=R[R.length-1]:F=null,Q!==null&&Q.renderEnd()};function Ah(U,j,rt,et){if(U.visible===!1)return;if(U.layers.test(j.layers)){if(U.isGroup)rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(j);else if(U.isLight)z.pushLight(U),U.castShadow&&z.pushShadow(U);else if(U.isSprite){let Vt=j.isArrayCamera?Le:ce;if(!U.frustumCulled||U.intersectsFrustum(Vt)){et&&Ke.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ie);let It=at.update(U),Ht=U.material;Ht.visible&&F.push(U,It,Ht,rt,Ke.z,null,j)}}else if(U.isMesh||U.isLine||U.isPoints){let Vt=j.isArrayCamera?Le:ce;if(!U.frustumCulled||U.intersectsFrustum(Vt)){let It=at.update(U),Ht=U.material;if(et&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ke.copy(U.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ke.copy(It.boundingSphere.center)),Ke.applyMatrix4(U.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ht)){let Jt=It.groups;for(let se=0,Me=Jt.length;se<Me;se++){let qt=Jt[se],ge=Ht[qt.materialIndex];ge&&ge.visible&&F.push(U,It,ge,rt,Ke.z,qt,j)}}else Ht.visible&&F.push(U,It,Ht,rt,Ke.z,null,j)}}}let Pt=U.children;for(let Vt=0,It=Pt.length;Vt<It;Vt++)Ah(Pt[Vt],j,rt,et)}function wu(U,j,rt,et){let{opaque:nt,transmissive:Pt,transparent:Vt}=U;z.setupLightsView(rt),ke===!0&&ut.setGlobalState(k.clippingPlanes,rt),et&&m.viewport(K.copy(et)),nt.length>0&&ca(nt,j,rt),Pt.length>0&&ca(Pt,j,rt),Vt.length>0&&ca(Vt,j,rt),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function Tu(U,j,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[et.id]===void 0){let qt=x.has("EXT_color_buffer_half_float")||x.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[et.id]=new ln(1,1,{generateMipmaps:!0,type:qt?_n:Fn,minFilter:Fs,samples:Math.max(4,p.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Pt=z.state.transmissionRenderTarget[et.id],Vt=et.viewport||K;Pt.setSize(Vt.z*k.transmissionResolutionScale,Vt.w*k.transmissionResolutionScale);let It=k.getRenderTarget(),Ht=k.getActiveCubeFace(),Jt=k.getActiveMipmapLevel();k.setRenderTarget(Pt),k.getClearColor(dt),Tt=k.getClearAlpha(),Tt<1&&k.setClearColor(16777215,.5),k.clear(),d&&Ot.render(rt);let se=k.toneMapping;k.toneMapping=Ai;let Me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),z.setupLightsView(et),ke===!0&&ut.setGlobalState(k.clippingPlanes,et),ca(U,rt,et),B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt),x.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ge=0,Je=j.length;ge<Je;ge++){let Be=j[ge],{object:De,geometry:Sn,material:Wt,group:zn}=Be;if(Wt.side===oe&&De.layers.test(et.layers)){let Te=Wt.side;Wt.side=je,Wt.needsUpdate=!0,Ru(De,rt,et,Sn,Wt,zn),Wt.side=Te,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt))}k.setRenderTarget(It,Ht,Jt),k.setClearColor(dt,Tt),Me!==void 0&&(et.viewport=Me),k.toneMapping=se}function ca(U,j,rt){let et=j.isScene===!0?j.overrideMaterial:null;for(let nt=0,Pt=U.length;nt<Pt;nt++){let Vt=U[nt],{object:It,geometry:Ht,group:Jt}=Vt,se=Vt.material;se.allowOverride===!0&&et!==null&&(se=et),It.layers.test(rt.layers)&&Ru(It,j,rt,Ht,se,Jt)}}function Ru(U,j,rt,et,nt,Pt){Q!==null&&nt.isNodeMaterial&&Q.setObject(U,nt),U.onBeforeRender(k,j,rt,et,nt,Pt),U.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),nt.onBeforeRender(k,j,rt,et,U,Pt),nt.transparent===!0&&nt.side===oe&&nt.forceSinglePass===!1?(nt.side=je,nt.needsUpdate=!0,k.renderBufferDirect(rt,j,et,nt,U,Pt),nt.side=fs,nt.needsUpdate=!0,k.renderBufferDirect(rt,j,et,nt,U,Pt),nt.side=oe):k.renderBufferDirect(rt,j,et,nt,U,Pt),U.onAfterRender(k,j,rt,et,nt,Pt)}function Au(U){let j=0;for(let rt of U)rt.texture!==null&&j++;return j}function $o(U,j,rt){j.isScene!==!0&&(j=Mn);let et=C.get(U),nt=z.state.lights,Pt=z.state.shadowsArray,Vt=nt.state.version,It=lt.getParameters(U,nt.state,Pt,j,rt,z.state.lightProbeGridArray),Ht=lt.getProgramCacheKey(It),Jt=et.programs;et.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?j.environment:null,et.fog=j.fog;let se=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;et.envMap=I.get(U.envMap||et.environment,se),et.envMapRotation=et.environment!==null&&U.envMap===null?j.environmentRotation:U.envMapRotation,Jt===void 0&&(U.addEventListener("dispose",ue),Jt=new Map,et.programs=Jt,et.programVariants=new Map);let Me=Jt.get(Ht);if(Me!==void 0){if(et.currentProgram===Me&&et.lightsStateVersion===Vt)return Pu(U,It),Me}else It.uniforms=lt.getUniforms(U),Q!==null&&U.isNodeMaterial&&Q.build(U,rt,It),U.onBeforeCompile(It,k),Me=lt.acquireProgram(It,Ht),Jt.set(Ht,Me),et.uniforms=It.uniforms;let qt=et.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(qt.clippingPlanes=ut.uniform),Pu(U,It),et.needsLights=Sp(U),et.lightsStateVersion=Vt,et.needsLights&&(qt.ambientLightColor.value=nt.state.ambient,qt.sunLights.value=nt.state.sun,qt.sunLightShadows.value=nt.state.sunShadow,qt.directionalLights.value=nt.state.directional,qt.directionalLightShadows.value=nt.state.directionalShadow,qt.spotLights.value=nt.state.spot,qt.spotLightShadows.value=nt.state.spotShadow,qt.rectAreaLights.value=nt.state.rectArea,qt.ltc_1.value=nt.state.rectAreaLTC1,qt.ltc_2.value=nt.state.rectAreaLTC2,qt.pointLights.value=nt.state.point,qt.pointLightShadows.value=nt.state.pointShadow,qt.hemisphereLights.value=nt.state.hemi,qt.sunShadowMatrix.value=nt.state.sunShadowMatrix,qt.sunShadowCascade.value=nt.state.sunShadowCascade,qt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,qt.spotLightMatrix.value=nt.state.spotLightMatrix,qt.spotLightMap.value=nt.state.spotLightMap,qt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Au(z.state.lightProbeGridArray),et.currentProgram=Me,et.uniformsList=null,Me}function _p(U,j,rt,et,nt){let Pt=C.get(U),Vt=Pt.currentProgram.id+","+et+","+nt,It=Pt.programVariants.get(Vt);return It===void 0?(It=$o(U,j,rt),Pt.programVariants.set(Vt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=et,Pt.toneMapping=nt),It}function Cu(U){if(U.uniformsList===null){let j=U.currentProgram.getUniforms();U.uniformsList=zo.seqWithValue(j.seq,U.uniforms)}return U.uniformsList}function Pu(U,j){let rt=C.get(U);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function Ep(U,j,rt,et,nt){j.isScene!==!0&&(j=Mn),B.resetTextureUnits();let Pt=j.fog,Vt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?j.environment:null,It=it===null?k.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xe.workingColorSpace,Ht=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Jt=I.get(et.envMap||Vt,Ht),se=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Me=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qt=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,Je=!!rt.morphAttributes.color,Be=Ai;et.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Be=k.toneMapping);let De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Sn=De!==void 0?De.length:0,Wt=C.get(et),zn=z.state.lights;if(ke===!0&&(Se===!0||U!==ot)){let Oe=U===ot&&et.id===st;ut.setState(et,U,Oe)}let Te=!1,Ts=!1;et.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==zn.state.version||nt.isBatchedMesh&&Wt.batching===!1||!nt.isBatchedMesh&&Wt.batching===!0||nt.isBatchedMesh&&Wt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Wt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Wt.instancing===!1||!nt.isInstancedMesh&&Wt.instancing===!0||nt.isSkinnedMesh&&Wt.skinning===!1||!nt.isSkinnedMesh&&Wt.skinning===!0||nt.isInstancedMesh&&Wt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Wt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Wt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Wt.instancingMorph===!1&&nt.morphTexture!==null||Wt.envMap!==Jt||et.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ut.numPlanes||Wt.numIntersection!==ut.numIntersection)||Wt.vertexAlphas!==se||Wt.vertexTangents!==Me||Wt.morphTargets!==qt||Wt.morphNormals!==ge||Wt.morphColors!==Je||Wt.morphTargetsCount!==Sn||Wt.numLightProbeGrids!==Au(z.state.lightProbeGridArray)?Te=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Be)&&(Ts=!0):(Te=!0,Wt.__version=et.version);let bn=Wt.currentProgram;(Te===!0||Ts===!0)&&(bn=Ts===!0?_p(et,j,nt,It,Be):$o(et,j,nt),Q&&et.isNodeMaterial&&Q.onUpdateProgram(et,bn,Wt));let ha=!1,es=!1,Rs=!1,Ee=bn.getUniforms(),un=Wt.uniforms;if(m.useProgram(bn.program)&&(ha=!0,es=!0,Rs=!0),et.id!==st&&(st=et.id,es=!0),ha||ot!==U){m.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ee.setValue(f,"projectionMatrix",U.projectionMatrix),Ee.setValue(f,"viewMatrix",U.matrixWorldInverse);let an=Ee.map.cameraPosition;an!==void 0&&an.setValue(f,In.setFromMatrixPosition(U.matrixWorld)),p.logarithmicDepthBuffer&&Ee.setValue(f,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(f,"isOrthographic",U.isOrthographicCamera===!0),ot!==U&&(ot=U,es=!0,Rs=!0)}if(Wt.needsLights&&(zn.state.sunShadowMap.length>0&&Ee.setValue(f,"sunShadowMap",zn.state.sunShadowMap,B),zn.state.directionalShadowMap.length>0&&Ee.setValue(f,"directionalShadowMap",zn.state.directionalShadowMap,B),zn.state.spotShadowMap.length>0&&Ee.setValue(f,"spotShadowMap",zn.state.spotShadowMap,B),zn.state.pointShadowMap.length>0&&Ee.setValue(f,"pointShadowMap",zn.state.pointShadowMap,B)),nt.isSkinnedMesh){Ee.setOptional(f,nt,"bindMatrix"),Ee.setOptional(f,nt,"bindMatrixInverse");let Oe=nt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ee.setValue(f,"boneTexture",Oe.boneTexture,B))}nt.isBatchedMesh&&(Ee.setOptional(f,nt,"batchingTexture"),Ee.setValue(f,"batchingTexture",nt._matricesTexture,B),Ee.setOptional(f,nt,"batchingIdTexture"),Ee.setValue(f,"batchingIdTexture",nt._indirectTexture,B),Ee.setOptional(f,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(f,"batchingColorTexture",nt._colorsTexture,B));let ai=rt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&$.update(nt,rt,bn),(es||Wt.receiveShadow!==nt.receiveShadow)&&(Wt.receiveShadow=nt.receiveShadow,Ee.setValue(f,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&j.environment!==null&&(un.envMapIntensity.value=j.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=by()),es){if(Ee.setValue(f,"toneMappingExposure",k.toneMappingExposure),Wt.needsLights&&vp(un,Rs),Pt&&et.fog===!0&&yt.refreshFogUniforms(un,Pt),yt.refreshMaterialUniforms(un,et,xt,Mt,z.state.transmissionRenderTarget[U.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Oe=D,an=0;for(let yi of z.state.lightProbeGridArray)yi.texture!==null&&(Oe.textures[an]=yi.texture,Oe.min[an]=yi.boundingBox.min,Oe.max[an]=yi.boundingBox.max,Oe.resolution[an]=yi.resolution,Oe.intensity[an]=yi.intensity,an++);for(let yi in Oe)Oe[yi].length=an;un.probesSH.value=Oe.textures,un.probesMin.value=Oe.min,un.probesMax.value=Oe.max,un.probesResolution.value=Oe.resolution,un.probesIntensity.value=Oe.intensity}zo.upload(f,Cu(Wt),un,B)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(zo.upload(f,Cu(Wt),un,B),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(f,"center",nt.center),Ee.setValue(f,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(f,"normalMatrix",nt.normalMatrix),Ee.setValue(f,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Oe=et.uniformsGroups;for(let an=0,yi=Oe.length;an<yi;an++){let zu=Oe[an];Lt.update(zu,bn),Lt.bind(zu,bn)}}return bn}function vp(U,j){U.ambientLightColor.needsUpdate=j,U.sunLights.needsUpdate=j,U.sunLightShadows.needsUpdate=j,U.directionalLights.needsUpdate=j,U.directionalLightShadows.needsUpdate=j,U.pointLights.needsUpdate=j,U.pointLightShadows.needsUpdate=j,U.spotLights.needsUpdate=j,U.spotLightShadows.needsUpdate=j,U.rectAreaLights.needsUpdate=j,U.hemisphereLights.needsUpdate=j}function Sp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(U,j,rt){let et=C.get(U);et.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),C.get(U.texture).__webglTexture=j,C.get(U.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,j){let rt=C.get(U);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(U,j=0,rt=0){it=U,Z=j,O=rt;let et=null,nt=!1,Pt=!1;if(U){let It=C.get(U);if(It.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(f.FRAMEBUFFER,It.__webglFramebuffer),K.copy(U.viewport),Ut.copy(U.scissor),$t=U.scissorTest,m.viewport(K),m.scissor(Ut),m.setScissorTest($t),st=-1;return}else if(It.__webglFramebuffer===void 0)B.setupRenderTarget(U);else if(It.__hasExternalTextures)B.rebindTextures(U,C.get(U.texture).__webglTexture,C.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let se=U.depthTexture;if(It.__boundDepthTexture!==se){if(se!==null&&C.has(se)&&(U.width!==se.image.width||U.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(U)}}let Ht=U.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Pt=!0);let Jt=C.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[j])?et=Jt[j][rt]:et=Jt[j],nt=!0):U.samples>0&&B.useMultisampledRTT(U)===!1?et=C.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?et=Jt[rt]:et=Jt,K.copy(U.viewport),Ut.copy(U.scissor),$t=U.scissorTest}else K.copy(Zt).multiplyScalar(xt).round(),Ut.copy(_e).multiplyScalar(xt).round(),$t=Re;if(rt!==0&&(et=tt),m.bindFramebuffer(f.FRAMEBUFFER,et)&&m.drawBuffers(U,et),m.viewport(K),m.scissor(Ut),m.setScissorTest($t),nt){let It=C.get(U.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+j,It.__webglTexture,rt)}else if(Pt){let It=j;for(let Ht=0;Ht<U.textures.length;Ht++){let Jt=C.get(U.textures[Ht]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,rt,It)}}else if(U!==null&&rt!==0){let It=C.get(U.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,It.__webglTexture,rt)}st=-1};function Iu(U){let j=C.get(U);return(j.__readFormat!==U.format||j.__readType!==U.type)&&(j.__readFormat=U.format,j.__readType=U.type,j.__formatReadable=p.textureFormatReadable(U.format),j.__typeReadable=p.textureTypeReadable(U.type)),j}this.readRenderTargetPixels=function(U,j,rt,et,nt,Pt,Vt,It=0){if(!(U&&U.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=C.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let Jt=m.getBoundFramebuffer(f.READ_FRAMEBUFFER);m.bindFramebuffer(f.READ_FRAMEBUFFER,Ht);try{let se=U.textures[It],Me=se.format,qt=se.type;U.textures.length>1&&f.readBuffer(f.COLOR_ATTACHMENT0+It);let ge=Iu(se);if(ge.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=U.width-et&&rt>=0&&rt<=U.height-nt&&f.readPixels(j,rt,et,nt,bt.convert(Me),bt.convert(qt),Pt)}finally{m.bindFramebuffer(f.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(U,j,rt,et,nt,Pt,Vt,It=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=C.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(j>=0&&j<=U.width-et&&rt>=0&&rt<=U.height-nt){let Jt=m.getBoundFramebuffer(f.READ_FRAMEBUFFER);m.bindFramebuffer(f.READ_FRAMEBUFFER,Ht);let se=U.textures[It],Me=se.format,qt=se.type;U.textures.length>1&&f.readBuffer(f.COLOR_ATTACHMENT0+It);let ge=Iu(se);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,Je),f.bufferData(f.PIXEL_PACK_BUFFER,Pt.byteLength,f.STREAM_READ),f.readPixels(j,rt,et,nt,bt.convert(Me),bt.convert(qt),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),m.bindFramebuffer(f.READ_FRAMEBUFFER,Jt);let Be=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await jf(f,Be,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,Je),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,Pt),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(Je),f.deleteSync(Be),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,j=null,rt=0){let et=Math.pow(2,-rt),nt=Math.floor(U.image.width*et),Pt=Math.floor(U.image.height*et),Vt=j!==null?j.x:0,It=j!==null?j.y:0;B.setTexture2D(U,0),m.activeTexture(f.TEXTURE0),f.copyTexSubImage2D(f.TEXTURE_2D,rt,0,0,Vt,It,nt,Pt),m.unbindTexture()},this.copyTextureToTexture=function(U,j,rt=null,et=null,nt=0,Pt=0){let Vt,It,Ht,Jt,se,Me,qt,ge,Je,Be=U.isCompressedTexture?U.mipmaps[Pt]:U.image;if(rt!==null)Vt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Ht=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,se=rt.min.y,Me=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-nt);Vt=Math.floor(U.width*Ee),It=Math.floor(U.height*Ee),U.isDataArrayTexture?Ht=Be.depth:U.isData3DTexture?Ht=Math.floor(Be.depth*Ee):Ht=1,Jt=0,se=0,Me=0}et!==null?(qt=et.x,ge=et.y,Je=et.z):(qt=0,ge=0,Je=0);let De=bt.convert(j.format),Sn=bt.convert(j.type),Wt;j.isData3DTexture?(B.setTexture3D(j,0),Wt=f.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(B.setTexture2DArray(j,0),Wt=f.TEXTURE_2D_ARRAY):(B.setTexture2D(j,0),Wt=f.TEXTURE_2D),m.activeTexture(f.TEXTURE0),m.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,j.flipY),m.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),m.pixelStorei(f.UNPACK_ALIGNMENT,j.unpackAlignment);let zn=m.getParameter(f.UNPACK_ROW_LENGTH),Te=m.getParameter(f.UNPACK_IMAGE_HEIGHT),Ts=m.getParameter(f.UNPACK_SKIP_PIXELS),bn=m.getParameter(f.UNPACK_SKIP_ROWS),ha=m.getParameter(f.UNPACK_SKIP_IMAGES);m.pixelStorei(f.UNPACK_ROW_LENGTH,Be.width),m.pixelStorei(f.UNPACK_IMAGE_HEIGHT,Be.height),m.pixelStorei(f.UNPACK_SKIP_PIXELS,Jt),m.pixelStorei(f.UNPACK_SKIP_ROWS,se),m.pixelStorei(f.UNPACK_SKIP_IMAGES,Me);let es=U.isDataArrayTexture||U.isData3DTexture,Rs=j.isDataArrayTexture||j.isData3DTexture;if(U.isDepthTexture){let Ee=C.get(U),un=C.get(j),ai=C.get(Ee.__renderTarget),Oe=C.get(un.__renderTarget);m.bindFramebuffer(f.READ_FRAMEBUFFER,ai.__webglFramebuffer),m.bindFramebuffer(f.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let an=0;an<Ht;an++)es&&(f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,C.get(U).__webglTexture,nt,Me+an),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,C.get(j).__webglTexture,Pt,Je+an)),f.blitFramebuffer(Jt,se,Jt+Vt,se+It,qt,ge,qt+Vt,ge+It,f.DEPTH_BUFFER_BIT,f.NEAREST);m.bindFramebuffer(f.READ_FRAMEBUFFER,null),m.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(nt!==0||U.isRenderTargetTexture||C.has(U)){let Ee=C.get(U),un=C.get(j);m.bindFramebuffer(f.READ_FRAMEBUFFER,G),m.bindFramebuffer(f.DRAW_FRAMEBUFFER,X);for(let ai=0;ai<Ht;ai++)es?f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,Me+ai):f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,Ee.__webglTexture,nt),Rs?f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,un.__webglTexture,Pt,Je+ai):f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,un.__webglTexture,Pt),nt!==0?f.blitFramebuffer(Jt,se,Jt+Vt,se+It,qt,ge,qt+Vt,ge+It,f.COLOR_BUFFER_BIT,f.NEAREST):Rs?f.copyTexSubImage3D(Wt,Pt,qt,ge,Je+ai,Jt,se,Vt,It):f.copyTexSubImage2D(Wt,Pt,qt,ge,Jt,se,Vt,It);m.bindFramebuffer(f.READ_FRAMEBUFFER,null),m.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else Rs?U.isDataTexture||U.isData3DTexture?f.texSubImage3D(Wt,Pt,qt,ge,Je,Vt,It,Ht,De,Sn,Be.data):j.isCompressedArrayTexture?f.compressedTexSubImage3D(Wt,Pt,qt,ge,Je,Be.width,Be.height,Ht,De,Be.data):f.texSubImage3D(Wt,Pt,qt,ge,Je,Vt,It,Ht,De,Sn,Be):U.isDataTexture?f.texSubImage2D(f.TEXTURE_2D,Pt,qt,ge,Vt,It,De,Sn,Be.data):U.isCompressedTexture?f.compressedTexSubImage2D(f.TEXTURE_2D,Pt,qt,ge,Be.width,Be.height,De,Be.data):f.texSubImage2D(f.TEXTURE_2D,Pt,qt,ge,Vt,It,De,Sn,Be);m.pixelStorei(f.UNPACK_ROW_LENGTH,zn),m.pixelStorei(f.UNPACK_IMAGE_HEIGHT,Te),m.pixelStorei(f.UNPACK_SKIP_PIXELS,Ts),m.pixelStorei(f.UNPACK_SKIP_ROWS,bn),m.pixelStorei(f.UNPACK_SKIP_IMAGES,ha),Pt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&f.generateMipmap(Wt),m.unbindTexture()},this.initRenderTarget=function(U){C.get(U).__webglFramebuffer===void 0&&B.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?B.setTextureCube(U,0):U.isData3DTexture?B.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?B.setTexture2DArray(U,0):B.setTexture2D(U,0),m.unbindTexture()},this.resetState=function(){Z=0,O=0,it=null,m.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wy=new Hs(-1,1,1,-1,0,1),Yd=class extends ve{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},Ty=new Yd,Ms=class{constructor(t){this._mesh=new V(Ty,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yc=class extends Zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Yi.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ms(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $r=class extends Zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}},_c=class extends Zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ec=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yc(Ho),this.copyPass.material.blending=Wi,this.timer=new Ar}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,o=this.passes.length;i<o;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$r!==void 0&&(r instanceof $r?n=!0:r instanceof _c&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends Zn{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ft}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var U0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Bo=class s extends Zn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(o,r,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ln(o,r,{type:_n,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let g=new ln(o,r,{type:_n,depthBuffer:!1});g.texture.name="UnrealBloomPass.v"+h,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),o=Math.round(o/2),r=Math.round(r/2)}let a=U0;this.highPassUniforms=Yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yi.clone(Ho.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader,premultipliedAlpha:!0,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new Ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let i=[],o=[];for(let r=1;r<t;r+=2){let a=e[r],l=r+1<t?e[r+1]:0,c=a+l;i.push((r*a+(r+1)*l)/c),o.push(c)}return new Ve({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Bo.BlurDirectionX=new Rt(1,0);Bo.BlurDirectionY=new Rt(0,1);var Kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sc=class extends Zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yi.clone(Kr.uniforms),this.material=new wo({name:Kr.name,uniforms:this.uniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bc=class extends Ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new mt;t.deleteAttribute("uv");let e=new Gt({side:je}),n=new Gt,i=new Yn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let o=new V(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new Nn(t,n,6),a=new fn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let l=new V(t,Uo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new V(t,Uo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new V(t,Uo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new V(t,Uo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let g=new V(t,Uo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let y=new V(t,Uo(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Uo(s){return new vr({color:0,emissive:16777215,emissiveIntensity:s})}function Zd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],g=0,y=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(u.attributes[_]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in u.morphAttributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==s[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.morphAttributes[_]),y++}if(y!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0,u=[];for(let g=0;g<s.length;++g){let y=s[g].index;for(let _=0;_<y.count;++_)u.push(y.getX(_)+h);h+=s[g].attributes.position.count}l.setIndex(u)}for(let h in o){let u=F0(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let g=0;g<u;++g){let y=[];for(let w=0;w<r[h].length;++w)y.push(r[h][w][g]);let _=F0(y);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function F0(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Hn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}let r=new t(o),a=new Ye(r,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let g=0,y=h.count;g<y;g++)for(let _=0;_<e;_++){let w=h.getComponent(g,_);a.setComponent(g+u,_,w)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Ry=new Float64Array(1),WS=new Int32Array(Ry.buffer);var mi=5.5,ys=4.2,k0=5.5,Ay=4.2,sn=1,O0=32,wc=Math.PI/2;function Tc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _s=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new ye,this.q=new Qe,this.e=new yn,this.vp=new L,this.vs=new L,this.onImpact=null,this.onStep=null,this.dmin=1e9,this.dmax=-1,this.ready=!1}set(t,e,n,i,o,r,a,l,c,h){let u=t*3;this.p[u]=e,this.p[u+1]=n,this.p[u+2]=i,this.r[u]=o,this.r[u+1]=r,this.r[u+2]=a,this.s[u]=l,this.s[u+1]=c,this.s[u+2]=h,this.o[u]=e,this.o[u+1]=n,this.o[u+2]=i,this.s0[u]=l,this.s0[u+1]=c,this.s0[u+2]=h,this.write(t)}write(t){t<this.dmin&&(this.dmin=t),t>this.dmax&&(this.dmax=t);let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,i,o=1){if(this.state[t]!==0)return!1;this.state[t]=1;let r=t*3;return this.v[r]=e,this.v[r+1]=n,this.v[r+2]=i,this.w[r]=(Math.random()-.5)*6*o,this.w[r+1]=(Math.random()-.5)*6*o,this.w[r+2]=(Math.random()-.5)*6*o,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],i=e*e;for(let o=0;o<this.n;o++){if(this.state[o]===0||this.state[o]===4)continue;let r=o*3,a=this.o[r]-t.x,l=this.o[r+2]-t.z;a*a+l*l>i||(this.ps[r]=this.p[r],this.ps[r+1]=this.p[r+1],this.ps[r+2]=this.p[r+2],this.rs[r]=this.r[r],this.rs[r+1]=this.r[r+1],this.rs[r+2]=this.r[r+2],this.state[o]===3&&(this.ps[r]=this.o[r],this.ps[r+1]=this.o[r+1]+60,this.ps[r+2]=this.o[r+2]),this.s[r]=this.s0[r],this.s[r+1]=this.s0[r+1],this.s[r+2]=this.s0[r+2],this.state[o]=4,this.age[o]=0,this.rew.push(o),n.push(o))}return n}update(t){let{p:e,v:n,r:i,w:o,active:r}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let c=this.rew[l],h=c*3;this.age[c]+=t/1.5,a=!0;let u=Math.min(1,this.age[c]),g=u*u*(3-2*u);e[h]=this.ps[h]+(this.o[h]-this.ps[h])*g,e[h+1]=this.ps[h+1]+(this.o[h+1]-this.ps[h+1])*g,e[h+2]=this.ps[h+2]+(this.o[h+2]-this.ps[h+2])*g,i[h]=this.rs[h]*(1-g),i[h+1]=this.rs[h+1]*(1-g),i[h+2]=this.rs[h+2]*(1-g),u>=1&&(i[h]=i[h+1]=i[h+2]=0,this.state[c]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(c)),this.write(c)}for(let l=r.length-1;l>=0;l--){let c=r[l];if(this.state[c]!==1){r[l]=r[r.length-1],r.pop();continue}let h=c*3;if(a=!0,n[h+1]-=O0*t,e[h]+=n[h]*t,e[h+1]+=n[h+1]*t,e[h+2]+=n[h+2]*t,i[h]+=o[h]*t,i[h+1]+=o[h+1]*t,i[h+2]+=o[h+2]*t,this.age[c]+=t,this.onStep&&this.onStep(c),this.state[c]!==1){this.write(c);continue}let u=this.hr?this.hr[c]:this.rad;if(e[h+1]<u){let g=Math.hypot(n[h],n[h+1],n[h+2]);this.onImpact&&-n[h+1]>5&&this.onImpact(c,-n[h+1]),e[h+1]=u,n[h+1]=-n[h+1]*.22,n[h]*=.62,n[h+2]*=.62,o[h]*=.5,o[h+1]*=.5,o[h+2]*=.5,(g<6||this.age[c]>18)&&(this.state[c]=2,this.rubble.push(c),i[h]=Math.round(i[h]/wc)*wc,i[h+2]=Math.round(i[h+2]/wc)*wc,n[h]=n[h+1]=n[h+2]=0,r[l]=r[r.length-1],r.pop())}e[h+1]<-60&&this.kill(c),this.write(c)}if(a||this.dirty){let l=this.mesh.instanceMatrix;l.needsUpdate=!0,this.dirty=!1,this.ready&&this.dmax>=this.dmin&&l.clearUpdateRanges&&(l.clearUpdateRanges(),l.addUpdateRange(this.dmin*16,(this.dmax-this.dmin+1)*16)),this.ready=!0,this.dmin=1e9,this.dmax=-1}}slam(t,e,n){let i=0;for(let o of this.active){let r=o*3,a=t.x-this.p[r],l=t.z-this.p[r+2];Math.hypot(a,l)>e||(this.v[r]=a*.6,this.v[r+2]=l*.6,this.v[r+1]=-n,i++)}return i}attract(t,e,n,i,o,r,a){let{p:l,v:c}=this,h=0;for(let u=this.active.length-1;u>=0;u--){let g=this.active[u],y=g*3,_=t.x-l[y],w=t.y-l[y+1],S=t.z-l[y+2],b=Math.hypot(_,w,S);if(b>e)continue;if(b<o){a&&a(l[y],l[y+1],l[y+2]),this.kill(g),h++;continue}let P=n*(1.2-b/e)*i/b;c[y]+=_*P+-S*P*r,c[y+1]+=w*P+O0*i*.9,c[y+2]+=S*P+_*P*r;let N=1-.6*i;c[y]*=N,c[y+2]*=N}return h}};function Cy(){let t=Tc(7),e=()=>{let c=document.createElement("canvas");return c.width=c.height=128,c},n=e(),i=e(),o=n.getContext("2d"),r=i.getContext("2d");o.fillStyle="#d9d4cb",o.fillRect(0,0,128,128);for(let c=0;c<600;c++)o.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,o.fillRect(t()*128,t()*128,3,3);r.fillStyle="#000",r.fillRect(0,0,128,128),o.fillStyle="rgba(0,0,0,0.18)",o.fillRect(0,0,128,4),o.fillRect(0,0,3,128);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=12+c*60,g=12+h*58,y=44,_=42;o.fillStyle="#222",o.fillRect(u-3,g-3,y+6,_+6);let w=t()<.42;o.fillStyle=w?"#ffd68a":t()<.5?"#1c2a40":"#27384f",o.fillRect(u,g,y,_);let S=o.createLinearGradient(u,g,u+y,g+_);S.addColorStop(0,"rgba(255,255,255,0.28)"),S.addColorStop(.5,"rgba(255,255,255,0)"),o.fillStyle=S,o.fillRect(u,g,y,_),o.fillStyle="#1a1a1a",o.fillRect(u+y/2-1,g,2,_),w&&(r.fillStyle="#ff9a3a",r.fillRect(u,g,y,_))}let a=new Xn(n),l=new Xn(i);return a.colorSpace=qe,l.colorSpace=qe,a.anisotropy=8,[a,l]}var ko=25,ii=12,Bn=64,Rc=12,Fo=(s,t)=>{let e=s-ii,n=t-ii;return s>=0&&t>=0&&s<ko&&t<ko&&Math.abs(e)<=Rc&&Math.abs(n)<=Rc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},Cn={x0:-96,x1:96,z0:-416,z1:-32};var Qr=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Jd=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],Gs=(s,t,e)=>Jd.some(([n,i])=>Math.hypot(s-n,t-i)<e);function Py(s,t){return Math.abs(s)<=1&&t>=-6&&t<=-1?"park":s>=5&&t>=7||s<=-8&&t>=-9&&t<=-3?"indus":Math.abs(s)<=3&&t>=-7&&t<=3||Math.abs(s)<=2&&t>=6&&t<=8?"downtown":Math.hypot(s,t*.9)<8.2?"mid":"resid"}var G0={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},Iy=(s,t)=>Math.floor((s+1024)/32)*128+Math.floor((t+1024)/32),Ac=class{constructor(t,e=Tc(1337),n={}){this.scene=t,this.rng=e,Rc=n.lite?7:12,this.lite=!!n.lite,sn=n.lite?1:2,mi=k0/sn,ys=Ay/sn,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=Qr,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return Fo(t,e)}onLand(t,e){return Fo(Math.floor((t+32)/Bn)+ii,Math.floor((e+32)/Bn)+ii)}tileTexture(){let e=512/Bn,n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),o=Tc(5),r=l=>(l+32)*e;i.fillStyle="#2b2c30",i.fillRect(0,0,512,512);for(let l=0;l<1800;l++)i.fillStyle=`rgba(${o()<.5?255:0},${o()<.5?255:0},${o()<.5?255:0},${o()*.06})`,i.fillRect(o()*512,o()*512,4,4);i.fillStyle="#a2a19b",i.fillRect(r(-25),r(-25),50*e,50*e),i.fillStyle="#6f6e6a",i.fillRect(r(-23),r(-23),46*e,46*e),i.fillStyle="#c9c8c2",i.fillRect(r(-25),r(-25),50*e,.4*e),i.fillRect(r(-25),r(24.6),50*e,.4*e),i.fillRect(r(-25),r(-25),.4*e,50*e),i.fillRect(r(24.6),r(-25),.4*e,50*e),i.fillStyle="#d6a92a",i.fillRect(0,r(-25),.4*e,50*e),i.fillRect(512-.4*e,r(-25),.4*e,50*e),i.fillRect(r(-25),0,50*e,.4*e),i.fillRect(r(-25),512-.4*e,50*e,.4*e),i.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let c=-22;c<22;c+=8)i.fillRect(r(l-.12),r(c),.25*e,3.5*e),i.fillRect(r(c),r(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<4;h++){let u=28.8+h*1;i.fillRect(r(l>0?u:-u-.6),r(c>0?25.8:-28),.6*e,2.2*e),i.fillRect(r(l>0?25.8:-28),r(c>0?u:-u-.6),2.2*e,.6*e)}let a=new Xn(n);return a.colorSpace=qe,a.anisotropy=8,a.wrapS=a.wrapT=jn,a}buildGround(){let t=[],e=[],n=[],i=[],o=0;this.cells=[];for(let c=0;c<ko;c++)for(let h=0;h<ko;h++){if(!Fo(c,h))continue;let u=(c-ii)*Bn,g=(h-ii)*Bn,y=Bn/2;this.cells.push([u,g]),t.push(u-y,0,g-y,u+y,0,g-y,u+y,0,g+y,u-y,0,g+y),e.push(0,1,1,1,1,0,0,0);for(let _=0;_<4;_++)i.push(0,1,0);n.push(o,o+2,o+1,o,o+3,o+2),o+=4}let r=new ve;r.setAttribute("position",new Qt(t,3)),r.setAttribute("uv",new Qt(e,2)),r.setAttribute("normal",new Qt(i,3)),r.setIndex(n),this.ground=new V(r,new Gt({map:this.tileTexture(),roughness:.93,side:oe})),this.scene.add(this.ground);let a=new Nn(new mt(Bn,6,Bn),new Gt({color:7829103,roughness:1}),this.cells.length),l=new ye;this.cells.forEach(([c,h],u)=>{l.makeTranslation(c,-3.05,h),a.setMatrixAt(u,l)}),this.scene.add(a),this.ocean=new V(new we(14e3,14e3).rotateX(-Math.PI/2),new Ns({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,i,o,r=.06){this.overlay.push({x:t,z:e,sx:n,sz:i,color:o,y:r})}buildBlocks(){let t=this.rng;for(let e=0;e<ko;e++)for(let n=0;n<ko;n++){if(!Fo(e,n))continue;let i=e-ii,o=n-ii,r=i*Bn,a=o*Bn,l=Py(i,o);if(this.blocks.push({bx:r,bz:a,kind:l,u:i,v:o}),l!=="park")if(l==="resid"){this.ov(r,a,46,46,new ft().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let c of[-8.4,8.4])this.ov(r,a+c,46,3.4,3158068,.08),this.ov(r+c,a,3.4,46,3158068,.08)}else if(l==="indus"){if(this.ov(r,a,46,46,8092277),o===9){this.ov(r,a,Bn,9,5722956,.09);for(let c of[-1.7,1.7])this.ov(r,a+c,Bn,.35,10132122,.11)}}else this.ov(r,a+0,46,6,3026482,.08),this.ov(r,a,6,46,3026482,.08)}}buildOverlays(){let t=new we(1,1).rotateX(-Math.PI/2),e=new Gt({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new Nn(t,e,this.overlay.length),i=new ye,o=new ft;this.overlay.forEach((r,a)=>{i.compose(new L(r.x,r.y,r.z),new Qe,new L(r.sx,1,r.sz)),n.setMatrixAt(a,i),n.setColorAt(a,o.set(r.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=Cn.x1-Cn.x0,e=Cn.z1-Cn.z0,n=5.3,i=document.createElement("canvas");i.width=Math.round(t*n),i.height=Math.round(e*n);let o=i.getContext("2d"),r=Tc(21),a=y=>(y-Cn.x0)*n,l=y=>(y-Cn.z0)*n;o.fillStyle="#3d6a2c",o.fillRect(0,0,i.width,i.height);for(let y=0;y<2600;y++)o.fillStyle=`rgba(${r()<.5?"70,120,50":"30,80,30"},0.2)`,o.beginPath(),o.arc(r()*i.width,r()*i.height,(3+r()*14)*n*.5,0,7),o.fill();o.fillStyle="rgba(130,170,80,0.35)";for(let[y,_,w,S]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])o.beginPath(),o.ellipse(a(y),l(_),w*n,S*n,.3,0,7),o.fill();let c=y=>{this.paths.push(y),o.strokeStyle="#cdbd97",o.lineWidth=3.4*n,o.lineCap=o.lineJoin="round",o.beginPath(),y.forEach(([_,w],S)=>S?o.lineTo(a(_),l(w)):o.moveTo(a(_),l(w))),o.stroke()};for(let y of Qr){let _=[];for(let w=0;w<=6.4;w+=.25)_.push([y.x+Math.cos(w)*(y.rx+6),y.z+Math.sin(w)*(y.rz+6)]);c(_)}c([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),c([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),c([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),c([[94,-36],[60,-100],[40,-160],[30,-190]]),c([[0,-412],[0,-330],[0,-260],[0,-215]]),c([[0,-36],[0,-100],[0,-150]]),c([[-94,-190],[-60,-190],[-42,-190]]),c([[94,-190],[60,-190],[42,-190]]);for(let y of Qr)o.fillStyle="#2a4f66",o.beginPath(),o.ellipse(a(y.x),l(y.z),y.rx*n,y.rz*n,0,0,7),o.fill(),o.strokeStyle="#8a8a7c",o.lineWidth=n,o.stroke();let h=new Xn(i);h.colorSpace=qe,h.anisotropy=8;let u=new we(t,e).rotateX(-Math.PI/2),g=new V(u,new Gt({map:h,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));g.position.set((Cn.x0+Cn.x1)/2,.1,(Cn.z0+Cn.z1)/2),this.scene.add(g);for(let y of Qr){let _=new V(new He(1,48).rotateX(-Math.PI/2),new Ns({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));_.scale.set(y.rx,1,y.rz),_.position.set(y.x,.2,y.z),this.scene.add(_)}}distToPath(t,e){let n=1e9;for(let i of this.paths)for(let o=0;o<i.length-1;o++){let[r,a]=i[o],[l,c]=i[o+1],h=l-r,u=c-a,g=Math.max(0,Math.min(1,((t-r)*h+(e-a)*u)/(h*h+u*u||1)));n=Math.min(n,Math.hypot(t-r-h*g,e-a-u*g))}return n}buildRoundabouts(){let t=new Gt({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new Gt({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new Ft({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Jd.forEach(([i,o],r)=>{if(!this.onLand(i,o)||!this.onLand(i+20,o+20)||!this.onLand(i-20,o-20))return;let a=new V(new He(23,48).rotateX(-Math.PI/2),t);a.position.set(i,.12,o);let l=new V(new Ue(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(i,.14,o);let c=new V(new He(9.5,40).rotateX(-Math.PI/2),e);if(c.position.set(i,.16,o),this.scene.add(a,l,c),r===0||r===2){let h=new V(new ne(6.5,7,1.3,24),new Gt({color:12104614,roughness:.8}));h.position.set(i,.7,o);let u=new V(new He(5.8,24).rotateX(-Math.PI/2),new Ns({color:3837112,shininess:120,specular:16777215}));u.position.set(i,1.3,o);let g=new V(new ne(.6,1.1,5,10),h.material);g.position.set(i,3.4,o),this.scene.add(h,u,g),this.fountains.push({x:i,z:o})}})}buildBridges(){this.bridges=[];let o=new Gt({color:3487291,roughness:.85}),r=new Gt({color:12172482,roughness:.6,metalness:.4}),a=new Gt({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let c=l*Bn+32,h=_=>Fo(l+ii,_+ii)||Fo(l+1+ii,_+ii);if(!h(3)||!h(6))continue;let u=l===0;if(!u&&(l+13)%3!==0)continue;let g=new V(new mt(14,1.4,134),o);g.position.set(c,.4,288),this.scene.add(g);let y=new V(new mt(.4,.05,134),new Ft({color:14068010}));y.position.set(c,1.12,288),this.scene.add(y);for(let _ of[-1,1]){let w=new V(new mt(.6,1.4,134),r);w.position.set(c+_*6.8,1.6,288),this.scene.add(w)}for(let _=0;_<4;_++){let w=new V(new mt(5,8,3),r);w.position.set(c,-3,224+(_+.5)*128/4),this.scene.add(w)}if(this.bridges.push(c),u){for(let D of[-1,1])for(let F of[250,326]){for(let z of[-1,1]){let R=new V(new mt(3,84,3),a);R.position.set(c+D*10,84/2,F+z*2.5),this.scene.add(R)}for(let z of[30,58,82]){let R=new V(new mt(2.6,2.4,8),a);R.position.set(c+D*10,z,F),this.scene.add(R)}}for(let D of[80])for(let F of[250,326]){let z=new V(new mt(23,2.6,2.6),a);z.position.set(c,D,F),this.scene.add(z)}let b=new Gt({color:14211292,metalness:.6,roughness:.4}),P=[];for(let D of[-1,1]){let F=[];for(let z=0;z<=24;z++){let R=z/24;F.push(new L(c+D*10,6+74*(2*R-1)**2,250+76*R))}this.scene.add(new V(new cs(new Vi(F),60,.5,6),b));for(let z=1;z<24;z++)P.push(F[z].x,F[z].y,F[z].z,F[z].x,1.8,F[z].z);for(let[z,R]of[[250,-1],[326,1]]){let M=[];for(let H=0;H<=8;H++){let k=H/8;M.push(new L(c+D*10,80-78*k,z+R*40*k))}this.scene.add(new V(new cs(new Vi(M),20,.4,5),b))}}let N=new ve;N.setAttribute("position",new Qt(P,3)),this.scene.add(new ls(N,new Wn({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=k0,i=(u,g,y,_,w,S)=>e.push({x0:g,z0:y,nx:_*sn,nz:w*sn,nf:S*sn,kind:u,col:G0[u][t()*G0[u].length|0]});for(let u of this.blocks){let{bx:g,bz:y,kind:_,u:w,v:S}=u;if(_==="park")continue;let b=Math.hypot(w,S+2),P=Math.max(0,1-b/9);if(_==="downtown"||_==="mid")for(let[N,D]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let F=g+N,z=y+D;if(Gs(F,z,38))continue;let R=t()<.7?3:4,M=t()<.7?3:4,H;_==="downtown"?(H=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(P,1.1))),P>.5&&t()<.16&&(H=42+(t()*14|0),R=M=4)):(H=3+Math.floor(t()*9),t()<.2&&(H=2+(t()*2|0),R=3,M=3));let k=R*n,W=M*n;i(_,F-k/2+(t()-.5)*(22-k),z-W/2+(t()-.5)*(22-W),R,M,H)}else if(_==="resid")for(let N of[-16.7,0,16.7])for(let D of[-16.7,0,16.7]){if(t()<.22)continue;let F=g+N+(t()-.5)*2,z=y+D+(t()-.5)*2;Gs(F,z,34)||i("resid",F-n,z-n,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let N of[-13,13]){if(t()<.1)continue;let D=t()<.5?3:4,F=g+(t()-.5)*10,z=y+N;Gs(F,z,40)||S===9&&Math.abs(N)<8||(i("indus",F-3*n,z-D*n/2,6,D,2+(t()*2|0)),t()<.35&&i("indus",g+(t()<.5?-20:20),z+(N>0?9:-9)*0,1,1,10+(t()*8|0)))}}let o=0;for(let u of e){u.f1=u.nf,u.f2=u.nf;let g=u.nf/sn,y=u.nx/sn,_=u.nz/sn;g>13&&y>=3&&_>=3&&(u.f1=Math.floor(g*(.55+t()*.15))*sn,g>26&&(u.f2=Math.floor(g*.86)*sn)),u.mx=(y-1>>1)*sn,u.mz=(_-1>>1)*sn,u.idx=new Int32Array(u.nx*u.nz*u.nf).fill(-1),u.base=o;let w=0;for(let S=0;S<u.nx;S++)for(let b=0;b<u.nz;b++)for(let P=0;P<u.nf;P++){let N=P<u.f1?0:P<u.f2?1:2,D=!0,F=0,z=u.nx-1,R=0,M=u.nz-1,H=0,k=u.f1-1;N===1&&(F=sn,z=u.nx-1-sn,R=sn,M=u.nz-1-sn,H=u.f1,k=u.f2-1,D=S>=F&&S<=z&&b>=R&&b<=M),N===2&&(F=u.mx,z=u.mx+sn-1,R=u.mz,M=u.mz+sn-1,H=u.f2,k=u.nf-1,D=S>=F&&S<=z&&b>=R&&b<=M),N===0&&u.f1===u.nf&&(k=u.nf-1),D&&(sn>1&&S>F&&S<z&&b>R&&b<M&&P>H&&P<k||(u.idx[(S*u.nz+b)*u.nf+P]=o+w,w++))}u.count=w,o+=w,u.alive=w}this.total=o;let[r,a]=Cy();this.sideMat=new Gt({map:r,emissiveMap:a,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let l=new Gt({color:12434877,roughness:.9}),c=new Nn(new mt(1,1,1),[this.sideMat,this.sideMat,l,l,this.sideMat,this.sideMat],o);c.frustumCulled=!1,this.chunkMesh=c,this.chunks=new _s(c,o,ys*.5),this.cb=new Int32Array(o),this.cix=new Int16Array(o),this.ciz=new Int16Array(o),this.ciy=new Int16Array(o);let h=new ft;e.forEach((u,g)=>{u.id=g,u.w=u.nx*mi,u.d=u.nz*mi,u.h=u.nf*ys,u.cx=u.x0+u.w/2,u.cz=u.z0+u.d/2,u.r=Math.hypot(u.w,u.d)/2;let y=new ft(u.col);for(let _=0;_<u.nx;_++)for(let w=0;w<u.nz;w++)for(let S=0;S<u.nf;S++){let b=u.idx[(_*u.nz+w)*u.nf+S];b<0||(this.cb[b]=g,this.cix[b]=_,this.ciz[b]=w,this.ciy[b]=S,this.chunks.set(b,u.x0+(_+.5)*mi,(S+.5)*ys,u.z0+(w+.5)*mi,0,0,0,mi,ys,mi),h.copy(y).multiplyScalar(.9+t()*.2),c.setColorAt(b,h))}for(let _=Math.floor((u.x0+1024)/32);_<=Math.floor((u.x0+u.w+1024)/32);_++)for(let w=Math.floor((u.z0+1024)/32);w<=Math.floor((u.z0+u.d+1024)/32);w++){let S=_*128+w,b=this.hash.get(S);b||this.hash.set(S,b=[]),b.push(u)}}),this.buildings=e,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.scene.add(c),this.chunks.onImpact=(u,g)=>{let y=u*3;this.dustCb&&this.dustCb(this.chunks.p[y],1,this.chunks.p[y+2],g)},this.chunks.onStep=u=>this.crush(u),this.chunks.onRestore=u=>{this.destroyed--,this.buildings[this.cb[u]].alive++}}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}alive(t,e,n,i){let o=this.cell(t,e,n,i);return o>=0&&this.chunks.state[o]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],i=this.ciz[t],o=this.ciy[t],r=.1+Math.random()*.15;for(let[a,l,c]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let h=this.cell(e,n+a,i+l,o+c);h>=0&&this.chunks.state[h]===0&&this.queueCheck(h,r)}}detachChunk(t,e,n,i,o=1){return this.chunks.detach(t,e,n,i,o)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],i=this.ciz[t],o=this.ciy[t];if(o===0||this.alive(e,n,i,o-1))return!0;for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+r,i+a,o)&&this.alive(e,n+r,i+a,o-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let i=this.buildings[this.cb[t]],o=this.cell(i,Math.floor((e.p[n]-i.x0)/mi),Math.floor((e.p[n+2]-i.z0)/mi),Math.floor((e.p[n+1]-ys*.5-.2)/ys));o>=0&&e.state[o]===0&&(this.detachChunk(o,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(!n||(n.t-=t,n.t>0))continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let i=n.c;if(this.chunks.state[i]===0&&!this.supported(i)){let o=i*3,r=this.chunks;this.detachChunk(i,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(r.p[o],r.p[o+1],r.p[o+2],5)}}this.pending.length>8e3&&(this.pending.length=8e3),this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let i=this.hash.get(Iy(t,n));if(!i)return null;for(let o of i){if(t<o.x0||n<o.z0||t>o.x0+o.w||n>o.z0+o.d||e>o.h||e<0)continue;let r=this.cell(o,Math.floor((t-o.x0)/mi),Math.floor((n-o.z0)/mi),Math.floor(e/ys));if(r>=0&&this.chunks.state[r]===0)return r}return null}raycast(t,e,n=700,i=2.2){let o=new L,r=0;for(let a=i;a<=n;a+=i){if(o.copy(t).addScaledVector(e,a),o.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(o.x,o.y,o.z)!==null){let l=r,c=a;for(let h=0;h<4;h++){let u=(l+c)/2;o.copy(t).addScaledVector(e,u),this.solidAt(o.x,o.y,o.z)!==null?c=u:l=u}return{point:t.clone().addScaledVector(e,c),dist:c,ground:!1}}r=a}return null}randomTarget(t,e){let n=[];for(let r of this.buildings)r.alive>0&&Math.hypot(r.cx-t.x,r.cz-t.z)<e+r.r&&n.push(r);if(!n.length)return null;let i=n[Math.random()*n.length|0],o=null;for(let r=0;r<10;r++){let a=i.base+(Math.random()*i.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==i.id)continue;let l=this.chunks.p[a*3+1];(!o||l>o.y)&&(o=new L(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return o}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let i=this.chunks,o=0,r=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),c=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),h=Math.max(0,t.y-a.h);if(l*l+c*c+h*h>r)continue;let u=a.base+a.count;for(let g=a.base;g<u;g++){if(i.state[g]!==0)continue;let y=g*3,_=i.p[y]-t.x,w=i.p[y+1]-t.y,S=i.p[y+2]-t.z,b=_*_+w*w+S*S;if(b>r)continue;let P=Math.sqrt(b);if(P>e*.7&&Math.random()>1-(P/e-.7)/.3*.95)continue;let N=1-P/e,D=1/(P+.001),F=n*(.3+.7*N)*(.55+Math.random()*.9);this.detachChunk(g,_*D*F,w*D*F*.8+n*.25*N+Math.random()*6,S*D*F,1.4)&&o++}}for(let a of this.sets){let l=a.p;for(let c=0;c<a.n;c++){if(a.state[c]!==0)continue;let h=c*3,u=l[h]-t.x,g=l[h+1]-t.y,y=l[h+2]-t.z,_=Math.hypot(u,g,y);if(_>e*1.25)continue;let w=1/(_+.01),S=n*.6*(1.2-_/(e*1.25));a.detach(c,u*w*S,Math.max(g*w,.3)*S+8,y*w*S,1.5)}}return o}shockBand(t,e,n,i,o){let r=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let c=Math.hypot(l.cx-t.x,l.cz-t.z);if(c+l.r<e||c-l.r>n)continue;let h=l.base+l.count;for(let u=l.base;u<h;u++){if(r.state[u]!==0)continue;let g=u*3;if(r.p[g+1]>i)continue;let y=r.p[g]-t.x,_=r.p[g+2]-t.z,w=Math.hypot(y,_);if(w<e||w>n)continue;let S=1/(w+.01),b=.6+Math.random()*.8;this.detachChunk(u,y*S*o*.6,o*b*(1.2-r.p[g+1]/i*.6),_*S*o*.6,1.4)&&a++}}for(let l of this.sets)for(let c=0;c<l.n;c++){if(l.state[c]!==0)continue;let h=c*3,u=l.p[h]-t.x,g=l.p[h+2]-t.z,y=Math.hypot(u,g);if(y<e||y>n)continue;let _=1/(y+.01);l.detach(c,u*_*o*.7,o*.9,g*_*o*.7,2)}return a}pull(t,e,n,i,o,r){let a=this.chunks,l=0;for(let c of this.buildings){if(c.alive<=0||Math.hypot(c.cx-t.x,c.cz-t.z)-c.r>e)continue;let h=c.base+c.count;for(let u=c.base;u<h;u++){if(a.state[u]!==0)continue;let g=u*3,y=t.x-a.p[g],_=t.y-a.p[g+1],w=t.z-a.p[g+2],S=Math.hypot(y,_,w);if(!(S>e)&&Math.random()<n*(1.2+5*(1-S/e))*i){let b=1/(S+.01);this.detachChunk(u,y*b*12+(Math.random()-.5)*6,8+Math.random()*10,w*b*12+(Math.random()-.5)*6,1.5)}}}for(let c of this.sets){for(let h=0;h<c.n;h++){if(c.state[h]!==0)continue;let u=h*3,g=t.x-c.p[u],y=t.z-c.p[u+2];Math.hypot(g,y)<e&&Math.random()<n*3*i&&c.detach(h,g*.1,12,y*.1,2)}for(let h of c.rubble)if(c.state[h]===2){let u=h*3;Math.hypot(t.x-c.p[u],t.z-c.p[u+2])<e*.8&&Math.random()<n*2&&(c.wake(h),c.v[u+1]=6)}l+=c.attract(t,e,260*i,n,o,.55,r)}for(let c of a.rubble)if(a.state[c]===2){let h=c*3;Math.hypot(t.x-a.p[h],t.z-a.p[h+2])<e*.8&&Math.random()<n*2.5&&(a.wake(c),a.v[h+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(c=>a.state[c]===2)),l+=a.attract(t,e,300*i,n,o,.55,r),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let h=0;h<6e3&&e.length<n;h++){let u=Cn.x0+4+t()*(Cn.x1-Cn.x0-8),g=Cn.z0+4+t()*(Cn.z1-Cn.z0-8);Qr.some(_=>((u-_.x)/(_.rx+5))**2+((g-_.z)/(_.rz+5))**2<1)||Math.sin(u*.045)*Math.cos(g*.05)+Math.sin(u*.11+g*.07)*.5<-.25&&t()<.8||this.distToPath(u,g)<3.4||e.push([u,g])}for(let h of this.blocks)if(h.kind!=="park"){if(h.kind==="resid"){for(let u of[-16.7,0,16.7])for(let g of[-16.7,0,16.7])for(let[y,_]of[[1,1],[-1,-1]])if(t()<.3){let w=h.bx+u+y*8.3,S=h.bz+g+_*8.3;Gs(w,S,26)||e.push([w,S])}}else for(let u=-22;u<=22;u+=11)for(let g of[-1,1])if(!(t()<.5))for(let[y,_]of[[h.bx+u,h.bz+g*26.4],[h.bx+g*26.4,h.bz+u]])Gs(y,_,24)||e.push([y,_])}Jd.forEach(([h,u])=>{if(!(!this.onLand(h,u)||!this.onLand(h+20,u+20)))for(let g=0;g<6;g++)e.push([h+Math.cos(g*1.05)*6.5,u+Math.sin(g*1.05)*6.5])});let i=new ne(.35,.5,4,6).toNonIndexed();i.translate(0,2,0);let o=new pn(3.2,1);o.scale(1,1.25,1),o.translate(0,6.4,0);let r=(h,u)=>{let g=new ft(u),y=new Float32Array(h.attributes.position.count*3);for(let _=0;_<y.length;_+=3)y[_]=g.r,y[_+1]=g.g,y[_+2]=g.b;h.setAttribute("color",new Ye(y,3))};r(i,5913894),r(o,5212730);let a=new Nn(Zd([i,o]),new Gt({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new _s(a,e.length,2.5),c=new ft;e.forEach(([h,u],g)=>{let y=.8+t()*.9;l.set(g,h,.1,u,0,t()*6,0,y,y*(.9+t()*.4),y),c.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(g,c.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(b,P)=>{let N=new ft(P),D=new Float32Array(b.attributes.position.count*3);for(let F=0;F<D.length;F+=3)D[F]=N.r,D[F+1]=N.g,D[F+2]=N.b;b.setAttribute("color",new Ye(D,3))},i=new mt(4.4,.9,2).toNonIndexed();i.translate(0,.75,0);let o=new mt(2.3,.75,1.75).toNonIndexed();o.translate(-.2,1.55,0),n(i,16777215),n(o,3160648);let r=this.lite?300:900,a=new Nn(Zd([i,o]),new Gt({vertexColors:!0,roughness:.4,metalness:.5}),r);a.frustumCulled=!1;let l=new _s(a,r,.8),c=new ft,h=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],u=(Rc+.5)*Bn;for(let b=0;b<r;b++){let P=0,N=0,D=0;for(let F=0;F<40;F++){let z=(Math.floor(t()*26)-13)*Bn+32,R=(t()*2-1)*u,M=(t()<.5?-1:1)*(2+t()*3.2),H=t()<.5;if(P=H?R:z+M,N=H?z+M:R,D=(H?0:e)+(M>0?0:Math.PI),this.onLand(P,N)&&!Gs(P,N,24))break;P=99999}P===99999&&(P=0,N=99999),l.set(b,P,.1,N,0,D,0,1,1,1),c.setHex(h[t()*h.length|0]),a.setColorAt(b,c)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let g=new mt(12,3.2,3).toNonIndexed();g.translate(0,2.4,0);let y=new Nn(g,new Gt({roughness:.6,metalness:.3}),40);y.frustumCulled=!1;let _=new _s(y,40,1.6),w=this.blocks.filter(b=>b.kind==="indus"&&b.v===9);for(let b=0;b<40;b++){if(!w.length){_.set(b,0,.1,99999,0,0,0,1,1,1);continue}let P=w[b/4|0%w.length]||w[0];_.set(b,P.bx-28+b%4*15,.5,P.bz+(b%2?1.7:-1.7)*0,0,0,0,1,1,1),y.setColorAt(b,c.setHex([11680298,3824266,6974042,13144618][b%4]))}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),this.scene.add(y),this.trains=_;let S=[];for(let b of this.blocks)for(let[P,N]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])Gs(b.bx+P,b.bz+N,24)||S.push(b.bx+P,3.6,b.bz+N);this.lamps=new Float32Array(S)}fold(t,e){let n=0,i=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let r=o.base+o.count;for(let a=o.base;a<r;a++){if(i.state[a]!==0)continue;let l=a*3,c=i.p[l]-t.x,h=i.p[l+2]-t.z,u=Math.hypot(c,h);if(u>e)continue;let g=1/(u+1);this.detachChunk(a,-h*g*14+(Math.random()-.5)*8,26+Math.random()*22,c*g*14+(Math.random()-.5)*8,2)&&n++}}for(let o of this.sets)for(let r=0;r<o.n;r++){if(o.state[r]!==0)continue;let a=r*3;Math.hypot(o.p[a]-t.x,o.p[a+2]-t.z)<e&&o.detach(r,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let i of[this.chunks,...this.sets])i.slam(t,e,n)}snap(t,e,n){let i=[],o=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let a=r.base+r.count;for(let l=r.base;l<a;l++){if(o.state[l]!==0||Math.random()>n)continue;let c=l*3;Math.hypot(o.p[c]-t.x,o.p[c+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&i.push([o,l])}}for(let r of this.sets)for(let a=0;a<r.n;a++){if(r.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(r.p[l]-t.x,r.p[l+2]-t.z)<e&&r.detach(a,0,1.5,0,.2)&&i.push([r,a])}return i}rewind(t,e){let n=[];for(let i of[this.chunks,...this.sets])for(let o of i.rewind(t,e))n.push([i,o]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function V0(s){let t={sun:{value:new L(.5,.2,-.85)},horizon:{value:new L(1,.62,.36)},mid:{value:new L(.55,.38,.58)},top:{value:new L(.08,.12,.3)},cloudA:{value:new L(.95,.5,.35)},cloudB:{value:new L(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new Ve({side:je,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      varying vec3 vD; uniform vec3 sun, horizon, mid, top, cloudA, cloudB; uniform float stars, sunGlow;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5;} return s; }
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        vec3 c = mix(horizon, mid, smoothstep(0.0,0.25,y)); c = mix(c, top, smoothstep(0.18,0.8,y));
        float s = max(dot(d, normalize(sun)),0.0);
        c += (vec3(1.0,0.55,0.25) * pow(s, 8.0) * 0.8 + vec3(1.0,0.85,0.6) * pow(s, 220.0) * 3.0) * sunGlow;
        if(d.y > 0.0){ vec2 uv = d.xz / (d.y + 0.18) * 1.6; float cl = smoothstep(0.45,0.8,fbm(uv + 3.0)); vec3 cc = mix(cloudA, cloudB, smoothstep(0.0,0.6,y)); c = mix(c, cc*(0.8+0.5*pow(s,2.0)), cl*0.75*smoothstep(0.0,0.12,y)); }
        float st = step(0.9965, h(floor(d.xz/(d.y+0.3)*220.))) * smoothstep(0.35,0.7,y); c += st*stars;
        if(d.y < 0.0) c = mix(horizon*0.8, top*0.5, smoothstep(0.0,-0.4,d.y));
        gl_FragColor = vec4(c,1.0);
      }`}),n=new V(new Bt(6e3,32,24),e);return n.renderOrder=-10,s.add(n),n.set=i=>{t.sun.value.copy(i.sun),t.horizon.value.set(...i.horizon),t.mid.value.set(...i.mid),t.top.value.set(...i.top),t.cloudA.value.set(...i.cloudA),t.cloudB.value.set(...i.cloudB),t.stars.value=i.stars,t.sunGlow.value=i.sunGlow},n}var W0=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,X0=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,zy=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Pc=class{constructor(t,e,n,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let o=new ve;this.gp=new Ye(this.pos,3).setUsage(gs),this.gc=new Ye(this.col,4).setUsage(gs),this.gs=new Ye(this.size,1).setUsage(gs),o.setAttribute("position",this.gp),o.setAttribute("col",this.gc),o.setAttribute("size",this.gs),this.uniforms={uScale:{value:i}};let r=new Ve({uniforms:this.uniforms,vertexShader:W0,fragmentShader:n?X0:zy,transparent:!0,depthWrite:!1,blending:n?ae:Ri});this.points=new vo(o,r),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,i,o,r,a,l,c,h,u,g,y=.5,_=0){let w=this.i;this.i=(w+1)%this.n;let S=w*3;this.pos[S]=t,this.pos[S+1]=e,this.pos[S+2]=n,this.vel[S]=i,this.vel[S+1]=o,this.vel[S+2]=r,this.life[w]=a,this.max[w]=a,this.s0[w]=l,this.s1[w]=c,this.c0[S]=h[0],this.c0[S+1]=h[1],this.c0[S+2]=h[2],this.c1[S]=u[0],this.c1[S+1]=u[1],this.c1[S+2]=u[2],this.a0[w]=g,this.drag[w]=y,this.grav[w]=_}update(t){let{pos:e,vel:n,life:i,max:o,col:r,size:a,s0:l,s1:c,c0:h,c1:u,a0:g,drag:y,grav:_}=this;for(let w=0;w<this.n;w++){if(i[w]<=0){a[w]=0;continue}i[w]-=t;let S=1-Math.max(i[w],0)/o[w],b=w*3,P=w*4,N=Math.max(0,1-y[w]*t);n[b]*=N,n[b+1]=n[b+1]*N-_[w]*t,n[b+2]*=N,e[b]+=n[b]*t,e[b+1]+=n[b+1]*t,e[b+2]+=n[b+2]*t,e[b+1]<.2&&_[w]>0&&(e[b+1]=.2,n[b+1]*=-.3,n[b]*=.8,n[b+2]*=.8),a[w]=l[w]+(c[w]-l[w])*S,r[P]=h[b]+(u[b]-h[b])*S,r[P+1]=h[b+1]+(u[b+1]-h[b+1])*S,r[P+2]=h[b+2]+(u[b+2]-h[b+2])*S,r[P+3]=g[w]*Math.min(1,S*12)*(1-S)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},gi={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},green:{core:[1.4,3.6,1],mid:[.5,2.4,.3],end:[.05,.4,.05],spark:[2.4,3.4,1.2],light:6356816,ring:7405408},ice:{core:[2.6,3.6,4.6],mid:[1,2.2,3.6],end:[.1,.3,.6],spark:[3,4,4.6],light:10148095,ring:11461887},neon:{core:[3.6,1,3.4],mid:[2.6,.2,2.8],end:[.3,0,.5],spark:[3.6,2.4,3.8],light:16728288,ring:16740592},aqua:{core:[1,3.2,4.4],mid:[.3,1.8,3.6],end:[0,.2,.5],spark:[2.4,3.8,4.6],light:4239615,ring:6342911},steel:{core:[3.6,2.8,2.2],mid:[2.8,1.4,.8],end:[.4,.15,.05],spark:[3.8,3.2,2.6],light:16752736,ring:16760976},sonic:{core:[3.8,3.6,1.2],mid:[3,2.6,.3],end:[.4,.4,0],spark:[3.8,3.8,2],light:16773216,ring:16775296},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},Ic=class{constructor(t,e,n){this.scene=t,this.camera=e;let o=n.domElement.height/2/Math.tan(mn.degToRad(e.fov)/2);this.add=new Pc(t,14e3,!0,o),this.smoke=new Pc(t,5e3,!1,o),this.uScale=o,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new Yn(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new Ue(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let r=new He(1,24);r.rotateX(-Math.PI/2),this._decalGeo=r,this._decalMat=new Ft({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(mn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,i=.9){let o=t.length/3,r=new ve,a=new Float32Array(o*4),l=new Float32Array(o).fill(n);for(let u=0;u<o;u++)a[u*4]=e[0],a[u*4+1]=e[1],a[u*4+2]=e[2],a[u*4+3]=i;r.setAttribute("position",new Ye(t,3)),r.setAttribute("col",new Ye(a,4)),r.setAttribute("size",new Ye(l,1));let c=new Ve({uniforms:{uScale:{value:this.uScale}},vertexShader:W0,fragmentShader:X0,transparent:!0,depthWrite:!1,blending:ae}),h=new vo(r,c);return h.frustumCulled=!1,h.visible=!1,this.scene.add(h),this.glows.push(h),h}flashLight(t,e,n,i){let o=this.lights[0];for(let r of this.lights)if(r.t<=0){o=r;break}else r.t<o.t&&(o=r);o.l.position.copy(t),o.l.color.set(e),o.peak=n,o.dur=i,o.t=i}addRing(t,e,n,i,o=!1,r=1){let a=new Ft({color:e,transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe});a.color.multiplyScalar(2.2);let l=new V(this._ringGeo,a);l.position.copy(t),o&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:i,maxR:n,thick:r})}addDecal(t,e,n){if(this.decals.length>90){let o=this.decals.shift();this.scene.remove(o)}let i=new V(this._decalGeo,this._decalMat);i.position.set(t,.12,e),i.scale.setScalar(n),i.rotation.y=Math.random()*6,this.scene.add(i),this.decals.push(i)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",i={}){let o=gi[n]||gi.fire,{add:r,smoke:a}=this,l=e,c=Math.min(90,14+l*2.2)|0;for(let y=0;y<c;y++){let _=Cc(),w=l*(.5+Math.random()*1.6);r.emit(t.x+_[0]*l*.15,t.y+_[1]*l*.15,t.z+_[2]*l*.15,_[0]*w,_[1]*w*.9+l*.4,_[2]*w,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?o.core:o.mid,o.end,.95,2.4,-2)}r.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],o.core,1,0,0);let h=Math.min(150,20+l*4)|0;for(let y=0;y<h;y++){let _=Cc(),w=l*(2+Math.random()*4);r.emit(t.x,t.y,t.z,_[0]*w,Math.abs(_[1])*w+l,_[2]*w,.6+Math.random()*1.2,.5+l*.04,.05,o.spark,o.mid,1,.8,30)}let u=Math.min(50,8+l*1.2)|0;for(let y=0;y<u;y++){let _=Cc(),w=l*(.2+Math.random()*.6),S=.06+Math.random()*.08;a.emit(t.x+_[0]*l*.3,t.y+Math.abs(_[1])*l*.3,t.z+_[2]*l*.3,_[0]*w,Math.abs(_[1])*w+l*.5+Math.random()*l*.4,_[2]*w,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[S*1.6,S*1.4,S*1.3],[S,S,S],.8,.9,-1.2)}this.flashLight(t,o.light,40+l*14,.5+l*.02),t.y<l*2.2&&!i.noRing&&(this.addRing(new L(t.x,Math.max(.5,t.y*.2),t.z),o.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let g=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+g*.01)))),l>30&&this.flash(.55,"#fff"),o}burst(t,e,n,i,o=1){let r=gi[i]||gi.fire;for(let a=0;a<e;a++){let l=Cc(),c=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*c,l[1]*c,l[2]*c,.3+Math.random()*.6,o*(.6+Math.random()),.05,r.spark,r.mid,1,1.2,10)}}dust(t,e,n,i=4,o=5){for(let r=0;r<i;r++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,o*.5,o*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],i=.28,o=0,r=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),c=[],h=new L().subVectors(e,t),u=h.length();for(let y=0;y<=l;y++){let _=y/l,w=t.clone().addScaledVector(h,_);if(y>0&&y<l){let S=u*r*Math.sin(_*Math.PI)*.6+.3;w.x+=(Math.random()-.5)*S*2,w.y+=(Math.random()-.5)*S*2,w.z+=(Math.random()-.5)*S*2}c.push(w)}let g=[];for(let y=0;y<3;y++){let _=new ve().setFromPoints(c.map(b=>y===0?b:b.clone().add(new L((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),w=new Wn({color:new ft(n[0],n[1],n[2]).multiplyScalar(y===0?1.6:.8),transparent:!0,blending:ae,depthWrite:!1}),S=new as(_,w);S.visible=o<=0,S.frustumCulled=!1,this.scene.add(S),g.push(S)}return this.bolts.push({lines:g,t:i,life:i,delay:o,pts:c,color:n}),c}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let i=n.t/n.dur;if(i>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let o=1-(1-i)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*o)),n.m.material.opacity=(1-i)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let i=n.s,o=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*i,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*i,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*i*o,.6,gi.fire.mid,gi.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*i,10*i,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*o,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(r=>r.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(r=>{this.scene.remove(r),r.geometry.dispose(),r.material.dispose()}),this.bolts.splice(e,1);continue}let i=n.t/n.life,o=.6+.4*Math.random();n.lines.forEach(r=>{r.material.opacity=i*o})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function Cc(){let s=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-s*s);return[e*Math.cos(t),s,e*Math.sin(t)]}function $d(){let s=new Xt,t=new Gt({color:4870496,metalness:.6,roughness:.4}),e=new Ft({color:new ft(1.4,2.6,4.4)}),n=new V(new ne(.09,.09,2.6,8),t);n.position.y=.4,s.add(n);let i=new V(new ne(.55,.55,1.5,14),t);i.rotation.z=Math.PI/2,i.position.y=1.7,s.add(i);for(let r of[-1,1]){let a=new V(new jt(.4,.5,10),t);a.rotation.z=-r*Math.PI/2,a.position.set(r*1,1.7,0),s.add(a);let l=new V(new ie(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(r*.5,1.7,0),s.add(l)}let o=new V(new Bt(.16,8,8),e);return o.position.y=-.95,s.add(o),s}var gn=class{constructor(t,e="king"){let n=e==="mage",i=e==="storm",o=e==="witch",r=e==="titan",a=e==="tech",l=e==="void",c=e==="fire",h=e==="nature",u=e==="trick",g=e==="ice",y=e==="neon",_=e==="aqua",w=e==="mag",S=e==="sonic",b=n||i||o||r||a||l||c||h||u||g||y||_||w||S;this.root=new Xt,t.add(this.root),this.body=new Xt,this.root.add(this.body);let P=new Gt({color:2829622,metalness:.9,roughness:.32}),N=new Gt({color:4869980,metalness:.9,roughness:.28}),D=new Gt({color:3808368,roughness:.85,side:oe}),F=new Gt({color:1904445,roughness:.9,side:oe}),z=new Gt({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new Ft({color:new ft(2.5,.8,3.6)});let R=o?new Gt({color:2754320,roughness:.8}):r?P:i?new Gt({color:14672874,roughness:.9}):D;i&&(P.color.set(5858426),N.color.set(9082026),D.color.set(2371662),F.color.set(1383474),z.color.set(6737151),z.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),o&&(P.color.set(5902108),N.color.set(10099760),D.color.set(11538480),F.color.set(4851220),z.color.set(16734842),z.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),r&&(P.color.set(6965910),N.color.set(13214266),D.color.set(3811930),F.color.set(2364736),z.color.set(16765514),z.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(P.color.set(2767442),N.color.set(14673906),N.metalness=1,N.roughness=.18,D.color.set(1920922),F.color.set(1189962),z.color.set(7268607),z.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(P.color.set(328968),N.color.set(1447454),P.metalness=.3,N.metalness=.4,D.color.set(460555),F.color.set(197381),z.color.set(16777215),z.emissive.set(13156607),z.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),c&&(P.color.set(1707272),N.color.set(3807760),D.color.set(9051141),F.color.set(3803650),z.color.set(16747040),z.emissive.set(16734720),z.emissiveIntensity=1.6,this.glow.color.setRGB(4,1.5,.3)),h&&(P.color.set(3811866),N.color.set(5929530),D.color.set(2779690),F.color.set(1194516),z.color.set(10157920),z.emissive.set(4247584),this.glow.color.setRGB(1.4,3.6,.9)),u&&(P.color.set(928282),N.color.set(1919532),D.color.set(1002026),F.color.set(468506),z.color.set(13148746),z.emissive.set(4259728),z.emissiveIntensity=.9,this.glow.color.setRGB(.8,4,1.6)),g&&(P.color.set(8366280),N.color.set(15267583),N.metalness=.3,D.color.set(10146032),F.color.set(4881064),z.color.set(16777215),z.emissive.set(8442111),this.glow.color.setRGB(2.4,3.6,4.6)),y&&(P.color.set(1312798),N.color.set(2757696),D.color.set(1706542),F.color.set(656404),z.color.set(16728288),z.emissive.set(16720080),z.emissiveIntensity=1.8,this.glow.color.setRGB(3.6,.8,3.4)),_&&(P.color.set(670296),N.color.set(2788016),D.color.set(678538),F.color.set(340040),z.color.set(8448255),z.emissive.set(2142463),this.glow.color.setRGB(.8,3.2,4.4)),w&&(P.color.set(4868690),N.color.set(10132136),N.metalness=1,D.color.set(8001560),F.color.set(3803658),z.color.set(16738864),z.emissive.set(16728080),this.glow.color.setRGB(3.4,1.6,.6)),S&&(P.color.set(2763280),N.color.set(14209088),D.color.set(1710618),F.color.set(657930),z.color.set(16773184),z.emissive.set(16769040),this.glow.color.setRGB(3.8,3.6,.7)),n&&(P.color.set(13482112),N.color.set(15852733),D.color.set(15722194),F.color.set(2915462),z.color.set(16762960),z.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let M=(X,Z,O,it=0,st=0,ot=0)=>{let K=new V(Z,O);return K.position.set(it,st,ot),X.add(K),K},H=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([X,Z])=>new Rt(X,Z)),k=M(this.body,new Er(H,14),D,0,.1,0);k.scale.set(1,1,.8),M(this.body,new ne(.62,.55,.28,12),P,0,2.55,0).scale.z=.8,M(this.body,new mt(.34,.3,.12),z,0,2.55,.5);let W=M(this.body,new ne(.78,.6,1.5,10),N,0,3.3,0);W.scale.z=.7,M(this.body,new mt(.5,1,.12),z,0,3.35,.5).material=z,M(this.body,new ie(.72,.06,6,18),P,0,3.95,0).rotation.x=zc();for(let X of[-1,1]){let Z=new Xt;if(Z.position.set(X*.98,3.95,0),this.body.add(Z),M(Z,new Bt(.5,12,8,0,Math.PI*2,0,Math.PI*.6),P).scale.set(1.15,1,1),i&&M(Z,new Bt(.62,10,8),new Gt({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!b){let O=M(Z,new jt(.16,.9,6),N,X*.25,.45,0);O.rotation.z=-X*.5}M(Z,new ie(.42,.045,6,16),z,0,.05,0).rotation.x=zc()}this.head=new Xt,this.head.position.set(0,4.55,0),this.body.add(this.head);let Q=M(this.head,new Bt(.62,16,12),R,0,.1,-.05);Q.scale.set(1.05,1.15,1.05),!i&&!o&&!r&&!a&&(M(this.head,new jt(.55,.9,12),D,0,.9,-.2).rotation.x=-.35);let tt=M(this.head,new Bt(.42,16,12),o?new Gt({color:15320754,roughness:.7}):P,0,.05,.22);tt.scale.set(.9,1.1,.9),M(this.head,new mt(.5,.28,.2),N,0,-.22,.43),M(this.head,new mt(.08,.5,.1),N,0,.05,.6);for(let X of[-1,1]){let Z=M(this.head,new mt(.2,.055,.06),this.glow,X*.17,.12,.6);if(Z.rotation.z=-X*.28,!b){let O=M(this.head,new jt(.1,.9,6),N,X*.46,.65,.05);O.rotation.z=-X*.7,O.rotation.x=-.2}}M(this.head,new ie(.46,.04,6,16),z,0,.5,.2).rotation.x=zc()-.2,this.arms=[];for(let X of[-1,1]){let Z=new Xt;Z.position.set(X*1,3.9,0),this.body.add(Z);let O=M(Z,new ne(.2,.17,.95,8),D,0,-.45,0),it=new Xt;it.position.set(0,-.95,0),Z.add(it),M(it,new ne(.2,.15,.9,8),N,0,-.42,0),M(it,new Bt(.2,8,6),P,0,0,0);let st=new Xt;st.position.set(0,-.95,0),it.add(st),M(st,new mt(.3,.34,.2),P,0,-.12,0);for(let K=0;K<4;K++)M(st,new mt(.055,.26,.06),N,-.1+K*.067,-.38,0);let ot=M(st,new Bt(.14,8,8),this.glow,0,-.2,.14);ot.name="orb",this.arms.push({sh:Z,el:it,hand:st,s:X,up:O})}let G=new we(2.2,3.7,8,12);if(G.translate(0,-1.85,0),this.cape=new V(G,F),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=G.attributes.position.array.slice(),i){let X=M(this.head,new jt(.36,.95,8),R,0,-.6,.38);X.rotation.x=Math.PI-.15;for(let O of[-1,1]){let it=M(this.head,new jt(.2,1.5,6),R,O*.25,-.85,-.5);it.rotation.x=Math.PI}M(this.head,new ie(.5,.05,6,20),z,0,.45,.15).rotation.x=Math.PI/2,this.hammer=$d(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){k.visible=!1,this.cape.visible=!1,Q.visible=!1,tt.visible=!1;for(let Z of[-1,1]){M(this.body,new ne(.34,.26,1.3,10),N,Z*.38,1.85,0),M(this.body,new ne(.26,.22,1.2,10),P,Z*.38,.65,0),M(this.body,new mt(.5,.3,.85),N,Z*.38,.1,.12),M(this.body,new Bt(.27,8,8),z,Z*.38,1.2,.1);let O=M(this.body,new jt(.12,.5,8),this.glow,Z*.38,-.2,0);O.rotation.x=Math.PI}let X=M(this.body,new ne(.34,.34,.12,20),this.glow,0,3.55,.5);X.rotation.x=Math.PI/2,X.scale.set(1,1,1),M(this.body,new ie(.4,.06,8,24),N,0,3.55,.52);for(let Z=0;Z<3;Z++)M(this.body,new mt(.14,.7,.1),N,(Z-1)*.3,3,.52).rotation.z=(Z-1)*.2;M(this.head,new mt(.86,.9,.9),N,0,.05,.05),M(this.head,new mt(.62,.62,.1),P,0,.12,.52),M(this.head,new mt(.4,.5,.1),N,0,-.15,.55);for(let Z of[-1,1])M(this.head,new mt(.2,.07,.06),this.glow,Z*.17,.2,.585),M(this.head,new mt(.09,.8,.85),N,Z*.47,.05,.05);for(let Z of this.arms){let O=Z.hand.getObjectByName("orb");O&&O.scale.setScalar(2.2),M(Z.hand,new ne(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new Xt,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let X=new Gt({color:197382,roughness:.3,metalness:.6});for(let Z=0;Z<14;Z++){let O=Z/14*Math.PI*2,it=2.3+Z%3*.5,st=M(this.halo,new jt(.22,1.5+Z%4*.35,5),X,Math.cos(O)*it,Math.sin(O)*it,Z%2*.4);st.rotation.z=O-Math.PI/2}M(this.halo,new ie(2,.05,6,64),this.glow),M(this.head,new Bt(.2,8,8),this.glow,0,.42,.52),M(this.body,new ie(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(c){for(let X=0;X<7;X++){let Z=(X-3)*.32,O=M(this.head,new jt(.1,.8+(3-Math.abs(X-3))*.3,6),this.glow,Math.sin(Z)*.55,.55+Math.cos(Z)*.25,0);O.rotation.z=-Z}for(let X of[-1,1])M(this.body,new Bt(.62,10,8),z,X*1,4.1,0).scale.set(1.1,.8,1);M(this.body,new ie(.8,.09,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(h){for(let X of[-1,1])for(let Z=0;Z<3;Z++){let O=M(this.head,new jt(.07,.9-Z*.15,5),N,X*(.3+Z*.12),.6+Z*.28,0);O.rotation.z=-X*(.5+Z*.35)}for(let X=0;X<9;X++){let Z=M(this.body,new Bt(.3,8,6),z,Math.cos(X/9*6.28)*.85,4.05,Math.sin(X/9*6.28)*.5);Z.scale.set(1,.3,1.6),Z.rotation.y=X}M(this.body,new ie(.75,.08,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(u){let X=new Gt({color:1183240,metalness:.9,roughness:.25,emissive:6967312,emissiveIntensity:.5});for(let Z of[-1,1]){let O=M(this.head,new ie(1.1,.07,6,24,2.3),X,Z*.5,.5,0);O.rotation.z=Z>0?.05:Math.PI-.05-2.3+.05,O.rotation.y=0,O.scale.set(.8,1.35,1)}M(this.head,new ie(.6,.08,6,20),X,0,.5,0).rotation.x=zc();for(let Z=0;Z<6;Z++){let O=M(this.body,new we(.25,2.2+Z%3*.7),this.glow,Math.cos(Z/6*6.28)*1.5,2.6,Math.sin(Z/6*6.28)*.9);O.rotation.y=Z,O.material=new Ft({color:new ft(.6,3,1.2),transparent:!0,opacity:.45,side:oe,blending:ae,depthWrite:!1})}}if(g){for(let X=0;X<7;X++){let Z=(X-3)*.38,O=M(this.head,new jt(.1,.7+(3-Math.abs(X-3))*.35,5),N,Math.sin(Z)*.55,.55+Math.cos(Z)*.2,0);O.rotation.z=-Z}for(let X of[-1,1])M(this.body,new jt(.25,1.3,5),N,X*1.1,4.5,0).rotation.z=-X*.4}if(y){M(this.head,new mt(.9,.22,.2),this.glow,0,.12,.6);for(let X=0;X<5;X++)M(this.body,new mt(.45,.45,.45),this.glow,Math.cos(X*1.26)*1.7,3+X%3*.7,Math.sin(X*1.26)*.9).rotation.set(X,X*2,0)}if(_){for(let X=-2;X<=2;X++){let Z=M(this.head,new jt(.14,.9-Math.abs(X)*.15,4),N,0,.7-Math.abs(X)*.1,-.35+X*0);Z.rotation.z=X*.35,Z.rotation.x=-.4}for(let X of[-1,1])M(this.body,new jt(.3,1.5,4),z,X*1.3,3.7,-.2).rotation.z=-X*1.2}if(w){let X=new Xt;X.position.set(0,5.4,0),this.head.add(X);for(let Z of[-1,1])M(X,new mt(.28,1.1,.4),Z>0?z:N,Z*.5,0,0);M(X,new ie(.5,.14,6,14,Math.PI),N,0,.55,0);for(let Z of[-1,1])M(this.body,new mt(.9,.5,.9),N,Z*1.1,4.25,0)}if(S){for(let X of[-1,1]){let Z=M(this.body,new mt(.9,.9,.5),P,X*1.2,4.1,.2);M(Z,new He(.32,14),this.glow,0,0,.26)}M(this.head,new ie(.5,.08,6,16,Math.PI),N,0,.2,0).rotation.y=Math.PI/2}if(o){for(let O of[-1,1]){let it=M(this.head,new jt(.1,1.1,6),z,O*.4,.8,.05);it.rotation.z=-O*.55;let st=M(this.head,new jt(.08,.7,6),z,O*.18,.9,.1);st.rotation.z=-O*.25}M(this.head,new jt(.1,.9,6),z,0,.95,.1),M(this.head,new Bt(.6,12,10),R,0,0,-.25).scale.set(1.05,1.4,1);for(let O of[-1,1]){let it=M(this.head,new jt(.22,1.7,6),R,O*.45,-.6,-.1);it.rotation.x=Math.PI}let Z=M(this.head,new Bt(.09,8,8),this.glow,0,.45,.5);for(let O of this.arms){let it=O.hand.getObjectByName("orb");it&&it.scale.setScalar(1.8)}}if(r){M(this.head,new mt(.75,.55,.5),P,0,-.25,.3);for(let O of[-1,1]){let it=M(this.head,new mt(.12,.5,.1),N,O*.3,.45,.45);it.rotation.z=O*.4}M(this.head,new ne(.55,.62,.35,12),N,0,.55,-.05);let X=this.arms[0].hand;M(X,new mt(.46,.5,.34),N,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((O,it)=>M(X,new Bt(.07,8,8),new Ft({color:new ft(O).multiplyScalar(2.2)}),-.17+it%3*.17,-.05-Math.floor(it/3)*.17,.19))}if(n){M(this.head,new Bt(.09,10,8),this.glow,0,.42,.58),this.halo=new Xt,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[X,Z]of[[2.7,.08],[2.05,.05]])M(this.halo,new ie(X,Z,8,64),z);for(let X=0;X<12;X++){let Z=X/12*Math.PI*2,O=M(this.halo,new mt(.26,.5,.08),this.glow,Math.cos(Z)*2.4,Math.sin(Z)*2.4,0);O.rotation.z=Z}M(this.body,new ie(.66,.1,6,18),z,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new Rt,this.vel=new L,this.aimDir=new L(0,0,-1),this._v=new L,this.light=new Yn(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),i=this.handPos(1);return n.add(i).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new L).add(new L(0,0,0))}update(t,e,n,i){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let o=e-this.root.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),this.root.rotation.y+=o*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let r=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*r-n.z*a,c=n.x*a+n.z*r;this.lean.x+=(-c/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let h=this.cast;for(let _ of this.arms){let w=Math.sin(this.t*2+_.s)*.06;_.sh.rotation.z=mn.lerp(_.s*.25+w,_.s*.12,h),_.sh.rotation.x=mn.lerp(.1,-1.45,h),_.el.rotation.x=mn.lerp(-.25,-.15,h)}let u=this.cape.geometry.attributes.position,g=this.capeBase,y=Math.min(1,n.length()/60);for(let _=0;_<u.count;_++){let w=g[_*3],S=g[_*3+1],b=Math.min(1,-S/3.7);u.array[_*3+2]=g[_*3+2]+b*(.35+y*1.4)+Math.sin(this.t*3+S*1.6+w)*.16*b,u.array[_*3]=w+Math.sin(this.t*2+S)*.08*b}u.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function zc(){return Math.PI/2}var Ly="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Dy=`
varying vec2 vUv; uniform float time; uniform float glow;
void main(){
  vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
  float sw = a + (1.0 - r) * 7.0 - time * 2.2;
  float bands = 0.5 + 0.5 * sin(sw * 4.0 + r * 18.0 - time * 7.0);
  vec3 deep = vec3(0.02, 0.0, 0.06);
  vec3 hot = mix(vec3(2.4, 0.25, 1.4), vec3(3.4, 1.8, 0.45), bands);
  float k = clamp(glow * (1.0 - r * 0.55), 0.0, 1.0);
  vec3 c = mix(deep, hot, k * (0.35 + 0.65 * bands));
  c += vec3(3.5, 2.5, 1.5) * pow(max(0.0, 1.0 - r), 5.0) * glow;
  if (r > 1.0) discard;
  gl_FragColor = vec4(c, 1.0);
}`,jr=mn.lerp,Kd=mn.clamp;function Ny(s,t,e,n){let i=s.clone().sub(e),o=i.dot(t),r=i.dot(i)-n*n,a=o*o-r;if(a<0)return null;let l=-o-Math.sqrt(a);return l>0?l:-o+Math.sqrt(a)>0?.01:null}var Lc=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new L,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new Xt;this.scene.add(t);let e=new Gt({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new Gt({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),i=new Gt({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),o=new pn(70,4),r=o.attributes.position,a=new L;for(let g=0;g<r.count;g++){a.fromBufferAttribute(r,g);let y=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(y),r.setXYZ(g,a.x,a.y,a.z)}o.computeVertexNormals(),this.core=new V(o,e),t.add(this.core),this.veinMat=new Ft({color:new ft(3,.8,.5)}),this.veinBase=new ft(3,.8,.5);for(let g=0;g<22;g++){let y=new L(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),_=new L(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),w=[];for(let S=0;S<=26;S++){let b=S/26,P=y.clone().lerp(_,b).normalize();P.x+=Math.sin(b*19+g)*.04,P.y+=Math.cos(b*23+g)*.04,P.normalize().multiplyScalar(71.2),P.z>52&&Math.hypot(P.x,P.y)<55&&(P.z=52),w.push(P)}t.add(new V(new cs(new Vi(w),26,.7,4),this.veinMat))}for(let g=0;g<60;g++){let y=new L(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(y.z>.5&&Math.hypot(y.x,y.y)<.8)continue;let _=10+Math.random()*22,w=new V(new jt(3+Math.random()*4,_,5),n);w.geometry.rotateX(Math.PI/2),w.position.copy(y).multiplyScalar(68),w.lookAt(y.clone().multiplyScalar(200)),t.add(w)}let l=new V(new ne(56,50,26,40,1,!0).rotateX(Math.PI/2),new Gt({color:1182746,roughness:.5,metalness:.6,side:oe}));l.position.z=58,t.add(l);let c=new V(new ie(56,9,12,56),n);c.position.z=71,t.add(c),this.mawU={time:{value:0},glow:{value:.35}};let h=new V(new He(50,48),new Ve({uniforms:this.mawU,vertexShader:Ly,fragmentShader:Dy}));h.position.z=52,t.add(h),this.rings=[];for(let[g,y,_,w,S]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let b=new Xt;b.position.z=_,t.add(b);for(let P=0;P<g;P++){let N=P/g*Math.PI*2,D=new V(new jt(3.8,w,6).rotateX(Math.PI/2),i);D.position.set(Math.cos(N)*y,Math.sin(N)*y,0),D.lookAt(0,0,_-0+w*2.2+30),b.add(D)}this.rings.push({g:b,dir:S,spd:.25+.1*Math.abs(S)})}this.eyes=[];let u=new Ft({color:new ft(3.4,.4,2.2)});for(let g of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let y=new L(...g).normalize().multiplyScalar(69),_=new V(new Bt(6,14,10),u);_.position.copy(y),_.scale.set(1,.7,1),_.lookAt(y.clone().multiplyScalar(2)),t.add(_),this.eyes.push(_)}this.tent=[];for(let g=0;g<6;g++){let y=g/6*Math.PI*2+.3,_=new L(Math.cos(y),Math.sin(y),-.55).normalize(),w=[];for(let P=0;P<18;P++){let N=new V(new Bt(1,10,8),P%3===2?n:e),D=jr(11,2.2,P/17);N.scale.setScalar(D),t.add(N),w.push(N)}let S=new L().crossVectors(_,new L(0,1,.2)).normalize(),b=new L().crossVectors(_,S).normalize();this.tent.push({base:_,side:S,up:b,segs:w,ph:g*1.3})}this.rocks=[];for(let g=0;g<30;g++){let y=new V(new pn(2+Math.random()*6,0),e);t.add(y),this.rocks.push({m:y,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new Yn(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new L(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:Ny(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new L(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,i=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let o=i.pos.x-this.pos.x,r=i.pos.z-this.pos.z,a=Math.hypot(o,r),c=Math.atan2(o,r)-this.yaw;if(c=Math.atan2(Math.sin(c),Math.cos(c)),this.yaw+=c*Math.min(1,t*1.6),this.state!=="dying"){let w=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,S=230+Math.sin(this.time*.6)*14,b=Math.min(1,t*.5),P=a>1?-o/a:0,N=a>1?-r/a:1,D=i.pos.x+P*w,F=i.pos.z+N*w,z=this.state==="intro"?.9:.35;this.pos.x=jr(this.pos.x,D,Math.min(1,t*z*.6)),this.pos.z=jr(this.pos.z,F,Math.min(1,t*z*.6)),this.pos.y=jr(this.pos.y,S,b)}let h=this.state==="dying"?1:0;this.group.position.copy(this.pos),h&&this.group.position.add(new L((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let u=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(w=>{w.g.rotation.z+=t*w.dir*w.spd*u*(1+this.glow*2)}),this.tent.forEach(w=>{let S=w.base.clone().multiplyScalar(60);for(let b=0;b<w.segs.length;b++){let P=b/(w.segs.length-1),N=22*P*P+4*P,D=w.base.clone().addScaledVector(w.side,Math.sin(this.time*1.4+w.ph+b*.35)*.55*P).addScaledVector(w.up,Math.cos(this.time*1.1+w.ph*.7+b*.3)*.45*P).normalize();S.addScaledVector(D,11.5-4*P),w.segs[b].position.copy(S)}}),this.rocks.forEach(w=>{w.a+=t*w.s,w.m.position.set(Math.cos(w.a)*w.r,w.y,Math.sin(w.a)*w.r*.7),w.m.rotation.x+=t,w.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let g=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+g*.5+Math.sin(this.time*3)*.15);for(let w of this.eyes)w.material.color.setRGB(3.4+g*2,.4,2.2-g*1.2);let y=this.attack?this.attack.glow??1:.35;this.glow=jr(this.glow,y,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let _=this.mouth();if(Math.random()<.7&&n.add.emit(_.x+(Math.random()-.5)*40,_.y+(Math.random()-.5)*40,_.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,_,i):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let w=this.orbs.length-1;w>=0;w--){let S=this.orbs[w];S.m.position.addScaledVector(S.v,t),S.life-=t;let b=S.m.position;n.add.emit(b.x,b.y,b.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let P=b.distanceTo(i.pos)<12,N=b.y<=1||e.city.solidAt(b.x,b.y,b.z)!==null;(P||N||S.life<=0)&&(this.scene.remove(S.m),this.orbs.splice(w,1),e.explode(b.clone(),26,75,"crimson",!0,!0),b.distanceTo(i.pos)<38&&e.hurt(170))}for(let w of this.marks)w.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,i=n.x-this.pos.x,o=n.z-this.pos.z,r=Math.hypot(i,o)||1,a=-o/r,l=i/r,c=150;this.attack.T0=new L(n.x-a*c,0,n.z-l*c),this.attack.T1=new L(n.x+a*c,0,n.z+l*c);for(let g of[this.attack.T0,this.attack.T1]){let y=new V(new Ue(12,16,32).rotateX(-Math.PI/2),new Ft({color:new ft(3,.3,.3),transparent:!0,blending:ae,depthWrite:!1}));y.position.set(g.x,1,g.z),this.scene.add(y),this.marks.push(y)}let h=new ve().setFromPoints([this.attack.T0,this.attack.T1]),u=new as(h,new Wn({color:new ft(3,.3,.3),transparent:!0}));u.position.y=1,u.material.opacity=.8,this.scene.add(u),this.marks.push(u),this.beam=this.beam||{core:new V(new ne(1,1,1,16,1,!0),new Ft({color:new ft(5,3.5,4),transparent:!0,blending:ae,depthWrite:!1})),glow:new V(new ne(1,1,1,16,1,!0),new Ft({color:new ft(3,.35,1.2),transparent:!0,opacity:.5,blending:ae,depthWrite:!1}))};for(let g of[this.beam.core,this.beam.glow])g.frustumCulled=!1,g.visible=!1,this.scene.add(g)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let i=this.attack,o=this.ctx,r=o.fx;if(i.t+=t,i.kind===0){if(i.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,c=60+Math.random()*80,h=new L(e.x+Math.cos(l)*c,e.y+Math.sin(l)*c,e.z+(Math.random()-.5)*c),u=e.clone().sub(h).multiplyScalar(2.2);r.add.emit(h.x,h.y,h.z,u.x,u.y,u.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}r.doShake(.3+i.t*.25),r.flashLight(e,16726688,400*i.t,.12),i.t>2.4&&(i.phase=1,i.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),o.sfx.boom(5,1),o.sfx.rumble(3.4,1),r.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(i.phase===1){let a=Kd(i.t/3.4,0,1),l=a*a*(3-2*a),c=i.T0.clone().lerp(i.T1,l),h=c.clone().sub(e).normalize(),u=o.city.raycast(e,h,2200,3),g=u?u.point:c.clone(),y=e.distanceTo(g),_=e.clone().add(g).multiplyScalar(.5),w=new Qe().setFromUnitVectors(new L(0,1,0),h.clone()),S=1+Math.sin(this.time*40)*.12;for(let[D,F]of[[this.beam.core,3.2*S],[this.beam.glow,9*S]])D.position.copy(_),D.quaternion.copy(w),D.scale.set(F,y,F);i.tick-=t,r.doShake(1),r.flashLight(g,16726656,600,.12);for(let D=0;D<36;D++){let F=Math.random()*y,z=e.clone().addScaledVector(h,F);r.add.emit(z.x+(Math.random()-.5)*8,z.y+(Math.random()-.5)*8,z.z+(Math.random()-.5)*8,h.x*120,h.y*120,h.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let D=0;D<6;D++)r.add.emit(g.x,g.y,g.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);i.tick<=0&&(i.tick=.09,o.city.blast(g,20,52),r.explosion(g,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&r.addFire(new L(g.x,Math.max(0,g.y-3),g.z),14));let b=g.clone().sub(e),P=Kd(n.pos.clone().sub(e).dot(b)/b.lengthSq(),0,1);e.clone().addScaledVector(b,P).distanceTo(n.pos)<20&&o.hurt(260*t),i.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(i.kind===1)if(i.phase===0)i.glow=1,i.t>1&&(i.phase=1,i.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",o.sfx.rumble(5,1),o.sfx.charge(4.5,1));else{let l=Kd(i.t/1.2,0,1);o.city.pull(e,520,t,1.3*l,45,(u,g,y)=>{Math.random()<.2&&r.add.emit(u,g,y,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let u=0;u<90;u++){let g=Math.random()*6.28,y=(Math.random()-.3)*1.2,_=120+Math.random()*380,w=new L(e.x+Math.cos(g)*Math.cos(y)*_,e.y+Math.sin(y)*_*.8,e.z+Math.sin(g)*Math.cos(y)*_),S=e.clone().sub(w).multiplyScalar(.9);r.add.emit(w.x,Math.max(2,w.y),w.z,S.x,S.y,S.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}r.doShake(.6),r.flashLight(e,16726688,500,.1);let c=e.clone().sub(n.pos),h=c.length();if(h<640){let u=150*Math.pow(1-h/640,.75)*l;o.push(c.normalize().multiplyScalar(u*t))}h<55&&o.hurt(420*t),i.t>5.2&&(o.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(i.glow=.9,i.tick-=t,i.tick<=0&&i.shots<9){i.tick=.3,i.shots++,o.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,i.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),c=new V(new Bt(8,14,10),new Ft({color:new ft(3.6,.8,1.8)}));c.position.copy(e),this.scene.add(c),this.orbs.push({m:c,v:l.multiplyScalar(190),life:9}),r.burst(e,20,60,"crimson",3)}i.shots>=9&&i.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(new L((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"crimson",!0,!0),n.addRing(i,16736320,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};var Zi=5e5,Jn=256,Dc=128,Y0=3900,Nc=Math.ceil(Y0/Jn),Hc=1340,kn=9e3;function si(s,t,e){let n=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296}function Qd(s,t,e){let n=Math.floor(s),i=Math.floor(t),o=s-n,r=t-i,a=o*o*(3-2*o),l=r*r*(3-2*r),c=si(n,i,e),h=si(n+1,i,e),u=si(n,i+1,e),g=si(n+1,i+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+g)*a*l}function Hy(s,t){return .55*Qd(s/14e3,t/14e3,7)+.3*Qd(s/4200,t/4200,11)+.15*Qd(s/1300,t/1300,13)}function q0(s){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle=s?"#000":"#d8d4cc",e.fillRect(0,0,64,64),[[6,6],[38,6],[6,38],[38,38]].forEach(([o,r],a)=>{e.fillStyle=s?a===2?"#000":"#ffc070":"#24313f",e.fillRect(o,r,20,20)});let i=new Xn(t);return i.wrapS=i.wrapT=Ls,i.anisotropy=4,s?i.colorSpace=qe:i.colorSpace=qe,i}function By(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#7d7f7a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){let o=105+Math.random()*40;e.fillStyle=`rgb(${o},${o+2},${o-4})`,e.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*10,3+Math.random()*10)}e.fillStyle="#2b2d31";for(let i of[0,256])e.fillRect(i-14,0,28,512),e.fillRect(0,i-14,512,28),e.fillRect(i-14+512,0,28,512),e.fillRect(0,i-14+512,512,28);e.fillStyle="#d8c060";for(let i of[0,256])for(let o=0;o<512;o+=32)e.fillRect(i-1,o,2,16),e.fillRect(o,i-1,16,2);e.fillStyle="#5a5c60";for(let i of[0,256])e.fillRect(i-18,0,4,512),e.fillRect(i+14,0,4,512),e.fillRect(0,i-18,512,4),e.fillRect(0,i+14,512,4);let n=new Xn(t);return n.wrapS=n.wrapT=Ls,n.colorSpace=qe,n.anisotropy=8,n.repeat.set(36,36),n}var Bc=class{constructor(t,e){this.scene=t,this.fx=e,this.dead=new Set,this.falling=[],this.cx=1e9,this.cz=1e9,this.n=0,this.killed=0,this.bx=new Float32Array(kn),this.bz=new Float32Array(kn),this.bw=new Float32Array(kn),this.bd=new Float32Array(kn),this.bh=new Float32Array(kn),this.by=new Float32Array(kn),this.cg=new Array(3e4),this.cc=new Int16Array(3e4*3),this.cb=new Uint8Array(3e4),this.key=new Float64Array(kn),this.top=new Int32Array(kn),this.col=new Float32Array(kn*3),this.gone=new Uint8Array(kn);let n=q0(!1),i=q0(!0);this.mat=new Gt({map:n,emissiveMap:i,emissive:16777215,emissiveIntensity:.6,roughness:.7,metalness:.25}),this.mat.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`)},this.mesh=new Nn(new mt(1,1,1).translate(0,.5,0),this.mat,kn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceColor=new ki(new Float32Array(kn*3),3),this.mesh.instanceMatrix.setUsage(gs),t.add(this.mesh);let o=By();this.land=new V(new we(9216,9216).rotateX(-Math.PI/2),new Gt({map:o,roughness:.95,metalness:0})),this.land.material.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("void main() {",`void main() { if (abs(vWp.x) < ${Hc.toFixed(1)} && abs(vWp.z) < ${Hc.toFixed(1)}) discard;`)},this.land.position.y=-.05,this.land.receiveShadow=!1,t.add(this.land),this.m=new ye,this.q=new Qe,this.s=new L,this.p=new L,this.c=new ft;let r=3e4;this.MC=r,this.cmesh=new Nn(new mt(1,1,1),this.mat,r),this.cmesh.frustumCulled=!1,this.cmesh.count=r,this.cmesh.instanceColor=new ki(new Float32Array(r*3),3),this.cmesh.instanceMatrix.setUsage(gs),this.bs=new _s(this.cmesh,r,4),this.bs.hr=new Float32Array(r);for(let a=0;a<r;a++)this.bs.state[a]=3,this.bs.set(a,0,-9999,0,0,0,0,0,0,0);this.free=[];for(let a=r-1;a>=0;a--)this.free.push(a);this.groups=[],this.pend=[],this.ax=0,this.az=0,this.cmesh.position.set(0,0,0),t.add(this.cmesh),this.bs.onImpact=(a,l)=>{if(l>22&&this.dustBudget>0&&Math.random()<.12){this.dustBudget--;let c=a*3;this.fx.dust(this.bs.p[c]+this.ax,2,this.bs.p[c+2]+this.az,5,12)}},this.dustBudget=0,this.hit=null}shatter(t){let e=this.bw[t],n=this.bd[t],i=this.bh[t],o=this.top[t],r=o>=0?this.bh[o]:0,a=Math.max(3,Math.min(8,Math.round(e/8))),l=Math.max(3,Math.min(8,Math.round(n/8))),c=Math.max(4,Math.min(26,Math.ceil(i/7))),h=r>0?3:0,u=c+h,g=(G,X,Z)=>G===0||X===0||G===a-1||X===l-1||Z===0||Z===c-1,y=h;for(let G=0;G<a;G++)for(let X=0;X<l;X++)for(let Z=0;Z<c;Z++)g(G,X,Z)&&y++;if(y>this.free.length){let G=this.groups.shift();if(G)for(let X of G.ids)this.bs.kill(X),this.free.push(X),G.alive=!1}if(y>this.free.length)return!1;let _=this.bx[t],w=this.bz[t];if(this.groups.length===0&&Math.hypot(_-this.ax,w-this.az)>3e3)this.ax=_,this.az=w,this.cmesh.position.set(this.ax,0,this.az);else if(Math.hypot(_-this.ax,w-this.az)>3e4)return!1;let S={nx:a,nz:l,nf:u,nfm:c,ids:[],idx:new Int32Array(a*l*u).fill(-1),alive:!0,nxt:0,hit:this.hit},b=e/a,P=n/l,N=i/c,D=r/Math.max(1,h),F=this.bs,z=this.c.setRGB(this.col[t*3],this.col[t*3+1],this.col[t*3+2]),R=(G,X,Z,O,it,st,ot,K,Ut)=>{let $t=this.free.pop();S.idx[(G*l+X)*u+Z]=$t,S.ids.push($t),F.state[$t]=0,F.hr[$t]=K/2,F.set($t,O-this.ax,it,st-this.az,0,0,0,ot,K,Ut),this.cmesh.setColorAt($t,z.clone().multiplyScalar(.92+Math.random()*.16)),this.cb[$t]=0,this.cg[$t]=S,this.cc[$t*3]=G,this.cc[$t*3+1]=X,this.cc[$t*3+2]=Z};for(let G=0;G<a;G++)for(let X=0;X<l;X++)for(let Z=0;Z<c;Z++)g(G,X,Z)&&R(G,X,Z,_-e/2+(G+.5)*b,(Z+.5)*N,w-n/2+(X+.5)*P,b,N,P);let M=a-1>>1,H=l-1>>1;for(let G=0;G<h;G++)R(M,H,c+G,_,i+(G+.5)*D,w,e*.62,D,n*.62);this.cmesh.instanceMatrix.needsUpdate=!0,this.cmesh.instanceColor.needsUpdate=!0,this.groups.push(S);let k=this.hit,W=this.bs,Q=0,tt=(G,X)=>{let Z=G*3,O=W.p[Z]+this.ax-(k?k.c.x:_),it=W.p[Z+2]+this.az-(k?k.c.z:w),st=Math.hypot(O,it)+.01,ot=(k?k.f:30)*X*(.5+Math.random()*.8);this.detach(S,G,O/st*ot,6+Math.random()*14+ot*.25,it/st*ot,1.2)};for(let G of S.ids){let X=G*3;k&&k.c.distanceTo(this.p.set(W.p[X]+this.ax,W.p[X+1],W.p[X+2]+this.az))<k.R*.55&&(tt(G,1),Q++)}if(!Q)for(let G of S.ids)this.cc[G*3+2]===0&&Math.random()<.6&&(tt(G,.25),Q++);return!0}detach(t,e,n,i,o,r){if(!this.bs.detach(e,n,i,o,r))return!1;let a=this.cc[e*3],l=this.cc[e*3+1],c=this.cc[e*3+2];for(let[h,u,g]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let y=this.cell(t,a+h,l+u,c+g);y>=0&&this.bs.state[y]===0&&this.pend.push({c:y,t:.12+Math.random()*.2})}return!0}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}live(t,e,n,i){let o=this.cell(t,e,n,i);return o>=0&&this.bs.state[o]===0}supportedBlock(t){let e=this.cg[t],n=this.cc[t*3],i=this.cc[t*3+1],o=this.cc[t*3+2];if(o===0||this.live(e,n,i,o-1))return!0;if(o>=e.nfm)return!1;for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.live(e,n+r,i+a,o)&&this.live(e,n+r,i+a,o-1))return!0;return!1}setWin(t){this.mat.emissiveIntensity=t*.55}gen(t,e){let n=Math.floor(t/Jn),i=Math.floor(e/Jn);this.cx=n,this.cz=i;let o=0;this.baseX=n*Jn,this.baseZ=i*Jn,this.mesh.position.set(this.baseX,0,this.baseZ);let r=[[.78,.76,.72],[.62,.66,.72],[.7,.62,.5],[.5,.56,.66],[.82,.8,.76],[.46,.5,.56],[.72,.5,.42]];for(let a=n-Nc;a<=n+Nc;a++)for(let l=i-Nc;l<=i+Nc;l++)for(let c=0;c<4;c++){let h=a*Jn+(c&1)*Dc+Dc/2,u=l*Jn+(c>>1)*Dc+Dc/2;if(Math.abs(h)<Hc+40&&Math.abs(u)<Hc+40||Math.abs(h)>Zi||Math.abs(u)>Zi||Math.hypot(h-t,u-e)>Y0)continue;let g=((a+4096)*8192+(l+4096))*4+c;if(this.dead.has(g))continue;let y=Hy(h,u),_=si(a,l,c*3+1),w=si(a,l,c*3+2),S=si(a,l,c*3+3);if(_<.1-y*.08)continue;if(o>=kn-2)break;let b=40+w*54,P=40+S*54,N=14+Math.pow(si(a,l,c+40),2)*(30+y*y*520),D=(si(a,l,c+50)-.5)*10,F=(si(a,l,c+60)-.5)*10,z=r[si(a,l,c+70)*r.length|0],R=.85+si(a,l,c+80)*.3,M=-1,H=o++;this.bx[H]=h+D,this.bz[H]=u+F,this.bw[H]=b,this.bd[H]=P,this.bh[H]=N,this.by[H]=0,this.key[H]=g,this.gone[H]=0,this.top[H]=-1,this.col.set([z[0]*R,z[1]*R,z[2]*R],H*3),N>90&&o<kn-2&&(M=o++,this.bx[M]=h+D,this.bz[M]=u+F,this.bw[M]=b*.62,this.bd[M]=P*.62,this.bh[M]=N*.35,this.by[M]=N,this.key[M]=g,this.gone[M]=0,this.top[M]=-2,this.col.set([z[0]*R*.9,z[1]*R*.9,z[2]*R],M*3),this.top[H]=M)}this.n=o,this.mesh.count=o,this.falling.length=0;for(let a=0;a<o;a++)this.write(a,1,0),this.mesh.setColorAt(a,this.c.setRGB(this.col[a*3],this.col[a*3+1],this.col[a*3+2]));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}write(t,e,n){this.p.set(this.bx[t]-this.baseX,this.by[t]*(this.top[t]===-2,1),this.bz[t]-this.baseZ),this.s.set(this.bw[t],Math.max(.001,this.bh[t]*e),this.bd[t]),this.q.setFromAxisAngle(this.p.set(1,0,0),0),n&&this.q.setFromEuler(new yn(n*.12,0,n*.08)),this.p.set(this.bx[t]-this.baseX,this.by[t]*e,this.bz[t]-this.baseZ),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(t,this.m)}kill(t){if(this.gone[t])return;this.gone[t]=1,this.dead.add(this.key[t]),this.killed++;let e=this.top[t];e>=0&&!this.gone[e]&&(this.gone[e]=1),this.shatter(t)?(this.write(t,1e-4,0),e>=0&&this.write(e,1e-4,0),this.mesh.instanceMatrix.needsUpdate=!0):(this.falling.push({i:t,t:0}),e>=0&&this.falling.push({i:e,t:0})),this.fxBudget>0&&(this.fxBudget--,this.fx.dust(this.bx[t],Math.min(30,this.bh[t]*.4),this.bz[t],6,14),Math.random()<.3&&this.fx.addFire(new L(this.bx[t],3,this.bz[t]),7))}scan(t,e,n,i){this.fxBudget=40,this.dustBudget=30;let o=0;for(let r=0;r<this.n;r++){if(this.gone[r]||this.top[r]===-2)continue;let a=this.bx[r]-t,l=this.bz[r]-e;a*a+l*l>(n+70)*(n+70)||i(r,a,l)&&(this.kill(r),o++)}return o}blast(t,e){return this.hit={c:t.clone?t.clone():t,R:e,f:45},this.scan(t.x,t.z,e,(n,i,o)=>{let r=Math.max(0,Math.abs(i)-this.bw[n]/2),a=Math.max(0,Math.abs(o)-this.bd[n]/2),l=Math.max(0,t.y-this.bh[n]*1.2);return r*r+a*a+l*l<e*e*1.1})}band(t,e,n,i){return this.hit={c:t,R:0,f:55},this.scan(t.x,t.z,n,(o,r,a)=>{let l=Math.hypot(r,a);return l>=e-20&&l<=n+20&&this.by[o]<i})}disc(t,e,n){return this.hit={c:t,R:0,f:40},this.scan(t.x,t.z,e,(i,o,r)=>Math.hypot(o,r)<e&&Math.random()<n)}update(t,e){let n=Math.floor(t.x/Jn),i=Math.floor(t.z/Jn);this.land.position.set(Math.round(t.x/Jn)*Jn,-.05,Math.round(t.z/Jn)*Jn),(n!==this.cx||i!==this.cz)&&this.gen(t.x,t.z);for(let o=this.pend.length-1;o>=0;o--){let r=this.pend[o];if(r.t-=e,r.t>0)continue;this.pend[o]=this.pend[this.pend.length-1],this.pend.pop();let a=r.c;this.bs.state[a]!==0||!this.cg[a]||!this.cg[a].alive||this.supportedBlock(a)||this.detach(this.cg[a],a,(Math.random()-.5)*6,-1,(Math.random()-.5)*6,.6)}if(this.pend.length>6e3&&(this.pend.length=6e3),this.bs.update(e),this.falling.length){for(let o=this.falling.length-1;o>=0;o--){let r=this.falling[o];r.t+=e;let a=Math.min(1,r.t/.9);this.write(r.i,1-a*a,a),a>=1&&(this.write(r.i,1e-4,0),this.falling.splice(o,1))}this.mesh.instanceMatrix.needsUpdate=!0}}};function Z0(s){let{fx:t,city:e,sfx:n,P:i,look:o,scene:r,explode:a,later:l,vol:c,gaim:h,gboss:u,aimBoss:g,bossPoint:y,groundPoint:_,hand:w,setInv:S,ups:b,setSlow:P,heal:N,getHero:D,setDist:F,held:z}=s,R=(d,v)=>d>=v&&(!z()||d>=v*3),M=(d,v,f)=>new L(d,v,f),H=d=>b.push(d),k=()=>Math.random()*6.283,W=(d,v,f)=>{let E=u();E&&E.alive&&E.contains(d,v)&&E.damage(f,d)},Q=()=>{let d=M(o.x,0,o.z);return d.lengthSq()<1e-4&&d.set(0,0,-1),d.normalize()},tt=(d,v=1)=>new ft(d[0]*v,d[1]*v,d[2]*v),G=(d,v=1,f=!0)=>new Ft({color:tt(d),transparent:v<1||f,opacity:v,blending:f?ae:Ri,depthWrite:!1,side:oe}),X=(d,v,f=.5)=>new Gt({color:d,metalness:.7,roughness:.35,emissive:v,emissiveIntensity:f}),Z=(d,v=.9)=>new V(new ne(1,1,1,24,1,!0),G(d,v)),O=(...d)=>d.forEach(v=>r.remove(v)),it=(d,v,f,E=.04,x=[1,1,1])=>{for(let p=0;p<v;p++)t.smoke.emit(d.x+(Math.random()-.5)*8,d.y+(Math.random()-.5)*8,d.z+(Math.random()-.5)*8,(Math.random()-.5)*12,3+Math.random()*8,(Math.random()-.5)*12,2,f*.4,f,[E*x[0],E*x[1],E*x[2]],[0,0,0],.8,.5,0)},st=(d,v,f,E=20,x=.5,p=3)=>{for(let m=0;m<v;m++)t.add.emit(d.x,d.y,d.z,(Math.random()-.5)*E,(Math.random()-.5)*E,(Math.random()-.5)*E,x,p,.2,f,[f[0]*.2,f[1]*.2,f[2]*.2],.9,1,0)},ot=(d,v)=>{for(let f in v)f==="position"?d.position.copy(v[f]):d[f]=v[f];return d},K={};K.legion=()=>{let d=Q(),v=[],f=X(3817290,4259728,.4);for(let x=0;x<5;x++){let p=new Xt,m=new V(new mt(2.2,3,1.4),f),T=new V(new mt(1.4,1.4,1.4),f),C=new V(new mt(1,.2,.2),G([1.2,3.4,1.8]));T.position.y=2.4,C.position.set(0,2.5,.75),p.add(m,T,C),p.scale.setScalar(3.2);let B=M(-d.z,0,d.x),I=i.pos.clone().addScaledVector(d,25).addScaledVector(B,(x-2)*15);I.y=6,p.position.copy(I),r.add(p),v.push({g:p,tick:Math.random()*.4})}let E=0;n.charge(.8,.9),H(x=>{E+=x;for(let p of v)if(p.g.position.addScaledVector(d,40*x),p.g.position.y=6+Math.abs(Math.sin(E*7))*1.2,p.g.rotation.y=Math.atan2(d.x,d.z),p.tick-=x,p.tick<=0){p.tick=.4;let m=e.randomTarget(p.g.position,150)||_(p.g.position.x+d.x*90+(Math.random()-.5)*90,p.g.position.z+d.z*90+(Math.random()-.5)*90);t.addBolt(p.g.position.clone().add(M(0,8,0)),m,[1.2,3.4,1.8],.12,0,.04,1.6),a(m.clone(),12,48,"cyan",!1),W(m,12,120)}if(E>=6.5){for(let p of v)a(p.g.position.clone(),24,85,"fire",!1),O(p.g);return!0}})},K.gauntlet=()=>{let d=h().clone(),v=new Xt,f=X(2764088,8405247,.6),E=new V(new mt(22,9,24),f);v.add(E);for(let B=0;B<4;B++){let I=new V(new mt(4.6,5,17),f);I.position.set(-8.4+B*5.6,0,20),v.add(I)}let x=new V(new mt(5,5,14),f);x.position.set(14,0,4),x.rotation.y=.7,v.add(x);let p=new V(new ie(13,.8,8,24),G([2.6,.8,3.6]));p.rotation.x=Math.PI/2,p.position.y=-5,v.add(p),v.scale.setScalar(1.8),v.position.set(d.x,Math.max(d.y,0)+420,d.z),r.add(v);let m=60,T=0,C=!1;n.rumble(2,.9),n.whoosh(1),H(B=>{if(!C)m+=700*B,v.position.y-=m*B,it(v.position,2,18,.03),v.position.y<=d.y+8&&(C=!0,v.position.y=d.y+8,a(d.clone(),55,135,"violet",!0),t.addRing(M(d.x,2,d.z),11559167,220,1.1),t.addRing(M(d.x,2,d.z),16777215,120,.7),e.shockBand(d,0,130,60,75),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),W(d,70,3500));else if(T+=B,v.position.y+=B*4,T>1.2)return O(v),!0})},K.timeplat=()=>{let d=new V(new He(1,48).rotateX(-Math.PI/2),G([.6,.3,1.4],.55));d.position.set(i.pos.x,1,i.pos.z),r.add(d);let v=0;P(!0),n.charge(.7,1),t.flash(.4,"#c8a0ff"),t.addRing(i.pos.clone(),11559167,180,1.2),H(f=>{if(v+=f/Math.max(.2,s.timeScale()),d.scale.setScalar(Math.min(150,v*400)),d.material.opacity=.55*Math.max(0,1-v/5)+.05,d.rotation.y+=f,v>5)return P(!1),O(d),!0})},K.prison=()=>{let d=h().clone(),v=[];for(let E=0;E<8;E++){let x=E/8*6.283,p=Z([2.4,.8,3.6],.8);p.scale.set(4,1,4),p.userData.a=x,r.add(p),v.push(p)}let f=0;n.charge(1.4,1),H(E=>{f+=E;let x=Math.min(1,f/.8),p=f<1.4?0:Math.min(1,(f-1.4)/.5),m=90*(1-p*.95);for(let T of v)T.scale.y=260*x,T.position.set(d.x+Math.cos(T.userData.a)*m,d.y+130*x,d.z+Math.sin(T.userData.a)*m);if(f<.9)for(let T of v)e.blast(M(T.position.x,5,T.position.z),14,40);if(t.doShake(.3+p),f>=1.9)return a(d.clone(),72,135,"violet",!0),t.addRing(M(d.x,2,d.z),11559167,200,1),t.flash(.8,"#e0c8ff"),t.doShake(3.5),n.boom(5,1),W(d,80,3800),O(...v),!0})},K.mines=()=>{let d=h().clone(),v=[];for(let E=0;E<8;E++){let x=k(),p=22+Math.random()*75,m=_(d.x+Math.cos(x)*p,d.z+Math.sin(x)*p),T=new V(new pn(2.6,0),G([3.6,.6,.4],1,!1));T.position.set(m.x,m.y+2.6,m.z),r.add(T),v.push({m:T,pt:m,at:1.3+E*.22})}let f=0;n.small(.6),H(E=>{f+=E;let x=0;for(let p of v)p.done||(x++,p.m.scale.setScalar(1+Math.sin(f*22)*.2),f>=p.at&&(p.done=!0,O(p.m),a(p.pt.clone(),30,92,"fire",!1),t.addRing(M(p.pt.x,p.pt.y+2,p.pt.z),16736320,70,.6),W(p.pt,30,700)));return x===0})},K.cannon=()=>{let d=w(2),v=h().clone(),f=v.clone().sub(d).normalize(),E=new V(new Bt(1,20,14),G([2.6,.8,3.6],.9));E.position.copy(d),r.add(E);let x=0;n.charge(.8,1),H(p=>{x+=p,E.position.addScaledVector(f,210*p),E.scale.setScalar(5+x*9);let m=E.position;for(let C=0;C<6;C++)t.add.emit(m.x+(Math.random()-.5)*E.scale.x,m.y+(Math.random()-.5)*E.scale.x,m.z+(Math.random()-.5)*E.scale.x,0,0,0,.4,6,.5,[2.6,.8,3.6],[.3,.1,.5],.8,.5,0);t.flashLight(m,11559167,350,.1),t.doShake(.3);let T=u();if(m.y<=4||e.solidAt(m.x,m.y,m.z)!==null||T&&T.alive&&T.contains(m,4)||x>6){let C=m.clone();return O(E),a(C,100,150,"violet",!0),t.addRing(M(C.x,2,C.z),11559167,300,1.4),t.addRing(M(C.x,2,C.z),16777215,170,1),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),e.shockBand(C,0,180,120,80),!0}})},K.hellfire=()=>{let d=h().clone();n.rumble(2,1),[[40,12,0],[90,20,.45],[150,28,.9]].forEach(([v,f,E])=>{for(let x=0;x<f;x++){let p=x/f*6.283+v,m=_(d.x+Math.cos(p)*v,d.z+Math.sin(p)*v);l(E+x*.01,()=>{let T=Z([4,1.4,.3],.85);T.scale.set(6,1,6),T.position.set(m.x,m.y,m.z),r.add(T),a(m.clone(),15,58,"fire",!1),t.addFire(M(m.x,m.y,m.z),12),W(m,15,250);let C=0;H(B=>{if(C+=B,T.scale.y=110*Math.min(1,C*5),T.position.y=m.y+T.scale.y/2,T.material.opacity=.85*Math.max(0,1-C/.9),C>.9)return O(T),!0})})}t.addRing(M(d.x,2,d.z),16736288,v,.5)})},K.bands=()=>{let d=h().clone(),v=[];for(let E=0;E<5;E++){let x=new V(new ie(1,.03,8,64),G([3.4,1.8,.4]));x.rotation.x=Math.PI/2,r.add(x),v.push(x)}let f=0;n.charge(1.5,1),H(E=>{f+=E;let x=Math.min(1,f/1.7),p=70*(1-x*.92);if(v.forEach((m,T)=>{m.scale.set(p,p,p*.04+.1),m.scale.set(p,p,1),m.position.set(d.x,d.y+8+T*16+Math.sin(f*4+T)*3,d.z),m.rotation.z+=E*(T%2?4:-4),m.geometry.dispose}),f<1.7&&Math.random()<.4&&e.blast(M(d.x,d.y+20,d.z),p*.9,40),t.doShake(.3+x),f>=1.9)return a(d.clone(),48,115,"gold",!0),t.addRing(M(d.x,2,d.z),16762960,160,.9),t.flash(.6,"#ffe0a0"),t.doShake(3),n.boom(4,1),W(d,60,3e3),O(...v),!0})},K.astral=()=>{let d=i.pos.clone().add(M(0,3,0)),v=h().clone().add(M(0,8,0)),f=v.clone().sub(d),E=f.length();f.normalize();let x=new Xt;x.add(new V(new Gi(1.1,3,4,10),G([2.4,2,.8],.5)),ot(new V(new Bt(1,12,10),G([3,2.6,1.2],.55)),{position:M(0,3.2,0)})),x.scale.setScalar(2.4),x.position.copy(d),r.add(x);let p=0;n.whoosh(1),n.charge(.6,.8),H(m=>{p+=330*m,x.position.copy(d).addScaledVector(f,p),x.rotation.y=Math.atan2(f.x,f.z);for(let T=0;T<6;T++)t.add.emit(x.position.x+(Math.random()-.5)*4,x.position.y+Math.random()*6,x.position.z+(Math.random()-.5)*4,0,6,0,.7,4,.3,[3,2.2,.8],[.4,.2,.1],.7,.5,0);if(p>=E){O(x);for(let T=0;T<3;T++)l(T*.18,()=>{a(v.clone(),26+T*14,90+T*15,"gold",T===2),t.addRing(M(v.x,v.y,v.z),16765040,100+T*40,.6)});return W(v,40,2200),!0}})},K.cloak=()=>{let d=[];for(let f=0;f<6;f++){let E=new V(new ie(4,.6,6,14,2.4),G([3.4,2.2,.6]));r.add(E),d.push({m:E,a:f/6*6.283})}let v=0;n.whoosh(1),H(f=>{v+=f;for(let E of d)E.a+=f*6,E.m.position.set(i.pos.x+Math.cos(E.a)*22,i.pos.y+Math.sin(v*3+E.a)*5,i.pos.z+Math.sin(E.a)*22),E.m.rotation.set(Math.PI/2,E.a,v*8),Math.random()<.5&&e.blast(E.m.position,9,55),Math.random()<.2&&t.explosion(E.m.position.clone(),4,"gold",{noRing:!0}),Math.random()<.2&&W(E.m.position,6,80);if(R(v,7))return O(...d.map(E=>E.m)),!0})},K.gale=()=>{let d=Q(),v=0,f=0;n.whoosh(1),n.rumble(2.6,.7),H(E=>{v+=E,f-=E;let x=i.pos;for(let p=0;p<40;p++){let m=20+Math.random()*200,T=(Math.random()-.5)*m*.9,C=M(-d.z,0,d.x);t.add.emit(x.x+d.x*m+C.x*T,x.y+(Math.random()-.3)*30,x.z+d.z*m+C.z*T,d.x*220,10,d.z*220,.5,1.8,.2,[2.6,2.8,3],[.6,.7,.8],.6,.3,0)}if(f<=0){f=.07;let p=40+Math.random()*230,m=(Math.random()-.5)*p*.8,T=M(-d.z,0,d.x),C=M(x.x+d.x*p+T.x*m,12,x.z+d.z*p+T.z*m);e.blast(C,24,48),W(C,20,60)}if(t.doShake(.5),R(v,2.6))return!0})},K.bifrost=()=>{let d=h().clone(),v=[[3,.4,.4],[3,2,.3],[.4,3,.4],[.4,1.6,3],[2,.5,3]].map((x,p)=>{let m=Z(x,.8);return m.scale.set(8-p*1.4,1,8-p*1.4),m.position.set(d.x,d.y+350,d.z),m.visible=!0,r.add(m),m}),f=0,E=!1;n.charge(1,1),n.zap(1),H(x=>{f+=x;let p=Math.min(1,f/.5);if(v.forEach(m=>{m.scale.y=700*p,m.position.y=d.y+350*p,m.rotation.y+=x*3}),!E&&f>.95){E=!0,i.pos.set(d.x,d.y+12,d.z),i.vel.set(0,0,0),a(d.clone(),42,105,"bolt",!0);for(let m=0;m<5;m++)t.addRing(M(d.x,2+m*6,d.z),[16732240,16760896,6356832,6332671,11559167][m],90+m*18,.8);t.flash(.8,"#fff"),t.doShake(3),n.boom(4,1),W(d,50,2500)}if(f>1.8&&v.forEach(m=>m.material.opacity=Math.max(0,.8-(f-1.8)*2)),f>2.4)return O(...v),!0})},K.web=()=>{let d=h().clone();n.zap(1);let v=[{p:d,d:0}];for(let f=0;f<4;f++){let E=[];for(let x of v)for(let p=0;p<(f===0?3:2);p++){let m=e.randomTarget(x.p,110)||_(x.p.x+(Math.random()-.5)*150,x.p.z+(Math.random()-.5)*150),T=x.p.clone(),C=m.clone();l(f*.2+p*.03,()=>{t.addBolt(T,C,[1.6,2.6,4.4],.4,0,.18,1.4),a(C.clone(),12,50,"bolt",!1),W(C,12,160),n.zap(.3*c(C))}),E.push({p:m,d:f+1})}v=E}},K.twister=()=>{let d=Q(),v=i.pos.clone().addScaledVector(d,40),f=[];for(let p=0;p<7;p++){let m=new V(new ne(6+p*3,4+p*2.6,16,14,1,!0),G([1.4,1.6,1.9],.35));r.add(m),f.push(m)}let E=0,x=0;n.rumble(6,1),H(p=>{E+=p,v.addScaledVector(d,55*p);let m=_(v.x,v.z);f.forEach((T,C)=>{T.position.set(v.x+Math.sin(E*3+C*.7)*4,m.y+8+C*15,v.z+Math.cos(E*3+C*.7)*4),T.rotation.y+=p*(8-C)});for(let T=0;T<12;T++){let C=k(),B=Math.random()*100;t.add.emit(v.x+Math.cos(C)*(8+B*.35),m.y+B,v.z+Math.sin(C)*(8+B*.35),-Math.sin(C)*70,18,Math.cos(C)*70,.6,3,.3,[1.8,2,2.3],[.5,.5,.6],.6,.3,0)}if(x-=p,x<=0&&(x=.1,e.pull(M(v.x,m.y+10,v.z),80,.1,1.6,8),e.blast(M(v.x,m.y+14,v.z),28,62),W(v,30,160)),t.doShake(.4),R(E,6.5))return O(...f),!0})},K.flight=()=>{let d=0,v=0;S(6.2),n.zap(1),n.whoosh(1),H(f=>{d+=f,v-=f;let E=o.clone().normalize(),x=i.pos.clone();if(i.pos.addScaledVector(E,290*f),i.pos.y=Math.max(4,i.pos.y),i.vel.copy(E).multiplyScalar(90),t.addBolt(x,i.pos.clone().addScaledVector(E,-30),[1.6,2.6,4.4],.25,0,.3,1.2),st(i.pos,4,[1.6,2.6,4.4],40,.4,3),v<=0){v=.06;let p=i.pos.clone().add(M(0,-8,0));e.blast(p,22,62),t.explosion(p,6,"bolt",{noRing:!0}),W(i.pos,20,140)}if(t.doShake(.5),R(d,6))return!0})},K.field=()=>{let d=i.pos.clone(),v=85,f=new V(new Ue(v-2,v,64).rotateX(-Math.PI/2),G([1.6,2.6,4.4],.8)),E=new V(new He(v,48).rotateX(-Math.PI/2),G([.3,.6,1.2],.25));f.position.set(d.x,1.2,d.z),E.position.set(d.x,1,d.z),r.add(f,E);let x=0,p=0;n.rumble(8,.6),H(m=>{if(x+=m,p-=m,E.material.opacity=.2+Math.sin(x*20)*.08,p<=0){p=.07;for(let T=0;T<2;T++){let C=k(),B=Math.random()*v,I=k(),A=Math.random()*v,q=M(d.x+Math.cos(C)*B,2,d.z+Math.sin(C)*B),at=M(d.x+Math.cos(I)*A,22+Math.random()*20,d.z+Math.sin(I)*A);t.addBolt(q,at,[1.6,2.6,4.4],.14,0,.2,1.1),e.blast(q,11,44),a(q.clone(),5,20,"bolt",!1)}W(d,v,90)}if(R(x,8))return O(f,E),!0})},K.curtain=()=>{let d=Q(),v=M(-d.z,0,d.x),f=i.pos.clone().addScaledVector(d,30),E=new V(new we(520,240),G([.8,1.6,3.4],.4));E.rotation.y=Math.atan2(d.x,d.z),r.add(E);let x=0,p=0,m=!1;n.rumble(4,1),n.zap(1),H(T=>{x+=T,f.addScaledVector(d,115*T),E.position.set(f.x,120+Math.max(0,i.pos.y-100)*0,f.z),E.material.opacity=.35+Math.sin(x*40)*.08,p-=T;for(let C=0;C<4;C++){let B=(Math.random()-.5)*500,I=M(f.x+v.x*B,0,f.z+v.z*B);t.addBolt(M(I.x,220,I.z),M(I.x,2,I.z),[1.8,3,4.6],.1,0,.12,1)}if(p<=0){p=.06;for(let B=-5;B<=5;B++){let I=M(f.x+v.x*B*46,14,f.z+v.z*B*46);e.blast(I,30,75),Math.random()<.15&&t.explosion(M(I.x,8,I.z),8,"bolt",{noRing:!0})}let C=u();C&&C.alive&&!m&&Math.abs((C.pos.x-f.x)*d.x+(C.pos.z-f.z)*d.z)<C.R&&(m=!0,C.damage(3200,C.pos))}if(t.doShake(.6),R(x,4))return O(E),!0})};let Ut=()=>e.chunks;K.flip=()=>{let d=h().clone();e.fold(d,150),t.addRing(M(d.x,2,d.z),16724064,150,1),n.charge(1,1);let v=0;H(f=>{v+=f;let E=Ut();for(let x of E.active){if(E.state[x]!==1)continue;let p=x*3;Math.hypot(E.p[p]-d.x,E.p[p+2]-d.z)>170||v>.4&&(E.v[p+1]=Math.min(E.v[p+1]+260*f,120),E.p[p+1]>420&&E.kill(x))}for(let x=0;x<8;x++){let p=k(),m=Math.random()*150;t.add.emit(d.x+Math.cos(p)*m,5,d.z+Math.sin(p)*m,0,110,0,1.2,3,.3,[3.6,.5,1.1],[.4,0,.1],.8,.2,0)}if(t.doShake(.5),v>3.2)return!0})},K.roulette=()=>{let d=h().clone(),v=0,f=0;n.charge(.6,.8),H(E=>{if(v+=E,f-=E,f<=0){f=.2;let x=k(),p=Math.random()*140,m=_(d.x+Math.cos(x)*p,d.z+Math.sin(x)*p),T=Math.random()*6|0;if(T===0)a(m.clone(),22,80,"crimson",!1);else if(T===1)t.addBolt(M(m.x,260,m.z),m,[3.6,.5,1.1],.3,0,.1,2),a(m.clone(),16,70,"bolt",!1);else if(T===2)t.addRing(M(m.x,3,m.z),16724064,90,.6),e.shockBand(m,0,60,90,50);else if(T===3)t.addFire(M(m.x,m.y,m.z),12),e.blast(m,24,60);else if(T===4)e.fold(m,50),t.burst(M(m.x,m.y+4,m.z),18,60,"violet",1.5);else for(let C=0;C<5;C++)l(C*.05,()=>a(M(m.x+(Math.random()-.5)*50,m.y,m.z+(Math.random()-.5)*50),9,50,"gold",!1));W(m,20,180),n.zap(.25)}if(t.flashLight(d.clone().setY(40),16724064,150,.1),v>6)return!0})},K.hurl=()=>{let d=h().clone(),v=Q();e.fold(d,115);for(let f=0;f<8;f++)t.addBolt(w(f%2),M(d.x+(Math.random()-.5)*90,d.y+30+Math.random()*40,d.z+(Math.random()-.5)*90),[3.6,.5,1.1],.8,f*.05,.2,1.2);n.charge(1,1),l(1,()=>{let f=Ut(),E=0,x=g()&&u()&&u().alive?u().pos.clone():d.clone().addScaledVector(v,220);for(let p of f.active){if(f.state[p]!==1)continue;let m=p*3;if(Math.hypot(f.p[m]-d.x,f.p[m+2]-d.z)>190)continue;let T=x.clone().sub(M(f.p[m],f.p[m+1],f.p[m+2])).normalize();f.v[m]=T.x*300+(Math.random()-.5)*30,f.v[m+1]=T.y*200+30,f.v[m+2]=T.z*300+(Math.random()-.5)*30,E++}t.flash(.4,"#ffb0c0"),t.doShake(2),n.boom(3,1),t.addRing(M(d.x,d.y+20,d.z),16724064,120,.6),W(x,120,1500)})},K.mist=()=>{let d=Q(),v=h().clone(),f=0,E=0;n.rumble(7,.6),H(x=>{f+=x,E-=x,v.addScaledVector(d,34*x);let p=50+f*5;for(let m=0;m<16;m++){let T=k(),C=Math.sqrt(Math.random())*p;t.smoke.emit(v.x+Math.cos(T)*C,v.y+6+Math.random()*40,v.z+Math.sin(T)*C,d.x*10,5,d.z*10,2.4,22,48,[.45,.04,.1],[.1,0,.03],.55,.3,0)}if(E<=0){E=.1;let m=k(),T=Math.sqrt(Math.random())*p,C=_(v.x+Math.cos(m)*T,v.z+Math.sin(m)*T);e.blast(M(C.x,C.y+8,C.z),13,42),Math.random()<.3&&t.explosion(C,5,"crimson",{noRing:!0}),W(v,p,90)}if(R(f,7))return!0})},K.shatter=()=>{let d=h().clone().add(M(0,55,0)),v=[],f=new Gt({color:16765144,metalness:1,roughness:.05,emissive:16719952,emissiveIntensity:.5,side:oe});for(let x=0;x<26;x++){let p=new V(new we(7,11),f);p.position.copy(d).add(M((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)),p.rotation.set(k(),k(),k()),r.add(p),v.push({m:p,v:p.position.clone().sub(d).normalize().multiplyScalar(240),alive:!0})}let E=0;n.charge(.8,.9),t.flashLight(d,16724064,500,.7),H(x=>{E+=x;let p=0;for(let m of v){if(!m.alive)continue;if(p++,E<.8){m.m.rotation.x+=x*5,m.m.rotation.y+=x*4;continue}m.v.y-=120*x,m.m.position.addScaledVector(m.v,x),m.m.rotation.x+=x*9;let T=m.m.position;t.add.emit(T.x,T.y,T.z,0,0,0,.2,2,.2,[3.6,.6,1.2],[.4,0,.1],.9,0,0),(T.y<2||e.solidAt(T.x,T.y,T.z)!==null)&&(m.alive=!1,O(m.m),a(T.clone(),11,55,"crimson",!1),W(T,10,160))}return p===0||E>5})},K.phoenix=()=>{let d=i.pos.clone().add(M(0,6,0)),v=h().clone(),f=v.clone().sub(d),E=f.length();f.normalize();let x=new Xt,p=new we(14,6),m=G([4,1.4,.3],.8),T=new V(p,m),C=new V(p,m);T.position.x=-8,C.position.x=8,x.add(T,C,new V(new jt(2,9,8).rotateX(Math.PI/2),G([4,2,.5])),ot(new V(new jt(1.5,12,6).rotateX(-Math.PI/2),G([3,.5,.2],.7)),{position:M(0,0,-9)})),x.scale.setScalar(1.8),r.add(x);let B=0,I=0;n.whoosh(1),H(A=>{I+=A,B+=300*A;let q=d.clone().addScaledVector(f,B);q.y+=Math.sin(B*.03)*14,x.position.copy(q),x.rotation.y=Math.atan2(f.x,f.z),T.rotation.z=Math.sin(I*18)*.7,C.rotation.z=-Math.sin(I*18)*.7;for(let at=0;at<8;at++)t.add.emit(q.x+(Math.random()-.5)*10,q.y+(Math.random()-.5)*6,q.z+(Math.random()-.5)*10,0,-6,0,.8,4,.3,[4,1.5,.3],[.5,.1,0],.8,.3,0);if(B>=E){O(x),a(v.clone(),80,140,"crimson",!0),t.addRing(M(v.x,2,v.z),16736304,220,1.1);for(let at=0;at<8;at++){let lt=at/8*6.283;l(.1+at*.04,()=>{let yt=_(v.x+Math.cos(lt)*60,v.z+Math.sin(lt)*60);a(yt,14,60,"fire",!1),t.addFire(M(yt.x,yt.y,yt.z),10)})}return t.flash(.8,"#ffd0a0"),t.doShake(3),n.boom(5,1),W(v,80,3400),!0}})},K.spiral=()=>{let d=h().clone();n.rumble(2,.8);for(let v=0;v<3;v++)for(let f=0;f<16;f++){let E=v*2.094+f*.42,x=10+f*11,p=_(d.x+Math.cos(E)*x,d.z+Math.sin(E)*x);l(f*.07,()=>{a(p.clone(),14,60,"crimson",!1),t.addBolt(d.clone().setY(d.y+40),M(p.x,p.y+20,p.z),[3.6,.5,1.1],.2,0,.1,1),W(p,14,140)})}l(1.2,()=>{a(d.clone(),40,100,"crimson",!0),t.addRing(M(d.x,2,d.z),16724064,200,.9),t.doShake(2)})},K.sentinels=()=>{let d=h().clone(),v=[];for(let E=0;E<4;E++){let x=new Xt,p=E/4*6.283;x.add(new V(new Bt(3.2,14,12),G([3.4,.4,.9],.9,!1)),ot(new V(new Bt(1.5,10,8),G([.1,0,.05],1,!1)),{position:M(0,0,2.6)}),ot(new V(new ie(5,.3,6,24),G([3.6,.8,1.2])),{})),x.position.set(d.x+Math.cos(p)*60,d.y+38,d.z+Math.sin(p)*60),r.add(x),v.push({g:x,tick:E*.12}),t.burst(x.position,14,50,"crimson",1.5)}let f=0;n.charge(.8,1),H(E=>{f+=E;for(let x of v)if(x.g.position.y+=Math.sin(f*3)*.05,x.g.children[2].rotation.x+=E*2,x.tick-=E,x.tick<=0&&f<8){x.tick=.45;let p=g()&&u()&&u().alive?y():_(d.x+(Math.random()-.5)*150,d.z+(Math.random()-.5)*150);t.addBolt(x.g.position.clone(),p,[3.6,.5,1.1],.18,0,.08,2),a(p.clone(),14,56,"crimson",!1),W(p,12,180)}if(f>=8.4){for(let x of v)O(x.g),a(x.g.position.clone(),20,70,"crimson",!1);return!0}})},K.scatter=()=>{let d=i.pos.clone();t.flash(.8,"#ff2050"),n.charge(1.2,1),n.rumble(3,1),t.addRing(M(d.x,2,d.z),16724064,340,1.2),l(1,()=>{let v=e.snap(d,340,.55);for(let[f,E]of v){let x=E*3;f.v[x]=(Math.random()-.5)*220,f.v[x+1]=Math.random()*160+20,f.v[x+2]=(Math.random()-.5)*220}t.flash(1,"#ff6080"),t.doShake(3.5),n.boom(6,1),t.explosion(d.clone().setY(d.y+5),30,"crimson"),W(d,340,4500)})},K.fissure=()=>{let d=Q(),v=M(i.pos.x,0,i.pos.z).addScaledVector(d,25),f=430,E=new V(new mt(7,.6,1),G([.05,.02,.06],1,!1)),x=new V(new mt(3,.7,1),G([3.4,1.2,.4],.9));r.add(E,x);let p=0;n.rumble(2.5,1),n.boom(3,1),H(m=>{p+=m;let T=f*Math.min(1,p/.9);for(let B of[E,x])B.scale.z=T,B.position.copy(v).addScaledVector(d,T/2).setY(1.2),B.rotation.y=Math.atan2(d.x,d.z);let C=v.clone().addScaledVector(d,T);if(e.blast(M(C.x,6,C.z),30,75),t.explosion(M(C.x,3,C.z),8,"violet",{noRing:!0}),t.doShake(.8),W(C,25,220),p>3&&(E.material.opacity=Math.max(0,1-(p-3)),p>4))return O(E,x),!0})},K.harvest=()=>{let d=[];for(let f=0;f<36;f++){let E=e.randomTarget(i.pos,190)||_(i.pos.x+(Math.random()-.5)*280,i.pos.z+(Math.random()-.5)*280);l(f*.05,()=>{e.blast(E,12,46),d.push({p:E.clone().setY(E.y+4),t:0,a:k()}),n.zap(.2*c(E))})}n.charge(2.2,.9),t.flash(.2,"#d8a8ff");let v=0;H(f=>{v+=f;for(let E=d.length-1;E>=0;E--){let x=d[E];x.t+=f;let p=i.pos.clone().add(M(0,5,0)).sub(x.p),m=p.length();p.normalize();let T=M(-p.z,0,p.x).multiplyScalar(Math.sin(x.t*6+x.a)*30);x.p.addScaledVector(p,(120+x.t*160)*f).addScaledVector(T,f);for(let C=0;C<3;C++)t.add.emit(x.p.x,x.p.y,x.p.z,0,0,0,.5,2.6,.2,[3.2,1.2,3.6],[.5,.2,.6],.9,0,0);m<6&&(N(8),t.burst(i.pos,3,20,"violet",.8),d.splice(E,1))}return v>2.5&&d.length===0||v>6})},K.swarm=()=>{let d=h().clone(),v=Q(),f=[];n.whoosh(1);for(let x=0;x<34;x++)l(x*.05,()=>{let p=new Xt;p.add(new V(new mt(2.6,.9,5),X(2443858,4251856,.8)),ot(new V(new mt(5.4,.3,1.6),X(1716792,4251856,.6)),{position:M(0,0,1)})),p.scale.setScalar(1.7),p.position.copy(i.pos).add(M((Math.random()-.5)*20,4+Math.random()*14,(Math.random()-.5)*20)),r.add(p),f.push({g:p,tgt:_(d.x+(Math.random()-.5)*190,d.z+(Math.random()-.5)*190),v:v.clone().multiplyScalar(90).add(M(0,40,0)),t:0})});let E=0;H(x=>{E+=x;for(let p=f.length-1;p>=0;p--){let m=f[p];m.t+=x;let T=m.tgt.clone().add(M(0,6,0)).sub(m.g.position).normalize().multiplyScalar(250);m.v.lerp(T,Math.min(1,x*1.6)),m.g.position.addScaledVector(m.v,x),m.g.lookAt(m.g.position.clone().add(m.v)),t.add.emit(m.g.position.x,m.g.position.y,m.g.position.z,0,0,0,.3,2.4,.3,[1,3.2,3],[.1,.4,.4],.9,0,0),(m.g.position.distanceTo(m.tgt)<10||m.t>5)&&(a(m.tgt.clone(),13,58,"cyan",!1),W(m.tgt,12,150),O(m.g),f.splice(p,1))}return E>1.8&&f.length===0})},K.gems=()=>{let d=h().clone(),v=[[3.6,.4,.4],[3.6,3,.4],[.4,3.4,.5],[.5,1.6,3.8],[3.6,1.6,.3],[2.6,.6,3.6]],f=v.map((x,p)=>{let m=new V(new Bt(2.4,12,10),G(x,1,!1)),T=p/6*6.283;return m.userData={a:T,col:x},r.add(m),m}),E=0;n.charge(1.6,1),H(x=>{E+=x;let p=Math.min(1,E/2.2);if(f.forEach(m=>{let T=m.userData.a+p*3.2,C=95*Math.sin(p*Math.PI)+4,B=20+p*40;m.position.set(d.x+Math.cos(T)*C,d.y+B,d.z+Math.sin(T)*C),t.add.emit(m.position.x,m.position.y,m.position.z,0,0,0,.6,4,.3,m.userData.col,[.2,.1,.3],.9,0,0),Math.random()<.2&&t.addBolt(m.position.clone(),d.clone().setY(d.y+30),m.userData.col,.1,0,.1,1)}),p>=1)return O(...f),a(d.clone(),64,128,"gold",!0),v.forEach((m,T)=>t.addRing(M(d.x,2+T*3,d.z),new ft(Math.min(1,m[0]/3.6),Math.min(1,m[1]/3.6),Math.min(1,m[2]/3.6)).getHex(),90+T*25,.8)),t.flash(.9,"#fff"),t.doShake(3.5),n.boom(5,1),W(d,70,3600),!0})},K.spears=()=>{let d=h().clone(),v=[];for(let f=0;f<6;f++){let E=f/6*6.283,x=25+Math.random()*55,p=_(d.x+Math.cos(E)*x,d.z+Math.sin(E)*x),m=new Xt;m.add(new V(new ne(.5,.5,26,8),X(3811930,10502399,.6)),ot(new V(new jt(1.6,7,8),X(13214266,16760896,.8)),{position:M(0,-16,0)})),m.rotation.z=.35,m.position.set(p.x+90,p.y+400,p.z),r.add(m),v.push({g:m,pt:p,st:0,landed:!1,t:0,n:f})}n.whoosh(1),H(f=>{let E=0;for(let x of v){if(x.dead){E++;continue}x.t+=f,x.landed?(x.g.children[1].material.emissiveIntensity=.8+Math.sin(x.t*20)*.6,x.t>1.2+x.n*.15&&(x.dead=!0,O(x.g),a(x.pt.clone(),32,98,"violet",!1),t.addRing(M(x.pt.x,x.pt.y+2,x.pt.z),12607743,80,.6),W(x.pt,30,800))):(x.g.position.y-=520*f,x.g.position.x-=120*f,x.g.position.y<=x.pt.y+10&&(x.landed=!0,x.g.position.set(x.pt.x,x.pt.y+10,x.pt.z),t.dust(x.pt.x,x.pt.y+3,x.pt.z,6,14),t.doShake(.6),x.t=0))}return E===v.length})},K.lava=()=>{let d=h().clone(),v=90,f=new V(new He(v,48).rotateX(-Math.PI/2),G([3,.7,.1],.75));f.position.set(d.x,Math.max(d.y,0)+.8,d.z),r.add(f),e.blast(d,v,55),t.addRing(M(d.x,2,d.z),16736288,v+20,.8),n.rumble(8,1);let E=0,x=0;H(p=>{if(E+=p,x-=p,f.material.opacity=.55+Math.sin(E*5)*.2,it(M(d.x+(Math.random()-.5)*v,8,d.z+(Math.random()-.5)*v),2,24,.05,[1,.8,.7]),x<=0){x=.22;let m=k(),T=Math.sqrt(Math.random())*v,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);a(C.clone(),13,58,"fire",!1),t.addFire(M(C.x,C.y,C.z),10),t.add.emit(C.x,C.y,C.z,0,90,0,1,5,.5,[4,1.4,.3],[.5,.1,0],.9,.2,-60),W(d,v,120)}if(R(E,8))return O(f),!0})},K.stasis=()=>{let d=i.pos.clone(),v=0;n.charge(1,1),t.addRing(M(d.x,2,d.z),4259712,400,1.2),t.flash(.4,"#b0ffd0"),H(f=>{v+=f;let E=Ut();if(v<3.6){for(let x of E.active){if(E.state[x]!==1)continue;let p=x*3;Math.hypot(E.p[p]-d.x,E.p[p+2]-d.z)>420||(E.v[p]=E.v[p+1]=E.v[p+2]=0,E.w[p]=E.w[p+1]=E.w[p+2]=.2)}for(let x=0;x<3;x++){let p=k(),m=Math.random()*300;t.add.emit(d.x+Math.cos(p)*m,20+Math.random()*120,d.z+Math.sin(p)*m,0,0,0,1,3,.4,[.8,3.2,1.4],[.1,.5,.2],.7,0,0)}Math.random()<.2&&t.addRing(M(d.x,2,d.z),4259712,300,.5)}else{for(let x of E.active){if(E.state[x]!==1)continue;let p=x*3,m=E.p[p]-d.x,T=E.p[p+2]-d.z,C=Math.hypot(m,T)+1;C>420||(E.v[p]=m/C*120+(Math.random()-.5)*20,E.v[p+1]=10+Math.random()*40,E.v[p+2]=T/C*120+(Math.random()-.5)*20)}return t.flash(.5,"#fff"),t.doShake(2.5),n.boom(4,1),W(d,420,1500),!0}})},K.hulk=()=>{let d=D(),v=d.root.scale.x,f=0,E=0;S(8.5),F(46),n.charge(1,1),t.flash(.4,"#aef"),t.addRing(i.pos.clone(),6741503,120,.8),H(x=>{f+=x;let p=Math.min(1,f/.6);if(d.root.scale.setScalar(v*(1+2.4*p)),E-=x,E<=0&&f>.6){E=.75;let m=i.pos.clone();m.y=3,a(m,34,95,"cyan",!1),t.addRing(M(m.x,2,m.z),6741503,110,.5),e.shockBand(m,0,90,40,60),t.doShake(1.6),n.boom(3,.9),W(m,90,700)}if(f>=8)return d.root.scale.setScalar(v),F(17),!0})},K.lockon=()=>{let d=h().clone(),v=[];for(let x=0;x<9;x++)v.push(x===0&&g()&&u()&&u().alive?y():e.randomTarget(d,210)||_(d.x+(Math.random()-.5)*300,d.z+(Math.random()-.5)*300));let f=v.map(x=>{let p=new V(new Ue(.85,1,32).rotateX(-Math.PI/2),G([3.6,.4,.4],.9));return p.position.set(x.x,x.y+1.5,x.z),r.add(p),p}),E=0;n.charge(1.3,.9),H(x=>{if(E+=x,f.forEach((p,m)=>{let T=30*Math.max(.3,1-E/1.4)+5;p.scale.set(T,1,T),p.rotation.y+=x*5,p.material.opacity=.5+Math.sin(E*30+m)*.4}),E>=1.4)return O(...f),v.forEach((p,m)=>{t.addBolt(M(p.x,p.y+420,p.z),p,[1.5,3.4,4.6],.4,0,.02,3.2),a(p.clone(),24,82,"cyan",!1),W(p,14,650)}),n.boom(3,1),t.doShake(2),!0})},K.plunge=()=>{let d=h().clone(),v=0,f=0;S(3),n.charge(.6,1),n.whoosh(1),H(E=>{if(f+=E,v===0)i.pos.y+=520*E,st(i.pos,4,[1.5,3.4,4.6],30,.4,4),t.addBolt(i.pos.clone(),i.pos.clone().add(M(0,-40,0)),[1.5,3.4,4.6],.15,0,.1,2),f>.55&&(v=1,f=0);else if(v===1&&f<.25)i.vel.set(0,0,0);else{v=2;let x=d.clone().add(M(0,10,0)).sub(i.pos),p=x.length();if(x.normalize(),i.pos.addScaledVector(x,Math.min(p,900*E)),t.addBolt(i.pos.clone(),i.pos.clone().addScaledVector(x,-40),[1.5,3.4,4.6],.15,0,.1,2),t.doShake(.6),p<14||f>3)return a(d.clone(),58,135,"cyan",!0),t.addRing(M(d.x,2,d.z),6741503,200,1),e.shockBand(d,0,140,80,80),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),W(d,60,3300),!0}})},K.flame=()=>{let d=0,v=0;n.rumble(2.8,1),H(f=>{d+=f,v-=f;let E=w(2),x=o.clone().normalize();for(let p=0;p<40;p++){let m=160+Math.random()*90;t.add.emit(E.x,E.y,E.z,x.x*m+(Math.random()-.5)*36,x.y*m+(Math.random()-.5)*36,x.z*m+(Math.random()-.5)*36,.6,3,9,[4,1.8,.4],[.6,.1,0],.8,.8,-8)}if(it(E.clone().addScaledVector(x,90),2,24,.05),v<=0){v=.06;let p=E.clone().addScaledVector(x,60+Math.random()*100);p.y<4&&(p.y=4),e.blast(p,22,44),Math.random()<.25&&t.addFire(M(p.x,Math.max(0,p.y-3),p.z),9),W(p,20,90)}if(t.doShake(.3),R(d,2.8))return!0})},K.nuke=()=>{let d=h().clone(),v=new V(new Ue(40,44,48).rotateX(-Math.PI/2),G([3.6,.3,.3],.9));v.position.set(d.x,Math.max(d.y,0)+1,d.z),r.add(v);let f=0,E=!1,x,p;n.charge(1.6,1),H(m=>{if(f+=m,!E)v.material.opacity=.4+Math.sin(f*24)*.5,v.scale.setScalar(1+f%.4*2),f>=1.6&&(E=!0,f=0,O(v),a(d.clone(),120,170,"fire",!0),e.shockBand(d,0,280,400,85),t.addRing(M(d.x,2,d.z),16777215,340,1.4),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),W(d,130,6e3),x=new V(new ne(1,1.6,1,18,1,!0),G([3.4,1.4,.4],.7)),p=new V(new Bt(1,20,14),G([3.6,1.6,.5],.65)),r.add(x,p));else{let T=Math.min(1,f/2.6);if(x.scale.set(22,220*T,22),x.position.set(d.x,d.y+110*T,d.z),p.scale.set(70*T+8,40*T+6,70*T+8),p.position.set(d.x,d.y+220*T+10,d.z),it(M(d.x,d.y+220*T,d.z),6,60,.12,[1,.8,.6]),x.material.opacity=p.material.opacity=.7*(1-Math.max(0,(f-2.2)/1.2)),f>3.4)return O(x,p),!0}})},K.tentacles=()=>{let d=h().clone(),v=[],f=X(460553,6303936,.5);for(let x=0;x<7;x++){let p=x/7*6.283,m=10+Math.random()*40,T=_(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=[];for(let B=0;B<12;B++){let I=new V(new Bt(3.4-B*.2,8,6),f);r.add(I),C.push(I)}v.push({pt:T,segs:C,ph:Math.random()*6,tick:.3+x*.1})}let E=0;n.rumble(5,1),n.charge(.8,.8),H(x=>{E+=x;let p=Math.min(1,E/.8)*(E>5?Math.max(0,1-(E-5)*2):1);for(let m of v){m.segs.forEach((C,B)=>{let I=B*7*p;C.position.set(m.pt.x+Math.sin(E*3+m.ph+B*.5)*(4+B*2.2),m.pt.y+I,m.pt.z+Math.cos(E*2.4+m.ph+B*.5)*(4+B*2.2)),C.scale.setScalar(Math.max(.01,p))});let T=m.segs[11].position;if(m.tick-=x,m.tick<=0&&E<5){m.tick=.3;let C=_(T.x,T.z);t.addBolt(T.clone(),C,[1.2,.6,2.6],.12,0,.2,1.5),a(C.clone(),14,55,"violet",!1),it(C,3,20,.02),W(C,14,160)}}if(E>5.6){for(let m of v)O(...m.segs);return!0}})},K.rebirth=()=>{N(9999),S(3.5),t.flash(.7,"#1a0830"),t.addRing(i.pos.clone(),11575551,140,.9),t.addRing(i.pos.clone(),3149920,90,.7,!0),n.charge(1,1),n.boom(3,.9),t.burst(i.pos.clone().add(M(0,4,0)),40,80,"violet",2),e.shockBand(M(i.pos.x,2,i.pos.z),0,70,60,50),it(i.pos,14,30,.02),W(i.pos,60,800);let d=0;H(v=>(d+=v,it(i.pos.clone().add(M(0,3,0)),2,16,.02),st(i.pos,2,[2.4,2,3.6],20,.5,2),d>3))},K.hounds=()=>{let d=Q(),v=[],f=X(328967,8413439,.6);for(let x=0;x<5;x++){let p=new Xt;p.add(new V(new mt(2,2,5),f),ot(new V(new mt(1.6,1.6,2.2),f),{position:M(0,.6,3.4)}),ot(new V(new jt(.5,3,5).rotateX(-Math.PI/2),f),{position:M(0,.8,-3.6)}),ot(new V(new mt(.9,.2,.2),G([3,3,4.6])),{position:M(0,1.1,4.4)})),p.scale.setScalar(2.2);let m=M(-d.z,0,d.x);p.position.copy(i.pos).addScaledVector(d,14).addScaledVector(m,(x-2)*12),p.position.y=Math.max(2.5,p.position.y-3),p.rotation.y=Math.atan2(d.x,d.z),r.add(p),v.push({g:p,d:0,bite:0,off:(Math.random()-.5)*.6})}let E=0;n.whoosh(1),n.rumble(2,.8),H(x=>{E+=x;for(let p of v){let m=115*x;if(p.g.position.addScaledVector(d,m),p.g.position.x+=Math.sin(E*5+p.off*9)*.6,p.d+=m,p.g.position.y=2.6+Math.abs(Math.sin(E*12+p.off*5))*1.6,it(p.g.position,2,18,.02),p.bite-=m,p.bite<=0){p.bite=22;let T=M(p.g.position.x,4,p.g.position.z);a(T,13,55,"violet",!1),W(T,14,150)}}if(E>=3.2){for(let p of v)t.burst(p.g.position,16,60,"violet",1.6),it(p.g.position,8,26,.02),O(p.g);return!0}})},K.collapse=()=>{let d=h().clone(),v=new Xt;v.add(new V(new ne(260,260,14,48),new Ft({color:0})),ot(new V(new ie(262,2.4,8,64).rotateX(Math.PI/2),G([2.6,2.2,4.2])),{position:M(0,7,0)})),v.position.set(d.x,Math.max(d.y,0)+520,d.z),r.add(v);let f=40,E=0,x=!1;n.rumble(3.5,1),n.charge(2,1),t.flash(.3,"#100020"),H(p=>{if(!x)f+=520*p,v.position.y-=f*p,t.doShake(.6),v.position.y<=d.y+10&&(x=!0,v.position.y=d.y+10,a(d.clone(),90,150,"violet",!0),e.shockBand(d,0,320,600,95),e.blast(d,160,120),t.addRing(M(d.x,2,d.z),11575551,380,1.3),t.addRing(M(d.x,2,d.z),16777215,220,.9),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),it(d,30,80,.03),W(d,260,6e3));else if(E+=p,v.children[0].material.opacity=1,E>1.1)return O(v),!0})},K.clones=()=>{let d=[],v=G([3.2,2.4,.8],.6);for(let E=0;E<4;E++){let x=new Xt;x.add(new V(new Gi(1.2,3.4,4,10),v),ot(new V(new Bt(1.2,12,10),v),{position:M(0,3.3,0)}),ot(new V(new ie(2.6,.12,6,28),G([3.6,2.8,1])),{position:M(0,1.5,1.2)})),x.scale.setScalar(2.6);let p=E/4*6.283+.78;x.position.set(i.pos.x+Math.cos(p)*34,i.pos.y+2,i.pos.z+Math.sin(p)*34),r.add(x),d.push({g:x,a:p,tick:.5+E*.25,k:E}),t.burst(x.position,14,40,"gold",1.4)}let f=0;n.charge(.8,1.1),H(E=>{f+=E;for(let x of d)if(x.a+=E*.7,x.g.position.set(i.pos.x+Math.cos(x.a)*34,i.pos.y+2+Math.sin(f*3+x.k)*1.5,i.pos.z+Math.sin(x.a)*34),x.g.rotation.y=-x.a,x.g.children[2].rotation.z+=E*3,x.tick-=E,x.tick<=0&&f<6.5){x.tick=.9;let p=e.randomTarget(i.pos,230)||_(i.pos.x+(Math.random()-.5)*300,i.pos.z+(Math.random()-.5)*300),m=x.g.position.clone().add(M(0,5,0));if(x.k%2===0)t.addBolt(m,p,[3.4,2.4,.7],.25,0,.06,2.2),a(p.clone(),20,72,"gold",!1);else{t.addRing(M(p.x,p.y+2,p.z),16762960,50,.5);for(let T=0;T<3;T++)l(T*.12,()=>a(M(p.x+(Math.random()-.5)*30,p.y,p.z+(Math.random()-.5)*30),12,55,"gold",!1))}W(p,20,260),n.zap(.3*c(p))}if(f>=7.2){for(let x of d)t.burst(x.g.position,20,50,"gold",1.5),O(x.g);return!0}})},K.rewind=()=>{let v=new V(new ie(120,1.6,8,72).rotateX(Math.PI/2),G([3.4,2.6,.9])),f=new V(new He(120,48).rotateX(-Math.PI/2),G([1.4,1.1,.4],.18)),E=new V(new mt(2,.6,120*.9).translate(0,0,-120*.45),G([3.6,3,1.2])),x=new V(new mt(2.4,.6,120*.6).translate(0,0,-120*.3),G([3.6,3,1.2])),p=new Xt;p.add(v,f,E,x),r.add(p);let m=0,T=0,C=[];n.charge(1.2,.8),t.flash(.3,"#ffe9a0"),N(200),H(B=>{m+=B,T-=B;let I=_(i.pos.x,i.pos.z);if(p.position.set(i.pos.x,Math.max(I.y,0)+1.5,i.pos.z),v.rotation.y-=B*.8,E.rotation.y+=B*3.2,x.rotation.y+=B*.5,f.material.opacity=.14+Math.sin(m*6)*.05,T<=0){T=.18;let A=e.rewind(M(i.pos.x,0,i.pos.z),120);A.length&&C.push(A.length>300?A.filter((q,at)=>at%Math.ceil(A.length/300)===0):A),N(6),C.length>12&&C.shift()}for(let A of C)for(let q=0;q<6&&A.length;q++){let[at,lt]=A[Math.random()*A.length|0],yt=lt*3;at.state[lt]===4&&t.add.emit(at.p[yt],at.p[yt+1],at.p[yt+2],0,5,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}if(R(m,3))return O(p),!0})};let $t=0;K.g1=d=>{if($t-=d,$t>0)return;$t=.11;let v=h(),f=k(),E=Math.random()*32,x=_(v.x+Math.cos(f)*E,v.z+Math.sin(f)*E),p=Z([4,1.5,.3],.85);p.scale.set(7,1,7),p.position.set(x.x,x.y,x.z),r.add(p),a(x.clone(),24,100,"fire",!1),t.addFire(M(x.x,x.y,x.z),9),W(x,22,260),n.boom(1,.5*c(x));for(let T=0;T<14;T++)t.add.emit(x.x,x.y+2,x.z,(Math.random()-.5)*60,90+Math.random()*90,(Math.random()-.5)*60,1.1,5,1,[4,1.6,.3],[.6,.1,0],.9,.2,-90);let m=0;H(T=>{if(m+=T,p.scale.y=90*Math.min(1,m*7),p.position.y=x.y+p.scale.y/2,p.material.opacity=.85*Math.max(0,1-m/.5),m>.5)return O(p),!0})},K.volcano=()=>{let d=_(h().x,h().z),v=X(2756616,16726528,.7),f=new V(new jt(1,1,18,1,!0),v),E=[];f.position.set(d.x,d.y,d.z),r.add(f),e.blast(d.clone().setY(5),70,130),t.addRing(M(d.x,2,d.z),16736288,200,1),n.rumble(6,1),t.doShake(2);let x=0,p=0;H(m=>{x+=m;let T=Math.min(1,x/1.5);if(f.scale.set(110*T,90*T,110*T),f.position.y=d.y+45*T,p-=m,x>1.2&&x<7.2&&p<=0){p=.12;let C=k(),B=90+Math.random()*130,I=new V(new Bt(3+Math.random()*3,8,6),G([4,1.6,.3],1,!1));I.position.set(d.x,d.y+95,d.z),r.add(I),E.push({m:I,v:M(Math.cos(C)*B,150+Math.random()*120,Math.sin(C)*B)}),t.burst(M(d.x,d.y+95,d.z),10,70,"fire",1.2)}for(let C=E.length-1;C>=0;C--){let B=E[C];B.v.y-=120*m,B.m.position.addScaledVector(B.v,m),t.add.emit(B.m.position.x,B.m.position.y,B.m.position.z,0,0,0,.5,4,.5,[4,1.5,.3],[.5,.1,0],.8,.5,0);let I=B.m.position;(I.y<3||e.solidAt(I.x,I.y,I.z)!==null)&&(a(I.clone(),30,105,"fire",!1),t.addFire(M(I.x,2,I.z),10),W(I,30,600),O(B.m),E.splice(C,1))}if(it(M(d.x,d.y+95,d.z),2,40,.05,[1,.7,.6]),t.flashLight(M(d.x,d.y+100,d.z),16732192,500,.1),x>8){O(f);for(let C of E)O(C.m);return!0}})},K.pyro=()=>{let d=M(i.pos.x,0,i.pos.z),v=new V(new ie(1,.05,8,64).rotateX(Math.PI/2),G([4,1.4,.3],.7));v.position.copy(d).setY(10),r.add(v);let f=0,E=0;n.rumble(4,1),n.boom(4,1),t.flash(.5,"#ff9040"),H(x=>{f+=x;let p=Math.min(300,f*190);v.scale.set(p,p*.3,p),v.material.opacity=.7*(1-p/340),e.shockBand(d,E,p+12,200,85),e.blast(M(d.x+Math.cos(f*9)*p,15,d.z+Math.sin(f*9)*p),24,70);for(let m=0;m<18;m++){let T=k();t.smoke.emit(d.x+Math.cos(T)*p,6+Math.random()*40,d.z+Math.sin(T)*p,Math.cos(T)*60,10,Math.sin(T)*60,2,20,50,[.15,.1,.08],[.05,.03,.02],.7,.3,0),t.add.emit(d.x+Math.cos(T)*p,5+Math.random()*20,d.z+Math.sin(T)*p,Math.cos(T)*80,12,Math.sin(T)*80,.6,12,2,[4,1.5,.3],[.5,.1,0],.8,.5,0)}if(W(d,p,90),E=p-10,t.doShake(1),p>=300)return O(v),!0})},K.dome=()=>{let d=h().clone(),v=new V(new Bt(1,28,14,0,6.283,0,1.5708),G([4,1.3,.2],.35));v.position.set(d.x,Math.max(d.y,0),d.z),r.add(v),n.charge(1,.8);let f=0,E=0;H(x=>{f+=x,E-=x;let p=f<.6?f/.6:f>4.2?Math.max(0,1-(f-4.2)/.4):1,m=115;if(v.scale.setScalar(m*p+.01),v.rotation.y+=x,f>.6&&f<4.2&&E<=0){E=.045;for(let T=0;T<2;T++){let C=k(),B=Math.sqrt(Math.random())*m*.95,I=_(d.x+Math.cos(C)*B,d.z+Math.sin(C)*B),A=M(I.x,I.y+140+Math.random()*60,I.z);t.addBolt(A,I,[4,1.5,.3],.12,0,.08,1.8),a(I.clone(),17,80,"fire",!1)}W(d,m,90)}if(f>=4.6)return O(v),a(d.clone(),80,150,"fire",!0),e.shockBand(d,0,150,100,80),t.addRing(M(d.x,2,d.z),16736288,240,1),t.flash(.7,"#ffb060"),t.doShake(3.5),n.boom(5,1),W(d,100,3e3),!0})},K.dragon=()=>{let d=Q(),v=M(-d.z,0,d.x),f=26,E=[],x=[],p=G([4,1.4,.3],.85);for(let A=0;A<f;A++){let q=new V(new Bt(1,10,8),p);q.scale.setScalar(Math.max(2,7-A*.18)),r.add(q),E.push(q)}let m=new Xt;m.add(ot(new V(new jt(4,12,8).rotateX(Math.PI/2),G([4.4,2,.5])),{}),ot(new V(new jt(1.2,8,6),G([4,1.6,.4])),{position:M(3,4,-2)}),ot(new V(new jt(1.2,8,6),G([4,1.6,.4])),{position:M(-3,4,-2)})),r.add(m);let T=i.pos.clone().addScaledVector(d,30).add(M(0,45,0)),C=0,B=0,I=0;n.rumble(3,1),n.whoosh(1),H(A=>{C+=A,I+=210*A;let q=Math.sin(C*2.2)*90,at=55+Math.sin(C*3.1)*25;T.copy(i.pos).addScaledVector(d,30+I).addScaledVector(v,q),T.y=at,x.unshift(T.clone()),x.length>400&&x.pop(),m.position.copy(T);let lt=x[Math.min(x.length-1,4)];if(m.lookAt(T.clone().add(T.clone().sub(lt).add(d))),E.forEach((yt,vt)=>{let ct=x[Math.min(x.length-1,5+vt*5)];yt.position.copy(ct),vt%2===0&&t.add.emit(ct.x,ct.y,ct.z,0,-6,0,.7,6,.5,[4,1.5,.3],[.5,.1,0],.8,.3,0)}),B-=A,B<=0){B=.07;let yt=T.clone().addScaledVector(d,50),vt=_(yt.x,yt.z);t.addBolt(T.clone(),vt,[4,1.6,.4],.12,0,.3,2.4),a(vt.clone(),26,95,"fire",!1),t.addFire(M(vt.x,vt.y,vt.z),9),W(vt,26,300)}if(t.doShake(.4),C>=5.2)return O(m,...E),t.burst(T,40,100,"fire",2),!0})},K.fists=()=>{let d=Q(),v=M(i.pos.x,0,i.pos.z);n.rumble(2.5,1);for(let f=0;f<8;f++){let E=_(v.x+d.x*(30+f*34),v.z+d.z*(30+f*34)),x=26+f*3.5;l(f*.26,()=>{let p=new V(new mt(1,.8,1),X(3806216,16730624,.9));p.scale.set(x*.9,x*.7,x*.9),p.position.set(E.x,E.y+140,E.z),r.add(p);let m=0;H(T=>{if(m+=T,m<.14?p.position.y=E.y+140-m/.14*(140-x*.35):m<.15&&(p.position.y=E.y+x*.35,a(E.clone(),x,100+f*7,"fire",!0),t.addRing(M(E.x,2,E.z),16736288,x*3,.7),t.doShake(1.5),n.boom(3,1),e.shockBand(E,0,x*1.6,40,55),W(E,x,700),t.flash(.2,"#ff9040")),m>.7)return O(p),!0})})}},K.napalm=()=>{let d=h().clone(),v=[];for(let f=0;f<3;f++){let E=f/3*6.283+.4,x=f===0?0:55,p=_(d.x+Math.cos(E)*x,d.z+Math.sin(E)*x),m=w(f%2),T=new V(new ne(2,2,6,10),X(3355443,16734720,.8));T.position.copy(m),r.add(T);let C=1.1,B=p.clone().sub(m).multiplyScalar(1/C);B.y=(p.y-m.y)/C+.5*90*C,v.push({m:T,v:B,tg:p})}n.whoosh(1),H(f=>{let E=0;for(let x of v)if(!x.done&&(E++,x.v.y-=90*f,x.m.position.addScaledVector(x.v,f),x.m.rotation.x+=f*8,t.add.emit(x.m.position.x,x.m.position.y,x.m.position.z,0,0,0,.4,3,.4,[4,1.5,.3],[.4,.1,0],.8,.5,0),x.m.position.y<=x.tg.y+3)){x.done=!0,O(x.m),a(x.tg.clone(),36,110,"fire",!0);let p=new V(new He(48,32).rotateX(-Math.PI/2),G([4,1.2,.2],.6));p.position.set(x.tg.x,x.tg.y+.8,x.tg.z),r.add(p);let m=0,T=0;H(C=>{if(m+=C,T-=C,p.material.opacity=.5+Math.sin(m*9)*.15,T<=0&&m<5){T=.2;let B=k(),I=Math.sqrt(Math.random())*46,A=_(x.tg.x+Math.cos(B)*I,x.tg.z+Math.sin(B)*I);a(A.clone(),16,75,"fire",!1),t.addFire(M(A.x,A.y,A.z),10),W(A,16,120)}if(m>5.5)return O(p),!0})}return E===0})},K.star=()=>{let d=i.pos.clone(),v=[];for(let E=0;E<8;E++)v.push({a:E*.7854+.2,d:0});let f=0;n.charge(.5,1.2),n.boom(3,1),t.flash(.4,"#ff9040"),t.addRing(M(d.x,2,d.z),16736288,120,.6),H(E=>{f+=E;for(let x of v){x.d+=360*E;let p=_(d.x+Math.cos(x.a)*x.d,d.z+Math.sin(x.a)*x.d);t.addBolt(M(d.x,d.y,d.z),M(p.x,p.y+6,p.z),[4,1.5,.3],.07,0,.12,3),e.blast(M(p.x,p.y+8,p.z),26,100),t.explosion(M(p.x,p.y+3,p.z),9,"fire",{noRing:!0}),W(p,24,110)}if(t.doShake(1),f>=1.4)return t.addRing(M(d.x,2,d.z),16736288,520,.6),!0})},K.golem=()=>{let d=Q(),v=X(3805190,16730624,.9),f=new Xt,E=(I,A,q,at,lt,yt)=>{let vt=new V(new mt(I,A,q),v);return vt.position.set(at,lt,yt),f.add(vt),vt};E(9,13,6,0,14,0),E(6,6,6,0,23,0),E(3.6,17,3.6,-6.4,13,0);let x=E(3.6,17,3.6,6.4,13,0),p=E(4,12,4,-2.6,6,0),m=E(4,12,4,2.6,6,0);ot(new V(new mt(5,.8,.5),G([4,2,.5])),{position:M(0,23.5,3.1)}),f.add(ot(new V(new mt(5,.8,.5),G([4,2,.5])),{position:M(0,23.5,3.1)})),f.scale.setScalar(3.2),f.position.copy(i.pos).addScaledVector(d,70).setY(0),f.rotation.y=Math.atan2(d.x,d.z),r.add(f);let T=0,C=0,B=.9;n.rumble(5,1),t.burst(f.position.clone().setY(20),40,80,"fire",2),H(I=>{T+=I,f.position.addScaledVector(d,26*I);let A=Math.sin(T*5);if(p.rotation.x=A*.5,m.rotation.x=-A*.5,C-=I,B-=I,it(f.position.clone().setY(60),1,30,.05,[1,.7,.6]),t.add.emit(f.position.x,60+Math.random()*30,f.position.z,0,20,0,.8,8,1,[4,1.5,.3],[.5,.1,0],.7,.3,0),C<=0){C=.62;let q=f.position.clone().setY(2);a(q,32,105,"fire",!1),t.doShake(1.2),e.shockBand(q,0,70,30,40),W(q,40,300)}if(B<=0&&T<7.4){B=1.5,x.rotation.x=-2.2;let q=f.position.clone().addScaledVector(d,55).setY(14);l(.2,()=>{x.rotation.x=0,a(q,40,135,"fire",!0),t.addRing(M(q.x,2,q.z),16736288,110,.6),W(q,45,900)})}if(T>=8){let q=f.position.clone().setY(15);return O(f),a(q,70,150,"fire",!0),t.addRing(M(q.x,2,q.z),16736288,200,.9),t.doShake(3),!0}})},K.sun=()=>{let d=h().clone(),v=new V(new Bt(1,28,20),G([5,3,1],1,!1)),f=new V(new Bt(1,20,14),G([4,1.4,.2],.3));v.position.set(d.x,Math.max(d.y,0)+620,d.z),r.add(v,f);let E=0,x=0;n.charge(5,.6),t.flash(.3,"#ffe0a0"),H(p=>{E+=p,x-=p;let m=Math.min(1,E/5),T=620-m*500,C=22+m*48;if(v.position.y=d.y+T,v.scale.setScalar(C),f.position.copy(v.position),f.scale.setScalar(C*1.7+Math.sin(E*9)*4),t.flashLight(v.position,16752720,2e3,.1),t.doShake(.3+m*1.4),x<=0&&m<1){x=.08-m*.04;for(let B=0;B<2;B++){let I=k(),A=Math.random()*180,q=_(d.x+Math.cos(I)*A,d.z+Math.sin(I)*A);e.blast(M(q.x,q.y+10,q.z),18+m*12,60+m*40),t.addFire(M(q.x,q.y,q.z),9),t.explosion(M(q.x,q.y+3,q.z),6,"fire",{noRing:!0})}}if(m>=1)return O(v,f),a(d.clone(),140,175,"fire",!0),e.shockBand(d,0,360,520,92),e.blast(d,190,150),t.addRing(M(d.x,2,d.z),16777215,420,1.4),t.addRing(M(d.x,2,d.z),16744496,300,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),W(d,200,6500),!0})};let dt=0;K.g2=d=>{if(dt-=d,dt>0)return;dt=.17;let v=h().clone(),f=k(),E=Math.random()*20,x=_(v.x+Math.cos(f)*E,v.z+Math.sin(f)*E),p=w(1);t.addBolt(p,M(x.x,x.y+4,x.z),[1.2,3.4,.7],.2,0,.55,3.2),t.addBolt(p,M(x.x,x.y+4,x.z),[2,3.6,1.2],.14,.03,.25,1.6),a(x.clone(),22,95,"green",!1),t.addRing(M(x.x,x.y+2,x.z),7405408,55,.4);for(let m=0;m<10;m++)t.add.emit(x.x,x.y+3,x.z,(Math.random()-.5)*80,20+Math.random()*50,(Math.random()-.5)*80,.8,4,.5,[1.4,3.6,.8],[.2,.6,.1],.8,.5,-50);W(x,22,260),n.zap(.3*c(x))},K.roots=()=>{let d=h().clone(),v=[],f=X(4861720,2120208,.5);for(let x=0;x<14;x++){let p=x/14*6.283+Math.random()*.4,m=8+Math.random()*75,T=_(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=new V(new ne(1.2,6.5,1,9).translate(0,.5,0),f);C.position.set(T.x,T.y,T.z),C.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),r.add(C),v.push({m:C,pt:T,d:x*.07})}let E=0;n.rumble(3,1),n.boom(3,1),H(x=>{E+=x;for(let p of v){let m=Math.max(0,Math.min(1,(E-p.d)/.5));p.m.scale.set(1,150*m,1),p.m.rotation.y+=x*2,m>0&&!p.hit&&(p.hit=!0,e.blast(M(p.pt.x,p.pt.y+6,p.pt.z),30,125),a(p.pt.clone(),24,105,"green",!1),t.dust(p.pt.x,p.pt.y+2,p.pt.z,8,20)),m>0&&m<1&&e.blast(M(p.pt.x,p.pt.y+150*m,p.pt.z),20,70),E>2.6&&(p.m.scale.y=Math.max(.01,150*(1-(E-2.6)/.6)))}if(E%.4<x&&W(d,90,500),t.doShake(.8),E>3.2){for(let p of v)O(p.m);return!0}})},K.worldtree=()=>{let d=_(h().x,h().z),v=new V(new ne(7,11,1,12).translate(0,.5,0),X(4861720,2120208,.4)),f=[];v.position.set(d.x,d.y,d.z),r.add(v);for(let p=0;p<7;p++){let m=new V(new Bt(1,12,10),X(2787882,4247584,.5));m.userData={a:p/7*6.283,r:p===0?0:36},r.add(m),f.push(m)}let E=0,x=!1;n.rumble(5,1),H(p=>{E+=p;let m=Math.min(1,E/1.8),T=260*m;if(v.scale.set(1,T,1),f.forEach(C=>{C.scale.setScalar(Math.max(.1,34*m)),C.position.set(d.x+Math.cos(C.userData.a)*C.userData.r*m,d.y+T+6*(C.userData.r?0:1)-(C.userData.r?10:0),d.z+Math.sin(C.userData.a)*C.userData.r*m)}),E<2&&(e.blast(M(d.x,12,d.z),70*m+20,120),t.doShake(1.5)),!x&&E>=3.3){x=!0;let C=M(d.x,d.y+T,d.z);O(...f);for(let B=0;B<26;B++){let I=B/26*6.283,A=90+Math.random()*90,q=new V(new Bt(3,8,6),G([1.4,3.6,.8],1,!1));q.position.copy(C),r.add(q);let at=M(Math.cos(I)*A,20+Math.random()*80,Math.sin(I)*A);H(lt=>{if(at.y-=90*lt,q.position.addScaledVector(at,lt),t.add.emit(q.position.x,q.position.y,q.position.z,0,0,0,.5,3,.4,[1.4,3.6,.8],[.2,.5,.1],.8,.5,0),q.position.y<3||e.solidAt(q.position.x,q.position.y,q.position.z)!==null)return a(q.position.clone(),26,100,"green",!1),W(q.position,26,500),O(q),!0})}a(C,50,110,"green",!0),t.flash(.5,"#c0ffa0")}if(x&&(v.scale.y=Math.max(.01,v.scale.y-p*400),E>3.9))return a(d.clone(),90,150,"green",!0),e.shockBand(d,0,150,120,80),t.addRing(M(d.x,2,d.z),7405408,240,1),t.doShake(3.5),n.boom(5,1),W(d,100,3200),O(v),!0})},K.sink=()=>{let d=h().clone(),v=120,f=new V(new He(v,40).rotateX(-Math.PI/2),new Ft({color:133634})),E=new V(new Ue(v-4,v,48).rotateX(-Math.PI/2),G([1.2,3.4,.7],.8));f.position.set(d.x,Math.max(d.y,0)+.6,d.z),E.position.copy(f.position).setY(f.position.y+.2),r.add(f,E);let x=0,p=0;n.rumble(4,1),H(m=>{if(x+=m,p-=m,f.scale.setScalar(Math.min(1,x*3)),E.scale.copy(f.scale),E.rotation.y+=m,e.slam(d,v,70),p<=0&&(p=.1,e.shockBand(d,0,v,35,30),e.blast(M(d.x+(Math.random()-.5)*v,6,d.z+(Math.random()-.5)*v),28,80),t.dust(d.x+(Math.random()-.5)*v,2,d.z+(Math.random()-.5)*v,6,24),W(d,v,120)),t.doShake(1),x>3)return a(d.clone(),70,120,"green",!0),t.addRing(M(d.x,2,d.z),7405408,200,.9),t.doShake(3),n.boom(4,1),O(f,E),!0})},K.stampede=()=>{let d=Q(),v=M(-d.z,0,d.x),f=[],E=X(6982234,4247584,.5);for(let p=0;p<3;p++){let m=new Xt,T=(B,I,A,q)=>{let at=new V(B,E);return at.position.set(I,A,q),m.add(at),at};T(new Bt(1,12,10),0,3.4,0).scale.set(2.2,1.7,3.2),T(new Bt(1.5,10,8),0,3.8,4.2);for(let B of[-1,1]){let I=T(new jt(.4,4,6),B*1.2,2.2,6.2);I.rotation.x=Math.PI/2-.4,I.material=G([3.4,3.4,2.4])}let C=[];for(let B of[-1.4,1.4])for(let I of[-2,2])C.push(T(new ne(.6,.7,3.2,8),B,1.6,I));m.userData.legs=C,m.scale.setScalar(4.4),m.position.copy(i.pos).addScaledVector(d,30).addScaledVector(v,(p-1)*48).setY(0),m.rotation.y=Math.atan2(d.x,d.z),r.add(m),f.push({g:m,tk:p*.08}),t.burst(m.position.clone().setY(8),18,60,"green",1.6)}let x=0;n.rumble(4.5,1),H(p=>{x+=p;for(let m of f)if(m.g.position.addScaledVector(d,95*p),m.g.userData.legs.forEach((T,C)=>T.rotation.x=Math.sin(x*11+C*1.6)*.6),m.g.position.y=Math.abs(Math.sin(x*11))*1.4,m.tk-=p,m.tk<=0){m.tk=.22;let T=m.g.position.clone().setY(3),C=T.clone().addScaledVector(d,40);a(T,24,100,"green",!1),e.blast(M(C.x,12,C.z),30,110),t.doShake(.8),W(T,30,260)}if(x>=4.2){for(let m of f)t.burst(m.g.position.clone().setY(8),24,70,"green",2),O(m.g);return!0}})},K.thorns=()=>{let d=Q(),v=M(-d.z,0,d.x),f=M(i.pos.x,0,i.pos.z),E=[];n.rumble(3,1);for(let p=0;p<7;p++)for(let m=-3;m<=3;m++){let T=f.x+d.x*(32+p*30)+v.x*(m*30+(Math.random()-.5)*12),C=f.z+d.z*(32+p*30)+v.z*(m*30+(Math.random()-.5)*12),B=_(T,C),I=new V(new jt(1,1,8).translate(0,.5,0),X(4876836,6344736,.5));I.position.set(B.x,B.y,B.z),I.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),r.add(I),E.push({m:I,pt:B,d:p*.17+Math.random()*.05})}let x=0;H(p=>{x+=p;for(let m of E){let T=Math.max(0,Math.min(1,(x-m.d)/.22)),C=x>2.2?Math.max(0,1-(x-2.2)/.5):1;m.m.scale.set(7*T,95*T*C+.01,7*T),T>0&&!m.hit&&(m.hit=!0,e.blast(M(m.pt.x,m.pt.y+20,m.pt.z),24,110),a(m.pt.clone(),18,90,"green",!1),W(m.pt,16,260))}if(t.doShake(.6),x>2.8){for(let m of E)O(m.m);return!0}})},K.earthwave=()=>{let d=Q(),v=M(-d.z,0,d.x),f=M(i.pos.x,0,i.pos.z).addScaledVector(d,25),E=new V(new mt(1,1,1),X(5917226,2117648,.3));E.scale.set(210,26,26),E.rotation.y=Math.atan2(d.x,d.z),r.add(E);let x=0,p=0;n.rumble(4,1),n.boom(3,1),H(m=>{x+=m,f.addScaledVector(d,175*m);let T=_(f.x,f.z);if(E.position.set(f.x,T.y+6+Math.sin(x*8)*4,f.z),E.scale.y=26+Math.sin(x*10)*6,p-=m,p<=0){p=.05;for(let C=-3;C<=3;C++){let B=M(f.x+v.x*C*32,10,f.z+v.z*C*32);e.blast(B,30,100),Math.random()<.3&&(t.dust(B.x,4,B.z,6,26),t.explosion(M(B.x,5,B.z),8,"green",{noRing:!0}))}W(f,80,220)}if(t.doShake(1),x>2.6)return O(E),!0})},K.lens=()=>{let d=h().clone(),v=[0,1,2].map(x=>{let p=new V(new ie(1,.05,8,48).rotateX(Math.PI/2),G([1.6,3.6,1.2]));return p.scale.setScalar(70-x*14),p.position.set(d.x,200+x*38,d.z),r.add(p),p}),f=0,E=0;n.charge(1.2,1),H(x=>{if(f+=x,v.forEach((p,m)=>{p.rotation.y+=x*(3-m),p.scale.setScalar((70-m*14)*(1+Math.sin(f*6+m)*.04))}),f>1.1&&f<4.4){let p=(f-1.1)/3.3;E+=x*6;let m=p*150,T=_(d.x+Math.cos(E)*m,d.z+Math.sin(E)*m),C=M(d.x,290,d.z);for(let B=0;B<2;B++)t.addBolt(C,M(T.x,T.y+2,T.z),[2.6,4,1.6],.08,0,.02,B?5:2);e.blast(M(T.x,T.y+8,T.z),26,105),t.explosion(M(T.x,T.y+3,T.z),12,"green",{noRing:!0}),t.addFire(M(T.x,T.y,T.z),6),W(T,20,160),t.doShake(.8)}if(f>4.8)return O(...v),!0})},K.bloom=()=>{let d=_(h().x,h().z),v=new V(new ne(1.5,2.5,1,8).translate(0,.5,0),X(2779690,4247584,.4)),f=[];v.position.set(d.x,d.y,d.z),r.add(v);for(let p=0;p<8;p++){let m=new Xt,T=new V(new we(14,44).translate(0,22,0),G([3.4,1.2,2.4],.9));T.rotation.x=-Math.PI/2+.3,m.add(T),m.rotation.y=p/8*6.283,r.add(m),f.push({g:m,a:p/8*6.283,m:T,d:0})}let E=0,x=!1;n.charge(1.6,1.1),H(p=>{E+=p;let m=Math.min(1,E/1.2),T=d.y+70*m;v.scale.set(1,70*m,1);for(let C of f)if(!x)C.g.position.set(d.x,T,d.z),C.m.rotation.x=-Math.PI/2+.3+m*1;else{C.d+=330*p,C.g.position.set(d.x+Math.cos(C.a)*C.d,16+Math.sin(C.d*.1)*6,d.z+Math.sin(C.a)*C.d),C.g.rotation.y+=p*14;let B=C.g.position;Math.random()<.7&&(e.blast(M(B.x,12,B.z),20,95),t.explosion(M(B.x,6,B.z),7,"green",{noRing:!0})),W(B,14,40)}if(!x&&E>1.7&&(x=!0,a(M(d.x,T,d.z),60,125,"green",!0),t.flash(.5,"#e0ffd0"),t.addRing(M(d.x,2,d.z),7405408,160,.8),n.boom(4,1),t.doShake(3)),x&&(v.scale.y=Math.max(.01,v.scale.y-p*150),E>3.2))return O(v,...f.map(C=>C.g)),!0})},K.overgrowth=()=>{let d=h().clone(),v=[],f=X(2779674,4247584,.5);for(let p=0;p<14;p++){let m=[];for(let T=0;T<11;T++){let C=new V(new Bt(1,8,6),f);C.scale.setScalar(5.5-T*.3),r.add(C),m.push(C)}v.push({a:p/14*6.283,segs:m})}let E=0,x=0;n.rumble(6,1),H(p=>{E+=p,x-=p;let m=Math.min(1,E/2),T=E>2?Math.min(1,(E-2)/1.2):0,C=150*(1-T*.85);for(let B of v)B.segs.forEach((I,A)=>{let q=A/10*m,at=C*(1-q*.75),lt=190*Math.sin(q*1.5708)*(1-T*.4),yt=B.a+q*1.8+E*.4;I.position.set(d.x+Math.cos(yt)*at,d.y+lt,d.z+Math.sin(yt)*at)});if(x<=0){x=.1;for(let B=0;B<3;B++){let I=k(),A=M(d.x+Math.cos(I)*C,10,d.z+Math.sin(I)*C);e.blast(A,30,90+T*50),t.explosion(M(A.x,6,A.z),7,"green",{noRing:!0})}T>0&&(e.shockBand(d,C-20,C+10,120,55),W(d,160,200))}if(t.doShake(.6+T),E>3.6)return O(...v.flatMap(B=>B.segs)),a(d.clone(),110,160,"green",!0),e.shockBand(d,0,170,160,85),t.addRing(M(d.x,2,d.z),7405408,300,1.1),t.flash(.8,"#d0ffb0"),t.doShake(4.5),n.boom(6,1),W(d,140,4800),!0})};let Tt=[.7,3.6,1.4],kt=0;K.g3=d=>{if(kt-=d,kt>0)return;kt=.13;let v=h().clone();for(let f=0;f<5;f++){let E=k(),x=8+Math.random()*48,p=_(v.x+Math.cos(E)*x,v.z+Math.sin(E)*x),m=w(f%2);t.addBolt(m,M(p.x,p.y+5,p.z),Tt,.3,f*.02,.9,1.1),f<3&&(a(p.clone(),17,88,"green",!1),W(p,18,150))}n.zap(.3)},K.blink=()=>{let d=h().clone(),v=[];for(let p=0;p<6;p++){let m=p/6*6.283+Math.random()*.5,T=70+Math.random()*50,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);v.push(M(C.x,C.y+12,C.z))}let f=0,E=i.pos.clone();S(2.4),n.whoosh(1);let x=()=>{if(f>=v.length){let B=d.clone();i.pos.set(B.x,B.y+14,B.z),a(B,70,140,"green",!0),t.addRing(M(B.x,2,B.z),6356880,220,.9),t.flash(.6,"#c0ffd8"),t.doShake(3),W(B,80,2600);return}let p=v[f++];t.addBolt(E.clone(),p.clone(),Tt,.3,0,.2,2),t.burst(E,14,60,"green",1.5),i.pos.copy(p),i.vel.set(0,0,0);let m=new V(new Gi(1.4,3,4,8),G(Tt,.5));m.position.copy(p).add(M(0,1,0)),m.scale.setScalar(2.4),r.add(m);let T=0;H(B=>{if(T+=B,m.material.opacity=.5*Math.max(0,1-T*1.5),T>.7)return O(m),!0});let C=M(d.x,4,d.z);t.addBolt(p.clone(),C,Tt,.15,0,.1,2.2),a(C.clone().add(M((Math.random()-.5)*70,0,(Math.random()-.5)*70)),28,100,"green",!1),E=p,l(.22,x)};x()},K.daggers=()=>{let d=[],v=G([1.4,4,2.2],.95),f=h().clone();for(let x=0;x<44;x++){let p=new V(new jt(.9,9,4).rotateX(Math.PI/2),v);r.add(p),d.push({m:p,a:x/44*6.283,h:Math.random()*18,tg:e.randomTarget(f,220)||_(f.x+(Math.random()-.5)*260,f.z+(Math.random()-.5)*260),go:!1,v:M()})}let E=0;n.charge(1.2,1.3),H(x=>{E+=x;let p=0;for(let m of d)if(!m.dead)if(p++,E<1.4+m.a*.2){let T=m.a+E*2;m.m.position.set(i.pos.x+Math.cos(T)*20,i.pos.y+6+m.h+Math.sin(E*4+m.a)*2,i.pos.z+Math.sin(T)*20),m.m.lookAt(m.m.position.clone().add(M(Math.cos(T+1.57),0,Math.sin(T+1.57))))}else m.go||(m.go=!0,m.v.copy(m.tg).sub(m.m.position).normalize().multiplyScalar(340)),m.m.position.addScaledVector(m.v,x),m.m.lookAt(m.m.position.clone().add(m.v)),t.add.emit(m.m.position.x,m.m.position.y,m.m.position.z,0,0,0,.3,2.4,.2,[1.4,4,2],[.2,.6,.3],.9,0,0),(m.m.position.distanceTo(m.tg)<14||m.m.position.y<2)&&(m.dead=!0,O(m.m),a(m.tg.clone(),22,92,"green",!1),W(m.tg,20,260));return p===0||E>8})},K.spear=()=>{let d=w(1).clone(),v=o.clone().normalize(),f=new Xt;f.add(new V(new ne(.5,.5,40,8).rotateX(Math.PI/2),G([1.2,4,2])),ot(new V(new jt(2.6,10,8).rotateX(Math.PI/2),G([2,4.4,2.6])),{position:M(0,0,24)})),f.position.copy(d),f.lookAt(d.clone().add(v)),r.add(f);let E=0;n.charge(.6,1.4),n.whoosh(1),H(x=>{E+=760*x;let p=d.clone().addScaledVector(v,E);f.position.copy(p),t.addBolt(p.clone().addScaledVector(v,-120),p,Tt,.2,0,.1,2);for(let T=0;T<8;T++)t.add.emit(p.x,p.y,p.z,(Math.random()-.5)*40,(Math.random()-.5)*40,(Math.random()-.5)*40,.5,4,.3,[1.2,4,2],[.2,.6,.3],.8,.5,0);e.blast(p,24,100);let m=u();if(m&&m.alive&&m.contains(p,6)&&m.damage(500,p),p.y<3&&(p.y=3),Math.random()<.5&&t.explosion(p.clone(),9,"green",{noRing:!0}),E>1500||p.y<=2||e.solidAt(p.x,p.y,p.z)!==null&&E>1300)return O(f),a(p.clone(),70,145,"green",!0),t.addRing(M(p.x,2,p.z),6356880,240,1),t.doShake(3),n.boom(5,1),W(p,80,3e3),!0})},K.throne=()=>{let d=i.pos.clone(),v=new Xt,f=X(6967312,13148192,.5);v.add(ot(new V(new mt(9,3,9),f),{position:M(0,1.5,0)}),ot(new V(new mt(9,16,2),f),{position:M(0,9,-4)}));for(let m of[-1,1])v.add(ot(new V(new ie(7,.5,6,24,3),f),{position:M(m*3,21,-4)}));v.scale.setScalar(1.6);let E=_(d.x,d.z);v.position.set(d.x,E.y,d.z),r.add(v),i.pos.y=E.y+12;let x=0,p=0;n.charge(1.2,1),n.rumble(5,.8),H(m=>{if(x+=m,p-=m,v.rotation.y=i.yaw,v.position.set(i.pos.x,_(i.pos.x,i.pos.z).y,i.pos.z),p<=0){p=.1;for(let T=0;T<8;T++){let C=k(),B=40+Math.random()*220,I=_(i.pos.x+Math.cos(C)*B,i.pos.z+Math.sin(C)*B);t.addBolt(w(T%2),M(I.x,I.y+4,I.z),Tt,.25,0,1,1.4),T<3&&(a(I.clone(),20,95,"green",!1),W(I,20,130))}}if(t.doShake(.6),R(x,3.5))return O(v),!0})},K.echo=()=>{s.echoOn(5.5),t.flash(.5,"#c0ffd8"),t.addRing(i.pos.clone(),6356880,160,.8),t.addRing(i.pos.clone(),12648408,100,1.2,!0),n.charge(1,1.5);let d=0,v=new V(new ie(10,.25,6,40),G(Tt,.8));r.add(v),H(f=>{if(d+=f,v.position.copy(i.pos).add(M(0,8,0)),v.rotation.x+=f*3,v.rotation.y+=f*2,v.scale.setScalar(1+Math.sin(d*8)*.12),d>5.5)return O(v),!0})},K.serpents=()=>{let d=Q(),v=M(-d.z,0,d.x),f=[];for(let x=0;x<16;x++){let p=[],m=G([1,3.6,1.4],.95);for(let T=0;T<9;T++){let C=new V(new Bt(1,6,5),m);C.scale.setScalar(Math.max(.8,2.2-T*.15)),r.add(C),p.push(C)}f.push({segs:p,hist:[],p:i.pos.clone().addScaledVector(d,20).setY(0),a:(x-7.5)*.09,ph:Math.random()*6,d:0,dead:!1})}n.whoosh(1);let E=0;H(x=>{E+=x;let p=0;for(let m of f){if(m.dead)continue;p++,m.d+=150*x;let T=Math.atan2(d.z,d.x)+m.a,C=Math.sin(m.d*.06+m.ph)*.9,B=M(Math.cos(T+C*.4),0,Math.sin(T+C*.4));m.p.addScaledVector(B,150*x);let I=_(m.p.x,m.p.z);m.p.y=I.y+1.5,m.hist.unshift(m.p.clone()),m.hist.length>60&&m.hist.pop(),m.segs.forEach((A,q)=>A.position.copy(m.hist[Math.min(m.hist.length-1,q*3)])),Math.random()<.35&&(a(M(m.p.x,m.p.y+2,m.p.z),15,78,"green",!1),W(m.p,16,90)),(e.solidAt(m.p.x+B.x*6,3,m.p.z+B.z*6)!==null||m.d>520)&&(m.dead=!0,m.segs.forEach(A=>O(A)),a(m.p.clone(),36,115,"green",!0),t.addRing(M(m.p.x,2,m.p.z),6356880,90,.5),W(m.p,36,500))}return p===0||E>6})},K.shell=()=>{let d=h().clone(),v=M(-o.z,0,o.x).normalize(),f=[],E=Math.random()*3|0;for(let T=0;T<3;T++){let C=new V(new Bt(1,16,10,0,6.283,0,1.5708),G(Tt,.55));C.scale.setScalar(26),r.add(C),f.push({m:C,slot:T})}let x=0,p=!1;n.charge(1.6,1.2),t.addRing(M(d.x,2,d.z),6356880,90,.7);let m=T=>{let C=d.clone().addScaledVector(v,(T-1)*70),B=_(C.x,C.z);return M(C.x,B.y,C.z)};H(T=>{x+=T;let C=x*3.2;if(f.forEach((B,I)=>{let A=(I-1)*70+Math.sin(C+I*2.1)*70*(x<2.4?1:0),q=d.clone().addScaledVector(v,A),at=_(q.x,q.z);B.m.position.set(q.x,at.y,q.z),B.m.position.z+=Math.cos(C+I*2.1)*18*(x<2.4?1:0)}),!p&&x>3.2)return p=!0,f.forEach((B,I)=>{let A=B.m.position.clone();O(B.m),I===E?(a(A,85,150,"green",!0),t.addRing(M(A.x,2,A.z),6356880,280,1),t.flash(.7,"#c0ffd8"),t.doShake(3.5),n.boom(5,1),W(A,90,3400),e.shockBand(A,0,160,90,75)):(t.burst(A.clone().add(M(0,8,0)),30,80,"green",2),a(A,26,90,"green",!1))}),!0})},K.timedoor=()=>{let d=Q(),v=i.pos.clone().addScaledVector(d,24),f=new Xt,E=G([3.6,2.8,1]);f.add(ot(new V(new mt(2,40,1),E),{position:M(-11,20,0)}),ot(new V(new mt(2,40,1),E),{position:M(11,20,0)}),ot(new V(new mt(24,2,1),E),{position:M(0,41,0)}),ot(new V(new we(22,40),G(Tt,.35)),{position:M(0,20,0)})),f.position.copy(v).setY(Math.max(0,v.y-6)),f.lookAt(f.position.clone().add(d)),f.scale.setScalar(1.6),r.add(f);let x=[],p=0,m=0,T=0;n.charge(.8,1.2),H(C=>{if(p+=C,m-=C,p>.5&&T<16&&m<=0){m=.12,T++;let B=new V(new ie(1,.04,8,36),G(Tt,.9));B.scale.setScalar(26),B.position.copy(f.position).add(M(0,32,0)),B.lookAt(B.position.clone().add(d)),r.add(B),x.push({r:B,d:0}),n.zap(.4)}for(let B=x.length-1;B>=0;B--){let I=x[B];I.d+=430*C,I.r.position.addScaledVector(d,430*C),I.r.scale.setScalar(26+I.d*.05),I.r.position.y+=(24-I.r.position.y)*.02;let A=I.r.position.clone();e.blast(M(A.x,Math.max(10,A.y-12),A.z),36,105),Math.random()<.6&&t.explosion(M(A.x,8,A.z),11,"green",{noRing:!0}),W(A,38,140),I.d>900&&(O(I.r),x.splice(B,1))}if(t.doShake(.8),p>2.8&&x.length===0)return O(f),!0})},K.apocalypse=()=>{let d=h().clone(),v=[];n.charge(4,.8),n.rumble(5,1),t.flash(.3,"#80ffb0");let f=new V(new Ue(300,306,64).rotateX(-Math.PI/2),G(Tt,.7));f.position.set(d.x,Math.max(d.y,0)+1.5,d.z),r.add(f);for(let p=0;p<50;p++){let m=k(),T=Math.random()*280,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T),B=new V(new Bt(10+Math.random()*14,10,8),G([.8,3,1.4],.35));B.position.set(C.x+200,700+Math.random()*500,C.z),r.add(B),v.push({m:B,p:C,at:Math.random()*3.2})}let E=0,x=!1;H(p=>{E+=p,f.rotation.y+=p;for(let m of v)E>m.at&&m.m.position.lerp(m.p,Math.min(1,p*1.4)),m.m.material.opacity=.35+Math.sin(E*20+m.at)*.15,t.add.emit(m.m.position.x,m.m.position.y,m.m.position.z,0,0,0,.4,7,.5,[.8,3,1.4],[.1,.5,.2],.6,.5,0);if(t.doShake(.4+E*.2),!x&&E>4.2){x=!0,O(f),v.forEach(m=>O(m.m)),t.flash(1,"#e0ffe8");for(let m=0;m<44;m++){let T=k(),C=Math.sqrt(Math.random())*300,B=_(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C);l(Math.random()*.9,()=>{a(B.clone(),36,120,"green",!0),W(B,36,400)})}return a(d.clone(),110,165,"green",!0),e.shockBand(d,0,330,300,90),t.addRing(M(d.x,2,d.z),6356880,420,1.4),t.doShake(5),n.boom(8,1),W(d,220,6e3),!0}})};let Mt=(d,v,f,E,x,p)=>{a(d,v,f,E,x),W(d,v,p||v*9)},xt=(d,v)=>_(d,v),re=(d,v,f,E,x,p={})=>{d.position.copy(v),r.add(d);let m=f.clone().sub(v),T=m.length();m.normalize();let C=0;H(B=>{if(C+=E*B,d.position.copy(v).addScaledVector(m,Math.min(C,T)),p.trail&&p.trail(d.position),p.spin&&(d.rotation.x+=B*p.spin),C>=T)return O(d),x(f),!0})},Xe=[2.4,3.6,4.6],Zt=[3.6,.8,3.4],_e=[.6,2.8,4.4],Re=[3.4,1.8,1],ce=[3.8,3.6,.7],Le=()=>new Gt({color:12118271,emissive:4231423,emissiveIntensity:.5,metalness:.2,roughness:.1,transparent:!0,opacity:.85,flatShading:!0}),ke=(d,v=3)=>f=>t.add.emit(f.x,f.y,f.z,0,0,0,.4,v,.3,d,[d[0]*.2,d[1]*.2,d[2]*.2],.8,0,0),Se={m:[],last:-1,on:!1,fire:0,t:0};K.g4=d=>{if(Se.last=performance.now(),Se.fire-=d,Se.on||(Se.on=!0,H(v=>{if(Se.t+=v,performance.now()-Se.last>450)return Se.m.forEach(f=>O(f)),Se.m=[],Se.on=!1,!0;if(Se.m.length<8&&Math.random()<v*14){let f=new V(new jt(1.4,8,5).rotateX(Math.PI/2),Le());r.add(f),Se.m.push(f)}Se.m.forEach((f,E)=>{let x=Se.t*3+E/Math.max(1,Se.m.length)*6.283;f.position.set(i.pos.x+Math.cos(x)*26,i.pos.y+6+Math.sin(Se.t*2+E)*4,i.pos.z+Math.sin(x)*26),f.lookAt(f.position.clone().add(M(-Math.sin(x),0,Math.cos(x))))})})),Se.fire<=0&&Se.m.length){Se.fire=.13;let v=Se.m.shift(),f=h(),E=xt(f.x+(Math.random()-.5)*36,f.z+(Math.random()-.5)*36),x=new V(new jt(2.2,14,5).rotateX(Math.PI/2),Le());O(v),x.lookAt(E.clone().sub(v.position)),re(x,v.position.clone(),E,520,p=>Mt(p,22,98,"ice",!1,170),{trail:ke(Xe)}),x.lookAt(E)}},K.glacier=()=>{let d=h().clone(),v=Q(),f=new V(new mt(60,50,90),Le());f.rotation.y=Math.atan2(v.x,v.z),f.position.set(d.x-v.x*200,520,d.z-v.z*200),r.add(f);let E=0,x=0,p=!1,m=0;n.rumble(4,1),H(T=>{if(E+=T,!p)m+=800*T,f.position.y-=m*T,f.position.x+=v.x*140*T,f.position.z+=v.z*140*T,f.position.y<=26&&(p=!0,f.position.y=26,E=0,Mt(f.position.clone().setY(8),70,140,"ice",!0,2800),t.addRing(M(f.position.x,2,f.position.z),11461887,220,.8),t.doShake(3),n.boom(5,1));else{let C=300*Math.max(0,1-E/2.8);if(f.position.addScaledVector(v,C*T),f.position.y=26+Math.sin(E*30)*.4,x-=T,x<=0){x=.045;let B=f.position.clone().setY(14);e.blast(B,44,120),t.explosion(M(B.x,4,B.z),12,"ice",{noRing:!0}),W(B,50,150)}if(t.dust(f.position.x,4,f.position.z,6,24),t.doShake(.8),E>2.8)return O(f),!0}})},K.flash=()=>{let d=h().clone(),v=75,f=new V(new Bt(1,24,16),G([1.4,2.8,4],.4));f.position.copy(d),r.add(f);let E=0;n.charge(1.8,1.6),H(x=>{E+=x,f.scale.setScalar(v*Math.min(1,E/.5)),f.material.opacity=.35+Math.sin(E*24)*.1;for(let p=0;p<5;p++){let m=k(),T=k(),C=Math.random()*v;t.addBolt(M(d.x+Math.cos(m)*C,d.y+Math.random()*40,d.z+Math.sin(m)*C),M(d.x+Math.cos(T)*C,d.y+Math.random()*40,d.z+Math.sin(T)*C),[2.6,3.6,4.6],.12,0,.1,.8)}if(t.doShake(.4+E*.4),E>=1.9){O(f),e.snap(d,v,.9),Mt(d.clone(),v,150,"ice",!0,3e3),t.addRing(M(d.x,2,d.z),11461887,250,.9),t.flash(.7,"#e0f4ff"),t.doShake(3.5),n.boom(5,1);for(let p=0;p<40;p++)t.add.emit(d.x,d.y+10,d.z,(Math.random()-.5)*240,Math.random()*160,(Math.random()-.5)*240,1.4,4,.5,[2.6,3.8,4.6],[.5,.8,1],.9,.4,-90);return!0}})},K.skate=()=>{let d=0,v=0;S(4.4),n.whoosh(1),n.charge(.5,1.8);let E=Q().clone();H(x=>{d+=x,v-=x;let p=Q();if(E.lerp(p,Math.min(1,x*2.5)).normalize(),i.pos.addScaledVector(E,250*x),i.pos.y+=(16-i.pos.y)*Math.min(1,x*5),i.vel.copy(E).multiplyScalar(60),v<=0){v=.05;let m=xt(i.pos.x,i.pos.z),T=new V(new jt(5,1,5).translate(0,.5,0),Le());T.position.set(m.x,m.y,m.z),T.scale.set(1,1,1),r.add(T),e.blast(M(m.x,m.y+8,m.z),28,105),W(m,28,120);let C=0;H(B=>{if(C+=B,T.scale.y=50*Math.min(1,C*8)*Math.max(.01,1-Math.max(0,C-.9)*3),C>1.2)return O(T),!0})}for(let m=0;m<6;m++)t.add.emit(i.pos.x,i.pos.y-8,i.pos.z,(Math.random()-.5)*50,Math.random()*30,(Math.random()-.5)*50,.7,3,.3,[2.6,3.8,4.6],[.4,.7,1],.8,.4,0);if(t.doShake(.4),d>=4)return!0})},K.hail=()=>{let d=h().clone(),v=[],f=0,E=0;n.rumble(4,.8);let x=new V(new Ue(178,184,64).rotateX(-Math.PI/2),G(Xe,.7));x.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(x),H(p=>{if(f+=p,E-=p,x.rotation.y+=p,f<3.8&&E<=0){E=.05;for(let m=0;m<2;m++){let T=k(),C=Math.sqrt(Math.random())*180,B=xt(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C),I=new V(new pn(2.5+Math.random()*3,0),Le());I.position.set(B.x+40,420,B.z),r.add(I),v.push({m:I,p:B,v:M(-40,-380,0)})}}for(let m=v.length-1;m>=0;m--){let T=v[m];T.m.position.addScaledVector(T.v,p),T.m.rotation.x+=p*6,(T.m.position.y<=T.p.y+3||e.solidAt(T.m.position.x,T.m.position.y,T.m.position.z)!==null)&&(O(T.m),Mt(T.m.position.clone(),17,88,"ice",!1,140),v.splice(m,1))}if(f>4.4&&v.length===0)return O(x),!0})},K.forest=()=>{let d=h().clone(),v=[];for(let E=0;E<36;E++){let x=k(),p=Math.sqrt(Math.random())*160,m=xt(d.x+Math.cos(x)*p,d.z+Math.sin(x)*p),T=new V(new bo(1,0),Le());T.position.set(m.x,m.y,m.z),T.scale.set(.01,.01,.01),T.rotation.y=k(),r.add(T),v.push({m:T,p:m,h:40+Math.random()*60,at:E*.06,ex:2.4+E*.07})}let f=0;n.rumble(3,1),H(E=>{f+=E;let x=0;for(let p of v){if(p.dead)continue;x++;let m=Math.min(1,Math.max(0,(f-p.at)/.5)),T=f>p.ex-.5?1+Math.sin(f*40)*.15:1;p.m.scale.set(9*m*T,p.h*m*T,9*m*T),p.m.position.y=p.p.y+p.h*m*.9,f>=p.ex&&(p.dead=!0,O(p.m),Mt(M(p.p.x,p.p.y+20,p.p.z),26,105,"ice",!1,240),t.addRing(M(p.p.x,p.p.y+3,p.p.z),11461887,70,.5))}return x===0})},K.bowling=()=>{let d=Q(),v=M(-d.z,0,d.x),f=[];for(let x=0;x<5;x++){let p=new V(new pn(14,1),Le()),m=i.pos.clone().addScaledVector(d,40).addScaledVector(v,(x-2)*34);m.y=14,p.position.copy(m),r.add(p);let T=(x-2)*.1,C=d.clone().applyAxisAngle(M(0,1,0),T);f.push({m:p,d:C})}let E=0;n.rumble(3,1),H(x=>{E+=x;for(let p of f){p.m.position.addScaledVector(p.d,270*x);let m=xt(p.m.position.x,p.m.position.z);p.m.position.y=m.y+14+Math.abs(Math.sin(E*7+p.d.x*4))*8,p.m.rotation.x+=x*12,Math.random()<.5&&(e.blast(p.m.position,26,105),t.explosion(M(p.m.position.x,6,p.m.position.z),9,"ice",{noRing:!0})),t.dust(p.m.position.x,3,p.m.position.z,4,18),W(p.m.position,20,100)}if(t.doShake(.6),E>=3.4){for(let p of f)O(p.m),Mt(p.m.position.clone(),40,120,"ice",!0,700);return!0}})},K.prism=()=>{let d=h().clone(),v=new V(new bo(14,0),Le()),f=M(d.x,d.y+280,d.z);v.position.copy(f),v.scale.set(1,1.7,1),r.add(v);let E=0,x=0;n.charge(1.4,1.4);let p=[[4,.3,.3],[4,1.6,.2],[3.6,3.4,.3],[.4,3.6,.5],[.4,2.4,4.4],[.8,.6,4.4],[2.8,.5,4]];H(m=>{if(E+=m,x-=m,v.rotation.y+=m*2,t.flashLight(f,16777215,800,.1),E<.9)t.addBolt(M(f.x,f.y+400,f.z),f,[4,4,4],.1,0,.02,4);else{let T=(E-.9)/3.6;if(p.forEach((C,B)=>{let I=T*7+B/7*6.283,A=40+T*140,q=xt(d.x+Math.cos(I)*A,d.z+Math.sin(I)*A);t.addBolt(f,M(q.x,q.y+2,q.z),C,.07,0,.02,2.6),x<=0&&(e.blast(M(q.x,q.y+8,q.z),24,100),t.explosion(M(q.x,q.y+3,q.z),10,"ice",{noRing:!0}),W(q,22,120))}),x<=0&&(x=.07),t.doShake(.7),E>4.5)return O(v),Mt(d.clone(),70,135,"ice",!0,2500),!0}})},K.iceage=()=>{let d=h().clone(),v=400,f=0,E=0;n.rumble(6,1),n.charge(2,.7),t.flash(.3,"#d8f0ff"),t.addRing(M(d.x,2,d.z),11461887,v,2);let x=new V(new He(v,48).rotateX(-Math.PI/2),G([1.6,2.6,3.4],.2));x.position.set(d.x,Math.max(0,d.y)+.8,d.z),r.add(x),H(p=>{f+=p,E-=p,x.scale.setScalar(Math.min(1,f/1.5));for(let m=0;m<40;m++){let T=k(),C=Math.sqrt(Math.random())*v;t.smoke.emit(d.x+Math.cos(T)*C,120+Math.random()*120,d.z+Math.sin(T)*C,(Math.random()-.5)*20,-70,(Math.random()-.5)*20,2.4,3,3,[.9,.95,1],[.8,.9,1],.8,.2,0)}if(E<=0){E=.14,e.snap(d,v,.05);let m=k(),T=Math.sqrt(Math.random())*v,C=xt(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);Mt(C,26,100,"ice",!1,150)}if(t.doShake(.5),R(f,6))return O(x),e.shockBand(d,0,v,150,75),Mt(d.clone(),90,150,"ice",!0,3500),t.addRing(M(d.x,2,d.z),16777215,v,1),t.doShake(4),n.boom(6,1),!0})},K.shard=()=>{let d=h().clone(),v=Q(),f=new V(new jt(22,130,6).rotateX(Math.PI/2),Le()),E=M(d.x-v.x*700,d.y+760,d.z-v.z*700);f.position.copy(E),f.lookAt(d),r.add(f);let x=0;n.charge(1.6,1.2),n.whoosh(1),H(p=>{x+=p;let m=Math.min(1,x/1.7),T=E.clone().lerp(d,m*m);f.position.copy(T);for(let C=0;C<14;C++)t.add.emit(T.x+(Math.random()-.5)*26,T.y+(Math.random()-.5)*26,T.z+(Math.random()-.5)*26,0,0,0,.8,10,.5,[2.6,3.8,4.6],[.4,.7,1],.8,.3,0);if(t.addBolt(T.clone().addScaledVector(v,-180).add(M(0,160,0)),T,Xe,.1,0,.1,5),t.doShake(.5+m),m>=1)return O(f),Mt(d.clone(),125,175,"ice",!0,6e3),e.shockBand(d,0,310,300,92),t.addRing(M(d.x,2,d.z),11461887,420,1.3),t.addRing(M(d.x,2,d.z),16777215,240,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),!0})};let Ie=0;K.g5=d=>{if(Ie-=d,Ie>0)return;Ie=.12;let v=h();for(let f=0;f<3;f++){let E=Math.round((v.x+(Math.random()-.5)*90)/36)*36,x=Math.round((v.z+(Math.random()-.5)*90)/36)*36,p=xt(E,x),m=Math.random()<.5?Zt:[.5,3.4,4],T=new V(new mt(1,1,1),G(m,.85));T.scale.set(34,34,34),T.position.set(p.x,p.y+17,p.z),r.add(T),l(f*.03,()=>{Mt(M(p.x,p.y+10,p.z),24,100,"neon",!1,180)});let C=0;H(B=>{if(C+=B,T.visible=Math.sin(C*90)>-.3,T.scale.setScalar(34*Math.max(.01,1-C*3)),C>.34)return O(T),!0})}n.zap(.3)},K.wipe=()=>{let d=Q(),v=M(-d.z,0,d.x),f=i.pos.clone().addScaledVector(d,60),E=new V(new mt(8,320,520),G([3.6,.8,3.4],.55));E.rotation.y=Math.atan2(d.x,d.z)+Math.PI/2*0,r.add(E);let x=0,p=0;n.charge(.6,1.6);let m=Math.random()<.5?1:-1;H(T=>{x+=T,p-=T;let C=(x/1.6-.5)*700*m,B=f.clone().addScaledVector(v,C).addScaledVector(d,220);if(E.position.set(B.x,140,B.z),E.rotation.y=Math.atan2(d.x,d.z),E.material.opacity=.45+Math.sin(x*60)*.15,p<=0){p=.03;for(let I=-6;I<=6;I++){let A=f.clone().addScaledVector(v,C).addScaledVector(d,220+I*40);e.blast(M(A.x,14,A.z),30,100),Math.random()<.15&&t.explosion(M(A.x,8,A.z),8,"neon",{noRing:!0})}W(B,140,160)}if(t.doShake(.8),x>1.6)return O(E),!0})},K.fork=()=>{let d=h().clone();n.charge(.8,1.6);let v=(f,E,x)=>{if(Mt(f.clone(),x,95+x,"neon",E===0,x*12),t.addRing(M(f.x,f.y+2,f.z),16740592,x*3,.4),!(E>=5))for(let p=0;p<2;p++){let m=k(),T=x*2.3,C=xt(f.x+Math.cos(m)*T,f.z+Math.sin(m)*T);t.addBolt(M(f.x,f.y+6,f.z),M(C.x,C.y+6,C.z),p?[.5,3.4,4]:Zt,.3,0,.1,1.4),l(.2,()=>v(C,E+1,x*.88))}};v(d,0,38)},K.grid=()=>{let d=h().clone(),v=[],f=52;for(let x=-3;x<=3;x++)for(let p of[0,1]){let m=new V(new mt(p?3:340,1,p?340:3),G([.5,3.4,4],.1));m.position.set(d.x+(p?x*f:0),Math.max(0,d.y)+1.5,d.z+(p?0:x*f)),r.add(m),v.push(m)}let E=0;n.charge(1.5,1.8),H(x=>{if(E+=x,v.forEach((p,m)=>{p.material.opacity=Math.min(.9,E/1.4)*(.7+Math.sin(E*30+m)*.3)}),t.doShake(.3+E*.3),E>=1.5){v.forEach(p=>O(p));for(let p=-3;p<=3;p++)for(let m=-3;m<=3;m++){let T=xt(d.x+p*f,d.z+m*f);Mt(T,26,105,"neon",!1,220),t.addBolt(M(T.x,T.y+300,T.z),T,[.5,3.4,4],.2,0,.05,2)}return t.flash(.5,"#ff80f0"),t.doShake(3),n.boom(5,1),!0}})},K.cubedel=()=>{let d=h().clone(),v=new ls(new So(new mt(1,1,1)),new Wn({color:new ft(3.6,.8,3.4)})),f=new V(new mt(1,1,1),G(Zt,.15));v.position.copy(d),f.position.copy(d),r.add(v,f);let E=0;n.charge(1.3,1.5),H(x=>{E+=x;let p=300-190*Math.min(1,E/1.1);if(v.scale.setScalar(p),f.scale.setScalar(p),f.material.opacity=.1+E*.4%.3,v.rotation.y+=x*.5,f.rotation.y=v.rotation.y,E>=1.3)return O(v,f),e.snap(d,115,1),Mt(d.clone(),115,170,"neon",!0,5e3),t.addRing(M(d.x,2,d.z),16740592,300,1),t.flash(.9,"#ffc0ff"),t.doShake(4.5),n.boom(6,1),!0})},K.rubber=()=>{let d=i.pos.clone(),v=o.clone().normalize(),f=330,E=0,x=0,p=0;S(1.6),n.whoosh(1);let m=new V(new Gi(1.4,3,4,8),G(Zt,.5));m.scale.setScalar(2.4),m.position.copy(d),r.add(m),H(T=>{E+=T,p-=T;let C;if(x===0)C=Math.min(1,E/.28),i.pos.copy(d).addScaledVector(v,f*C),C>=1&&(x=1,E=0,t.flash(.4,"#ff80f0"),Mt(i.pos.clone(),50,130,"neon",!0,1500));else if(x===1)E>.4&&(x=2,E=0);else if(C=Math.min(1,E/.28),i.pos.copy(d).addScaledVector(v,f*(1-C)),C>=1)return O(m),Mt(d.clone(),50,130,"neon",!0,1500),!0;i.vel.set(0,0,0),x!==1&&p<=0&&(p=.02,e.blast(i.pos,30,105),t.explosion(i.pos.clone(),9,"neon",{noRing:!0}),t.addBolt(d,i.pos.clone(),Zt,.1,0,.1,1.6),W(i.pos,26,90))})},K.blockdrop=()=>{let d=h().clone(),v=[[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[1,1],[1,2],[0,2]]],f=[[3.6,.6,3.4],[.4,3.4,4],[3.6,3,.3],[.5,3.6,.8],[4,1,.3],[.8,.6,4.4]],E=[],x=0;n.rumble(3,1),v.forEach((p,m)=>{let T=m/6*6.283,C=60+Math.random()*90,B=xt(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C),I=new Xt;p.forEach(([A,q])=>{let at=new V(new mt(22,22,22),G(f[m],.9));at.position.set(A*24,0,q*24),I.add(at)}),I.rotation.y=Math.floor(Math.random()*4)*1.5708,I.position.set(B.x,560+m*60,B.z),r.add(I),E.push({g:I,p:B,sh:p,at:m*.22,v:0})}),H(p=>{x+=p;let m=0;for(let T of E)T.dead||(m++,!(x<T.at)&&(T.v+=500*p,T.g.position.y-=T.v*p,T.g.position.y<=T.p.y+14&&(T.dead=!0,O(T.g),T.g.children.forEach(C=>{let B=C.getWorldPosition(M());B.y=T.p.y+8,Mt(B,26,110,"neon",!1,280)}),t.doShake(1.5))));return m===0})},K.overflow=()=>{let d=h().clone(),v=new V(new mt(1,1,1),G([3.6,.8,3.4],.35));v.position.set(d.x,Math.max(0,d.y)+6,d.z),r.add(v);let f=0,E=0;n.charge(1.4,1.8),H(x=>{f+=x,E-=x;let p=Math.min(210,12*Math.pow(2,f/.26));if(v.scale.set(p*(1+(Math.random()-.5)*.06),p,p*(1+(Math.random()-.5)*.06)),v.position.y=Math.max(0,d.y)+p/2,v.rotation.y+=x*2,E<=0){E=.05,e.blast(M(d.x,p/2,d.z),p*.75,105);for(let m=0;m<3;m++)t.explosion(M(d.x+(Math.random()-.5)*p,Math.random()*p,d.z+(Math.random()-.5)*p),8,"neon",{noRing:!0});W(d,p,150)}if(t.doShake(.5+p/150),f>1.9)return O(v),Mt(d.clone(),140,170,"neon",!0,5e3),t.addRing(M(d.x,2,d.z),16740592,300,1),t.flash(.8,"#ffc0ff"),t.doShake(4.5),n.boom(6,1),!0})},K.aimbot=()=>{let d=i.pos.clone(),v=[];for(let x=0;x<14;x++)v.push(x===0&&g()&&u()&&u().alive?y():e.randomTarget(d,280)||xt(d.x+(Math.random()-.5)*400,d.z+(Math.random()-.5)*400));let f=v.map((x,p)=>{let m=new ls(new So(new mt(1,1,1)),new Wn({color:new ft(3.6,.6,3)}));return m.position.set(x.x,x.y+4,x.z),m.scale.setScalar(.01),r.add(m),m}),E=0;n.charge(1.3,1.8),H(x=>{if(E+=x,f.forEach((p,m)=>{let T=Math.min(1,Math.max(0,(E-m*.06)/.2));p.scale.setScalar(40*T*(1+Math.sin(E*20)*.1)),p.rotation.y+=x*4}),E>=1.4)return f.forEach(p=>O(p)),v.forEach((p,m)=>{l(m*.02,()=>{t.addBolt(w(m%2),M(p.x,p.y+4,p.z),Zt,.12,0,.03,2.2),Mt(p.clone(),24,108,"neon",!1,900)})}),t.doShake(2),n.boom(3,1),!0})},K.crash=()=>{let d=h().clone(),v=Q(),f=M(-v.z,0,v.x);n.charge(1.6,.6),t.flash(.8,"#2040ff"),n.rumble(5,1);for(let E=-9;E<=9;E++)l(.5+(E+9)*.07,()=>{let x=E*36,p=E%2?1:-1,m=new V(new mt(34,4,700),G(E%3?Zt:[.5,3.4,4],.55)),T=d.clone().addScaledVector(f,x);m.position.set(T.x,Math.max(0,d.y)+10+Math.random()*20,T.z),m.rotation.y=Math.atan2(v.x,v.z),r.add(m);for(let B=-6;B<=6;B++){let I=T.clone().addScaledVector(v,B*46+p*20),A=xt(I.x,I.z);e.blast(M(A.x,12,A.z),32,110),Math.random()<.4&&t.explosion(M(A.x,8,A.z),9,"neon",{noRing:!0})}t.doShake(1);let C=0;H(B=>{if(C+=B,m.position.addScaledVector(v,p*300*B),m.visible=Math.sin(C*80)>-.4,C>.5)return O(m),!0})});l(2.4,()=>{Mt(d.clone(),120,170,"neon",!0,4500),e.shockBand(d,0,330,250,88),t.addRing(M(d.x,2,d.z),16740592,400,1.2),t.flash(1,"#fff"),t.doShake(5),n.boom(7,1)})};let In=0;K.g6=d=>{if(In-=d,In>0)return;In=.17;let v=h().clone(),f=w(Math.random()<.5?1:0),E=xt(v.x+(Math.random()-.5)*34,v.z+(Math.random()-.5)*34),x=new V(new Bt(6+Math.random()*4,14,10),new Gt({color:8444159,transparent:!0,opacity:.45,emissive:2134271,emissiveIntensity:.6,roughness:.05})),p=Math.random()*6,m=f.distanceTo(E),T=E.clone().sub(f).normalize();x.position.copy(f),r.add(x);let C=0;H(B=>{if(C+=170*B,p+=B*8,x.position.copy(f).addScaledVector(T,C).add(M(Math.sin(p)*3,Math.cos(p)*3,0)),x.scale.set(1+Math.sin(p*2)*.1,1-Math.sin(p*2)*.1,1),C>=m){O(x),Mt(E.clone().add(M(0,4,0)),23,95,"aqua",!1,190),t.addRing(M(E.x,E.y+2,E.z),6342911,60,.4);for(let I=0;I<12;I++)t.add.emit(E.x,E.y+4,E.z,(Math.random()-.5)*70,30+Math.random()*60,(Math.random()-.5)*70,.9,3,.4,[1,3,4.4],[.2,.6,1],.8,.5,-70);return!0}}),n.zap(.2)},K.tsunami=()=>{let d=Q(),v=M(-d.z,0,d.x),f=i.pos.clone().addScaledVector(d,40).setY(0),E=new V(new ne(1,1,460,18,1,!0,0,3.4).rotateZ(Math.PI/2),new Gt({color:4239615,transparent:!0,opacity:.55,emissive:1077456,emissiveIntensity:.5,side:oe,roughness:.1}));E.scale.set(1,95,95),E.rotation.y=Math.atan2(d.x,d.z)+0,r.add(E);let x=0,p=0;n.rumble(5,1),n.boom(3,1),H(m=>{x+=m,p-=m,f.addScaledVector(d,190*m);let T=xt(f.x,f.z);E.position.set(f.x,T.y+40,f.z),E.rotation.set(0,Math.atan2(d.x,d.z)+Math.PI/2,0),E.rotation.z=0,E.quaternion.setFromEuler(new yn(0,Math.atan2(d.x,d.z),0)).multiply(new Qe().setFromAxisAngle(M(0,0,1),Math.PI/2*0)),E.rotateOnAxis(M(0,0,1),0);for(let C=0;C<30;C++){let B=(Math.random()-.5)*440;t.add.emit(f.x+v.x*B,20+Math.random()*90,f.z+v.z*B,d.x*120,30+Math.random()*40,d.z*120,.8,5,.4,[1,2.6,3.6],[.3,.6,.9],.6,.3,-30)}if(p<=0){p=.05;for(let C=-5;C<=5;C++){let B=M(f.x+v.x*C*42,16,f.z+v.z*C*42);e.blast(B,36,112),Math.random()<.15&&t.explosion(M(B.x,8,B.z),9,"aqua",{noRing:!0})}W(f,120,220)}if(t.doShake(1),x>3.6)return O(E),!0})},K.whirl=()=>{let d=h().clone(),v=[0,1,2].map(x=>{let p=new V(new ie(1,.05,6,48).rotateX(Math.PI/2),G(_e,.7));return r.add(p),p}),f=0,E=0;n.rumble(5,1),H(x=>{f+=x,E-=x,v.forEach((p,m)=>{p.position.set(d.x,Math.max(0,d.y)+2+m*12,d.z),p.scale.setScalar((110-m*28)*Math.min(1,f*2)),p.rotation.y+=x*(5+m*2)}),e.pull(d,120,x,1.7,16,null);for(let p=0;p<24;p++){let m=k()+f*5,T=10+Math.random()*110;t.add.emit(d.x+Math.cos(m)*T,d.y+2+Math.random()*30,d.z+Math.sin(m)*T,-Math.sin(m)*110,20,Math.cos(m)*110,.6,3,.3,[1,3,4.4],[.2,.6,1],.7,.3,0)}if(E<=0&&(E=.12,e.blast(M(d.x+(Math.random()-.5)*90,8,d.z+(Math.random()-.5)*90),24,90),W(d,110,150)),t.doShake(.8),f>4.2)return O(...v),Mt(d.clone(),70,145,"aqua",!0,3e3),t.addRing(M(d.x,2,d.z),6342911,220,1),t.doShake(3.5),n.boom(5,1),!0})},K.flood=()=>{let d=h().clone(),v=380,f=new V(new He(v,48).rotateX(-Math.PI/2),G([.3,1.6,3],.4));f.position.set(d.x,1,d.z),r.add(f);let E=0,x=0;n.rumble(6,1),H(p=>{E+=p,x-=p;let m=Math.min(1,E/2.6),T=E>4.2?Math.max(0,1-(E-4.2)/.8):1;if(f.position.y=Math.max(0,d.y)+1+58*m*T,f.scale.setScalar(Math.min(1,E*1.2)),f.material.opacity=.35+Math.sin(E*6)*.05,x<=0&&E<4.2){x=.1,e.shockBand(d,0,v,40+45*m,28);let C=k(),B=Math.sqrt(Math.random())*v,I=xt(d.x+Math.cos(C)*B,d.z+Math.sin(C)*B);e.blast(M(I.x,10+40*m,I.z),32,90),t.dust(I.x,4,I.z,5,24),W(d,v,90)}if(t.doShake(.6),E>5)return O(f),!0})},K.whale=()=>{let d=Q(),v=h().clone(),f=new Xt,E=new Gt({color:3824248,roughness:.4,emissive:1060944,emissiveIntensity:.4}),x=new V(new Bt(1,16,12),E);x.scale.set(18,20,60),f.add(x);let p=new V(new mt(46,3,16),E);p.position.z=-66,f.add(p);for(let B of[-1,1]){let I=new V(new Bt(2.4,8,8),G([3,3,3],1,!1));I.position.set(B*14,4,42),f.add(I);let A=new V(new mt(26,2,10),E);A.position.set(B*24,-8,10),A.rotation.z=B*.5,f.add(A)}f.scale.setScalar(1.3),r.add(f);let m=v.clone().addScaledVector(d,-380).setY(10),T=v.clone(),C=0;n.rumble(4,1),n.whoosh(1),H(B=>{C+=B;let I=Math.min(1,C/2.2),A=m.clone().lerp(T,I);A.y=6+Math.sin(I*Math.PI)*330,f.position.copy(A);let q=m.clone().lerp(T,Math.min(1,I+.02));q.y=6+Math.sin(Math.min(1,I+.02)*Math.PI)*330,f.lookAt(q);for(let at=0;at<10;at++)t.add.emit(A.x+(Math.random()-.5)*40,A.y-10,A.z+(Math.random()-.5)*40,0,-20,0,.9,5,.4,[1,3,4.4],[.2,.6,1],.7,.3,-50);if(I>.5&&Math.random()<B*8&&e.blast(M(A.x,8,A.z),40,70),I>=1)return O(f),Mt(T.clone().setY(8),85,150,"aqua",!0,3400),t.addRing(M(T.x,2,T.z),6342911,300,1.1),t.addRing(M(T.x,2,T.z),16777215,170,.8),e.shockBand(T,0,170,90,70),t.flash(.6,"#c0e8ff"),t.doShake(4),n.boom(6,1),!0})},K.steam=()=>{let d=h().clone(),v=new V(new Bt(1,24,12,0,6.283,0,1.5708),G([2,2.2,2.4],.3));v.position.set(d.x,Math.max(0,d.y),d.z),r.add(v);let f=0,E=0;n.charge(1,1.2),H(x=>{if(f+=x,v.scale.setScalar(Math.min(150,10+f*130)),v.material.opacity=.3*Math.max(0,1-f/2.6),it(M(d.x+(Math.random()-.5)*120,12+Math.random()*40,d.z+(Math.random()-.5)*120),4,40,.12,[1,1,1]),E<3&&f>.5+E*.4&&(E++,Mt(d.clone(),40+E*22,110+E*12,"aqua",E===3,900),t.addRing(M(d.x,2,d.z),16777215,80+E*60,.5),t.doShake(1.5)),f>2&&Math.random()<x*9){let p=k(),m=Math.random()*130,T=xt(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m);Mt(T,20,80,"aqua",!1,100)}if(t.doShake(.4),f>2.8)return O(v),!0})},K.torpedo=()=>{let d=[];for(let v=0;v<10;v++)d.push(e.randomTarget(i.pos,300)||xt(h().x+(Math.random()-.5)*200,h().z+(Math.random()-.5)*200));n.whoosh(1),d.forEach((v,f)=>l(f*.09,()=>{let E=new V(new Gi(1.6,8,4,8).rotateX(Math.PI/2),X(3168376,4239615,.8)),x=w(f%2).clone(),p=M(o.x,0,o.z).normalize().multiplyScalar(130).add(M((Math.random()-.5)*120,0,(Math.random()-.5)*120));E.position.copy(x),r.add(E);let m=0;H(T=>{m+=T;let C=M(v.x,8+Math.sin(m*6)*3,v.z).sub(E.position).normalize().multiplyScalar(300);p.lerp(C,Math.min(1,T*2.4)),E.position.addScaledVector(p,T),E.position.y=Math.max(E.position.y,xt(E.position.x,E.position.z).y+5),E.lookAt(E.position.clone().add(p));for(let B=0;B<3;B++)t.add.emit(E.position.x,E.position.y,E.position.z,(Math.random()-.5)*10,2,(Math.random()-.5)*10,.7,4,.4,[1.6,3.4,4.4],[.3,.6,1],.7,.4,0);if(E.position.distanceTo(v)<12||m>4||e.solidAt(E.position.x,E.position.y,E.position.z)!==null)return O(E),Mt(E.position.clone(),28,105,"aqua",!1,600),!0})}))},K.drill=()=>{let d=o.clone().normalize(),v=i.pos.clone(),f=new Xt,E=new V(new jt(9,40,14,1,!0).rotateX(Math.PI/2),G(_e,.7));f.add(E);for(let m=0;m<3;m++){let T=new V(new ie(10+m*4,.6,6,30,5).rotateY(0),G([1.4,3.4,4.4],.9));T.position.z=-8-m*8,T.userData.i=m,f.add(T)}r.add(f);let x=0,p=0;S(1.6),n.charge(.5,1.5),n.whoosh(1),H(m=>{x+=m,p-=m;let T=Math.min(1,x/.9);if(i.pos.copy(v).addScaledVector(d,640*T),i.vel.set(0,0,0),f.position.copy(i.pos).addScaledVector(d,28),f.lookAt(f.position.clone().add(d)),f.children.forEach((C,B)=>{B&&(C.rotation.z+=m*18*(B%2?1:-1))}),p<=0&&(p=.02,e.blast(f.position,34,115),t.explosion(f.position.clone(),11,"aqua",{noRing:!0}),W(f.position,32,110)),t.doShake(1),T>=1)return O(f),Mt(i.pos.clone(),60,140,"aqua",!0,1800),t.addRing(i.pos.clone(),6342911,220,.8),!0})},K.slice=()=>{let d=i.pos.clone(),v=52,f=new V(new mt(3,2.4,1),G([1.6,3.6,4.6],.95));r.add(f);let E=Math.atan2(o.x,o.z)-.8,x=0,p=0;n.charge(.6,1.8),n.whoosh(1),H(m=>{x+=m,p-=m;let T=E+Math.min(1,x/1.3)*1.6,C=M(Math.sin(T),0,Math.cos(T)),B=560,I=d.clone().addScaledVector(C,B/2).setY(v);if(f.position.copy(I),f.scale.z=B,f.rotation.y=T,p<=0){p=.03;for(let A=1;A<=14;A++){let q=d.clone().addScaledVector(C,A*40).setY(v);e.blast(q,24,88),Math.random()<.2&&t.explosion(q.clone(),8,"aqua",{noRing:!0})}W(d.clone().addScaledVector(C,200).setY(v),120,160)}for(let A=0;A<20;A++)t.add.emit(d.x+C.x*Math.random()*B,v,d.z+C.z*Math.random()*B,0,5,0,.4,3,.3,[1.6,3.6,4.6],[.3,.6,1],.8,.3,0);if(t.doShake(.8),x>1.5)return O(f),!0})},K.deluge=()=>{let d=h().clone(),v=0,f=0;n.rumble(6,1),n.charge(1.5,.9);let E=new V(new Ue(370,378,64).rotateX(-Math.PI/2),G(_e,.6));E.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(E),H(x=>{v+=x,f-=x,E.rotation.y+=x;for(let p=0;p<60;p++){let m=k(),T=Math.sqrt(Math.random())*380;t.add.emit(d.x+Math.cos(m)*T,380,d.z+Math.sin(m)*T,0,-520,0,.7,1.6,.4,[1.2,2.8,4],[.3,.6,1],.5,0,0)}if(f<=0){f=.07;let p=k(),m=Math.sqrt(Math.random())*370,T=xt(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=Z([1.2,3,4.4],.7);C.scale.set(14,1,14),C.position.set(T.x,T.y+200,T.z),r.add(C),C.scale.y=400,Mt(T,22,92,"aqua",!1,160);let B=0;H(I=>{if(B+=I,C.material.opacity=.7*Math.max(0,1-B/.3),B>.3)return O(C),!0})}if(t.doShake(.5),R(v,6))return O(E),Mt(d.clone(),100,150,"aqua",!0,3500),e.shockBand(d,0,380,120,70),t.addRing(M(d.x,2,d.z),6342911,380,1.2),t.doShake(4),n.boom(6,1),!0})};let Ke=0;K.g7=d=>{if(Ke-=d,Ke>0)return;Ke=.09;let v=e.chunks,f=h(),E=0;for(let x of v.active){if(v.state[x]!==1)continue;let p=x*3,m=v.p[p]-i.pos.x,T=v.p[p+2]-i.pos.z;if(m*m+T*T>28900)continue;let C=f.clone().sub(M(v.p[p],v.p[p+1],v.p[p+2])).normalize();if(v.v[p]=C.x*360,v.v[p+1]=C.y*360+20,v.v[p+2]=C.z*360,t.addBolt(i.pos.clone().add(M(0,4,0)),M(v.p[p],v.p[p+1],v.p[p+2]),Re,.1,0,.3,.9),++E>=3)break}for(let x=E;x<3;x++){let p=w(x%2),m=xt(f.x+(Math.random()-.5)*30,f.z+(Math.random()-.5)*30),T=new V(new mt(3,3,10),X(7368824,16734752,.7));re(T,p.clone(),m,520,C=>Mt(C,21,98,"steel",!1,170),{trail:ke(Re,2.4),spin:6})}n.zap(.2)},K.press=()=>{let d=h().clone(),v=M(-o.z,0,o.x).normalize(),f=[-1,1].map(p=>{let m=new V(new mt(70,160,170),X(7368824,16734752,.5));return m.rotation.y=Math.atan2(v.x,v.z)+Math.PI/2*0,m.position.copy(d).addScaledVector(v,p*240).setY(Math.max(0,d.y)+80),m.userData.s=p,r.add(m),m}),E=0,x=!1;n.charge(1.2,.8),n.rumble(3,1),H(p=>{E+=p;let m=Math.min(1,Math.max(0,(E-.5)/.8)),T=m*m,C=240-204*T;if(f.forEach(B=>{if(B.position.copy(d).addScaledVector(v,B.userData.s*C).setY(Math.max(0,d.y)+80),B.lookAt(B.position.clone().add(M(v.x,0,v.z))),m>0&&m<1){let I=B.position.clone().addScaledVector(v,-B.userData.s*36);e.blast(M(I.x,40,I.z),46,125),t.explosion(M(I.x,20,I.z),12,"steel",{noRing:!0})}}),t.doShake(.4+m),!x&&m>=1&&(x=!0,Mt(d.clone().setY(30),80,160,"steel",!0,3200),e.shockBand(d,0,150,90,75),t.addRing(M(d.x,2,d.z),16760976,260,1),t.flash(.6,"#ffd8b0"),t.doShake(4),n.boom(5,1)),E>2.8)return f.forEach(B=>O(B)),!0})},K.rail=()=>{let d=w(1).clone(),v=o.clone().normalize(),f=[];for(let p=0;p<5;p++){let m=new V(new ie(1,.06,6,28),G(Re,.9));m.scale.setScalar(9-p*1.1),m.position.copy(d).addScaledVector(v,14+p*12),m.lookAt(m.position.clone().add(v)),r.add(m),f.push(m)}let E=0,x=!1;n.charge(1,1.8),H(p=>{if(E+=p,f.forEach((m,T)=>{m.rotation.z+=p*10,m.position.copy(w(1)).addScaledVector(v,14+T*12),m.scale.setScalar((9-T*1.1)*(1+Math.sin(E*30-T)*.1))}),t.doShake(.3+E*.4),t.flashLight(w(1),16752736,300*E,.1),!x&&E>=1){x=!0;let m=e.raycast(d,v,1800,3),T=m?m.point:d.clone().addScaledVector(v,1800),C=d.distanceTo(T);t.addBolt(d,T,[4,3.4,2.6],.4,0,.02,4),t.addBolt(d,T,Re,.5,0,.1,9);for(let I=30;I<C;I+=30){let A=d.clone().addScaledVector(v,I);e.blast(A,26,115),I%90===0&&(t.addRing(A,16760976,40,.4),t.explosion(A.clone(),8,"steel",{noRing:!0}))}let B=u();if(B&&B.alive){let I=B.rayHit(d,v);I&&B.damage(5200,d.clone().addScaledVector(v,I))}Mt(T.clone(),60,140,"steel",!0,1500),t.flash(.5,"#fff0d0"),t.doShake(3),n.boom(5,1)}if(E>1.5)return O(...f),!0})},K.carrain=()=>{let d=h().clone(),v=e.cars,f=0;n.charge(.8,1.2),t.addRing(i.pos.clone(),16760976,300,.7);for(let E=0;E<v.n&&f<28;E++){if(v.state[E]!==0)continue;let x=E*3;if(Math.hypot(v.p[x]-i.pos.x,v.p[x+2]-i.pos.z)>520)continue;f++;let p=xt(d.x+(Math.random()-.5)*130,d.z+(Math.random()-.5)*130),m=1.8+Math.random()*.4,T=v.p[x],C=v.p[x+1],B=v.p[x+2];v.detach(E,(p.x-T)/m,(p.y-C)/m+.5*32*m+30,(p.z-B)/m,1.5),l(m,()=>{Mt(p.clone(),26,108,"steel",!1,500),t.addRing(M(p.x,p.y+2,p.z),16760976,60,.4)})}if(f<10)for(let E=0;E<14;E++){let x=k(),p=i.pos.clone().add(M(Math.cos(x)*30,6,Math.sin(x)*30)),m=xt(d.x+(Math.random()-.5)*120,d.z+(Math.random()-.5)*120),T=new V(new mt(5,3,9),X(10100768,6295568,.4));l(E*.05,()=>re(T,p,m,360,C=>Mt(C,26,108,"steel",!1,500),{spin:8}))}t.doShake(1.5),n.whoosh(1)},K.polarity=()=>{let d=h().clone(),v=new V(new Bt(8,14,10),G([4,.6,.4],1,!1)),f=new V(new Bt(8,14,10),G([.5,.8,4.4],1,!1));r.add(v,f);let E=0,x=0;n.charge(1.6,.9),H(p=>{if(E+=p,v.position.set(d.x,d.y+70+Math.sin(E*6)*4,d.z),f.position.set(d.x,Math.max(0,d.y)+6,d.z),x===0){e.pull(d,280,p,2.2,14,null);let m=6;for(let T=0;T<m;T++){let C=k(),B=60+Math.random()*220,I=M(d.x+Math.cos(C)*B,d.y+10+Math.random()*90,d.z+Math.sin(C)*B);t.addBolt(I,v.position.clone(),T%2?[4,.6,.4]:[.5,.8,4.4],.1,0,.3,.8)}t.doShake(.7),E>1.7&&(x=1,E=0)}else if(E<.05&&(t.flash(.8,"#ffe0c0"),Mt(d.clone(),90,165,"steel",!0,4e3),e.shockBand(d,0,290,200,92),t.addRing(M(d.x,2,d.z),16744512,380,1.1),t.addRing(M(d.x,2,d.z),6328575,250,.9),t.doShake(5),n.boom(7,1)),E>.5)return O(v,f),!0})},K.anvil=()=>{let d=h().clone();n.rumble(3,1);for(let v=0;v<8;v++){let f=v/8*6.283+Math.random()*.5,E=v===0?0:40+Math.random()*110,x=xt(d.x+Math.cos(f)*E,d.z+Math.sin(f)*E);l(v*.22,()=>{let p=new Xt,m=X(3158068,16734752,.3);p.add(ot(new V(new mt(24,6,14),m),{position:M(0,-9,0)}),ot(new V(new mt(12,10,10),m),{position:M(0,-2,0)}),ot(new V(new mt(34,8,16),m),{position:M(0,5,0)}),ot(new V(new jt(5,14,6).rotateZ(-Math.PI/2),m),{position:M(23,5,0)})),p.scale.setScalar(2.2),p.position.set(x.x,x.y+560,x.z),r.add(p);let T=0;H(C=>{if(T+=700*C,p.position.y-=T*C,p.rotation.y+=C,p.position.y<=x.y+14)return O(p),Mt(M(x.x,x.y+6,x.z),40,125,"steel",!0,900),t.addRing(M(x.x,x.y+3,x.z),16760976,120,.6),t.doShake(1.5),n.boom(3,1),!0})})}},K.wreck=()=>{let d=new V(new Bt(12,16,12),X(3158068,16734752,.8));for(let x=0;x<12;x++){let p=new V(new jt(2.4,7,5),X(5263448,16734752,.5)),m=M(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();p.position.copy(m).multiplyScalar(13),p.lookAt(m.clone().multiplyScalar(30)),d.add(p)}r.add(d);let v=[];for(let x=0;x<14;x++){let p=new V(new mt(2,2,5),X(7368824,0,0));r.add(p),v.push(p)}let f=0,E=0;n.rumble(5,1),n.whoosh(1),H(x=>{f+=x,E-=x;let p=f*4.2,m=85,T=i.pos.clone().add(M(0,8,0)),C=T.clone().add(M(Math.cos(p)*m,Math.sin(f*3)*14-6,Math.sin(p)*m)),B=xt(C.x,C.z).y+12;if(C.y=Math.max(C.y,B),d.position.copy(C),d.rotation.x+=x*5,v.forEach((I,A)=>{let q=(A+1)/(v.length+1);I.position.copy(T).lerp(C,q),I.lookAt(C)}),E<=0&&(E=.035,e.blast(C,32,125),t.explosion(C.clone(),10,"steel",{noRing:!0}),W(C,26,140),C.y<B+3&&(t.dust(C.x,3,C.z,6,24),t.doShake(.6))),R(f,5))return O(d,...v),Mt(C.clone(),60,140,"steel",!0,1600),!0})},K.pylons=()=>{let d=h().clone(),v=[],f=62;for(let p=0;p<4;p++){let m=p*1.5708+.785,T=xt(d.x+Math.cos(m)*f,d.z+Math.sin(m)*f),C=new V(new ne(2.4,4,1,8).translate(0,.5,0),X(5263448,16744512,.6));C.position.set(T.x,T.y,T.z);let B=new V(new Bt(4,10,8),G([4,2,.8],1,!1));r.add(C,B),v.push({m:C,tip:B,p:T})}let E=0,x=0;n.rumble(3,1),n.charge(1,1.4),H(p=>{E+=p,x-=p;let m=Math.min(1,E/.6),T=E>5.2?Math.max(0,1-(E-5.2)/.4):1;if(v.forEach(C=>{C.m.scale.set(1,70*m*T+.01,1),C.tip.position.set(C.p.x,C.p.y+72*m*T,C.p.z)}),x<=0&&E>.6){x=.05;for(let C=0;C<4;C++){let B=v[C].tip.position,I=v[(C+1)%4].tip.position,A=v[(C+2)%4].tip.position;t.addBolt(B,I,Re,.12,0,.5,1.4),C<2&&t.addBolt(B,A,[3.4,3,2.4],.1,0,.5,1)}if(Math.random()<.5){let C=xt(d.x+(Math.random()-.5)*f*1.6,d.z+(Math.random()-.5)*f*1.6);t.addBolt(v[Math.random()*4|0].tip.position,M(C.x,C.y+3,C.z),[3.4,3,2.4],.1,0,.3,1.5),Mt(C,20,95,"steel",!1,170)}Math.random()<.25&&e.blast(M(d.x+(Math.random()-.5)*140,20,d.z+(Math.random()-.5)*140),34,100)}if(t.doShake(.5),E>5.6)return v.forEach(C=>O(C.m,C.tip)),Mt(d.clone(),90,150,"steel",!0,3e3),t.addRing(M(d.x,2,d.z),16760976,230,1),t.doShake(3.5),n.boom(5,1),!0})},K.train=()=>{let d=Q(),v=[],f=X(11579584,16738848,.4),E=M(i.pos.x,0,i.pos.z).addScaledVector(d,-700);for(let p=0;p<14;p++){let m=new Xt;m.add(new V(new mt(18,16,46),p===0?X(13684960,16728080,.7):f)),p===0&&m.add(ot(new V(new jt(9,22,8).rotateX(Math.PI/2),f),{position:M(0,0,33)})),m.add(ot(new V(new mt(16,3,40),G([4,1.6,.4],.9)),{position:M(0,-9,0)})),m.rotation.y=Math.atan2(d.x,d.z),r.add(m),v.push(m)}let x=0;n.rumble(4,1),n.whoosh(1),t.addRing(M(E.x,2,E.z),16760976,80,.6),H(p=>{x+=p;let m=E.clone().addScaledVector(d,x*560);v.forEach((C,B)=>{let I=m.clone().addScaledVector(d,-B*52),A=xt(I.x,I.z).y;C.position.set(I.x,A+11,I.z)});let T=v[0].position;for(let C=0;C<v.length;C+=2){let B=v[C].position;e.blast(M(B.x,10,B.z),32,120),Math.random()<.2&&t.explosion(M(B.x,8,B.z),9,"steel",{noRing:!0}),t.add.emit(B.x,B.y-8,B.z,(Math.random()-.5)*60,30,(Math.random()-.5)*60,.5,3,.3,[4,2.4,.8],[.5,.2,0],.9,.5,0)}if(W(T,60,220),t.doShake(1),x>3.2)return v.forEach(C=>{O(C)}),Mt(M(T.x,8,T.z),70,145,"steel",!0,1800),!0})},K.magnetar=()=>{let d=h().clone(),v=M(d.x,Math.max(0,d.y)+380,d.z),f=new V(new Bt(1,20,14),G([3.6,3.8,4.6],1,!1)),E=[0,1,2].map(C=>{let B=new V(new ie(1,.04,6,40),G([.8,1.6,4.4],.8));return r.add(B),B});f.position.copy(v),r.add(f);let x=0,p=0,m=0;n.charge(3.4,.7),H(C=>{if(x+=C,p-=C,E.forEach((B,I)=>{B.position.copy(v),B.scale.setScalar(50+I*22+Math.sin(x*4+I)*4),B.rotation.set(x*(1+I*.7),x*(.8-I*.2),I)}),f.scale.setScalar(24+Math.sin(x*8)*2),m===0){t.doShake(.6),p<=0&&(p=.1,e.blast(M(d.x+(Math.random()-.5)*360,8,d.z+(Math.random()-.5)*360),30,70));let B=e.chunks;for(let I of B.active){if(B.state[I]!==1)continue;let A=I*3;Math.hypot(B.p[A]-d.x,B.p[A+2]-d.z)>460||(B.v[A+1]=Math.min(B.v[A+1]+210*C,150),B.v[A]+=(d.x-B.p[A])*.4*C,B.v[A+2]+=(d.z-B.p[A+2])*.4*C,Math.random()<.02&&t.addBolt(M(B.p[A],B.p[A+1],B.p[A+2]),v,[.8,1.6,4.4],.08,0,.3,.8))}for(let I=0;I<e.cars.n&&Math.random()<.02;I++)if(e.cars.state[I]===0){let A=I*3;Math.hypot(e.cars.p[A]-d.x,e.cars.p[A+2]-d.z)<460&&e.cars.detach(I,0,90,0,1.2)}x>3.6&&(m=1,x=0)}else{x<.05&&(e.slam(d,480,260),t.flash(.9,"#e0e8ff"));let B=e.chunks;for(let I of B.active){if(B.state[I]!==1)continue;let A=I*3;Math.hypot(B.p[A]-d.x,B.p[A+2]-d.z)>480||(B.v[A+1]=Math.min(B.v[A+1],-200-Math.random()*120))}if(t.doShake(2),x>.45&&!T&&(T=!0,Mt(d.clone(),130,175,"steel",!0,6e3),e.shockBand(d,0,340,300,92),t.addRing(M(d.x,2,d.z),16760976,440,1.4),t.addRing(M(d.x,2,d.z),6328575,300,1.1),t.doShake(5),n.boom(8,1)),x>1.2)return O(f,...E),!0}});var T=!1};let Mn=0;return K.g8=d=>{if(Mn-=d,Mn>0)return;Mn=.15;let v=w(1).clone(),f=h().clone(),E=f.clone().sub(v).normalize(),x=v.distanceTo(f),p=new V(new ie(1,.07,6,32),G(ce,.9));p.position.copy(v),p.lookAt(v.clone().add(E)),r.add(p);let m=0;n.zap(.2),H(T=>{m+=560*T;let C=v.clone().addScaledVector(E,Math.min(m,x));if(p.position.copy(C),p.scale.setScalar(6+m*.12),Math.random()<.7&&e.blast(C,22,95),W(C,14,20),m>=x)return O(p),Mt(f.clone(),26,100,"sonic",!1,220),t.addRing(M(f.x,f.y+2,f.z),16775296,80,.4),!0})},K.resonance=()=>{let d=h().clone(),v=new V(new Ue(46,52,40).rotateX(-Math.PI/2),G(ce,.8));v.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(v);let f=0,E=0;n.charge(2.2,1.1),H(x=>{if(f+=x,E-=x,v.rotation.y+=x*(2+f*6),v.scale.setScalar(1+f%.35*1.4),v.material.opacity=.9-f%.35*2,t.doShake(.2+f*.7),E<=0&&(E=.07,e.blast(d,20+f*8,25+f*14),t.dust(d.x+(Math.random()-.5)*60,4,d.z+(Math.random()-.5)*60,5,18),t.addRing(M(d.x,d.y+2,d.z),16775296,30+f*40,.3)),f>=2.3)return O(v),e.snap(d,75,.9),Mt(d.clone(),75,150,"sonic",!0,3200),t.addRing(M(d.x,2,d.z),16775296,260,.9),t.flash(.6,"#fffbd0"),t.doShake(4),n.boom(5,1),!0})},K.mach=()=>{let d=o.clone().normalize(),v=i.pos.clone(),f=new V(new jt(14,60,14,1,!0).rotateX(-Math.PI/2),G([3,3,2.4],.5));r.add(f);let E=0,x=0,p=0;S(1.4),n.charge(.5,2),n.whoosh(1),H(m=>{E+=m,x-=m;let T=Math.min(1,E/.7);if(i.pos.copy(v).addScaledVector(d,560*T),i.vel.set(0,0,0),f.position.copy(i.pos).addScaledVector(d,-34),f.lookAt(i.pos.clone().add(d)),T*560>p&&(p+=40,t.addRing(i.pos.clone(),16775296,70,.4,!0)),x<=0&&(x=.02,e.blast(i.pos,28,100),t.explosion(i.pos.clone(),8,"sonic",{noRing:!0}),W(i.pos,26,100)),t.doShake(.8),T>=1)return O(f),Mt(i.pos.clone(),60,145,"sonic",!0,1800),t.addRing(i.pos.clone(),16777215,260,.8),t.flash(.5,"#fff"),t.doShake(3),n.boom(4,1),!0})},K.speakers=()=>{let d=Q(),v=M(-d.z,0,d.x),f=i.pos.clone().addScaledVector(d,100),E=[];for(let m=-1;m<=1;m++)for(let T=0;T<3;T++){let C=new Xt;C.add(new V(new mt(32,32,16),X(2105376,16769040,.3)));let B=new V(new He(11,20),G(ce,.9));B.position.z=8.3,C.add(B),C.position.copy(f).addScaledVector(v,m*36),C.position.y=Math.max(0,f.y)+20+T*34-40,C.lookAt(C.position.clone().add(d)),C.userData.cn=B,r.add(C),E.push(C)}let x=0,p=0;n.charge(1.6,.8),n.rumble(3,1),H(m=>{if(x+=m,E.forEach((T,C)=>{let B=Math.min(1,x/.5);T.scale.setScalar(Math.max(.01,B)),T.userData.cn.scale.setScalar(1+Math.sin(x*40+C)*.18)}),x>1.3&&p<3&&x>1.3+p*.35&&(p++,E.forEach(T=>{t.addRing(T.position.clone(),16775296,60,.4);for(let C=40;C<700;C+=55){let B=T.position.clone().addScaledVector(d,C);e.blast(M(B.x,Math.max(10,B.y),B.z),24,105),C%165===0&&t.explosion(B.clone(),8,"sonic",{noRing:!0})}}),t.doShake(2.5),n.boom(4,1),W(f.clone().addScaledVector(d,300),220,1100)),x>3.2)return E.forEach(T=>O(T)),!0})},K.tuning=()=>{let d=h().clone(),v=new Xt,f=X(12632264,16773184,.5),E=[-1,1].map(I=>{let A=new V(new mt(6,130,6),f);return A.position.set(I*11,80,0),v.add(A),A});v.add(ot(new V(new ne(4,4,70,8),f),{position:M(0,10,0)}),ot(new V(new ie(11,3,6,14,Math.PI).rotateZ(Math.PI),f),{position:M(0,14,0)}));let x=xt(d.x,d.z);v.position.set(x.x,x.y+520,x.z),v.rotation.y=k(),r.add(v);let p=0,m=0,T=0,C=!1,B=0;n.whoosh(1),H(I=>{if(!C){B+=900*I,v.position.y-=B*I,v.position.y<=x.y+20&&(C=!0,v.position.y=x.y+20,p=0,Mt(M(x.x,x.y+4,x.z),50,135,"sonic",!0,1400),t.doShake(3),n.boom(4,1));return}if(p+=I,m-=I,E.forEach((A,q)=>{A.position.x=(q?1:-1)*(11+Math.sin(p*50)*2.4)}),it(M(x.x,x.y+90,x.z),1,8,.01),t.addRing(M(x.x,x.y+100,x.z),16775296,30+p%.3*90,.3,!0),m<=0&&p<3){m=.36,T++;let A=270;t.addRing(M(x.x,3,x.z),16775296,A,.7),e.shockBand(x,0,A,T%2?40:110,T%2?40:75),W(x,A,120),t.doShake(1.5),n.boom(2,.8)}if(p>3.3)return O(v),Mt(M(x.x,x.y+6,x.z),100,160,"sonic",!0,3600),e.shockBand(x,0,320,160,85),t.addRing(M(x.x,3,x.z),16777215,340,1),t.doShake(4.5),n.boom(6,1),!0})},K.bassdrop=()=>{let d=i.pos.clone();n.charge(2,.5);let v=(f,E)=>{t.addRing(M(d.x,2,d.z),16775296,E,.5),t.addRing(M(d.x,2,d.z),16777215,E*.7,.4,!0),e.shockBand(d,E*.15,E,40+f*40,45+f*20),Mt(M(d.x,d.y-3,d.z),24+f*14,80+f*20,"sonic",f===3,300+f*600),t.doShake(1+f),n.boom(2+f,1),t.flash(.15+f*.1,"#fffbd0")};[[.4,90],[.95,140],[1.5,200],[2.4,360]].forEach(([f,E],x)=>l(f,()=>v(x,E)))},K.drums=()=>{let d=h().clone(),v=[];for(let x=0;x<6;x++){let p=x/6*6.283,m=xt(d.x+Math.cos(p)*95,d.z+Math.sin(p)*95),T=new V(new ne(18,18,24,20),X(2103304,16769040,.4)),C=new V(new He(17,20).rotateX(-Math.PI/2),G(ce,.8));C.position.y=12.2,T.add(C),T.position.set(m.x,m.y-20,m.z),r.add(T),v.push({m:T,p:m,top:C})}let f=0,E=0;n.rumble(3,1),H(x=>{f+=x;let p=Math.min(1,f/.5);v.forEach((T,C)=>{T.m.position.y=T.p.y+12*p-20*(1-p),T.top.material.opacity=.5+Math.max(0,Math.sin(f*20))*.4});let m=Math.floor((f-.7)/.28);for(;E<=m&&E<14&&f>.7;){let T=v[E%6];E++,Mt(M(T.p.x,T.p.y+8,T.p.z),30,108,"sonic",!1,330),t.addRing(M(T.p.x,T.p.y+4,T.p.z),16775296,90,.4),e.shockBand(T.p,0,70,60,50),t.doShake(1),n.boom(1.5,1),T.m.scale.setScalar(1.2),l(.1,()=>T.m.scale.setScalar(1))}if(E>=14&&f>.7+14*.28+.2)return v.forEach(T=>O(T.m)),Mt(d.clone(),90,160,"sonic",!0,3400),e.shockBand(d,0,200,100,80),t.addRing(M(d.x,2,d.z),16777215,280,1),t.doShake(4),n.boom(5,1),!0})},K.glassbreak=()=>{let d=h().clone();n.charge(1,2.2),t.flash(.3,"#fffbd0");let v=0,f=()=>{t.addRing(M(d.x,70+v*40,d.z),16775296,280,.7,!0);for(let E=0;E<26;E++){let x=k(),p=Math.sqrt(Math.random())*260,m=60+Math.random()*160,T=M(d.x+Math.cos(x)*p,m,d.z+Math.sin(x)*p);l(Math.random()*.6,()=>{e.blast(T,42,70);for(let C=0;C<6;C++)t.add.emit(T.x,T.y,T.z,(Math.random()-.5)*90,(Math.random()-.5)*60,(Math.random()-.5)*90,1.4,2,.3,[3.6,3.8,4],[.8,.9,1],.9,.4,-70);Math.random()<.3&&t.explosion(T.clone(),9,"sonic",{noRing:!0})})}W(d,260,600),t.doShake(2),n.boom(3,1)};l(.5,()=>{f(),v++}),l(1.2,()=>{f(),v++}),l(1.9,()=>{f(),e.shockBand(d,0,260,160,60),Mt(d.clone(),70,130,"sonic",!0,2200)})},K.sonar=()=>{let d=i.pos.clone(),v=380,f=new V(new Ue(.97,1,64).rotateX(-Math.PI/2),G(ce,.8));f.position.set(d.x,6,d.z),r.add(f);let E=e.buildings.filter(m=>m.alive>0&&Math.hypot(m.cx-d.x,m.cz-d.z)<v).sort(()=>Math.random()-.5).slice(0,46).map(m=>({b:m,d:Math.hypot(m.cx-d.x,m.cz-d.z),mk:null,done:!1}));E.sort((m,T)=>m.d-T.d);let x=0,p=0;n.charge(1.4,1.7),H(m=>{x+=m;let T=Math.min(v,x*300);f.scale.set(T,1,T),f.material.opacity=.8*(1-T/(v*1.1));for(let C of E)!C.mk&&C.d<=T&&(C.mk=new V(new Ue(10,13,24).rotateX(-Math.PI/2),G([3.8,1,.4],.9)),C.mk.position.set(C.b.cx,C.b.h+3,C.b.cz),r.add(C.mk),n.zap(.1));if(E.forEach(C=>{C.mk&&C.mk.scale.setScalar(1+Math.sin(x*20)*.2)}),T>=v&&p===0&&(p=1,x=0,f.visible=!1),p===1&&x>.7&&(p=2,x=0),p===2){let C=Math.floor(x/.05);if(E.forEach((B,I)=>{!B.done&&I<=C&&(B.done=!0,O(B.mk),Mt(M(B.b.cx,B.b.h*.5,B.b.cz),34,112,"sonic",!1,400),t.addBolt(M(B.b.cx,B.b.h+100,B.b.cz),M(B.b.cx,B.b.h,B.b.cz),ce,.15,0,.1,1.6))}),C>=E.length)return O(f),t.doShake(3),!0}})},K.symphony=()=>{let d=h().clone();n.charge(5,.7),t.flash(.3,"#fffbd0");let v=new V(new Ue(298,304,64).rotateX(-Math.PI/2),G(ce,.6));v.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(v),H(E=>(v.rotation.y+=E,v.material.opacity=.4+Math.sin(Date.now()*.01)*.2,!1));let f=v;l(6.6,()=>O(f)),l(.4,()=>{for(let E=0;E<14;E++){let x=E/14*6.283,p=xt(d.x+Math.cos(x)*240,d.z+Math.sin(x)*240);l(E*.06,()=>{t.addBolt(M(p.x,p.y+300,p.z),d.clone(),ce,.3,0,.1,1.6),e.blast(M(p.x*.5+d.x*.5,14,p.z*.5+d.z*.5),34,100)})}n.zap(1)}),l(1.9,()=>{for(let E=0;E<12;E++){let x=E/12*6.283,p=xt(d.x+Math.cos(x)*110,d.z+Math.sin(x)*110);l(E*.05,()=>Mt(p,32,115,"sonic",!0,500))}t.doShake(2)}),l(3.4,()=>{for(let E=0;E<3;E++)l(E*.35,()=>{t.addRing(M(d.x,2,d.z),16775296,340,.6),e.shockBand(d,0,320,100+E*60,55+E*15),t.doShake(2.5),n.boom(4,1)})}),l(5.2,()=>{Mt(d.clone(),130,175,"sonic",!0,6e3),e.shockBand(d,0,340,300,95),t.addRing(M(d.x,2,d.z),16777215,440,1.3),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1)})},K}var J0=mn.clamp,ze=(s=0,t=0,e=0)=>new L(s,t,e),jd=(s,t=1)=>new Ft({color:new ft(s[0],s[1],s[2]),transparent:!0,opacity:t,blending:ae,depthWrite:!1,side:oe}),Uc=class{constructor(t,e,n){this.scene=t,this.ctx=e,this.maxHp=n.hp,this.hp=n.hp,this.R=n.R,this.alive=!0,this.dead=!1,this.orbs=[],this.pos=ze(),this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.yaw=0,this.dying=0,this.marks=[],this.hurt=0,this.group=new Xt,t.add(this.group),this.names=n.names,this.dist=n.dist,this.alt=n.alt}mouth(){return this.pos.clone()}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){if(this.dead)return null;let n=t.clone().sub(this.pos),i=n.dot(e),o=n.dot(n)-this.R*this.R,r=i*i-o;if(r<0)return null;let a=-i-Math.sqrt(r);return a>0?a:-i+Math.sqrt(r)>0?.01:null}damage(t){this.dead||this.state==="intro"||(this.hp=Math.max(0,this.hp-t),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1)))}mark(t,e,n=[3,.4,.2]){let i=new V(new Ue(e*.8,e,40).rotateX(-Math.PI/2),jd(n,.8));return i.position.set(t.x,Math.max(t.y,0)+1.2,t.z),this.scene.add(i),this.marks.push(i),i}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=ze(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=this.alt+200,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ffb080"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.player;this.time+=t,this.t+=t;let i=n.pos.x-this.pos.x,o=n.pos.z-this.pos.z,r=Math.hypot(i,o);if(this.state!=="dying"){let a=Math.atan2(i,o)-this.yaw;if(a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*Math.min(1,t*1.6),!(this.attack&&this.attack.lock)){let l=this.dist+(this.attack&&this.attack.dd||0),c=n.pos.x-i/(r||1)*l,h=n.pos.z-o/(r||1)*l,u=(this.state==="intro"?.9:.35)*.6*this.walk;this.pos.x+=(c-this.pos.x)*Math.min(1,t*u),this.pos.z+=(h-this.pos.z)*Math.min(1,t*u),this.pos.y+=(this.alt+this.bob()-this.pos.y)*Math.min(1,t*.6)}}if(this.hurt=Math.max(0,this.hurt-t),this.group.position.copy(this.pos),this.group.rotation.y=this.yaw,this.anim(t),this.state==="intro"){this.warn="",(this.t>5||r<900)&&(this.state="idle",this.t=0,this.cd=2.2);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let a=this.orbs.length-1;a>=0;a--)this.stepProjectile(a,t);for(let a of this.marks)a.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.attack={kind:t,phase:0,t:0,tick:0,n:0,lock:!1},this.warn=this.names[t],this.init(this.attack)}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.5:2.6,this.warn="",this.clearMarks()}stepProjectile(){}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(ze((Math.random()-.5)*this.R*1.5,(Math.random()-.5)*this.R,(Math.random()-.5)*this.R*1.5));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!0,!0)}if(this.group.position.add(ze((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5)),this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"fire",!0,!0),n.addRing(i,16744512,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#fff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",e.onDeath&&e.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m)}},Fc=class extends Uc{constructor(t,e){super(t,e,{hp:26e3,R:95,dist:560,alt:260,names:["\u26A0 METEOR BARRAGE \u2014 \u0E2B\u0E19\u0E35\u0E27\u0E07\u0E41\u0E14\u0E07\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19!","\u26A0 INFERNO BREATH \u2014 \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E44\u0E1F!","\u26A0 DIVE BOMB \u2014 \u0E21\u0E31\u0E19\u0E08\u0E30\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48\u0E04\u0E38\u0E13!"]}),this.walk=1;let n=new Gt({color:3804680,roughness:.4,metalness:.6,emissive:4198400,emissiveIntensity:.5,flatShading:!0}),i=new Gt({color:14207136,roughness:.5});this.eyeMat=new Ft({color:new ft(4,2.4,.5)}),this.segs=[];for(let r=0;r<28;r++){let a=new V(new Bt(1,12,10),n);if(a.scale.setScalar(Math.max(8,34-r*.95)),this.group.add(a),this.segs.push(a),r>2&&r%3===0){let l=new V(new jt(.5,1.4,5),i);l.position.y=.9,a.add(l)}}this.head=new Xt,this.group.add(this.head),this.head.add(new V(new mt(34,26,54),n));let o=new V(new mt(30,8,44),n);o.position.set(0,-14,4),this.head.add(o);for(let r of[-1,1]){let a=new V(new jt(5,46,6),i);a.position.set(r*14,18,-14),a.rotation.set(-.7,0,-r*.35),this.head.add(a);let l=new V(new Bt(3.4,8,8),this.eyeMat);l.position.set(r*12,6,24),this.head.add(l)}this.fire=new Yn(16736288,0,800,1.4),this.head.add(this.fire),this.wings=[];for(let r of[-1,1]){let a=new V(new we(190,80).translate(r*95,0,0),new Gt({color:6296584,side:oe,emissive:8396800,emissiveIntensity:.6,roughness:.8}));a.position.y=25,this.group.add(a),this.wings.push({w:a,s:r})}this.dive=null}bob(){return Math.sin(this.time*.7)*16}mouth(){return this.head.localToWorld(ze(0,-4,30))}anim(t){let e=this.time,n=this.dive;this.segs.forEach((o,r)=>{let a=e*.5-r*.26,l=(66-r*1.7)*(n?.3:1);o.position.set(Math.cos(a)*l,Math.sin(r*.5+e*1.3)*16-r*.6,Math.sin(a)*l-(n?r*14:0))});let i=this.segs[0].position;this.head.position.set(i.x,i.y+10,i.z+6),this.head.lookAt(this.group.localToWorld(ze(i.x+0,i.y+4,i.z+200))),this.wings.forEach(o=>{o.w.rotation.z=o.s*Math.sin(e*2.6)*.5}),this.eyeMat.color.setRGB(4+this.hurt*6,2.4,.5),this.fire.intensity=300+(this.attack?900:0),Math.random()<.6&&this.ctx.fx.add.emit(this.pos.x+(Math.random()-.5)*120,this.pos.y+(Math.random()-.5)*60,this.pos.z+(Math.random()-.5)*120,0,15,0,1.4,5,.4,[3,1.2,.3],[.5,.1,0],.7,.2,0)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(2,1),t.kind===0){t.pts=[];for(let i=0;i<9;i++){let o=Math.random()*6.28,r=i===0?0:30+Math.random()*190,a=ze(n.x+Math.cos(o)*r,0,n.z+Math.sin(o)*r);t.pts.push({p:a,m:this.mark(a,42),at:1.6+i*.28,done:!1})}}else if(t.kind===1){let i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z)||1,o=-(n.z-this.pos.z)/i,r=(n.x-this.pos.x)/i;t.T0=ze(n.x-o*170,0,n.z-r*170),t.T1=ze(n.x+o*170,0,n.z+r*170),this.mark(t.T0,14),this.mark(t.T1,14)}else t.tg=n.clone(),t.tg.y=0,this.mark(t.tg,80),t.lock=!1,t.dd=120}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,o=n.player;if(e.t+=t,e.kind===0){i.doShake(.3);for(let r of e.pts)if(!r.done&&e.t>=r.at){r.done=!0,this.scene.remove(r.m);let a=ze(r.p.x+120,700,r.p.z),l=new V(new Bt(14,12,10),jd([4,1.4,.3],1));l.position.copy(a),this.scene.add(l),this.orbs.push({m:l,v:r.p.clone().sub(a).normalize().multiplyScalar(520),tg:r.p,kind:"met"})}e.t>1.6+9*.28+1.8&&this.finish()}else if(e.kind===1){let r=this.mouth();if(e.phase===0)e.lock=!0,i.doShake(.3+e.t*.2),i.flashLight(r,16740384,300*e.t,.12),e.t>1.8&&(e.phase=1,e.t=0,n.sfx.rumble(3.4,1),n.sfx.boom(4,1),this.clearMarks());else{let a=J0(e.t/3,0,1),l=e.T0.clone().lerp(e.T1,a*a*(3-2*a)),c=l.clone().sub(r).normalize(),h=n.city.raycast(r,c,2e3,3),u=h?h.point:l.clone(),g=r.distanceTo(u);for(let S=0;S<70;S++){let b=Math.random()*g,P=r.clone().addScaledVector(c,b);i.add.emit(P.x+(Math.random()-.5)*14,P.y+(Math.random()-.5)*14,P.z+(Math.random()-.5)*14,c.x*150,c.y*150,c.z*150,.5,7+b/g*12,14,[4,1.6,.3],[.6,.1,0],.8,.4,0)}e.tick-=t,i.doShake(1),e.tick<=0&&(e.tick=.08,n.city.blast(u,24,70),i.explosion(u,12,"fire",{noRing:!0}),i.addFire(ze(u.x,Math.max(0,u.y-3),u.z),12));let y=u.clone().sub(r),_=J0(o.pos.clone().sub(r).dot(y)/y.lengthSq(),0,1);r.clone().addScaledVector(y,_).distanceTo(o.pos)<26&&n.hurt(240*t),e.t>3&&this.finish()}}else if(e.phase===0)e.t>1.8&&(e.phase=1,e.t=0,e.lock=!0,this.dive=!0,e.from=this.pos.clone(),n.sfx.whoosh(1));else if(e.phase===1){let r=e.tg.clone().add(ze(0,40,0)).sub(this.pos),a=r.length();r.normalize(),this.pos.addScaledVector(r,Math.min(a,760*t)),i.addBolt(this.pos.clone(),this.pos.clone().addScaledVector(r,-160),[4,1.6,.3],.15,0,.3,4),i.doShake(1),(a<90||e.t>3)&&(e.phase=2,e.t=0,n.explode(e.tg.clone(),75,140,"fire",!0,!0),i.addRing(ze(e.tg.x,2,e.tg.z),16736288,320,1.1),i.flash(.6,"#ffb060"),i.doShake(3.5),n.sfx.boom(5,1),n.city.shockBand(e.tg,0,200,90,80),o.pos.distanceTo(e.tg)<110&&n.hurt(320),this.clearMarks())}else this.dive=null,this.pos.y+=(this.alt-this.pos.y)*Math.min(1,t*1.5),e.t>1.6&&this.finish()}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,o=n.m.position;o.addScaledVector(n.v,e),i.fx.add.emit(o.x,o.y,o.z,0,0,0,.6,18,2,[4,1.5,.3],[.6,.1,0],.8,.2,0),(o.y<=3||i.city.solidAt(o.x,o.y,o.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(o.clone(),40,105,"fire",!0,!0),i.fx.addRing(ze(o.x,2,o.z),16736288,110,.7),o.distanceTo(i.player.pos)<50&&i.hurt(200))}},kc=class extends Uc{constructor(t,e){super(t,e,{hp:34e3,R:115,dist:520,alt:125,names:["\u26A0 GROUND POUND \u2014 \u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01!","\u26A0 BOULDER VOLLEY \u2014 \u0E2B\u0E25\u0E1A\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19!","\u26A0 SEISMIC FISSURE \u2014 \u0E02\u0E22\u0E31\u0E1A\u0E2B\u0E19\u0E35\u0E41\u0E19\u0E27\u0E41\u0E22\u0E01!"]}),this.walk=.5;let n=new Gt({color:4867392,roughness:.9,metalness:.1,flatShading:!0}),i=new Gt({color:2762274,roughness:.9,flatShading:!0});this.glowMat=new Ft({color:new ft(1.2,3.2,3.6)});let o=(a,l,c,h,u,g=this.body=this.body||new Xt)=>{let y=new V(a,l);return y.position.set(c,h,u),g.add(y),y};this.body=new Xt,this.group.add(this.body);let r=this.body;o(new mt(70,80,46),n,0,10,0,r),o(new mt(46,36,30),i,0,-42,0,r),this.head=new Xt,this.head.position.set(0,66,6),r.add(this.head),o(new mt(34,30,30),n,0,0,0,this.head);for(let a of[-1,1])o(new mt(8,6,4),this.glowMat,a*8,3,15.5,this.head),o(new jt(5,26,5),i,a*20,24,-4,r===this.head?r:this.head).rotation.z=-a*.5;o(new mt(10,36,4),this.glowMat,0,14,23.5,r),this.arms=[-1,1].map(a=>{let l=new Xt;return l.position.set(a*46,40,0),r.add(l),o(new mt(22,70,22),n,0,-30,0,l),o(new mt(32,30,32),i,0,-76,0,l),l}),this.legs=[-1,1].map(a=>{let l=new Xt;return l.position.set(a*20,-40,0),this.group.add(l),o(new mt(26,70,28),n,0,-34,0,l),o(new mt(34,12,44),i,0,-74,6,l),l}),this.group.scale.setScalar(1.15),this.step=0,this.stepT=0}bob(){return Math.abs(Math.sin(this.time*2))*4}mouth(){return this.head.localToWorld(ze(0,0,18))}anim(t){let e=Math.sin(this.time*2);this.legs[0].rotation.x=e*.35,this.legs[1].rotation.x=-e*.35,this.body.rotation.z=e*.03;let n=this.attack,i=n&&n.kind===0&&n.phase===0?Math.min(1,n.t/1.2):0,o=n&&n.kind===0&&n.phase===1?1-Math.min(1,n.t/.2):0;if(this.arms.forEach((r,a)=>{r.rotation.x=n&&n.kind===0?-2.7*(n.phase===0?i:o):n&&n.kind===1&&n.phase===0?-2.2:(a?e:-e)*.4}),this.stepT-=t,this.state!=="dying"&&this.stepT<=0&&!(this.attack&&this.attack.lock)){this.stepT=.95;let r=ze(this.pos.x,2,this.pos.z),a=this.ctx;a.explode(r,34,100,"fire",!1,!0),a.city.shockBand(r,0,80,40,40),a.fx.doShake(.8),a.sfx.boom(2,.9)}this.glowMat.color.setRGB(1.2+this.hurt*6,3.2,3.6)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(1.8,.7),t.kind===0)t.lock=!0,this.mark(ze(this.pos.x,0,this.pos.z),120,[3,2,.4]);else if(t.kind===1)t.lock=!0;else{let i=ze(n.x-this.pos.x,0,n.z-this.pos.z).normalize();t.dir=i,t.o=ze(this.pos.x,0,this.pos.z).addScaledVector(i,110),t.len=0;let o=t.o.clone().addScaledVector(i,700);this.mark(o,30,[3,1.5,.3])}}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,o=n.player;if(e.t+=t,e.kind===0)if(e.phase===0){if(i.doShake(.3+e.t*.4),e.t>1.4){e.phase=1,e.t=0,this.clearMarks();let r=ze(this.pos.x,0,this.pos.z);n.explode(r.clone(),60,140,"fire",!0,!0),i.flash(.5,"#ffd0a0"),i.doShake(3.5),n.sfx.boom(6,1),e.ring=new V(new ie(1,.03,8,64).rotateX(Math.PI/2),jd([3.4,2.6,1],.8)),e.ring.position.set(r.x,6,r.z),this.scene.add(e.ring),e.prev=0,e.c=r}}else{let r=e.t*340,a=e.c;e.ring.scale.set(r,r*.06,r),e.ring.material.opacity=Math.max(0,.8-r/520),n.city.shockBand(a,e.prev,r+14,120,85),i.addRing(ze(a.x,2,a.z),16760960,r,.15),i.doShake(1.2);let l=Math.hypot(o.pos.x-a.x,o.pos.z-a.z);Math.abs(l-r)<28&&o.pos.y<36&&!e.hit&&(e.hit=!0,n.hurt(280)),e.prev=r-10,r>520&&(this.scene.remove(e.ring),this.finish())}else if(e.kind===1){if(e.phase===0&&e.t>1.2&&(e.phase=1,e.t=0),e.phase===1){if(e.tick-=t,e.tick<=0&&e.n<7){e.tick=.4,e.n++,n.sfx.whoosh(.7);let r=this.mouth().add(ze(0,40,0)),a=o.pos.clone().addScaledVector(o.vel,1.6);a.x+=(Math.random()-.5)*70,a.z+=(Math.random()-.5)*70,e.n%3===0&&a.copy(o.pos),a.y=Math.max(0,a.y-3);let l=2.4,c=a.clone().sub(r).multiplyScalar(1/l);c.y=(a.y-r.y)/l+.5*90*l;let h=new V(new pn(15,0),new Gt({color:5920074,emissive:16734736,emissiveIntensity:.6,flatShading:!0}));h.position.copy(r),this.scene.add(h),this.orbs.push({m:h,v:c,kind:"rock"}),i.burst(r,16,60,"fire",2)}e.n>=7&&e.t>4.4&&this.finish()}}else{e.len+=330*t;let r=e.o.clone().addScaledVector(e.dir,e.len),a=n.city.raycast(ze(r.x,400,r.z),ze(0,-1,0),800,3);i.doShake(1),n.city.blast(ze(r.x,8,r.z),30,110),n.explode(ze(r.x,4,r.z),22,85,"fire",!1,!0),i.dust(r.x,3,r.z,8,30),i.addBolt(ze(r.x,60,r.z),ze(r.x,0,r.z),[3.4,2,.5],.1,0,.3,2),Math.hypot(o.pos.x-r.x,o.pos.z-r.z)<32&&o.pos.y<50&&!e.hit&&(e.hit=!0,n.hurt(250)),e.len>700&&this.finish()}}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,o=n.m.position;n.v.y-=90*e,o.addScaledVector(n.v,e),n.m.rotation.x+=e*3,n.m.rotation.z+=e*2,i.fx.add.emit(o.x,o.y,o.z,0,0,0,.5,10,1,[3.4,1.4,.3],[.5,.1,0],.7,.3,0),(o.y<=5||i.city.solidAt(o.x,o.y,o.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(o.clone(),34,110,"fire",!0,!0),i.fx.doShake(1.4),o.distanceTo(i.player.pos)<46&&i.hurt(190))}};var We=null,Oo=null,tu=null;function $0(){if(We){We.state==="suspended"&&We.resume();return}let s=window.AudioContext||window.webkitAudioContext;if(!s)return;We=new s,Oo=We.createGain(),Oo.gain.value=.55;let t=We.createDynamicsCompressor();Oo.connect(t),t.connect(We.destination),tu=We.createBuffer(1,We.sampleRate*2,We.sampleRate);let e=tu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Vs(s,t,e,n,i="lowpass",o=1){if(!We)return;let r=Math.max(2e-4,n||0),a=We.createBufferSource();a.buffer=tu,a.loop=!0;let l=We.createBiquadFilter();l.type=i,l.Q.value=o;let c=We.createGain(),h=We.currentTime;l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+s),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(r,h+.015),c.gain.exponentialRampToValueAtTime(1e-4,h+s),a.connect(l),l.connect(c),c.connect(Oo),a.start(h,Math.random()),a.stop(h+s+.05)}function Oc(s,t,e,n,i){if(!We)return;let o=Math.max(2e-4,i||0),r=We.createOscillator();r.type=s;let a=We.createGain(),l=We.currentTime;r.frequency.setValueAtTime(t,l),r.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(o,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),r.connect(a),a.connect(Oo),r.start(l),r.stop(l+n+.05)}var St={boom(s=1,t=1){Vs(.5+s*.5,700+s*200,40,.9*t),Oc("sine",90,25,.5+s*.4,.9*t)},small(s=.5){Vs(.25,1500,200,.5*s)},crash(s=.5){Vs(.5,2500,300,.3*s,"bandpass",.7)},zap(s=.6){Vs(.35,6e3,800,.6*s,"highpass",2),Oc("sawtooth",1800,200,.25,.15*s)},whoosh(s=.5){Vs(.9,300,3e3,.5*s,"bandpass",1.5)},charge(s=2,t=.7){Oc("sawtooth",50,400,s,.25*t),Vs(s,200,4e3,.4*t,"bandpass",2)},rumble(s=2,t=.8){Vs(s,200,30,t,"lowpass")},select(){Oc("triangle",500,900,.12,.25)}},ta=null;function K0(s){if(We){if(s&&!ta){let t=We.createOscillator(),e=We.createOscillator(),n=We.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,We.currentTime+.1),t.connect(n),e.connect(n),n.connect(Oo),t.start(),e.start(),ta={o:t,o2:e,g:n}}else if(!s&&ta){let t=ta;ta=null;let e=We.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var de=s=>document.getElementById(s),vn=new gc({antialias:!1,powerPreference:"high-performance"}),oa=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;oa&&document.body.classList.add("touch");vn.setPixelRatio(oa?1:Math.min(window.devicePixelRatio,1.5));vn.setSize(innerWidth,innerHeight);vn.toneMapping=Us;vn.toneMappingExposure=.95;de("game").appendChild(vn.domElement);var At=new Ds,Uy=new L(.5,.2,-.85).normalize();At.fog=new fr(15311475,300,4200);var on=new Rn(66,innerWidth/innerHeight,1,9e3),Fy=new Lo(vn);At.environment=Fy.fromScene(new bc,.04).texture;At.environmentIntensity=.35;var gu=V0(At),sa=new Rr(16756848,2.8);sa.position.copy(Uy).multiplyScalar(600);At.add(sa);var Xc=new br(9085144,4206636,1);At.add(Xc);var wt=new Ac(At,void 0,{lite:oa}),Y=new Ic(At,on,vn),yh=[new gn(At,"king"),new gn(At,"mage"),new gn(At,"storm"),new gn(At,"witch"),new gn(At,"titan"),new gn(At,"tech"),new gn(At,"void"),new gn(At,"fire"),new gn(At,"nature"),new gn(At,"trick"),new gn(At,"ice"),new gn(At,"neon"),new gn(At,"aqua"),new gn(At,"mag"),new gn(At,"sonic")];yh.forEach((s,t)=>{s.root.visible=t===0});var Ce=yh[0],Un=0,np=0,la=new Ec(vn);la.addPass(new vc(At,on));var ip=new Bo(new Rt(innerWidth/2,innerHeight/2),.85,.65,.92);la.addPass(ip);la.addPass(new Sc);addEventListener("resize",()=>{vn.setSize(innerWidth,innerHeight),la.setSize(innerWidth,innerHeight),on.aspect=innerWidth/innerHeight,on.updateProjectionMatrix(),Y.resize(vn)});var gt={pos:new L(0,110,60),vel:new L,yaw:0,pitch:-.18,dist:17},tn={},Ss=!1,Ae=!1,Ys=!1,Xs=1,mb=new L,Pn=new L,Gc=new L,me=new L,xu=!1,J=null,na=[],dn=(s,t)=>na.push({t:s,fn:t}),On=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]},{name:"PYRRAX",powers:[]},{name:"VERDALUNE",powers:[]},{name:"SYLTHAR",powers:[]},{name:"GLACYRA",powers:[]},{name:"NEONYX",powers:[]},{name:"AQUARION",powers:[]},{name:"MAGNAR",powers:[]},{name:"RESONA",powers:[]}],oi=On[0].powers,$n=0,Xo=new Array(10).fill(0),Q0=de("powers");function yu(){Q0.innerHTML="",oi.forEach((s,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${s.icon}</span><small>${s.name}</small>`,e.onclick=()=>Ki(t),Q0.appendChild(e)})}function Ki(s){$n=s,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===s)),de("ptip").textContent=oi[s].th,St.select()}function Sh(s){Un=s,yh.forEach((t,e)=>{t.root.visible=e===s}),Ce=yh[s],oi=On[s].powers,Xo.fill(0),rn.on=!1,Ss=!1,yu(),Ki(0),de("heroName").textContent=On[s].name,Mi=0}yu();Ki(0);de("dumBtn").onmousedown=s=>s.stopPropagation();de("dumBtn").onclick=s=>{s.stopPropagation(),Ae&&wh(6),de("dumBtn").blur()};document.querySelectorAll(".hc").forEach(s=>{s.onclick=()=>{np=+s.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===s))}});var ky=Y.makeGlow(wt.lamps,[2.4,1.6,.8],3.2,.8),Oy=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],_u=0,$i=new Bc(At,Y),eu=0,Go=1;function bh(s){_u=s;let t=Oy[s],e=new L(...t.sun).normalize();sa.position.copy(e).multiplyScalar(600),sa.color.setHex(t.sunCol),sa.intensity=t.sunI,Xc.color.setHex(t.hs),Xc.groundColor.setHex(t.hg),Xc.intensity=t.hI,At.fog.color.setHex(t.fog),vn.toneMappingExposure=t.exp,wt.sideMat.emissiveIntensity=t.win,$i.setWin(t.win),At.environmentIntensity=t.env,ip.strength=t.bloom,ky.visible=t.lamps,gu.set({...t.sky,sun:e});let n=de("timeName");n&&(n.textContent=t.name)}bh(0);var Kn=1e3,qo=1e3,Mu=!1,xn=!1,Mi=0,ji=0;function sp(s){if(!(Mu||ji>0)){if(Mi>0){Y.burst(gt.pos,6,40,"gold",1.5);return}Kn-=s,de("vign").style.opacity=Math.min(.85,.35+s/300),Kn<=0&&(Kn=0,Mu=!0,de("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",de("endT").style.color="#ff6a6a",de("end").style.display="flex")}}var Gy={fx:Y,city:wt,sfx:St,player:gt,hurt:sp,explode:(...s)=>$e(...s),push:s=>{Mi>0&&s.multiplyScalar(.25),gt.pos.add(s),gt.pos.y=Math.max(3,gt.pos.y)},onDeath:()=>{ra("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},vs=[];function ra(s){let t=de("toast");t.textContent=s,t.style.opacity=1,clearTimeout(ra.h),ra.h=setTimeout(()=>{t.style.opacity=0},2500)}function op(){let s=null,t=1e12;for(let e of vs){if(!e.alive)continue;let n=e.pos.distanceTo(gt.pos)+(e.dead?5e3:0);n<t&&(t=n,s=e)}J=s}function qs(s){if(!Ae||vs.filter(i=>i.alive).length>=12)return;let t=[[Lc,"ORBIVORE"],[Fc,"EMBERWYRM"],[kc,"STONEWARDEN"]],e=t[s|0],n=new e[0](At,{...Gy,onDeath:()=>ra(e[1]+" \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")});ra("\u0E1A\u0E2D\u0E2A\u0E1B\u0E23\u0E32\u0E01\u0E0F: "+e[1]),n.start(gt.pos,Math.random()*6.28),vs.push(n),op(),de("bossbar").style.display="block",St.boom(6,1)}de("endB").onclick=()=>location.reload();var rp=0;wt.dustCb=(s,t,e,n)=>{rp-- >0&&(Y.dust(s,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&St.crash(Math.max(0,.4-on.position.distanceTo(new L(s,t,e))/500)))};function zi(s){return Math.max(.05,1-on.position.distanceTo(s)/700)}var _h=0,nu=!1;function $e(s,t,e,n="fire",i=!1,o=!1){if(_h>0&&!nu&&t>=9){let a=s.clone(),l=t*1.35,c=Math.min(190,e*1.2);dn(1.1,()=>{nu=!0,Y.addRing(new L(a.x,a.y+2,a.z),6356880,l*2.2,.5),$e(a,l,c,"green",i,o),nu=!1})}let r=wt.blast(s,t,e);if(!o)for(let a of vs)a.alive&&!a.dead&&s.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,s),Y.burst(s,14,50,"fire",3));return Y.explosion(s,t,n),St.boom(t/18,zi(s)),r>3&&t>=7&&Math.random()<(i?1:.35)&&Y.addFire(new L(s.x,Math.max(0,s.y-3),s.z),12+Math.random()*8),r}var Vy=new L(0,1,0),rn={on:!1,core:null,glow:null,tick:0,hit:new L};{let s=new Ft({color:new ft(4,4,4.5),transparent:!0,blending:ae,depthWrite:!1}),t=new Ft({color:new ft(1.6,.4,2.8),transparent:!0,opacity:.55,blending:ae,depthWrite:!1}),e=new ne(1,1,1,12,1,!0);rn.core=new V(e,s),rn.glow=new V(e,t),rn.core.visible=rn.glow.visible=!1,rn.core.frustumCulled=rn.glow.frustumCulled=!1,At.add(rn.core,rn.glow)}function Wy(s){let t=rn.on&&Ae;if(rn.core.visible=rn.glow.visible=t,K0(t),!t)return;let e=Ce.handPos(2),n=me.clone().sub(e).normalize(),i=wt.raycast(e,n,1400,2.8),o=J&&J.alive?J.rayHit(e,n):null;o!==null&&(!i||o<i.dist)&&(i={point:e.clone().addScaledVector(n,o),dist:o,ground:!1,boss:!0});let r=i?i.point:e.clone().addScaledVector(n,900);rn.hit.copy(r);let a=e.distanceTo(r),l=e.clone().add(r).multiplyScalar(.5),c=new Qe().setFromUnitVectors(Vy,n),h=1+Math.sin(performance.now()*.06)*.15;for(let[u,g]of[[rn.core,.55*h],[rn.glow,1.7*h]])u.position.copy(l),u.quaternion.copy(c),u.scale.set(g,a,g);for(let u=0;u<40;u++){let g=Math.random()*a,y=e.clone().addScaledVector(n,g),_=Math.random()*6.28,w=1.2+Math.random()*1.4;Y.add.emit(y.x+Math.cos(_)*w,y.y+Math.sin(_)*w,y.z+Math.cos(_*2)*w,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(i){rn.tick-=s,Y.burst(r,8,40,"violet",1.4);for(let u=0;u<3;u++)Y.add.emit(r.x,r.y,r.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(Y.flashLight(r,11559167,90,.15),rn.tick<=0){rn.tick=.1,i.boss&&J.damage(65,r);let u=wt.blast(r,8.5,34);Y.explosion(r,5.5,"violet",{noRing:!0}),Y.doShake(.35),u>4&&Math.random()<.15&&Y.addFire(new L(r.x,Math.max(0,r.y-3),r.z),12),i.ground&&Y.addDecal(r.x,r.z,5)}}}var qc=[],Yc=[],Zc=[],Jc=[],$c=[],Xy=new pn(1,1),qy=new Ft({color:new ft(3.4,1.4,.4)});function Yy(){Yc.push({c:me.clone(),t:0,dur:3.4,acc:0,boss:xn}),Y.addRing(new L(me.x,.6,me.z),16733474,70,3.4),St.whoosh(.7)}function Zy(s,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,i=t&&J&&J.alive?J.pos.clone().add(new L((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new L(s.x+Math.cos(e)*n,0,s.z+Math.sin(e)*n),o=new L(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),r=i.clone().addScaledVector(o,-380),a=new V(Xy,qy),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(r),At.add(a),qc.push({m:a,v:o.multiplyScalar(170+Math.random()*40),s:l})}function Jy(s){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t];for(e.t+=s,e.acc+=s;e.acc>.17&&e.t<e.dur;)e.acc-=.17,Zy(e.c,e.boss);e.t>e.dur&&Yc.splice(t,1)}for(let t=qc.length-1;t>=0;t--){let e=qc[t],n=2,i=!1;for(let r=0;r<n&&!i;r++){e.m.position.addScaledVector(e.v,s/n);let a=e.m.position;(a.y<=1||wt.solidAt(a.x,a.y,a.z)!==null||J&&J.alive&&!J.dead&&J.contains(a))&&(i=!0)}let o=e.m.position;for(let r=0;r<6;r++)Y.add.emit(o.x+(Math.random()-.5)*2,o.y+(Math.random()-.5)*2,o.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,gi.fire.core,gi.fire.end,.9,0,0);Math.random()<.5&&Y.smoke.emit(o.x,o.y,o.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),i&&(At.remove(e.m),qc.splice(t,1),$e(o.clone(),15+Math.random()*5,62,"fire",!0),Y.flash(.2,"#ffb070"))}}function $y(){let s=new L(gt.pos.x,0,gt.pos.z);Zc.push({c:s,t:0,dur:2,R:0,maxR:240}),Y.addRing(new L(s.x,1,s.z),7855615,240,2),Y.addRing(new L(s.x,1,s.z),16777215,190,1.7),Y.addRing(new L(gt.pos.x,gt.pos.y,gt.pos.z),7855615,40,.7,!0),Y.explosion(new L(s.x,2,s.z),10,"cyan"),Y.doShake(1.6),Y.flash(.5,"#bff"),St.boom(2.5,1),St.rumble(2.2,.9)}function Ky(s){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),J&&J.alive&&!e.hitBoss&&Math.abs(Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)-e.R)<J.R&&(e.hitBoss=!0,J.damage(4e3,J.pos),Y.explosion(J.pos.clone().setY(J.pos.y-60),30,"cyan"));let i=wt.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let o=0;o<90;o++){let r=Math.random()*6.28,a=e.c.x+Math.cos(r)*e.R,l=e.c.z+Math.sin(r)*e.R;Y.add.emit(a,.6,l,Math.cos(r)*20,5+Math.random()*14,Math.sin(r)*20,.5,3.5,.4,gi.cyan.core,gi.cyan.end,.7,2,0),o%6===0&&Y.smoke.emit(a,1,l,Math.cos(r)*8,4+Math.random()*6,Math.sin(r)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}Y.doShake(.8*(1-e.t/e.dur)+.2),i>0&&Math.random()<.3&&Y.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Zc.splice(t,1)}}function Qy(){let s=Ce.handPos(2),t=me.clone(),e=wt.randomTarget(t,25);e&&xu&&!xn&&(t=e);let n=15,i=s.clone();St.zap(.9);for(let o=0;o<n;o++){let r=o*.07;Y.addBolt(i,t,[1.6,2.4,4.2],.32,r,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,Y.addBolt(a,t,[2,2.6,4.2],.35,r,.05,1.5);for(let h=0;h<2;h++)Y.addBolt(t,t.clone().add(new L((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,r,.15);let l=t.clone();dn(r,()=>{J&&J.alive&&J.contains(l,14)&&J.damage(1100,l),wt.blast(l,10,40),Y.explosion(l,8,"bolt"),St.zap(.35*zi(l)),St.boom(.6,.5*zi(l)),Y.flashLight(l,8961023,140,.25),Math.random()<.3&&Y.addFire(new L(l.x,Math.max(0,l.y-3),l.z),9)}),i=t.clone();let c=wt.randomTarget(t,75);if(xn&&J&&J.alive&&o%5===4){let h=new L(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();c=J.pos.clone().addScaledVector(h,J.R*.95)}if(!c)break;t=c}Y.doShake(.6)}function jy(){let s=me.clone();s.y=Math.max(s.y+10,24);let t=new V(new Bt(1,24,16),new Ft({color:0})),e=new Ft({color:new ft(3.2,1,3.8),transparent:!0,blending:ae,depthWrite:!1,side:oe}),n=new V(new ie(1.5,.12,8,64),e),i=new V(new ie(2.1,.22,8,64),new Ft({color:new ft(2.4,.5,1.2),transparent:!0,opacity:.6,blending:ae,depthWrite:!1})),o=new Xt;o.add(t,n,i),o.position.copy(s),o.rotation.x=.35,At.add(o),Jc.push({pos:s,t:0,dur:7.5,g:o,sphere:t,ring:n,ring2:i,R:95}),St.charge(1.5,.7),St.rumble(6,.6)}function t_(s){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t];e.t+=s;let n=e.t/e.dur,i=Math.min(1,e.t/1.2),o=7*i*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(o),e.ring.scale.setScalar(o*1.2),e.ring2.scale.setScalar(o*1.25),e.ring.rotation.z+=s*3,e.ring2.rotation.z-=s*1.6;let r=e.R*Math.min(1,.35+e.t/3),a=wt.pull(e.pos,r,s,1,o*.9,(l,c,h)=>{Math.random()<.3&&Y.add.emit(l,c,h,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});J&&J.alive&&e.pos.distanceTo(J.pos)<J.R+90&&J.damage(520*s,e.pos);for(let l=0;l<70;l++){let c=Math.random()*6.28,h=8+Math.random()*r*.75,u=e.pos.x+Math.cos(c)*h,g=e.pos.z+Math.sin(c)*h,y=e.pos.y+(Math.random()-.5)*h*.25,_=25+3e3/(h+15);Y.add.emit(u,y,g,-Math.sin(c)*_-Math.cos(c)*8,-2+(e.pos.y-y)*.3,Math.cos(c)*_-Math.sin(c)*8,.5+h*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}Y.flashLight(e.pos,9453823,120,.1),Y.doShake(.25+.5*i),e.t>=e.dur&&(At.remove(e.g),Jc.splice(t,1),$e(e.pos.clone(),36,80,"violet",!0),Y.addRing(e.pos.clone(),12615935,140,1.2),Y.addRing(e.pos.clone(),16777215,90,.8),Y.addRing(new L(e.pos.x,1,e.pos.z),12615935,110,1.2),Y.flash(.8,"#e0c0ff"),Y.doShake(3),St.boom(4,1))}}var iu=null;function ap(s="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let i=(a,l,c)=>{n.beginPath();for(let h=0;h<=l;h++){let u=h*c/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(u)*a,Math.sin(u)*a)}n.stroke()};i(330,7,3),i(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let o="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(o[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let r=new Xn(e);return r.colorSpace=qe,r}function e_(){iu=iu||ap();let s=70,t=new L(me.x,0,me.z),e=()=>new Ft({map:iu,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3,3,3),opacity:0}),n=new we(1,1).rotateX(-Math.PI/2),i=new V(n,e()),o=new V(n,e());i.position.set(t.x,.4,t.z),o.position.set(t.x,.7,t.z),o.scale.setScalar(.1),At.add(i,o);let r=[],a=new ne(1.1,1.1,1,8,1,!0),l=new Ft({color:new ft(3,.8,.4),transparent:!0,opacity:.6,blending:ae,depthWrite:!1,side:oe});for(let c=0;c<12;c++){let h=new V(a,l),u=c/12*6.283;h.position.set(t.x+Math.cos(u)*s*.88,0,t.z+Math.sin(u)*s*.88),h.userData.ang=u,At.add(h),r.push(h)}$c.push({c:t,t:0,charge:2.6,R:s,a:i,b:o,pillars:r,done:!1,col:null}),St.charge(2.6,1),Y.doShake(.5)}function n_(s){for(let t=$c.length-1;t>=0;t--){let e=$c[t];if(e.t+=s,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let i=30*(1-n*.7);e.col.scale.set(Math.max(1,i),500,Math.max(1,i))}n>=1&&(At.remove(e.a,e.b),e.col&&At.remove(e.col),$c.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),i=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*i+.1),e.b.scale.setScalar(e.R*1.5*i+.1),e.a.rotation.y+=s*.5,e.b.rotation.y-=s*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(o=>{let r=30+170*n*n;o.scale.set(1,r,1),o.position.y=r/2,o.scale.x=o.scale.z=1+n*2});for(let o=0;o<50;o++){let r=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;Y.add.emit(e.c.x+Math.cos(r)*a,1,e.c.z+Math.sin(r)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(Y.doShake(.15+n*.7),Y.flashLight(new L(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let o=new L(e.c.x,6,e.c.z);J&&J.alive&&Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)<170&&J.damage(5500,J.pos),$e(o,64,100,"crimson",!0),Y.addRing(new L(e.c.x,1,e.c.z),16736320,200,1.4),Y.addRing(new L(e.c.x,1,e.c.z),16765072,130,1),Y.addRing(new L(e.c.x,40,e.c.z),16736320,150,1.1),Y.flash(1,"#ffd0a0"),Y.doShake(3.5),St.boom(5,1),St.rumble(3,1);let r=new V(new ne(1,1,1,20,1,!0),new Ft({color:new ft(4,1.6,.8),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));r.position.set(e.c.x,250,e.c.z),r.scale.set(30,500,30),At.add(r),e.col=r;for(let a=0;a<9;a++){let l=Math.random()*6.283,c=Math.random()*e.R*1.2,h=new L(e.c.x+Math.cos(l)*c,4+Math.random()*20,e.c.z+Math.sin(l)*c);dn(.1+a*.13,()=>{$e(h,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>At.remove(a))}}}}var j0={};function Zo(s){return j0[s]||(j0[s]=ap(s))}var lp=!1,su=0,ea=null;function i_(s){ea||(ea=new V(new we(14,14),new Ft({map:Zo("#ffc850"),transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3.4,2.6,1.1)})),ea.visible=!1,At.add(ea));let t=ea;if(t.visible=lp&&Ae&&Un===1,!t.visible)return;let e=me.clone().sub(gt.pos).normalize(),n=gt.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),Y.flashLight(n,16760912,60,.1),su-=s,su>0)return;su=.11;let i=Math.random()*6.28,o=Math.random()*4.5,r=new L().crossVectors(e,new L(0,1,0)).normalize(),a=new L().crossVectors(r,e),l=n.clone().addScaledVector(r,Math.cos(i)*o).addScaledVector(a,Math.sin(i)*o),c=me.clone().sub(l).normalize();Yo.push({kind:"orb",p:l,v:c.multiplyScalar(560),t:0,life:2.2}),St.small(.2),Y.burst(l,4,30,"gold",.8)}var Kc=[];function s_(){let s=me.clone(),t=new L(s.x,Math.max(s.y+190,230),s.z),e=Zo("#ffc850"),n=new V(new we(1,1).rotateX(-Math.PI/2),new Ft({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),At.add(n);let i=new V(new ne(1,1,1,24,1,!0),new Ft({color:new ft(4,3,1.2),transparent:!0,opacity:.8,blending:ae,depthWrite:!1,side:oe})),o=t.y-s.y;i.position.set(s.x,s.y+o/2,s.z),i.scale.set(.1,o,.1),i.visible=!1,At.add(i);let r=Ce.handPos(2);Y.addRing(r,16762960,14,.6,!0),Kc.push({tgt:s,top:t,ring:n,col:i,t:0,tick:0,len:o}),St.charge(.9,.8)}function o_(s){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];e.t+=s;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=s*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,Y.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let i=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(i,e.len,i),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=s,Y.doShake(.8),Y.flashLight(e.tgt,16760912,300,.1);for(let o=0;o<20;o++){let r=Math.random()*6.28,a=Math.random()*22;Y.add.emit(e.tgt.x+Math.cos(r)*a,e.tgt.y+1,e.tgt.z+Math.sin(r)*a,Math.cos(r)*25,15+Math.random()*30,Math.sin(r)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,wt.blast(e.tgt,27,62),Y.explosion(e.tgt,11,"gold"),Math.random()<.3&&Y.addFire(new L(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),J&&J.alive&&J.contains(e.tgt,28)&&J.damage(1500*s,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(At.remove(e.ring,e.col),Kc.splice(t,1))}}var Qc=[];function r_(){let s=me.clone(),t=120,e=new we(10,26),n=new Ft({color:new ft(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:ae,depthWrite:!1,side:oe}),i=[];for(let a=0;a<28;a++){let l=new V(e,n);l.visible=!1,At.add(l),i.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let o=Zo("#9ae8ff"),r=new V(new we(1,1).rotateX(-Math.PI/2),new Ft({map:o,transparent:!0,blending:ae,depthWrite:!1,color:new ft(2.4,3,3.4),opacity:0,side:oe}));r.position.set(s.x,Math.max(.6,.5),s.z),r.scale.setScalar(1),At.add(r),Y.addRing(new L(s.x,1,s.z),10152191,t*1.6,1),Y.addRing(new L(s.x,1,s.z),16765040,t*1.1,.8),Qc.push({c:s,R:t,t:0,lifted:!1,slammed:!1,shards:i,disc:r}),St.charge(1.2,.9)}function a_(s){for(let t=Qc.length-1;t>=0;t--){let e=Qc[t];e.t+=s;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=s*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,wt.fold(e.c,e.R*.95),Y.doShake(1.4),St.boom(2,.8),Y.flash(.3,"#bff"),e.shards.forEach(i=>{i.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(i=>{i.a+=s*i.s*2.2,i.y+=s*14;let o=i.r*(1-Math.max(0,e.t-1.5)*.9);i.m.position.set(e.c.x+Math.cos(i.a)*o,20+i.y,e.c.z+Math.sin(i.a)*o),i.m.rotation.set(.3,-i.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let i=0;i<40;i++){let o=Math.random()*6.28,r=Math.random()*e.R;Y.add.emit(e.c.x+Math.cos(o)*r,10+Math.random()*80,e.c.z+Math.sin(o)*r,-Math.sin(o)*25,10,Math.cos(o)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,wt.slam(e.c,e.R*1.15,95),Y.doShake(2.6),Y.flash(.5,"#fff"),St.boom(5,1),St.rumble(2,1),Y.explosion(new L(e.c.x,4,e.c.z),36,"gold"),Y.addRing(new L(e.c.x,1,e.c.z),16777215,e.R*2,1),J&&J.alive&&Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)<e.R+60&&J.damage(2600,J.pos),e.shards.forEach(i=>At.remove(i.m))),e.t>3.4&&(At.remove(e.disc),Qc.splice(t,1))}}var jc=[];function l_(){let s=me.clone(),t=wt.rewind(s,150);Y.addRing(new L(s.x,1,s.z),16765040,150,1.4),Y.addRing(new L(s.x,1,s.z),16777215,110,1),Y.flash(.35,"#ffe9a0"),St.charge(1.4,.8),Kn=Math.min(qo,Kn+300),jc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function c_(s){for(let t=jc.length-1;t>=0;t--){let e=jc[t];e.t+=s;for(let n=0;n<60&&e.list.length;n++){let[i,o]=e.list[Math.random()*e.list.length|0],r=o*3;i.state[o]===4&&Y.add.emit(i.p[r],i.p[r+1],i.p[r+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&jc.splice(t,1)}}var Es=(()=>{let s=new Xt,t=new V(new pn(10,2),new Ft({color:new ft(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:ae,depthWrite:!1})),e=new V(new we(26,26),new Ft({color:new ft(3,2.4,1.2),transparent:!0,opacity:.85,blending:ae,depthWrite:!1,side:oe}));return s.add(t,e),s.userData={sph:t,man:e},s.visible=!1,At.add(s),s})(),ou=0;function h_(){Mi=6.5,Es.userData.man.material.map=Zo("#ffc850"),Es.userData.man.material.needsUpdate=!0,Y.addRing(gt.pos.clone(),16762960,40,.6),Y.flash(.25,"#ffe9a0"),St.charge(.8,.8)}function d_(s){if(Mi>0){Mi-=s,Es.visible=!0,Es.position.copy(gt.pos);let t=Es.userData,e=new L(-Math.sin(gt.yaw),0,-Math.cos(gt.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,gt.yaw,performance.now()*.0015),t.sph.rotation.y+=s,t.sph.material.opacity=(Mi<1?Mi:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,Mi)*.85,ou-=s,ou<=0&&(ou=.55,Y.addRing(gt.pos.clone(),16762960,30,.5)),J&&J.alive)for(let n=J.orbs.length-1;n>=0;n--){let i=J.orbs[n];i.m.position.distanceTo(gt.pos)<34&&(Y.explosion(i.m.position.clone(),8,"gold",{noRing:!0}),J.damage(700,J.pos),At.remove(i.m),J.orbs.splice(n,1),St.zap(.5))}}else Es.visible=!1}var th=[];function u_(){let s=me.clone(),t=new L(s.x,Math.max(s.y+280,330),s.z),e=Zo("#ffc850"),n=new V(new we(1,1).rotateX(-Math.PI/2),new Ft({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3.2,2.6,1.2),opacity:0})),i=new V(new He(1,40).rotateX(-Math.PI/2),new Ft({color:0,side:oe})),o=new V(new Ue(1,1.35,48).rotateX(-Math.PI/2),new Ft({color:new ft(4.2,3,1.1),transparent:!0,blending:ae,depthWrite:!1,side:oe}));[n,i,o].forEach(r=>{r.position.copy(t),At.add(r)}),i.position.y-=.5,th.push({c:s,top:t,ring:n,core:i,corona:o,t:0,next:1.2,n:0,onBoss:xn}),St.charge(1.4,1),St.rumble(5,.8),Y.doShake(.6)}function f_(s){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=s;let n=Math.min(1,e.t/1.2),i=1-(1-n)**3;e.ring.scale.setScalar(250*i+1),e.ring.rotation.y+=s*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*i+1),e.corona.scale.setScalar(70*i+1),e.corona.rotation.y-=s*.4,e.corona.material.opacity=e.ring.material.opacity;for(let o=0;o<6;o++){let r=Math.random()*6.28;Y.add.emit(e.top.x+Math.cos(r)*72*i,e.top.y,e.top.z+Math.sin(r)*72*i,Math.cos(r)*10,-10,Math.sin(r)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(Y.flashLight(new L(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let o;if(e.onBoss&&J&&J.alive){let c=new L(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();o=J.pos.clone().addScaledVector(c,J.R*.9)}else{let c=Math.random()*6.28,h=Math.sqrt(Math.random())*105;o=new L(e.c.x+Math.cos(c)*h,0,e.c.z+Math.sin(c)*h);let u=wt.raycast(new L(o.x,400,o.z),new L(0,-1,0),450,3);u&&o.copy(u.point)}let r=e.top.y-o.y,a=new V(new ne(7,7,r,14,1,!0),new Ft({color:new ft(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));a.position.set(o.x,o.y+r/2,o.z),At.add(a),dn(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),$e(o.clone(),23,70,"gold",!0)}if(e.cols)for(let o=e.cols.length-1;o>=0;o--){let r=e.cols[o];r.t+=s,r.m.material.opacity=Math.max(0,.9-r.t*2.8),r.t>.4&&(At.remove(r.m),e.cols.splice(o,1))}if(!e.done&&e.t>4.9){e.done=!0;let o=e.onBoss&&J&&J.alive?J.pos.clone():new L(e.c.x,8,e.c.z);$e(o,60,110,"gold",!0),Y.addRing(new L(e.c.x,1,e.c.z),16765040,200,1.4),Y.addRing(new L(e.c.x,1,e.c.z),16777215,130,1),Y.flash(.9,"#fff3c0"),Y.doShake(3),St.boom(5,1),e.onBoss&&J&&J.alive&&J.damage(4500,J.pos)}e.t>6.2&&(At.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(o=>At.remove(o.m)),th.splice(t,1))}}var cp=!1,ru=0,Li=[2.4,3.2,4.6];function p_(s){if(!cp||!Ae||(ru-=s,ru>0))return;ru=.1;let t;if(xn&&J&&J.alive){let n=new L(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=J.pos.clone().addScaledVector(n,J.R*.95)}else{t=me.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=wt.raycast(new L(t.x,500,t.z),new L(0,-1,0),520,3);n&&t.copy(n.point)}let e=new L(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);Y.addBolt(e,t,Li,.2,0,.06,1.1),Y.addBolt(Ce.handPos(Math.random()<.5?0:1),Ce.handPos(2).add(new L((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Li,.12,0,.2,.5),wt.blast(t,9,40),Y.explosion(t,6,"bolt",{noRing:!0}),Y.flashLight(t,8961023,120,.15),Y.doShake(.25),J&&J.alive&&J.contains(t,14)&&J.damage(48,t),Math.random()<.4&&St.zap(.35)}var eh=[];function m_(){let s=Ce.handPos(1),t=me.clone(),e=t.clone().sub(s),n=e.length();e.normalize();let i=$d();i.scale.setScalar(2.6),i.position.copy(s),At.add(i),Ce.hammer&&(Ce.hammer.visible=!1),eh.push({m:i,dir:e,dist:n,travel:0,back:!1,t:0}),St.whoosh(.8)}function g_(s){for(let t=eh.length-1;t>=0;t--){let e=eh[t],n=e.m.position;if(e.t+=s,e.back){let i=Ce.handPos(1).sub(n),o=i.length();n.addScaledVector(i.normalize(),Math.min(o,520*s)),e.m.rotateY(s*20),Y.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),o<4&&(At.remove(e.m),eh.splice(t,1),Ce.hammer&&(Ce.hammer.visible=!0),Y.burst(Ce.handPos(1),12,40,"bolt",1.5))}else{let i=420*s,o=3,r=!1;for(let a=0;a<o&&!r;a++)n.addScaledVector(e.dir,i/o),e.travel+=i/o,(n.y<=1||wt.solidAt(n.x,n.y,n.z)!==null||J&&J.alive&&J.contains(n)||e.travel>=e.dist)&&(r=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new L(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)Y.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&Y.addBolt(n.clone(),n.clone().add(new L((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Li,.1,0,.1,.4),r){let a=n.clone();$e(a,30,90,"bolt",!0),Y.addRing(new L(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),Y.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let c=wt.randomTarget(a,70);c&&(Y.addBolt(a,c,Li,.3,l*.05,.1,1),dn(l*.05,()=>{wt.blast(c,11,45),Y.explosion(c,7,"bolt")}))}e.back=!0,St.zap(1)}}}}var nh=[];function x_(){nh.push({c:me.clone(),t:0,dur:6.5,tick:0,boss:xn}),St.rumble(6.5,.8),St.whoosh(.8)}function M_(s){for(let t=nh.length-1;t>=0;t--){let e=nh[t];e.t+=s,e.tick-=s;let n=Math.max(e.c.y+230,260),i=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let o=0;o<30;o++){let r=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;Y.smoke.emit(e.c.x+Math.cos(r)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(r)*a,-Math.sin(r)*18,0,Math.cos(r)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*i,.3,0)}if(Math.random()<.3&&Y.flashLight(new L(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let o;if(e.boss&&J&&J.alive&&Math.random()<.6){let r=new L(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();o=J.pos.clone().addScaledVector(r,J.R*.95)}else{let r=Math.random()*6.28,a=Math.sqrt(Math.random())*125;o=new L(e.c.x+Math.cos(r)*a,0,e.c.z+Math.sin(r)*a);let l=wt.raycast(new L(o.x,480,o.z),new L(0,-1,0),500,3);l&&o.copy(l.point)}Y.addBolt(new L(o.x+(Math.random()-.5)*40,n,o.z+(Math.random()-.5)*40),o,Li,.25,0,.07,1.3),$e(o,14,52,"bolt",!1),St.zap(.5*zi(o))}e.t>=e.dur&&nh.splice(t,1)}}var ih=[];function y_(){let s=gt.pos.clone();ih.push({c:s,t:0,dur:1.1,R:0,maxR:260,hit:!1}),Y.addRing(new L(s.x,1,s.z),13625599,260,1.1),Y.addRing(new L(s.x,1,s.z),7842559,200,.9),Y.addRing(s.clone(),16777215,120,.7,!0),Y.explosion(s.clone(),14,"bolt"),Y.flash(.7,"#fff"),Y.doShake(2.2),St.boom(4,1),St.zap(1)}function __(s){for(let t=ih.length-1;t>=0;t--){let e=ih[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),wt.shockBand(e.c,n-3,e.R+5,700,62);for(let i=0;i<80;i++){let o=Math.random()*6.28;Y.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*140,e.c.z+Math.sin(o)*e.R,Math.cos(o)*30,6,Math.sin(o)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&Y.addBolt(new L(e.c.x,e.c.y,e.c.z),new L(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Li,.12,0,.12,.8),J&&J.alive&&!e.hit&&Math.abs(Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)-e.R)<J.R&&(e.hit=!0,J.damage(3500,J.pos),Y.explosion(J.pos.clone().setY(J.pos.y-60),28,"bolt")),Y.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&ih.splice(t,1)}}var sh=null;function E_(){sh={t:0,dur:.38,dir:Pn.clone().normalize(),bossHit:!1},ji=.55,St.zap(1),St.whoosh(1),Y.flash(.35,"#cfe8ff")}function v_(s){if(ji=Math.max(0,ji-s),!sh)return;let t=sh;t.t+=s;let e=gt.pos.clone();gt.pos.addScaledVector(t.dir,720*s),gt.pos.y=Math.max(3,gt.pos.y),gt.vel.copy(t.dir).multiplyScalar(60),Y.addBolt(e,gt.pos.clone(),Li,.35,0,.1,1.5),Y.addBolt(e.clone().add(new L(0,2,0)),gt.pos.clone().add(new L((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Li,.25,0,.2,1);let n=gt.pos.clone();n.y=Math.max(n.y-6,4),wt.blast(n,18,55),Y.explosion(n,8,"bolt",{noRing:!0}),Y.doShake(.9),J&&J.alive&&!t.bossHit&&J.contains(gt.pos,10)&&(t.bossHit=!0,J.damage(1800,gt.pos)),t.t>=t.dur&&(sh=null)}var oh=[];function S_(){let s=me.clone(),t=new V(new ne(1,1,1,24,1,!0),new Ft({color:new ft(4,5,6),transparent:!0,opacity:.95,blending:ae,depthWrite:!1,side:oe}));t.scale.set(1,700,1),t.position.set(s.x,s.y+350,s.z),t.visible=!1,At.add(t);let e=new V(new Ue(48,54,48).rotateX(-Math.PI/2),new Ft({color:new ft(1.6,2.6,4.4),transparent:!0,blending:ae,depthWrite:!1}));e.position.set(s.x,Math.max(s.y,0)+1,s.z),At.add(e),oh.push({c:s,col:t,mark:e,t:0,done:!1,onBoss:xn}),St.charge(1.9,1),St.rumble(3,1)}function b_(s){for(let t=oh.length-1;t>=0;t--){let e=oh[t];if(e.t+=s,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(At.remove(e.col),oh.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=s;for(let i=0;i<3;i++){let o=Math.random()*6.28,r=Math.random()*120;Y.addBolt(new L(e.c.x+Math.cos(o)*r,380,e.c.z+Math.sin(o)*r),new L(e.c.x+Math.cos(o)*r*.6,e.c.y+250,e.c.z+Math.sin(o)*r*.6),Li,.12,0,.12,.8)}if(Y.flashLight(new L(e.c.x,200,e.c.z),8961023,300*n,.1),Y.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,At.remove(e.mark),$e(e.c.clone(),72,125,"bolt",!0),Y.addRing(new L(e.c.x,1,e.c.z),13625599,220,1.3),Y.addRing(new L(e.c.x,1,e.c.z),16777215,140,.9),Y.addRing(new L(e.c.x,60,e.c.z),10079487,160,1),Y.flash(1,"#e8f4ff"),Y.doShake(3.5),St.boom(6,1),St.zap(1),e.onBoss&&J&&J.alive&&J.damage(5e3,J.pos);for(let i=0;i<22;i++){let o=wt.randomTarget(e.c,170);o&&(Y.addBolt(e.c.clone().setY(e.c.y+6),o,Li,.4,i*.05,.12,1.4),dn(i*.05,()=>{$e(o.clone(),12,45,"bolt",!1)}))}}}}}var aa=[3.6,.5,1.1],hp=!1,au=0,dp=!1,lu=0;function Jo(){let s=new L(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return J.pos.clone().addScaledVector(s,J.R*.95)}function bs(s,t){let e=new L(s,0,t),n=wt.raycast(new L(s,500,t),new L(0,-1,0),520,3);return n&&e.copy(n.point),e}function w_(s){if(!hp||!Ae||(au-=s,au>0))return;au=.3;let t=xn&&J&&J.alive?J.pos.clone():me.clone();for(let e=0;e<3;e++){let n=Ce.handPos(e%2),i=t.clone().sub(n).normalize(),o=e*2.09+Math.random(),r=new L().crossVectors(i,new L(0,1,0)).normalize(),a=new L().crossVectors(r,i);Yo.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:i,side:r,up:a,ph:o,t:0,life:2.4,tgt:t})}St.whoosh(.25)}var rh=[];function T_(){let s=me.clone();s.y=Math.max(s.y,30)+25;let t=new V(new Bt(1,24,16),new Ft({color:new ft(3.6,.3,.9),transparent:!0,opacity:.7,blending:ae,depthWrite:!1}));t.position.copy(s),At.add(t),rh.push({c:s,m:t,t:0,dur:2.8}),St.charge(2,.8),St.rumble(3,.6)}function R_(s){for(let t=rh.length-1;t>=0;t--){let e=rh[t];e.t+=s;let n=e.t/e.dur;A_(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),wt.pull(e.c,120,s,1.1,12);for(let i=0;i<4;i++){let o=Math.random()*6.28,r=40+Math.random()*70,a=(Math.random()-.5)*60;Y.add.emit(e.c.x+Math.cos(o)*r,e.c.y+a,e.c.z+Math.sin(o)*r,-Math.cos(o)*60,-a*.5,-Math.sin(o)*60,.7,3,.3,aa,[.5,0,.1],.9,.2,0)}Y.doShake(.25+n*.5),Y.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(At.remove(e.m),$e(e.c.clone(),58,105,"crimson",!0),Y.addRing(new L(e.c.x,2,e.c.z),16724064,190,1.1),Y.addRing(e.c.clone(),16777215,120,.7,!0),Y.flash(.8,"#ffb0c0"),Y.doShake(3),St.boom(5,1),J&&J.alive&&J.contains(e.c,70)&&J.damage(1500,e.c),rh.splice(t,1))}}function A_(s,t){s.scale.setScalar(t)}var ah=[];function C_(){ah.push({t:0,tick:0,dur:4.5,c:me.clone(),onBoss:xn}),St.charge(1,.8)}var Vc=[];function P_(s){for(let t=ah.length-1;t>=0;t--){let e=ah[t];if(e.t+=s,e.tick-=s,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&J&&J.alive?Jo():bs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),i=Math.random()*6.28,o=gt.pos.clone().add(new L(Math.cos(i)*6,8+Math.random()*5,Math.sin(i)*6));Vc.push({p:o,tgt:n,v:new L(Math.cos(i)*80,120,Math.sin(i)*80),t:0}),St.zap(.3)}e.t>=e.dur+3&&ah.splice(t,1)}for(let t=Vc.length-1;t>=0;t--){let e=Vc[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,s*(2+e.t*4))),e.p.addScaledVector(e.v,s);for(let o=0;o<4;o++)Y.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,aa,[.5,0,.1],.9,1,0);(i<10||e.t>4)&&($e(e.tgt.clone(),18,65,"crimson",!1),J&&J.alive&&J.contains(e.tgt,12)&&J.damage(260,e.tgt),St.zap(.4*zi(e.tgt)),Vc.splice(t,1))}}function I_(){let s=me.clone();wt.fold(s,135),Y.addRing(new L(s.x,2,s.z),16724064,135,.7),Y.flash(.3,"#ffb0c0"),Y.doShake(1.4),St.boom(2,.8);for(let t=0;t<6;t++)Y.addBolt(Ce.handPos(2),new L(s.x+(Math.random()-.5)*120,s.y+20+Math.random()*40,s.z+(Math.random()-.5)*120),aa,.4,t*.05,.12,1.2);dn(.9,()=>{wt.slam(s,160,100),Y.addRing(new L(s.x,2,s.z),16777215,190,1),Y.explosion(new L(s.x,4,s.z),20,"crimson"),Y.flash(.5,"#fff"),Y.doShake(2.8),St.boom(5,1),St.rumble(2,1),J&&J.alive&&J.contains(s,100)&&J.damage(1500,s)})}function z_(){Mi=5.5,Es.userData.man.material.map=Zo("#ff3060"),Es.userData.man.material.needsUpdate=!0,Y.addRing(gt.pos.clone(),16724064,40,.6),Y.flash(.25,"#ffb0c0"),St.charge(.8,.8)}var lh=[];function L_(){let s=gt.pos.clone(),t=new V(new Bt(1,32,20),new Ft({color:new ft(3.2,.25,.7),transparent:!0,opacity:.45,blending:ae,depthWrite:!1,side:oe}));t.position.copy(s),At.add(t),wt.blast(new L(s.x,4,s.z),90,110),lh.push({c:s,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),Y.addRing(new L(s.x,1,s.z),16724064,280,1.5),Y.addRing(s.clone(),16777215,150,.8,!0),Y.explosion(s.clone(),14,"crimson"),Y.flash(.9,"#ff9ab0"),Y.doShake(3),St.boom(6,1),St.charge(1.2,1)}function D_(s){for(let t=lh.length-1;t>=0;t--){let e=lh[t];e.t+=s;let n=e.R,i=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-i)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-i),wt.shockBand(e.c,n-3,e.R+5,800,64),Y.doShake(1.2*(1-i)+.1);for(let o=0;o<60;o++){let r=Math.random()*6.28;Y.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*120,e.c.z+Math.sin(r)*e.R,Math.cos(r)*25,8,Math.sin(r)*25,.5,5,.3,aa,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let o=Math.random()*6.28;Y.addBolt(e.c.clone(),new L(e.c.x+Math.cos(o)*e.R,3,e.c.z+Math.sin(o)*e.R),aa,.15,0,.12,1)}J&&J.alive&&!e.hit&&Math.abs(Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)-e.R)<J.R&&(e.hit=!0,J.damage(5e3,J.pos)),e.t>=e.dur&&(At.remove(e.m),lh.splice(t,1))}}var up=[[3.4,1,3.8],[3.6,2.6,.6]];function N_(s){if(!dp||!Ae||(lu-=s,lu>0))return;lu=.38;let t=Ce.handPos(2).add(new L(0,1,0)),e=(xn&&J&&J.alive?J.pos.clone():me.clone()).sub(t).normalize(),n=new L().crossVectors(e,new L(0,1,0)).normalize(),i=new L().crossVectors(n,e);for(let o=-3;o<=3;o++){let r=e.clone().addScaledVector(n,o*.07).addScaledVector(i,(Math.random()-.5)*.08).normalize();Yo.push({kind:"shard",p:t.clone(),v:r.multiplyScalar(620),t:0,life:1.6,c:o%2?0:1})}Y.burst(t,10,60,"violet",1.2),St.boom(.6,.5),Y.doShake(.35)}var ch=[];function H_(){let s=me.clone(),t=new V(new pn(16,2),new Gt({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(s.x-160,Math.max(s.y,0)+520,s.z-90),At.add(t),ch.push({m:t,c:s,v:s.clone().sub(t.position).normalize().multiplyScalar(340)}),St.rumble(3,.8),St.whoosh(1)}function B_(s){for(let t=ch.length-1;t>=0;t--){let e=ch[t],n=e.m.position;n.addScaledVector(e.v,s),e.m.rotation.x+=s,e.m.rotation.y+=s*.6;for(let i=0;i<8;i++)Y.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let i=0;i<2;i++)Y.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(Y.flashLight(n,16740400,400,.1),n.y<=5||wt.solidAt(n.x,n.y,n.z)!==null||J&&J.alive&&J.contains(n,4)){let i=n.clone();At.remove(e.m),ch.splice(t,1),$e(i,85,140,"fire",!0),Y.addRing(new L(i.x,2,i.z),16752720,260,1.3),Y.addRing(new L(i.x,2,i.z),16777215,150,.9),Y.flash(1,"#ffe0b0"),Y.doShake(4),St.boom(6,1),St.rumble(3,1)}}}var hh=[];function U_(){let s=gt.pos.clone();s.y=2,hh.push({c:s,t:0,dur:.8,R:0,maxR:190,hit:!1}),Y.addRing(new L(s.x,1,s.z),12607743,190,.8),Y.addRing(new L(s.x,1,s.z),16765024,130,.6),Y.explosion(new L(s.x,3,s.z),16,"violet"),Y.doShake(3),St.boom(5,1),St.rumble(2,1),wt.slam(s,120,60)}function F_(s){for(let t=hh.length-1;t>=0;t--){let e=hh[t];e.t+=s;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),wt.shockBand(e.c,n-3,e.R+4,400,72);for(let i=0;i<40;i++){let o=Math.random()*6.28;Y.dust(e.c.x+Math.cos(o)*e.R,2,e.c.z+Math.sin(o)*e.R,1,10)}J&&J.alive&&!e.hit&&Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)-e.R<J.R&&J.pos.y<260&&(e.hit=!0,J.damage(2500,J.pos)),Y.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&hh.splice(t,1)}}function k_(){let s=0;for(let t=0;t<14;t++){let e=wt.randomTarget(gt.pos,140);e&&(s++,dn(t*.06,()=>{Y.addBolt(e,gt.pos.clone().add(new L(0,4,0)),up[t%2],.4,0,.1,1.2),wt.blast(e,14,50),Y.explosion(e,8,"violet"),St.zap(.3)}))}Kn=Math.min(qo,Kn+120+s*22),Y.addRing(gt.pos.clone(),12607743,150,.9),Y.flash(.35,"#e0b0ff"),St.charge(.9,.9),J&&J.alive&&J.contains(gt.pos,160)&&J.damage(900,J.pos)}function O_(){let s=me.clone();for(let t=0;t<16;t++){let e=bs(s.x+(Math.random()-.5)*210,s.z+(Math.random()-.5)*210),n=new L(e.x+60,e.y+400,e.z+40);dn(t*.12,()=>{Y.addBolt(n,e,up[t%2],.25,0,.03,2),St.whoosh(.3)}),dn(t*.12+.25,()=>{$e(e.clone(),24,78,"violet",!1),J&&J.alive&&J.contains(e,10)&&J.damage(350,e)})}}function G_(){St.charge(1.4,1),St.rumble(2,1),Y.flash(.4,"#ffe9a0"),Y.addRing(gt.pos.clone(),16765514,60,1.2),dn(1.2,()=>{let s=gt.pos.clone(),t=wt.snap(s,420,.5);Y.flash(1,"#fff"),Y.doShake(3),St.boom(6,1),Y.addRing(new L(s.x,2,s.z),16765514,420,1.6),Y.addRing(s.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,i]=t[e],o=i*3;Y.dust(n.p[o],n.p[o+1],n.p[o+2],1,8),Y.add.emit(n.p[o],n.p[o+1],n.p[o+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}dn(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);Y.flash(.4,"#ffe9a0")}),J&&J.alive&&J.damage(J.hp*.3+1500,J.pos)})}var Qi=[],fp=0,cu=new Gt({color:15249482,roughness:.7}),hu=new Gt({color:3832789,roughness:.8}),V_=new Gt({color:15782576,roughness:.7});function W_(){let s=new Xt,t=(n,i,o,r,a,l=s)=>{let c=new V(n,i);return c.position.set(o,r,a),l.add(c),c};t(new mt(2,2.6,1.1),cu,0,4.1,0),t(new Bt(.8,12,10),V_,0,6,0),t(new mt(1.7,.3,.2),hu,0,4.6,.58);let e=(n,i,o,r,a)=>{let l=new Xt;return l.position.set(n,i,0),s.add(l),t(new mt(o,r,o),a,0,-r/2,0,l),l};return t(new Bt(.35,8,8),new Ft({color:new ft(1,3,1.5)}),0,8.2,0),s.scale.setScalar(1.8),s.userData={armL:e(-1.35,5.2,.6,2.4,cu),armR:e(1.35,5.2,.6,2.4,cu),legL:e(-.5,2.8,.75,2.8,hu),legR:e(.5,2.8,.75,2.8,hu)},s}function X_(s,t){for(let e of wt.sets){let n=e.p;for(let i=0;i<e.n;i++){if(e.state[i]!==0)continue;let o=i*3;if(Math.abs(n[o]-s)<9&&Math.abs(n[o+2]-t)<9&&n[o+1]>-5)return!0}}return!1}function wh(s=6){for(let t=0;t<s&&Qi.length<40;t++){let e=null;for(let i=0;i<30&&!e;i++){let o=Math.random()*6.28,r=35+Math.random()*70,a=gt.pos.x+Math.cos(o)*r,l=gt.pos.z+Math.sin(o)*r;(wt.onLand(a,l)||Math.hypot(gt.pos.x,gt.pos.z)>1400)&&wt.solidAt(a,3,l)===null&&wt.solidAt(a,9,l)===null&&!X_(a,l)&&(e=new L(a,0,l))}if(!e)continue;let n=W_();n.position.copy(e),At.add(n),Qi.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new L,spin:new L,rest:0}),Y.burst(e.clone().setY(4),14,30,"cyan",1.2),Y.addRing(e.clone().setY(.5),6741503,10,.5)}St.select(),Eh()}function Eh(){let s=de("dum");s&&(s.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${Qi.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${fp}`)}function q_(s,t,e=40){if(s.dead)return;s.dead=!0,fp++;let n=s.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),s.v.set(n.x*e,25+e*.4,n.z*e),s.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),s.pos.y=Math.max(s.pos.y,1),Y.burst(s.pos.clone().setY(s.pos.y+6),16,50,"fire",1.4),St.small(.5),Eh()}function Vo(s,t){for(let e of Qi)!e.dead&&s(e)&&q_(e,Ws,t)}var Ws=new L;{let s=wt.blast.bind(wt),t=wt.shockBand.bind(wt),e=wt.pull.bind(wt),n=wt.fold.bind(wt),i=wt.slam.bind(wt),o=wt.snap.bind(wt);wt.blast=(r,a,l)=>(Ws=r,Vo(c=>Math.hypot(c.pos.x-r.x,c.pos.y+3-r.y,c.pos.z-r.z)<a*1.1+4,l),$i.blast(r,a),s(r,a,l)),wt.shockBand=(r,a,l,c,h)=>(Ws=r,Vo(u=>{let g=Math.hypot(u.pos.x-r.x,u.pos.z-r.z);return g>=a-4&&g<=l+4},h*.6),$i.band(r,a,l,c),t(r,a,l,c,h)),wt.pull=(r,a,l,c,h,u)=>(Ws=r,Vo(g=>Math.hypot(g.pos.x-r.x,g.pos.z-r.z)<a*.8,20),$i.disc(r,a*.8,Math.min(1,l*1.2)),e(r,a,l,c,h,u)),wt.fold=(r,a)=>(Ws=r,Vo(l=>Math.hypot(l.pos.x-r.x,l.pos.z-r.z)<a,30),$i.disc(r,a,.5),n(r,a)),wt.slam=(r,a,l)=>(Ws=r,Vo(c=>Math.hypot(c.pos.x-r.x,c.pos.z-r.z)<a,30),$i.disc(r,a,.5),i(r,a,l)),wt.snap=(r,a,l)=>(Ws=r,Vo(c=>Math.hypot(c.pos.x-r.x,c.pos.z-r.z)<a&&Math.random()<l,6),$i.disc(r,a,l),o(r,a,l))}function Y_(s){for(let t=Qi.length-1;t>=0;t--){let e=Qi[t],n=e.m.userData;if(e.t+=s,e.dead)e.v.y-=90*s,e.pos.addScaledVector(e.v,s),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*s,e.m.rotation.z+=e.spin.z*s,e.m.position.copy(e.pos),e.rest+=s,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(At.remove(e.m),Qi.splice(t,1),Eh());else{e.turn-=s,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let i=9,o=e.pos.x+Math.sin(e.yaw)*i*s,r=e.pos.z+Math.cos(e.yaw)*i*s;(wt.onLand(o,r)||Math.hypot(o,r)>1400)&&wt.solidAt(o,3,r)===null&&wt.solidAt(o,9,r)===null?(e.pos.x=o,e.pos.z=r):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-gt.pos.x,e.pos.z-gt.pos.z)>900&&(At.remove(e.m),Qi.splice(t,1),Eh())}}}var Th=[1.5,3.4,4.6],Z_=[4,3,1],pp=!1,du=0,tp=0;function J_(s){if(!pp||!Ae||(du-=s,du>0))return;du=.04,tp^=1;let t=xn&&J&&J.alive?Jo():me.clone().add(new L((Math.random()-.5)*14,0,(Math.random()-.5)*14));Y.addBolt(Ce.handPos(tp),t,Z_,.05,0,.004,.7),wt.blast(t,6.5,34),Y.burst(t,3,40,"gold",.6),Y.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),Y.doShake(.08),J&&J.alive&&J.contains(t,14)&&J.damage(30,t),Math.random()<.35&&St.small(.25)}var dh=[];function $_(){let s=me.clone(),t=xn;for(let e=0;e<14;e++)dn(e*.07,()=>{let n=t&&J&&J.alive?Jo():bs(s.x+(Math.random()-.5)*150,s.z+(Math.random()-.5)*150),i=e%2?1:-1,o=Ce.handPos(e%2).add(new L(0,3,0));dh.push({p:o,tgt:n,v:new L(i*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),St.whoosh(.3)})}function K_(s){for(let t=dh.length-1;t>=0;t--){let e=dh[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,s*(1.5+e.t*5))),e.p.addScaledVector(e.v,s),Y.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let o=.5;Y.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[o,o,o],[o*.6,o*.6,o*.6],.5,.5,0),(i<9||e.t>4||wt.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&($e(e.p.clone(),17,64,"fire",!1),J&&J.alive&&J.contains(e.p,8)&&J.damage(230,e.p),St.small(.5*zi(e.p)),dh.splice(t,1))}}var uh=[];function Q_(){let s=Math.random()*3.14,t=new L(Math.cos(s),0,Math.sin(s)),e=me.clone(),n=new V(new ne(1,1,1,16,1,!0),new Ft({color:new ft(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));n.scale.set(5,900,5),n.visible=!1,At.add(n);let i=new V(new we(1,1).rotateX(-Math.PI/2),new Ft({color:new ft(.4,1.2,1.8),transparent:!0,opacity:.6,blending:ae,depthWrite:!1}));i.scale.set(280,1,10),i.position.set(e.x,Math.max(e.y,0)+1.5,e.z),i.rotation.y=-s,At.add(i),uh.push({c:e,dir:t,col:n,warn:i,t:0,ph:0,hit:0}),St.charge(1,.9)}function j_(s){for(let t=uh.length-1;t>=0;t--){let e=uh[t];if(e.t+=s,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,At.remove(e.warn),Y.flash(.3,"#cfeaff"),St.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),i=bs(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(i.x,i.y+450,i.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,wt.blast(i,19,72),$e(i.clone(),12,40,"cyan",!1),Y.addBolt(new L(i.x,i.y+25,i.z),i,Th,.1,0,.3,1),Y.doShake(.6),Y.flashLight(i,6741503,300,.1);for(let o=0;o<6;o++)Y.add.emit(i.x+(Math.random()-.5)*14,i.y+1,i.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);J&&J.alive&&J.contains(i,20)&&(e.hit-=s,e.hit<=0&&(e.hit=.1,J.damage(320,i))),e.t>3.4&&(At.remove(e.col),uh.splice(t,1))}}var fh=[];function tE(){let s=[];for(let t=0;t<5;t++){let e=new Xt,n=new V(new Bt(1.1,10,8),new Gt({color:14673906,metalness:1,roughness:.2})),i=new V(new Bt(.5,8,8),new Ft({color:new ft(1.5,3.4,4.6)}));i.position.z=.9,e.add(n,i);let o=new V(new ie(1.7,.12,6,20),new Ft({color:new ft(1.5,3.4,4.6)}));o.rotation.x=Math.PI/2,e.add(o),At.add(e),s.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}fh.push({group:s,t:0,dur:9,c:me.clone(),onB:xn}),Y.addRing(gt.pos.clone(),6741503,40,.6),St.charge(.8,.8)}function eE(s){for(let t=fh.length-1;t>=0;t--){let e=fh[t];e.t+=s;let n=e.t>e.dur-.6;for(let i of e.group)if(i.a+=s*1.8,i.g.position.set(gt.pos.x+Math.cos(i.a)*16,gt.pos.y+9+Math.sin(i.a*2)*3,gt.pos.z+Math.sin(i.a)*16),i.g.rotation.y+=s*4,i.tick-=s,i.tick<=0&&!n){i.tick=.3+Math.random()*.2;let o=e.onB&&J&&J.alive?Jo():bs(me.x+(Math.random()-.5)*160,me.z+(Math.random()-.5)*160);Y.addBolt(i.g.position.clone(),o,Th,.12,0,.03,1.2),wt.blast(o,10,42),Y.explosion(o,6,"cyan",{noRing:!0}),J&&J.alive&&J.contains(o,12)&&J.damage(90,o),St.zap(.2*zi(o))}if(e.t>=e.dur){for(let i of e.group)At.remove(i.g),Y.burst(i.g.position,10,30,"cyan",1);fh.splice(t,1)}}}function nE(){let s=new L(Pn.x,0,Pn.z).normalize(),t=me.clone();for(let e=0;e<14;e++){let n=bs(t.x+s.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+s.z*(e-6.5)*20+(Math.random()-.5)*8),i=new L(n.x-s.x*40,n.y+330,n.z-s.z*40);dn(e*.11,()=>{Y.addBolt(i,n,[4,2.2,.6],.3,0,.01,1.6),St.whoosh(.25)}),dn(e*.11+.3,()=>{$e(n.clone(),28,88,"fire",e===13),J&&J.alive&&J.contains(n,14)&&J.damage(420,n)})}Y.addBolt(new L(t.x-s.x*500,t.y+360,t.z-s.z*500),new L(t.x+s.x*500,t.y+360,t.z+s.z*500),Th,1.6,0,0,.8)}var ph=[];function iE(){let s=(n,i)=>new V(new ne(n,n,1,16,1,!0),new Ft({color:new ft(1.6,3.4,4.6),transparent:!0,opacity:i,blending:ae,depthWrite:!1,side:oe})),t=s(2.6,.95),e=s(6,.35);t.visible=e.visible=!1,At.add(t,e),ph.push({a:t,b:e,t:0,tick:0,onB:xn}),St.charge(1.3,1),Y.flash(.2,"#aef")}function sE(s){for(let t=ph.length-1;t>=0;t--){let e=ph[t];e.t+=s;let n=Ce.handPos(2).add(new L(0,1.2,0)),i=Math.min(1,e.t/1.3);if(e.t<1.3){Y.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+i*3,.5,Th,[.2,.5,1],.9,0,0),Y.flashLight(n,6741503,80*i,.1),Y.doShake(.2*i);continue}let o=e.onB&&J&&J.alive?J.pos.clone():me.clone(),r=o.clone().sub(n),a=r.length();r.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(r,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new L(0,1,0),r);e.tick-=s,e.tick<=0&&(e.tick=.05,wt.blast(o,22,80),Y.explosion(o,11,"cyan",{noRing:!0}),Y.flashLight(o,8969727,400,.1),Math.random()<.4&&Y.addRing(new L(o.x,o.y+1,o.z),8969727,40,.4),J&&J.alive&&J.contains(o,20)&&J.damage(150,o)),Y.doShake(.9),Math.random()<.15&&St.zap(.5),e.t>3.4&&(At.remove(e.a,e.b),ph.splice(t,1))}}var mp=!1,uu=0,Wo=0;function Zs(s,t=3,e=14){for(let n=0;n<t;n++)Y.smoke.emit(s.x+(Math.random()-.5)*6,s.y+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Wc=[];function oE(s){for(let e=Wc.length-1;e>=0;e--){let n=Wc[e];n.t+=s;let i=n.R;n.R=44*Math.min(1,n.t/.55),wt.shockBand(n.c,i-2,n.R+3,140,38);for(let o=0;o<6;o++){let r=Math.random()*6.28;Zs(new L(n.c.x+Math.cos(r)*n.R,3,n.c.z+Math.sin(r)*n.R),1,12)}n.t>=.55&&Wc.splice(e,1)}if(!mp||!Ae||(uu-=s,uu>0))return;uu=.2;let t=me.clone();t.y=Math.max(t.y,1)+1,Wc.push({c:t,t:0,R:0}),Y.addRing(t.clone(),13154559,44,.55),Y.addRing(t.clone(),4202656,30,.45),Y.doShake(.45),St.small(.35),J&&J.alive&&J.contains(t,40)&&J.damage(70,t)}var Yo=[];function rE(s){for(let t=Yo.length-1;t>=0;t--){let e=Yo[t];e.t+=s;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*s);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,s);let i=e.p;if(e.kind==="orb")Y.add.emit(i.x,i.y,i.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),Y.add.emit(i.x,i.y,i.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)Y.add.emit(i.x,i.y,i.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else Y.add.emit(i.x,i.y,i.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let o=i.y<=1,r=!o&&wt.solidAt(i.x,i.y,i.z)!==null,a=J&&J.alive&&J.contains(i,2);(o||r||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(wt.blast(i,10,44),Y.explosion(i,6,"gold",{noRing:!0}),Y.flashLight(i,16760912,90,.1),a&&J.damage(55,i)):e.kind==="wisp"?(wt.blast(i,11,46),Y.explosion(i,6,"crimson",{noRing:!0}),Y.flashLight(i,16719952,90,.1),a&&J.damage(60,i)):(wt.blast(i,9,52),Y.explosion(i,5,"violet",{noRing:!0}),a&&J.damage(42,i)),Math.random()<.4&&St.small(.3*zi(i))),Yo.splice(t,1))}}function aE(){let s=new L(Pn.x,0,Pn.z).normalize(),t=new L(gt.pos.x,0,gt.pos.z).addScaledVector(s,30),e=380,n=Math.atan2(s.x,s.z),i=(h,u)=>{let g=new V(new we(e,h),new Ft({color:new ft(u,u*.9,u*1.4),transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe}));return g.position.copy(t).addScaledVector(s,e/2).setY(Math.max(gt.pos.y,60)),g.rotation.y=n+Math.PI/2,At.add(g),g},o=i(2.2,3.2),r=i(14,.7);St.whoosh(1),Y.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let h=(performance.now()-a)/900;if(h>=1){At.remove(o,r);return}o.material.opacity=1-h,r.material.opacity=1-h,r.scale.y=1+h*3,requestAnimationFrame(l)};l();let c=[];for(let h=0;h<=28;h++){let u=t.clone().addScaledVector(s,h*e/28);dn(.35+h*.015,()=>{let g=u.clone().setY(55);wt.blast(g,44,95),Zs(new L(u.x,20,u.z),4,20),Y.explosion(new L(u.x,10,u.z),9,"violet",{noRing:!0}),Y.doShake(.6),J&&J.alive&&J.contains(g,20)&&!c.length&&(c.push(1),J.damage(3200,g))})}dn(.35,()=>{St.boom(4,1),Y.doShake(2)})}var mh=[];function lE(){mh.push({c:gt.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),Y.addRing(new L(gt.pos.x,1,gt.pos.z),9072895,320,4.5),St.rumble(4.5,.9),Y.flash(.3,"#b8a8ff")}function cE(s){for(let t=mh.length-1;t>=0;t--){let e=mh[t];e.t+=s,e.tick-=s;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,wt.snap(e.c,n,.045);for(let i=0;i<6;i++){let o=Math.random()*6.28,r=Math.random()*n;Zs(new L(e.c.x+Math.cos(o)*r,8+Math.random()*40,e.c.z+Math.sin(o)*r),1,22)}Y.doShake(.4)}J&&J.alive&&!e.hit&&Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)<n+J.R*.5&&(e.hit=!0,J.damage(1500,J.pos)),e.t>=e.dur&&mh.splice(t,1)}}function gp(s){Ce.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=s,t.material.opacity=s?.35:1,t.material.needsUpdate=!0)})}function hE(){Wo=4.5,ji=4.5,gp(!0),Y.flash(.3,"#201030"),Y.burst(gt.pos,30,60,"violet",2),Zs(gt.pos,12,28),St.whoosh(1),St.charge(.6,.7)}function dE(s){Wo<=0||(Wo-=s,ji=Math.max(ji,Wo>0?.2:0),Math.random()<.8&&Zs(gt.pos,1,14),Math.random()<.3&&Y.add.emit(gt.pos.x,gt.pos.y,gt.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Wo<=0&&(gp(!1),Y.burst(gt.pos,20,50,"violet",1.6)))}var gh=[];function uE(){let s=me.clone(),t=new L(s.x,Math.max(s.y,0)+170,s.z),e=new Xt;e.add(new V(new Bt(20,24,18),new Ft({color:0})));let n=new V(new ie(24,1.6,8,48),new Ft({color:new ft(3.4,3,4.6)}));e.add(n);let i=new V(new ie(31,.8,8,48),new Ft({color:new ft(1.6,1.2,3)}));i.rotation.x=1.2,e.add(i),e.position.copy(t),e.scale.setScalar(.1),At.add(e),gh.push({g:e,ring:n,ring2:i,pos:t,c:s,t:0,dur:6,tick:0,onB:xn}),St.charge(1.5,1),St.rumble(5,.8)}function fE(s){for(let t=gh.length-1;t>=0;t--){let e=gh[t];if(e.t+=s,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=s*2,e.ring2.rotation.z-=s*3,e.ring.rotation.x=Math.sin(e.t)*.3,Y.flashLight(e.pos,11176191,200,.1),Zs(e.pos,1,24),Y.doShake(.3),e.tick-=s,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&J&&J.alive?Jo():bs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);Y.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),Y.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),$e(n.clone(),16,62,"violet",!1),Zs(n,3,18),J&&J.alive&&J.contains(n,12)&&J.damage(380,n),St.zap(.3*zi(n))}e.t>=e.dur&&(At.remove(e.g),gh.splice(t,1))}}var xh=[];function pE(){let s=gt.pos.clone(),t=new V(new Bt(1,36,24),new Ft({color:0,transparent:!0,opacity:.88,side:oe}));t.position.copy(s),At.add(t);let e=new V(new Bt(1,36,24),new Ft({color:new ft(1.2,1,2.4),transparent:!0,opacity:.35,blending:ae,depthWrite:!1,side:je}));e.position.copy(s),At.add(e),xh.push({c:s,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),St.charge(1.5,1),St.rumble(4,1),Y.flash(.5,"#150020"),Y.doShake(2)}function mE(s){for(let t=xh.length-1;t>=0;t--){let e=xh[t];e.t+=s;let n=Math.min(1,e.t/e.dur),i=e.maxR*(1-(1-n)**2),o=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,i*.97)),e.rim.scale.setScalar(Math.max(1,i*1.02)),e.m.material.opacity=.88*o,e.rim.material.opacity=.35*o,e.tick-=s,e.tick<=0&&e.t<=e.dur){e.tick=.07;let r=wt.snap(e.c,i,1);dn(.4,()=>{for(let[a,l]of r)a.state[l]===1&&a.kill(l)}),Y.addRing(new L(e.c.x,1,e.c.z),11575551,i,.3)}Y.doShake(1.2*(1-n)+.2),J&&J.alive&&!e.hit&&Math.hypot(J.pos.x-e.c.x,J.pos.z-e.c.z)<i+J.R*.5&&(e.hit=!0,J.damage(7e3,J.pos)),e.t>=e.dur+.8&&(At.remove(e.m,e.rim),xh.splice(t,1))}}function vh(s){Ae&&(Xo[s]>0||(Xo[s]=oi[s].cd,Ce.setCasting(!0,oi[s].col),ia=.7,Eu[Un][s]?.()))}var ia=0,Eu=[[null,Yy,$y,Qy,jy,e_],[null,s_,r_,l_,h_,u_],[null,m_,x_,y_,E_,S_],[null,T_,C_,I_,z_,L_],[null,H_,U_,k_,O_,G_],[null,$_,Q_,tE,nE,iE],[null,aE,lE,hE,uE,pE],[null],[null],[null],[null],[null],[null],[null],[null]],Mh=[],Ji=Z0({fx:Y,city:wt,sfx:St,P:gt,look:Pn,scene:At,explode:(...s)=>$e(...s),later:dn,vol:zi,gaim:()=>me,gboss:()=>J,aimBoss:()=>xn,bossPoint:Jo,groundPoint:bs,hand:s=>Ce.handPos(s),setInv:s=>{ji=Math.max(ji,s)},ups:Mh,setSlow:s=>{Xs=s?.25:1,de("slowmo").style.opacity=s?1:0},timeScale:()=>Xs,echoOn:s=>{_h=s},heal:s=>{Kn=Math.min(qo,Kn+s)},getHero:()=>Ce,held:()=>Ss||tn["Digit"+($n+1)]||$n===9&&tn.Digit0,setDist:s=>{gt.dist=s}}),gE=[{col:[2.6,.8,3.6]},{col:[3.4,2.4,.7]},{col:[1.6,2.6,4.4]},{col:[3.6,.5,1]},{col:[3.4,1,3.6]},{col:[1.5,3.4,4.6]},{col:[2.4,2.2,3.6]},{col:[4,1.5,.3]},{col:[1.4,3.6,.9]},{col:[.7,3.6,1.4]},{col:[2.4,3.6,4.6]},{col:[3.6,.8,3.4]},{col:[.6,2.8,4.4]},{col:[3.4,1.8,1]},{col:[3.8,3.6,.7]}],Pe=(s,t)=>{let e=On[s].powers.findIndex(n=>n.name===t);return{p:On[s].powers[e],c:Eu[s][e]}},pt=(s,t,e,n,i,o)=>({p:{name:e,th:n,icon:i,cd:o,col:gE[s].col},c:Ji[t]}),ts=[[Pe(0,"Void Lance"),pt(0,"legion","Doom Legion","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E2B\u0E38\u0E48\u0E19\u0E40\u0E01\u0E23\u0E32\u0E30 5 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u265C",14),pt(0,"gauntlet","Iron Gauntlet","\u0E01\u0E33\u0E1B\u0E31\u0E49\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E25\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u270A",12),pt(0,"timeplat","Time Dilation","\u0E25\u0E32\u0E19\u0E0A\u0E30\u0E25\u0E2D\u0E40\u0E27\u0E25\u0E32\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u29D7",16),pt(0,"prison","Light Prison","\u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07 8 \u0E15\u0E49\u0E19\u0E25\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u25A5",10),pt(0,"mines","Proximity Mines","\u0E1D\u0E31\u0E07\u0E17\u0E38\u0E48\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 8 \u0E25\u0E39\u0E01 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2731",9),pt(0,"cannon","Plasma Sphere","\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E0A\u0E49\u0E32\u0E46 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E0A\u0E19","\u25C9",13),pt(0,"hellfire","Hellfire Rings","\u0E40\u0E2A\u0E32\u0E44\u0E1F\u0E19\u0E23\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19 3 \u0E0A\u0E31\u0E49\u0E19","\u2668",12),Pe(0,"Meteor Storm"),Pe(0,"Cataclysm Rune")],[Pe(1,"Sigil Barrage"),Pe(1,"Gate Strike"),Pe(1,"Mirror Fold"),pt(1,"rewind","Hourglass Rewind","\u0E27\u0E07\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49 \u0E27\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E15\u0E36\u0E01\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07","\u29D6",6),Pe(1,"Aegis Mandala"),pt(1,"bands","Crimson Bands","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E19\u0E32\u0E01\u0E32\u0E23 5 \u0E0A\u0E31\u0E49\u0E19\u0E23\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u25CC",11),pt(1,"astral","Astral Projection","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E48\u0E32\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u262F",9),pt(1,"cloak","Cloak Crescents","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E2A\u0E35\u0E49\u0E22\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E42\u0E04\u0E08\u0E23\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u263D",13),pt(1,"gale","Gale Chant","\u0E21\u0E19\u0E15\u0E23\u0E4C\u0E1E\u0E32\u0E22\u0E38\u0E1E\u0E31\u0E14\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u224B",8),pt(1,"clones","Multiplicity","\u0E23\u0E48\u0E32\u0E07\u0E41\u0E22\u0E01\u0E17\u0E2D\u0E07 4 \u0E23\u0E48\u0E32\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E23\u0E48\u0E32\u0E22\u0E40\u0E27\u0E17","\u264A",16)],[Pe(2,"Bolt Volley"),Pe(2,"Hammer Throw"),Pe(2,"Tempest"),Pe(2,"Thunderclap"),pt(2,"bifrost","Rainbow Bridge","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E23\u0E38\u0E49\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F308}",12),pt(2,"web","Lightning Web","\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E41\u0E15\u0E01\u0E41\u0E02\u0E19\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E43\u0E22\u0E41\u0E21\u0E07\u0E21\u0E38\u0E21","\u{1F578}",8),pt(2,"twister","Thunder Twister","\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E2D\u0E23\u0E4C\u0E19\u0E32\u0E42\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F32A}",11),pt(2,"flight","Storm Flight","\u0E1A\u0E34\u0E19\u0E14\u0E49\u0E27\u0E22\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E2D\u0E21\u0E15\u0E30 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F54A}",14),pt(2,"field","Static Field","\u0E2A\u0E19\u0E32\u0E21\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E2A\u0E16\u0E34\u0E15\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E2A\u0E38\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u269B",13),pt(2,"curtain","Lightning Curtain","\u0E21\u0E48\u0E32\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25A4",12)],[Pe(3,"Hex Wisps"),Pe(3,"Scarlet Orbs"),Pe(3,"Telekinetic Slam"),pt(3,"flip","Gravity Flip","\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E15\u0E36\u0E01\u0E25\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u21E7",12),pt(3,"roulette","Probability Roulette","\u0E17\u0E2D\u0E22\u0E25\u0E39\u0E01\u0E40\u0E15\u0E4B\u0E32\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 \u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E38\u0E48\u0E21 6 \u0E41\u0E1A\u0E1A","\u{1F3B2}",10),pt(3,"mist","Crimson Mist","\u0E2B\u0E21\u0E2D\u0E01\u0E41\u0E14\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E31\u0E14\u0E01\u0E23\u0E48\u0E2D\u0E19\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2601",11),pt(3,"shatter","Mirror Shards","\u0E40\u0E28\u0E29\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E14\u0E07 26 \u0E0A\u0E34\u0E49\u0E19\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E17\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C7",9),pt(3,"phoenix","Phoenix Dive","\u0E19\u0E01\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E41\u0E25\u0E49\u0E27\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07","\u{1F525}",15),pt(3,"sentinels","Hex Sentinels","\u0E14\u0E27\u0E07\u0E15\u0E32\u0E40\u0E27\u0E17 4 \u0E14\u0E27\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1F441}",14),pt(3,"scatter","Reality Scatter","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E23\u0E31\u0E28\u0E21\u0E35\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E1A\u0E1A\u0E2A\u0E38\u0E48\u0E21","\u2734",20)],[Pe(4,"Crystal Shards"),Pe(4,"The Snap"),Pe(4,"Stone Barrage"),pt(4,"fissure","Titan Fissure","\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E27\u0E34\u0E48\u0E07\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u2307",8),pt(4,"harvest","Soul Harvest","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E15\u0E36\u0E01\u0E44\u0E2B\u0E25\u0E40\u0E02\u0E49\u0E32\u0E15\u0E31\u0E27 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E07","\u2625",12),pt(4,"swarm","Void Swarm","\u0E1D\u0E39\u0E07\u0E22\u0E32\u0E19\u0E23\u0E1A 34 \u0E25\u0E33\u0E42\u0E08\u0E21\u0E15\u0E35\u0E40\u0E1B\u0E49\u0E32","\u26F4",13),pt(4,"gems","Six Stones","\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35 6 \u0E2A\u0E35\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u25C8",17),pt(4,"spears","Titan Spears","\u0E2B\u0E2D\u0E01\u0E44\u0E17\u0E17\u0E31\u0E19\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2B\u0E25\u0E31\u0E07","\u21D3",10),pt(4,"lava","Molten Field","\u0E2A\u0E19\u0E32\u0E21\u0E25\u0E32\u0E27\u0E32\u0E2B\u0E25\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2668",14),pt(4,"stasis","Time Stasis","\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u23F8",16)],[Pe(5,"Gatling Rounds"),Pe(5,"Micro-Missiles"),Pe(5,"Orbital Lance"),Pe(5,"Drone Squad"),Pe(5,"Carpet Bombs"),Pe(5,"Proton Cannon"),pt(5,"hulk","Heavy Armor","\u0E0A\u0E38\u0E14\u0E40\u0E01\u0E23\u0E32\u0E30\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E40\u0E2B\u0E22\u0E35\u0E22\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E38\u0E01\u0E01\u0E49\u0E32\u0E27","\u26E8",20),pt(5,"plunge","Rocket Plunge","\u0E1E\u0E38\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E14\u0E34\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32","\u21E9",11),pt(5,"flame","Flame Jet","\u0E44\u0E1F\u0E1E\u0E48\u0E19\u0E08\u0E32\u0E01\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F525}",9),pt(5,"nuke","Tactical Nuke","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E19\u0E34\u0E27\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E22\u0E38\u0E17\u0E18\u0E27\u0E34\u0E18\u0E35 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E06\u0E40\u0E2B\u0E47\u0E14","\u2622",24)],[Pe(6,"Void Ripples"),Pe(6,"Reality Cut"),Pe(6,"Entropy"),Pe(6,"Phase Shift"),Pe(6,"Black Sun"),Pe(6,"Oblivion"),pt(6,"tentacles","Shadow Tendrils","\u0E2B\u0E19\u0E27\u0E14\u0E40\u0E07\u0E32 7 \u0E40\u0E2A\u0E49\u0E19\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1F\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2941",12),pt(6,"rebirth","Dark Rebirth","\u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21 \u0E2D\u0E21\u0E15\u0E30 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E25\u0E31\u0E01","\u267B",22),pt(6,"hounds","Shadow Hounds","\u0E2A\u0E38\u0E19\u0E31\u0E02\u0E40\u0E07\u0E32 5 \u0E15\u0E31\u0E27\u0E27\u0E34\u0E48\u0E07\u0E01\u0E31\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F43A}",10),pt(6,"collapse","Sky Collapse","\u0E08\u0E32\u0E19\u0E14\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E21\u0E32\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2B1B",20)]];ts.push([pt(7,"g1","Magma Geyser","\u0E19\u0E49\u0E33\u0E1E\u0E38\u0E41\u0E21\u0E01\u0E21\u0E32\u0E1B\u0E30\u0E17\u0E38\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2668",0),pt(7,"volcano","Volcano Birth","\u0E20\u0E39\u0E40\u0E02\u0E32\u0E44\u0E1F\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1E\u0E48\u0E19\u0E25\u0E32\u0E27\u0E32\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F30B}",16),pt(7,"pyro","Pyroclastic Surge","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E40\u0E16\u0E49\u0E32\u0E44\u0E1F\u0E01\u0E27\u0E32\u0E14\u0E23\u0E32\u0E1A\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E44\u0E01\u0E25\u0E2A\u0E38\u0E14 300 \u0E21.","\u2601",12),pt(7,"dome","Firestorm Dome","\u0E42\u0E14\u0E21\u0E44\u0E1F\u0E04\u0E23\u0E2D\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48 \u0E1D\u0E19\u0E44\u0E1F\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u25D3",14),pt(7,"dragon","Fire Dragon","\u0E21\u0E31\u0E07\u0E01\u0E23\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1A\u0E34\u0E19\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E15\u0E32\u0E21\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u{1F409}",15),pt(7,"fists","Crater Fists","\u0E2B\u0E21\u0E31\u0E14\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E1E\u0E37\u0E49\u0E19 8 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27","\u{1F44A}",11),pt(7,"napalm","Napalm Pools","\u0E01\u0E23\u0E30\u0E1B\u0E4B\u0E2D\u0E07\u0E40\u0E19\u0E1B\u0E32\u0E25\u0E4C\u0E21\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2D\u0E48\u0E07\u0E44\u0E1F\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E0B\u0E49\u0E33","\u2604",12),pt(7,"star","Magma Star","\u0E25\u0E33\u0E41\u0E21\u0E01\u0E21\u0E32 8 \u0E41\u0E09\u0E01\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E39\u0E1B\u0E14\u0E32\u0E27","\u2736",13),pt(7,"golem","Lava Golem","\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E32\u0E27\u0E32\u0E40\u0E14\u0E34\u0E19\u0E15\u0E48\u0E2D\u0E22\u0E15\u0E36\u0E01 8 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F5FF}",18),pt(7,"sun","Solar Descent","\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E08\u0E34\u0E4B\u0E27\u0E25\u0E07\u0E21\u0E32\u0E0A\u0E49\u0E32\u0E46 \u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E25\u0E49\u0E32\u0E07\u0E22\u0E48\u0E32\u0E19","\u2600",26)]);ts.push([pt(8,"g2","Vine Lash","\u0E41\u0E2A\u0E49\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E1F\u0E32\u0E14\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2766",0),pt(8,"roots","Colossal Roots","\u0E23\u0E32\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E09\u0E35\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u{1F33F}",12),pt(8,"worldtree","World Tree","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E07\u0E2D\u0E01\u0E14\u0E31\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E21\u0E25\u0E47\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F333}",18),pt(8,"sink","Gaia Sinkhole","\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E38\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E25\u0E37\u0E19\u0E15\u0E36\u0E01","\u2B58",13),pt(8,"stampede","Mammoth Stampede","\u0E1D\u0E39\u0E07\u0E41\u0E21\u0E21\u0E21\u0E2D\u0E18\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13 3 \u0E15\u0E31\u0E27\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F418}",15),pt(8,"thorns","Thorn Eruption","\u0E2B\u0E19\u0E32\u0E21\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E27\u0E41\u0E17\u0E07\u0E15\u0E36\u0E01","\u25B2",10),pt(8,"earthwave","Earthwave","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E21\u0E49\u0E27\u0E19\u0E15\u0E31\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u3030",11),pt(8,"lens","Solar Lens","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E1F\u0E49\u0E32\u0E42\u0E1F\u0E01\u0E31\u0E2A\u0E41\u0E2A\u0E07\u0E40\u0E1C\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E22\u0E32\u0E27","\u25CE",14),pt(8,"bloom","Bloom Nova","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1A\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E35\u0E1A\u0E21\u0E35\u0E14\u0E1E\u0E38\u0E48\u0E07\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28","\u273F",16),pt(8,"overgrowth","Overgrowth","\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19\u0E23\u0E31\u0E14\u0E1A\u0E35\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E41\u0E16\u0E1A","\u{1F578}",24)]);ts.push([pt(9,"g3","Emerald Ribbons","\u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E40\u0E27\u0E17\u0E21\u0E23\u0E01\u0E15 5 \u0E40\u0E2A\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E21\u0E37\u0E2D\u0E44\u0E1B\u0E17\u0E31\u0E48\u0E27\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u3030",0),pt(9,"blink","Blink Barrage","\u0E27\u0E32\u0E23\u0E4C\u0E1B 6 \u0E08\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E22\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u2727",12),pt(9,"daggers","Phantom Daggers","\u0E01\u0E23\u0E34\u0E0A\u0E1C\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27 44 \u0E40\u0E25\u0E48\u0E21\u0E25\u0E2D\u0E22\u0E27\u0E19\u0E41\u0E25\u0E49\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32","\u{1F5E1}",11),pt(9,"spear","Scepter Spear","\u0E2B\u0E2D\u0E01\u0E40\u0E27\u0E17\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E01\u0E25\u0E17\u0E30\u0E25\u0E27\u0E07\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u27B3",10),pt(9,"throne","Throne of Mischief","\u0E19\u0E31\u0E48\u0E07\u0E1A\u0E31\u0E25\u0E25\u0E31\u0E07\u0E01\u0E4C \u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u265B",18),pt(9,"echo","Echo Strike","\u0E17\u0E38\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E19 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E08\u0E30\u0E01\u0E49\u0E2D\u0E07\u0E0B\u0E49\u0E33\u0E43\u0E2B\u0E0D\u0E48\u0E02\u0E36\u0E49\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u21BB",16),pt(9,"serpents","Serpent Swarm","\u0E07\u0E39\u0E40\u0E27\u0E17 16 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E49\u0E2D\u0E22\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E15\u0E36\u0E01","\u{1F40D}",10),pt(9,"shell","Shell Game","\u0E42\u0E14\u0E21 3 \u0E2D\u0E31\u0E19\u0E2A\u0E25\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E31\u0E19 \u0E21\u0E35\u0E41\u0E04\u0E48 1 \u0E2D\u0E31\u0E19\u0E17\u0E35\u0E48\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E08\u0E23\u0E34\u0E07","\u25D4",13),pt(9,"timedoor","Time Door","\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E27\u0E25\u0E32\u0E1E\u0E48\u0E19\u0E2B\u0E48\u0E27\u0E07\u0E1E\u0E25\u0E31\u0E07 16 \u0E2B\u0E48\u0E27\u0E07\u0E16\u0E25\u0E48\u0E21\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u26E9",14),pt(9,"apocalypse","False Apocalypse","\u0E20\u0E32\u0E1E\u0E25\u0E27\u0E07\u0E27\u0E31\u0E19\u0E2A\u0E34\u0E49\u0E19\u0E42\u0E25\u0E01 \u0E41\u0E25\u0E49\u0E27\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2604",28)]);ts.push([pt(10,"g4","Orbiting Icicles","\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E41\u0E2B\u0E25\u0E21\u0E42\u0E04\u0E08\u0E23\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E41\u0E25\u0E49\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2744",0),pt(10,"glacier","Glacier Crash","\u0E18\u0E32\u0E23\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E01\u0E49\u0E2D\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E15\u0E01\u0E41\u0E25\u0E49\u0E27\u0E44\u0E16\u0E25\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25B0",13),pt(10,"flash","Flash Freeze","\u0E41\u0E0A\u0E48\u0E41\u0E02\u0E47\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22","\u2745",12),pt(10,"skate","Frost Skate","\u0E44\u0E16\u0E25\u0E1A\u0E19\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07 \u0E17\u0E34\u0E49\u0E07\u0E2B\u0E19\u0E32\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E32\u0E07","\u26F8",12),pt(10,"hail","Hailstorm","\u0E25\u0E39\u0E01\u0E40\u0E2B\u0E47\u0E1A\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E16\u0E25\u0E48\u0E21\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2601",11),pt(10,"forest","Crystal Forest","\u0E1B\u0E48\u0E32\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E07\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2666",12),pt(10,"bowling","Ice Bowling","\u0E25\u0E39\u0E01\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07 5 \u0E25\u0E39\u0E01\u0E01\u0E25\u0E34\u0E49\u0E07\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u26AA",11),pt(10,"prism","Prism Burst","\u0E1B\u0E23\u0E34\u0E0B\u0E36\u0E21\u0E41\u0E22\u0E01\u0E41\u0E2A\u0E07\u0E40\u0E1B\u0E47\u0E19 7 \u0E2A\u0E35 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C8",15),pt(10,"iceage","Ice Age","\u0E22\u0E38\u0E04\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E41\u0E1C\u0E48 400 \u0E21. (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2603",24),pt(10,"shard","Celestial Shard","\u0E2B\u0E2D\u0E01\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E08\u0E32\u0E01\u0E2D\u0E27\u0E01\u0E32\u0E28\u0E1E\u0E38\u0E48\u0E07\u0E1B\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07","\u273A",26)]);ts.push([pt(11,"g5","Glitch Stream","\u0E1A\u0E25\u0E47\u0E2D\u0E01\u0E01\u0E25\u0E34\u0E15\u0E0A\u0E4C\u0E40\u0E14\u0E49\u0E07\u0E15\u0E32\u0E21\u0E01\u0E23\u0E34\u0E14\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25A6",0),pt(11,"wipe","Pixel Wipe","\u0E41\u0E16\u0E1A\u0E2A\u0E41\u0E01\u0E19\u0E01\u0E27\u0E32\u0E14\u0E02\u0E49\u0E32\u0E21\u0E1F\u0E49\u0E32 \u0E25\u0E1A\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19","\u25AE",10),pt(11,"fork","Fork Bomb","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E15\u0E01\u0E25\u0E39\u0E01\u0E0B\u0E49\u0E2D\u0E19 5 \u0E0A\u0E31\u0E49\u0E19","\u2442",12),pt(11,"grid","Grid Lock","\u0E15\u0E32\u0E23\u0E32\u0E07\u0E19\u0E35\u0E2D\u0E2D\u0E19\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19 \u0E17\u0E38\u0E01\u0E08\u0E38\u0E14\u0E15\u0E31\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u25A9",13),pt(11,"cubedel","Cube Delete","\u0E01\u0E23\u0E2D\u0E1A\u0E25\u0E39\u0E01\u0E1A\u0E32\u0E28\u0E01\u0E4C\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E25\u0E1A\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19","\u25A3",15),pt(11,"rubber","Rubber Dash","\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 330 \u0E21. \u0E41\u0E25\u0E49\u0E27\u0E14\u0E35\u0E14\u0E01\u0E25\u0E31\u0E1A \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E2A\u0E2D\u0E07\u0E17\u0E32\u0E07","\u21CB",9),pt(11,"blockdrop","Block Drop","\u0E1A\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E15\u0E15\u0E23\u0E34\u0E2A 6 \u0E0A\u0E34\u0E49\u0E19\u0E15\u0E01\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u25A4",12),pt(11,"overflow","Buffer Overflow","\u0E25\u0E39\u0E01\u0E1A\u0E32\u0E28\u0E01\u0E4C\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E02\u0E22\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19 2 \u0E40\u0E17\u0E48\u0E32\u0E0B\u0E49\u0E33\u0E46","\u25EB",14),pt(11,"aimbot","Aimbot","\u0E25\u0E47\u0E2D\u0E01 14 \u0E40\u0E1B\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E22\u0E34\u0E07\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u2316",12),pt(11,"crash","System Crash","\u0E08\u0E2D\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E1A\u0E01\u0E25\u0E34\u0E15\u0E0A\u0E4C","\u2612",26)]);ts.push([pt(12,"g6","Bubble Stream","\u0E1F\u0E2D\u0E07\u0E19\u0E49\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E44\u0E1B\u0E41\u0E15\u0E01\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25EF",0),pt(12,"tsunami","Tsunami","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E2A\u0E39\u0E07 95 \u0E21. \u0E16\u0E32\u0E42\u0E16\u0E21\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u{1F30A}",14),pt(12,"whirl","Whirlpool","\u0E19\u0E49\u0E33\u0E27\u0E19\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u{1F300}",13),pt(12,"flood","Flood","\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E2A\u0E39\u0E07\u0E02\u0E36\u0E49\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E16\u0E2D\u0E22","\u2248",15),pt(12,"whale","Whale Breach","\u0E27\u0E32\u0E2C\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E17\u0E34\u0E49\u0E07\u0E15\u0E31\u0E27\u0E17\u0E31\u0E1A","\u{1F40B}",17),pt(12,"steam","Steam Burst","\u0E44\u0E2D\u0E19\u0E49\u0E33\u0E23\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E42\u0E14\u0E21\u0E02\u0E22\u0E32\u0E22","\u2668",10),pt(12,"torpedo","Torpedo Run","\u0E15\u0E2D\u0E23\u0E4C\u0E1B\u0E34\u0E42\u0E14 10 \u0E25\u0E39\u0E01\u0E27\u0E34\u0E48\u0E07\u0E15\u0E48\u0E33\u0E15\u0E32\u0E21\u0E1E\u0E37\u0E49\u0E19","\u27A4",10),pt(12,"drill","Torrent Drill","\u0E2A\u0E27\u0E48\u0E32\u0E19\u0E19\u0E49\u0E33\u0E40\u0E08\u0E32\u0E30\u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27","\u27C1",10),pt(12,"slice","Waterjet Slice","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E19\u0E49\u0E33\u0E15\u0E31\u0E14\u0E22\u0E2D\u0E14\u0E15\u0E36\u0E01\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14","\u2312",11),pt(12,"deluge","Deluge","\u0E1D\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E32\u0E15\u0E20\u0E31\u0E22\u0E40\u0E2A\u0E32\u0E19\u0E49\u0E33\u0E16\u0E25\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2614",24)]);ts.push([pt(13,"g7","Scrap Cannon","\u0E14\u0E39\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E15\u0E36\u0E01\u0E22\u0E34\u0E07\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u26D3",0),pt(13,"press","Crusher Press","\u0E41\u0E1C\u0E48\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C 2 \u0E02\u0E49\u0E32\u0E07\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u2590\u258C",12),pt(13,"rail","Railgun","\u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E02\u0E14\u0E25\u0E27\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E34\u0E07\u0E25\u0E33\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E17\u0E30\u0E25\u0E38\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2550",11),pt(13,"carrain","Car Rain","\u0E40\u0E2B\u0E27\u0E35\u0E48\u0E22\u0E07\u0E23\u0E16\u0E17\u0E38\u0E01\u0E04\u0E31\u0E19\u0E43\u0E01\u0E25\u0E49\u0E15\u0E31\u0E27\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F697}",12),pt(13,"polarity","Polarity Flip","\u0E14\u0E39\u0E14\u0E40\u0E02\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E1C\u0E25\u0E31\u0E01\u0E2D\u0E2D\u0E01\u0E2A\u0E38\u0E14\u0E41\u0E23\u0E07","\u21C4",14),pt(13,"anvil","Anvil Rain","\u0E17\u0E31\u0E48\u0E07\u0E40\u0E2B\u0E25\u0E47\u0E01 8 \u0E2D\u0E31\u0E19\u0E15\u0E01\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u2692",11),pt(13,"wreck","Wrecking Ball","\u0E25\u0E39\u0E01\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E42\u0E0B\u0E48\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E2B\u0E27\u0E14\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25CF",13),pt(13,"pylons","Tesla Pylons","\u0E40\u0E2A\u0E32\u0E40\u0E17\u0E2A\u0E25\u0E32 4 \u0E15\u0E49\u0E19\u0E01\u0E31\u0E01\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E01\u0E25\u0E32\u0E07\u0E25\u0E32\u0E19","\u26A1",14),pt(13,"train","Bullet Train","\u0E23\u0E16\u0E44\u0E1F\u0E41\u0E21\u0E48\u0E40\u0E2B\u0E25\u0E47\u0E01 14 \u0E15\u0E39\u0E49\u0E1E\u0E38\u0E48\u0E07\u0E17\u0E30\u0E25\u0E38\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F684}",15),pt(13,"magnetar","Magnetar","\u0E14\u0E32\u0E27\u0E41\u0E21\u0E48\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E01\u0E0B\u0E32\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E34\u0E49\u0E07","\u2739",26)]);ts.push([pt(14,"g8","Bass Cannon","\u0E27\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E1A\u0E2A\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E21\u0E37\u0E2D\u0E44\u0E1B\u0E17\u0E30\u0E25\u0E27\u0E07\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25CE",0),pt(14,"resonance","Resonance Shatter","\u0E2A\u0E31\u0E48\u0E19\u0E1E\u0E49\u0E2D\u0E07\u0E15\u0E36\u0E01\u0E08\u0E19\u0E41\u0E15\u0E01\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u224B",12),pt(14,"mach","Sonic Boom Dash","\u0E1E\u0E38\u0E48\u0E07\u0E17\u0E30\u0E25\u0E38\u0E01\u0E33\u0E41\u0E1E\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","\u27B3",9),pt(14,"speakers","Speaker Wall","\u0E01\u0E33\u0E41\u0E1E\u0E07\u0E25\u0E33\u0E42\u0E1E\u0E07 9 \u0E15\u0E39\u0E49\u0E22\u0E34\u0E07\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u{1F50A}",14),pt(14,"tuning","Tuning Fork","\u0E2A\u0E49\u0E2D\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E2A\u0E31\u0E48\u0E19\u0E2A\u0E30\u0E40\u0E17\u0E37\u0E2D\u0E19","\u03A8",14),pt(14,"bassdrop","Bass Drop","\u0E40\u0E1A\u0E2A\u0E14\u0E23\u0E2D\u0E1B 4 \u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30 \u0E22\u0E34\u0E48\u0E07\u0E41\u0E23\u0E07","\u266C",13),pt(14,"drums","Drum Circle","\u0E01\u0E25\u0E2D\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C 6 \u0E43\u0E1A\u0E23\u0E31\u0E27\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F941}",14),pt(14,"glassbreak","Glass Break","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E41\u0E2B\u0E25\u0E21\u0E17\u0E33\u0E25\u0E32\u0E22\u0E15\u0E36\u0E01\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2727",11),pt(14,"sonar","Sonar Ping","\u0E42\u0E0B\u0E19\u0E32\u0E23\u0E4C\u0E15\u0E34\u0E14\u0E40\u0E1B\u0E49\u0E32\u0E15\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E25\u0E30\u0E2B\u0E25\u0E31\u0E07","\u25C9",13),pt(14,"symphony","Symphony of Ruin","\u0E0B\u0E34\u0E21\u0E42\u0E1F\u0E19\u0E35 4 \u0E17\u0E48\u0E2D\u0E19 \u0E08\u0E1A\u0E14\u0E49\u0E27\u0E22\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E21\u0E2B\u0E36\u0E21\u0E32","\u266A",28)]);ts.forEach((s,t)=>{On[t].powers=s.map(e=>e.p),Eu[t]=[null,...s.slice(1).map(e=>e.c)]});On[7].powers[0].hold=!0;On[8].powers[0].hold=!0;On[9].powers[0].hold=!0;for(let s=10;s<=14;s++)On[s].powers[0].hold=!0;On[7].powers[0].icon="\u2668";var ep={7:Ji.g1,8:Ji.g2,9:Ji.g3,10:Ji.g4,11:Ji.g5,12:Ji.g6,13:Ji.g7,14:Ji.g8};oi=On[Un].powers;yu();Ki(0);addEventListener("keydown",s=>{tn[s.code]=!0,s.code>="Digit1"&&s.code<="Digit9"&&Ki(+s.code.slice(5)-1),s.code==="Digit0"&&Ki(9),s.code==="KeyF"&&(Xs=Xs<1?1:.25,de("slowmo").style.opacity=Xs<1?1:0),s.code==="KeyR"&&location.reload(),s.code==="KeyN"&&bh((_u+1)%3),s.code==="KeyB"&&qs(0),s.code==="KeyV"&&qs(1),s.code==="KeyC"&&qs(2),s.code==="KeyG"&&Ae&&wh(6),s.code==="KeyH"&&Ae&&Sh((Un+1)%On.length),s.code==="KeyQ"&&Ki(($n+oi.length-1)%oi.length),s.code==="KeyE"&&Ki(($n+1)%oi.length),["Space","ControlLeft"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{tn[s.code]=!1});addEventListener("wheel",s=>{gt.dist=mn.clamp(gt.dist+s.deltaY*.02,8,60)});vn.domElement.addEventListener("mousedown",s=>{Ae&&(Ys||vn.domElement.requestPointerLock?.(),s.button===0&&(Ss=!0,$n!==0&&vh($n)),s.button===2&&vh(($n+1)%6===0?0:$n))});addEventListener("mouseup",s=>{s.button===0&&(Ss=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("mousemove",s=>{!Ae||!Ys||(gt.yaw-=s.movementX*.0022,gt.pitch=mn.clamp(gt.pitch-s.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Ys=document.pointerLockElement===vn.domElement,Ae&&(de("pause").style.display=Ys?"none":"flex")});function xp(){if($0(),Sh(np),Ae=!0,oa){Ys=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}de("intro").style.display="none",de("hud").style.display="block",oa||vn.domElement.requestPointerLock?.()}de("startBtn").onclick=xp;de("resume").onclick=()=>vn.domElement.requestPointerLock?.();var En={x:0,y:0,id:null,cx:0,cy:0},xi={id:null,x:0,y:0};{let s=de("joy"),t=de("knob"),e={passive:!1},n=l=>{let c=l.clientX-En.cx,h=l.clientY-En.cy,u=52,g=Math.hypot(c,h);g>u&&(c*=u/g,h*=u/g),En.x=c/u,En.y=h/u,t.style.transform=`translate(${c}px,${h}px)`,tn.ShiftLeft=tn.ShiftLeft&&!1,g>u*1.25&&(tn.ShiftLeft=!0)};s.addEventListener("touchstart",l=>{l.preventDefault();let c=l.changedTouches[0];En.id=c.identifier;let h=s.getBoundingClientRect();En.cx=h.left+h.width/2,En.cy=h.top+h.height/2,n(c)},e),vn.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!Ae)return;let c=l.changedTouches[0];xi.id===null&&(xi.id=c.identifier,xi.x=c.clientX,xi.y=c.clientY)},e),addEventListener("touchmove",l=>{for(let c of l.changedTouches)c.identifier===En.id?(l.preventDefault(),n(c)):c.identifier===xi.id&&(l.preventDefault(),gt.yaw-=(c.clientX-xi.x)*.0055,gt.pitch=mn.clamp(gt.pitch-(c.clientY-xi.y)*.0055,-1.3,1.3),xi.x=c.clientX,xi.y=c.clientY)},e);let o=l=>{for(let c of l.changedTouches)c.identifier===En.id&&(En.id=null,En.x=En.y=0,t.style.transform="",tn.ShiftLeft=!1),c.identifier===xi.id&&(xi.id=null)};addEventListener("touchend",o),addEventListener("touchcancel",o);let r=(l,c,h)=>{let u=de(l);u.addEventListener("touchstart",y=>{y.preventDefault(),u.classList.add("down"),c()},e);let g=y=>{y.preventDefault(),u.classList.remove("down"),h()};u.addEventListener("touchend",g,e),u.addEventListener("touchcancel",g,e)};r("bFire",()=>{Ss=!0,$n!==0&&vh($n)},()=>{Ss=!1}),r("bUp",()=>{tn.Space=!0},()=>{tn.Space=!1}),r("bDown",()=>{tn.KeyC=!0},()=>{tn.KeyC=!1}),r("bHero",()=>{Ae&&Sh((Un+1)%On.length)},()=>{}),r("bBoss",()=>qs(0),()=>{}),r("bBoss2",()=>qs(1),()=>{}),r("bBoss3",()=>qs(2),()=>{}),r("bDum",()=>{Ae&&wh(6)},()=>{}),r("bTime",()=>bh((_u+1)%3),()=>{});let a=!1;r("bSlow",()=>{a=!a,Xs=a?.25:1,de("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Fe=de("mini").getContext("2d");function xE(){Fe.fillStyle="#0d2a40",Fe.fillRect(0,0,180,180);let t=180/1800,e=900,n=i=>(i+e)*t;Fe.fillStyle="#3a3b40";for(let[i,o]of wt.cells)Fe.fillRect(n(i-32),n(o-32),64*t+.6,64*t+.6);Fe.fillStyle="#2d5a28",Fe.fillRect(n(-96),n(-416),192*t,384*t),Fe.fillStyle="#1b4a66";for(let i of wt.ponds)Fe.beginPath(),Fe.ellipse(n(i.x),n(i.z),i.rx*t,i.rz*t,0,0,7),Fe.fill();for(let i of wt.buildings){let o=i.alive/i.count;Fe.fillStyle=o>.95?"#7c8492":o>.5?"#c0603a":o>.05?"#e03a2a":"#2a1c1a",Fe.fillRect(n(i.x0),n(i.z0),Math.max(1.3,i.w*t),Math.max(1.3,i.d*t))}J&&J.alive&&(Fe.fillStyle="#f0f",Fe.beginPath(),Fe.arc(n(J.pos.x),n(J.pos.z),5,0,7),Fe.fill()),Fe.save(),Fe.translate(n(gt.pos.x),n(gt.pos.z)),Fe.rotate(-gt.yaw),Fe.fillStyle="#6ff",Fe.beginPath(),Fe.moveTo(0,-6),Fe.lineTo(4,4),Fe.lineTo(-4,4),Fe.fill(),Fe.restore()}var ME=new Cr,fu=0,pu=60,mu=0;function Mp(){requestAnimationFrame(Mp);let s=ME.getDelta(),t=Math.min(s,.05),e=t*(Ae||window.__demo?Xs:.3);if(rp=14,Ae){let l=new L(-Math.sin(gt.yaw),0,-Math.cos(gt.yaw)),c=new L(Math.cos(gt.yaw),0,-Math.sin(gt.yaw)),h=new L;if(tn.KeyW&&h.add(l),tn.KeyS&&h.sub(l),tn.KeyD&&h.add(c),tn.KeyA&&h.sub(c),h.lengthSq()>0&&h.normalize(),En.id!==null){let _=Math.min(1,Math.hypot(En.x,En.y)),w=l.clone().multiplyScalar(-En.y).addScaledVector(c,En.x);w.lengthSq()>0&&h.copy(w.normalize().multiplyScalar(_))}let u=tn.ShiftLeft||tn.ShiftRight;eu=u?eu+t:0,Go=1+Math.pow(Math.min(1,Math.max(0,eu-1.5)/5),2)*79;let g=u?120*Go:42;h.multiplyScalar(g),tn.Space&&(h.y+=46),(tn.ControlLeft||tn.KeyC)&&(h.y-=46),gt.vel.lerp(h,Math.min(1,t*5));let y=gt.pos.clone();for(let _ of["x","y","z"]){let w=gt.pos.clone();w[_]+=gt.vel[_]*t,Wo>0||Go>4||wt.solidAt(w.x,w.y+2,w.z)===null&&wt.solidAt(w.x,w.y+6,w.z)===null?y[_]=w[_]:gt.vel[_]=0}y.y=Math.max(3,Math.min(Go>4?1500:600,y.y)),y.x=Math.max(-Zi,Math.min(Zi,y.x)),y.z=Math.max(-Zi,Math.min(Zi,y.z)),gt.pos.copy(y)}if($i.update(gt.pos,t),Ae){let l=de("coord");if(l){let c=Math.hypot(gt.pos.x,gt.pos.z)/1e3;l.textContent=`X ${(gt.pos.x/1e3).toFixed(2)} km \xB7 Z ${(gt.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${c.toFixed(1)} km`+(Go>1.5?` \xB7 WARP ${Math.round(120*Go)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(gt.pos.x)>Zi-50||Math.abs(gt.pos.z)>Zi-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(gt.pitch);Pn.set(-Math.sin(gt.yaw)*n,Math.sin(gt.pitch),-Math.cos(gt.yaw)*n);let i=new L(Math.cos(gt.yaw),0,-Math.sin(gt.yaw));Gc.copy(gt.pos).add(new L(0,5.2,0)).addScaledVector(i,2.2);let o=Ae?gt.dist:60,r=Gc.clone().addScaledVector(Pn,-o);if(Ae){let l=Pn.clone().multiplyScalar(-1),c=wt.raycast(Gc,l,o,1.5);c&&!c.ground&&r.copy(Gc).addScaledVector(l,Math.max(3,c.dist-1.5)),r.y=Math.max(1.5,r.y),on.position.copy(r);let h=Y.shake;on.position.x+=(Math.random()-.5)*h,on.position.y+=(Math.random()-.5)*h,on.position.z+=(Math.random()-.5)*h,on.lookAt(on.position.clone().add(Pn))}else{let l=performance.now()*6e-5;r.set(Math.sin(l)*130,70,120+Math.cos(l)*40),on.position.copy(r),on.lookAt(0,30,-20)}if(mu-=t,Ae&&mu<=0){mu=0;let l=wt.raycast(on.position.clone().addScaledVector(Pn,o*.8),Pn,1800,3),c=on.position.clone().addScaledVector(Pn,o*.8),h=J&&J.alive?J.rayHit(c,Pn):null;xn=!1,h!==null&&(!l||h<l.dist)?(me=c.clone().addScaledVector(Pn,h),xu=!0,xn=!0):(xu=!!l,me=l?l.point:on.position.clone().addScaledVector(Pn,500))}if(_h>0&&(_h-=t),Ae){Xo.forEach((c,h)=>{c>0&&(Xo[h]=Math.max(0,c-e))});let l=Ss&&oi[$n].hold&&Ys!==!1;rn.on=l&&Un===0,lp=l&&Un===1,cp=l&&Un===2,hp=l&&Un===3,dp=l&&Un===4,pp=l&&Un===5,mp=l&&Un===6,window.__demo&&window.__demo.beam&&(rn.on=!0),l&&ep[Un]&&ep[Un](e),ia>0&&(ia-=t),Ce.castTarget=ia>0||l?1:0,!l&&ia<=0&&Ce.setCasting(!1),l&&Ce.setCasting(!0,oi[$n].col)}if(Ce.root.position.copy(gt.pos).add(new L(0,-3.2,0)),Ce.update(e||1e-4,gt.yaw+Math.PI,gt.vel,me),Ce.root.updateMatrixWorld(!0),Ae||window.__demo){Wy(e),i_(e),p_(e),g_(e),M_(e),__(e),v_(e),b_(e),w_(e),R_(e),P_(e),D_(e),N_(e),B_(e),F_(e),J_(e),rE(e),K_(e),j_(e),eE(e),sE(e),oE(e),cE(e),dE(e),fE(e),mE(e),Y_(e),o_(e),a_(e),c_(e),d_(e),f_(e),Jy(e),Ky(e),t_(e),n_(e);for(let l=Mh.length-1;l>=0;l--)Mh[l](e)&&Mh.splice(l,1);for(let l=na.length-1;l>=0;l--)if(na[l].t-=e,na[l].t<=0){let c=na.splice(l,1)[0].fn;c()}}for(let l of wt.fountains)if(Math.hypot(l.x-on.position.x,l.z-on.position.z)<350)for(let c=0;c<5;c++)Y.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(Ae){for(let l=vs.length-1;l>=0;l--){let c=vs[l];c.alive?c.update(e):(c.dispose(),vs.splice(l,1))}op(),J||(de("bossbar").style.display="none")}Ae&&!Mu&&Kn<qo&&(Kn=Math.min(qo,Kn+6*t)),wt.update(e),Y.update(e),oi.forEach((l,c)=>{let h=de("slot"+c).firstChild;h.style.height=(l.cd?Xo[c]/l.cd*100:0)+"%"}),pu+=(1/Math.max(s,1e-4)-pu)*.05;let a=wt.stats();de("pct").textContent=(a.pct*100).toFixed(1)+"%",de("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",de("dest").textContent=a.destroyed.toLocaleString(),de("fps").textContent=pu.toFixed(0),de("hpbar").style.width=Kn/qo*100+"%";{let l=de("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}J&&J.alive&&(de("bhp").style.width=J.hp/J.maxHp*100+"%",de("bwarn").textContent=J.warn),fu-=t,fu<=0&&(fu=.4,xE()),gu.position.copy(on.position),gu.frustumCulled=!1,la.render()}Mp();window.__g={far:$i,hold(s){Ss=s},bosses:vs,spawnDummies:wh,dummies:Qi,setHero:Sh,get hero(){return Ce},get shield(){return Mi},summonBoss:qs,get boss(){return J},hurtPlayer:sp,applyTime:bh,P:gt,city:wt,fx:Y,cast:vh,select:Ki,explode:$e,setView(s,t,e){gt.yaw=s,gt.pitch=t,e&&(gt.dist=e)},start:xp,get aim(){return me},demo(s){window.__demo=s||{},Ae=!0,de("intro").style.display="none",de("hud").style.display="block",Ys=!0}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
