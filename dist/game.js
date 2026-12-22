(()=>{var uf=0,sd=1,ff=2;var bo=1,pf=2,yr=3,cs=0,Ke=1,oe=2,Vi=0,Ri=1,ae=2,rd=3,od=4,mf=5;var zs=100,gf=101,xf=102,Mf=103,yf=104,_f=200,vf=201,Ef=202,Sf=203,ad=204,ld=205,bf=206,wf=207,Tf=208,Rf=209,Af=210,Cf=211,Pf=212,If=213,Lf=214,Ba=0,Fa=1,Ha=2,or=3,Oa=4,ka=5,Ga=6,Va=7,wo=0,Df=1,zf=2,Ai=0,To=1,Ro=2,Ao=3,Ns=4,Co=5,Po=6,Io=7;var cd=300,Wi=301,hs=302,Lo=303,Do=304,Cs=1e3,Qn=1001,Wa=1002,Ye=1003,_l=1004;var hd=1005;var Pn=1006,Nf=1007;var Us=1008;var Bn=1009,dd=1010,ud=1011,_r=1012,vl=1013,ui=1014,zn=1015,xn=1016,El=1017,Sl=1018,Bs=1020,fd=35902,pd=35899,md=1021,gd=1022,fi=1023,Ei=1026,Ci=1027,bl=1028,wl=1029,ds=1030,Tl=1031;var Rl=1033,zo=33776,No=33777,Uo=33778,Bo=33779,Al=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,zl=37496,Nl=37488,Ul=37489,Fo=37490,Bl=37491,Fl=37808,Hl=37809,Ol=37810,kl=37811,Gl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,Ql=36492,jl=36494,tc=36495,ec=36283,nc=36284,Ho=36285,ic=36286;var jr=2300,Xa=2301,Na=2302,Jh=2303,$h=2400,Kh=2401,Qh=2402;var Uf=3200;var vr=0,Bf=1,Xi="",Xe="srgb",to="srgb-linear",eo="linear",be="srgb";var Ua=7680;var Ff=519,Hf=512,Of=513,kf=514,xd=515,Gf=516,Vf=517,Md=518,yd=519,Wf=35044,us=35048;var _d="300 es",jn=2e3,ar=2001;function M0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(y0.Float16Array=Float16Array);function _0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xf(){let s=no("canvas");return s.style.display="block",s}var Ru={},lr=null;function vd(...s){let t="THREE."+s.shift();lr?lr("log",t,...s):console.log(t,...s)}function qf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=qf(s);let t="THREE."+s.shift();if(lr)lr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=qf(s);let t="THREE."+s.shift();if(lr)lr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vi(...s){let t=s.join(" ");t in Ru||(Ru[t]=!0,jt(...s))}function Yf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[Ba]:Ba,[Ha]:Ga,[Oa]:Oa,[or]:ka,[Fa]:Fa,[Ga]:Ha,[Va]:Va,[ka]:or},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,Jr=Math.PI/180,cr=180/Math.PI;function Er(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function me(s,t,e){return Math.max(t,Math.min(e,s))}function Ed(s,t){return(s%t+t)%t}function v0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function E0(s,t,e){return s!==t?(e-s)/(t-s):0}function $r(s,t,e){return(1-e)*s+e*t}function S0(s,t,e,n){return $r(s,t,1-Math.exp(-e*n))}function b0(s,t=1){return t-Math.abs(Ed(s,t*2)-t)}function w0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function T0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function R0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function A0(s,t){return s+Math.random()*(t-s)}function C0(s){return s*(.5-Math.random())}function P0(s){s!==void 0&&(Au=s);let t=Au+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I0(s){return s*Jr}function L0(s){return s*cr}function D0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function z0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Oo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function N0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function $f(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var mn={DEG2RAD:Jr,RAD2DEG:cr,generateUUID:Er,clamp:me,euclideanModulo:Ed,mapLinear:v0,inverseLerp:E0,lerp:$r,damp:S0,pingpong:b0,smoothstep:w0,smootherstep:T0,randInt:R0,randFloat:A0,randFloatSpread:C0,seededRandom:P0,degToRad:I0,radToDeg:L0,isPowerOfTwo:D0,ceilPowerOfTwo:z0,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:N0,normalize:$f,denormalize:Jf},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],M=r[o+3];if(d!==M||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*M;g<0&&(u=-u,f=-f,p=-p,M=-M,g=-g);let m=1-a;if(g<.9995){let b=Math.acos(g),R=Math.sin(b);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+M*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+M*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new A,Cu=new ln,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],M=i[0],g=i[3],m=i[6],b=i[1],R=i[4],I=i[7],B=i[2],P=i[5],v=i[8];return r[0]=o*M+a*b+l*B,r[3]=o*g+a*R+l*P,r[6]=o*m+a*I+l*v,r[1]=c*M+h*b+d*B,r[4]=c*g+h*R+d*P,r[7]=c*m+h*I+d*v,r[2]=u*M+f*b+p*B,r[5]=u*g+f*R+p*P,r[8]=u*m+f*I+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=d*M,t[1]=(i*c-h*n)*M,t[2]=(a*n-i*o)*M,t[3]=u*M,t[4]=(h*e-i*l)*M,t[5]=(i*r-a*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new le,Pu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U0(){let s={enabled:!0,workingColorSpace:to,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[to]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var ye=U0();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=no("canvas")),Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wh(i[o].image)):r.push(wh(i[o]))}else r=wh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var F0=0,Th=new A,In=class s extends Si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Qn,i=Qn,r=Pn,o=Us,a=fi,l=Bn,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Er(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=cd;In.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,I=(f+1)/2,B=(m+1)/2,P=(h+u)/4,v=(d+M)/4,y=(p+g)/4;return R>I&&R>B?R<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(R),i=P/n,r=v/n):I>B?I<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(I),n=P/i,r=y/i):B<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(B),n=v/r,i=y/r),this.set(n,i,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,M,g)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,M=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-M*c,e[9]=-a*l,e[2]=M-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u+M*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=M+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,M=c*d;e[0]=u-M*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,M=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=M-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-M*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H0,t,O0)}lookAt(t,e,n){let i=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ji.crossVectors(n,Hn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ji.crossVectors(n,Hn)),ji.normalize(),ra.crossVectors(Hn,ji),i[0]=ji.x,i[4]=ra.x,i[8]=Hn.x,i[1]=ji.y,i[5]=ra.y,i[9]=Hn.y,i[2]=ji.z,i[6]=ra.z,i[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],M=n[6],g=n[10],m=n[14],b=n[3],R=n[7],I=n[11],B=n[15],P=i[0],v=i[4],y=i[8],F=i[12],z=i[1],N=i[5],V=i[9],q=i[13],O=i[2],Q=i[6],nt=i[10],Z=i[14],lt=i[3],rt=i[7],ot=i[11],it=i[15];return r[0]=o*P+a*z+l*O+c*lt,r[4]=o*v+a*N+l*Q+c*rt,r[8]=o*y+a*V+l*nt+c*ot,r[12]=o*F+a*q+l*Z+c*it,r[1]=h*P+d*z+u*O+f*lt,r[5]=h*v+d*N+u*Q+f*rt,r[9]=h*y+d*V+u*nt+f*ot,r[13]=h*F+d*q+u*Z+f*it,r[2]=p*P+M*z+g*O+m*lt,r[6]=p*v+M*N+g*Q+m*rt,r[10]=p*y+M*V+g*nt+m*ot,r[14]=p*F+M*q+g*Z+m*it,r[3]=b*P+R*z+I*O+B*lt,r[7]=b*v+R*N+I*Q+B*rt,r[11]=b*y+R*V+I*nt+B*ot,r[15]=b*F+R*q+I*Z+B*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],M=t[7],g=t[11],m=t[15],b=l*f-c*u,R=a*f-c*d,I=a*u-l*d,B=o*f-c*h,P=o*u-l*h,v=o*d-a*h;return e*(M*b-g*R+m*I)-n*(p*b-g*B+m*P)+i*(p*R-M*B+m*v)-r*(p*I-M*P+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],M=t[13],g=t[14],m=t[15],b=e*a-n*o,R=e*l-i*o,I=e*c-r*o,B=n*l-i*a,P=n*c-r*a,v=i*c-r*l,y=h*M-d*p,F=h*g-u*p,z=h*m-f*p,N=d*g-u*M,V=d*m-f*M,q=u*m-f*g,O=b*q-R*V+I*N+B*z-P*F+v*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/O;return t[0]=(a*q-l*V+c*N)*Q,t[1]=(i*V-n*q-r*N)*Q,t[2]=(M*v-g*P+m*B)*Q,t[3]=(u*P-d*v-f*B)*Q,t[4]=(l*z-o*q-c*F)*Q,t[5]=(e*q-i*z+r*F)*Q,t[6]=(g*I-p*v-m*R)*Q,t[7]=(h*v-u*I+f*R)*Q,t[8]=(o*V-a*z+c*y)*Q,t[9]=(n*z-e*V-r*y)*Q,t[10]=(p*P-M*I+m*b)*Q,t[11]=(d*I-h*P-f*b)*Q,t[12]=(a*F-o*N-l*y)*Q,t[13]=(e*N-n*F+i*y)*Q,t[14]=(M*R-p*B-g*b)*Q,t[15]=(h*B-d*R+u*b)*Q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,M=o*h,g=o*d,m=a*d,b=l*c,R=l*h,I=l*d,B=n.x,P=n.y,v=n.z;return i[0]=(1-(M+m))*B,i[1]=(f+I)*B,i[2]=(p-R)*B,i[3]=0,i[4]=(f-I)*P,i[5]=(1-(u+m))*P,i[6]=(g+b)*P,i[7]=0,i[8]=(p+R)*v,i[9]=(g-b)*v,i[10]=(1-(u+M))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qs.set(i[0],i[1],i[2]).length(),a=qs.set(i[4],i[5],i[6]).length(),l=qs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ai.copy(this);let c=1/o,h=1/a,d=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,e.setFromRotationMatrix(ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,M;if(l)p=r/(o-r),M=o*r/(o-r);else if(a===jn)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ar)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,M;if(l)p=1/(o-r),M=o/(o-r);else if(a===jn)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===ar)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new A,ai=new Ee,H0=new A(0,0,0),O0=new A(1,1,1),ji=new A,ra=new A,Hn=new A,Lu=new Ee,Du=new ln,Ln=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k0=0,zu=new A,Ys=new ln,zi=new Ee,oa=new A,Gr=new A,G0=new A,V0=new ln,Nu=new A(1,0,0),Uu=new A(0,1,0),Bu=new A(0,0,1),Fu={type:"added"},W0={type:"removed"},Zs={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ah=!0,Ch=!0,pn=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Ln,n=new ln,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new le}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Ah,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Gr,oa,this.up):zi.lookAt(oa,Gr,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(zi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,G0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,V0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=t}};pn.DEFAULT_UP=new A(0,1,0);var $t=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Ph(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=Ed(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return ye.colorSpaceToWorking(this,i),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ye.workingToColorSpace(Sn.copy(this),t),Math.round(me(Sn.r*255,0,255))*65536+Math.round(me(Sn.g*255,0,255))*256+Math.round(me(Sn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Xe){ye.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(bs),li.s===0&&(li.h=bs.h),bs.s===0&&(bs.h=li.h);let n=$r(li.h,bs.h,e),i=$r(li.s,bs.s,e),r=$r(li.l,bs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new pt;pt.NAMES=Kf;var ro=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new A,Ni=new A,Ih=new A,Ui=new A,Js=new A,$s=new A,Hu=new A,Lh=new A,Dh=new A,zh=new A,Nh=new Ne,Uh=new Ne,Bh=new Ne,oo=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ci.subVectors(t,e),i.cross(ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ci.subVectors(i,e),Ni.subVectors(n,e),Ih.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Ni),l=ci.dot(Ih),c=Ni.dot(Ni),h=Ni.dot(Ih),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Nh.setScalar(0),Uh.setScalar(0),Bh.setScalar(0),Nh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Bh,r.z),o}static isFrontFacing(t,e,n,i){return ci.subVectors(n,e),Ni.subVectors(t,e),ci.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ci.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Js.subVectors(i,n),$s.subVectors(r,n),Lh.subVectors(t,n);let l=Js.dot(Lh),c=$s.dot(Lh);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,i);let h=Js.dot(Dh),d=$s.dot(Dh);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Js,o);zh.subVectors(t,r);let f=Js.dot(zh),p=$s.dot(zh);if(p>=0&&f<=p)return e.copy(r);let M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector($s,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Hu.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Hu,a);let m=1/(g+M+u);return o=M*m,a=u*m,e.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),la.subVectors(this.max,Vr),Ks.subVectors(t.a,Vr),Qs.subVectors(t.b,Vr),js.subVectors(t.c,Vr),!Fh(q0,Ks,Qs,js,la)))return!1;ts.subVectors(Qs,Ks),es.subVectors(js,Qs),ws.subVectors(Ks,js);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-ws.z,ws.y,ts.z,0,-ts.x,es.z,0,-es.x,ws.z,0,-ws.x,-ts.y,ts.x,0,-es.y,es.x,0,-ws.y,ws.x,0];return Fh(e,Ks,Qs,js,la)?(ca.crossVectors(ts,es),e=[ca.x,ca.y,ca.z],Fh(e,Ks,Qs,js,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new A,new A,new A,new A,new A,new A,new A,new A],hi=new A,aa=new bi,Ks=new A,Qs=new A,js=new A,ts=new A,es=new A,ws=new A,Vr=new A,la=new A,ca=new A,Ts=new A,q0=[1,0,0,0,1,0,0,0,1];function Fh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);let a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new A,ha=new bt,Y0=0,qe=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Sd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var ur=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Z0=new bi,Wr=new A,Hh=new A,wi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Z0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Hh)),this.expandByPoint(Wr.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},J0=0,Kn=new Ee,Oh=new pn,tr=new A,On=new bi,Xr=new bi,yi=new A,da=new A,ua=new A,we=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?fr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,On.min),ua.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(On.min,Xr.min),ua.addVectors(On.max,Xr.max),On.expandByPoint(da),On.expandByPoint(ua)):(On.expandByPoint(Xr.min),On.expandByPoint(Xr.max))}On.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)yi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yi.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),yi.add(tr)),i=Math.max(i,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new A,l[F]=new A;let h=new A,d=new A,u=new A,f=new bt,p=new bt,M=new bt,g=new A,m=new A;function b(F,z,N){c[F]=c[z]=c[N]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,z),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,z),M.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),M.sub(f);let V=1/(p.x*M.y-M.x*p.y);isFinite(V)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-p.y).multiplyScalar(V),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-M.x).multiplyScalar(V),a[F].add(g),a[z].add(g),a[N].add(g),l[F].add(m),l[z].add(m),l[N].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let F=0,z=R.length;F<z;++F){let N=R[F],V=N.start,q=N.count;for(let O=V,Q=Math.min(t.count,V+q);O<Q;O+=3)b(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let I=new A,B=new A,P=new A,v=new A;function y(F){P.fromBufferAttribute(i,F),v.copy(P);let z=a[F];I.copy(z),I.sub(P.multiplyScalar(P.dot(z))).normalize(),I.lengthSq()===0&&(Math.abs(v.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(v,I).normalize()),B.crossVectors(v,z);let V=B.dot(l[F])<0?-1:1;o.setXYZW(F,I.x,I.y,I.z,V)}for(let F=0,z=n.count;F<z;++F)c[F]&&y(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new qe(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new A,$0=new A,K0=new le,di=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kh.subVectors(n,e).cross($0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(kh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K0.getNormalMatrix(t),i=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q0=0,ti=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Ri,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=ld,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new A,Gh=new A,fa=new A,pa=new A,pr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gh.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let M=1/h;d*=M,u*=M,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Gh).addScaledVector(fa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,M=e.y-o.y,g=e.z-o.z,m=n.x-o.x,b=n.y-o.y,R=n.z-o.z,I=Math.abs(l),B=Math.abs(c),P=Math.abs(h),v,y,F,z,N,V,q,O,Q,nt,Z,lt;if(I>=B&&I>=P?(F=l,V=d,Q=p,lt=m,l>=0?(v=c,y=h,z=u,N=f,q=M,O=g,nt=b,Z=R):(v=h,y=c,z=f,N=u,q=g,O=M,nt=R,Z=b)):B>=P?(F=c,V=u,Q=M,lt=b,c>=0?(v=h,y=l,z=f,N=d,q=g,O=p,nt=R,Z=m):(v=l,y=h,z=d,N=f,q=p,O=g,nt=m,Z=R)):(F=h,V=f,Q=g,lt=R,h>=0?(v=l,y=c,z=d,N=u,q=p,O=M,nt=m,Z=b):(v=c,y=l,z=u,N=d,q=M,O=p,nt=b,Z=m)),F===0)return null;let rt=v/F,ot=y/F,it=1/F,Ot=z-rt*V,Qt=N-ot*V,ht=q-rt*Q,St=O-ot*Q,Gt=nt-rt*lt,x=Z-ot*lt,T=Gt*St-x*ht,w=Ot*x-Qt*Gt,C=ht*Qt-St*Ot;if(i){if(T<0||w<0||C<0)return null}else if((T<0||w<0||C<0)&&(T>0||w>0||C>0))return null;let E=T+w+C;if(E===0)return null;let _=it*(T*V+w*Q+C*lt);return(E>0?_<0:_>0)?null:this.at(_/E,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ou=new Ee,Rs=new pr,ma=new wi,ku=new A,ga=new A,xa=new A,Ma=new A,Gu=new A,Vu=new A,Wu=new A,ya=new bt,_a=new bt,va=new bt,Vh=new Ne,Ea=new Ne,Xu=new A,Sa=new A,Y=class extends pn{constructor(t=new we,e=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ea.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Vh.fromBufferAttribute(o[c],e),a?Ea.addScaledVector(Vh,d):Ea.addScaledVector(Vh.sub(n),d))}n.add(Ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(ma.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(ma,ku)===null||Rs.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let I=b,B=R;I<B;I+=3){let P=a.getX(I),v=a.getX(I+1),y=a.getX(I+2);i=ba(this,m,t,n,c,h,d,P,v,y),i&&(i.faceIndex=Math.floor(I/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let b=a.getX(g),R=a.getX(g+1),I=a.getX(g+2);i=ba(this,o,t,n,c,h,d,b,R,I),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,M=u.length;p<M;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let I=b,B=R;I<B;I+=3){let P=I,v=I+1,y=I+2;i=ba(this,m,t,n,c,h,d,P,v,y),i&&(i.faceIndex=Math.floor(I/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let b=g,R=g+1,I=g+2;i=ba(this,o,t,n,c,h,d,b,R,I),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function j0(s,t,e,n,i,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===cs,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:s}}function ba(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ga),s.getVertexAttribute("position",l,xa),s.getVertexAttribute("position",c,Ma);let h=j0(s,t,e,n,ga,xa,Ma,Xu);if(h){let d=new A;oo.getBarycoord(Xu,ga,xa,Ma,d),i&&(s.getVertexAttribute("uv",a,ya),s.getVertexAttribute("uv",l,_a),s.getVertexAttribute("uv",c,va),h.uv=new bt().addScaledVector(ya,d.x).addScaledVector(_a,d.y).addScaledVector(va,d.z)),r&&(s.getVertexAttribute("uv1",a,ya),s.getVertexAttribute("uv1",l,_a),s.getVertexAttribute("uv1",c,va),h.uv1=new bt().addScaledVector(ya,d.x).addScaledVector(_a,d.y).addScaledVector(va,d.z)),o&&(s.getVertexAttribute("normal",a,Gu),s.getVertexAttribute("normal",l,Vu),s.getVertexAttribute("normal",c,Wu),h.normal=new A().addScaledVector(Gu,d.x).addScaledVector(Vu,d.y).addScaledVector(Wu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new A,materialIndex:0};oo.getNormal(ga,xa,Ma,u.normal),h.face=u,h.barycoord=d}return h}var ao=class extends In{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ye,h=Ye,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new Ee,qu=new Ee,wa=[],Yu=new bi,tm=new Ee,qr=new Y,Yr=new wi,Dn=class extends Y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Yu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Yr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,er),qu.multiplyMatrices(n,er),qr.matrixWorld=qu,qr.raycast(t,wa);for(let o=0,a=wa.length;o<a;o++){let l=wa[o];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(i*this.count),i,this.count,bl,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new wi,em=new bt(.5,.5),Ta=new A,is=class{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,o=new di){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],M=r[9],g=r[10],m=r[11],b=r[12],R=r[13],I=r[14],B=r[15];if(i[0].setComponents(c-o,f-h,m-p,B-b).normalize(),i[1].setComponents(c+o,f+h,m+p,B+b).normalize(),i[2].setComponents(c+a,f+d,m+M,B+R).normalize(),i[3].setComponents(c-a,f-d,m-M,B-R).normalize(),n)i[4].setComponents(l,u,g,I).normalize(),i[5].setComponents(c-l,f-u,m-g,B-I).normalize();else if(i[4].setComponents(c-l,f-u,m-g,B-I).normalize(),e===jn)i[5].setComponents(c+l,f+u,m+g,B+I).normalize();else if(e===ar)i[5].setComponents(l,u,g,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=em.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ta.x=i.normal.x>0?t.max.x:t.min.x,Ta.y=i.normal.y>0?t.max.y:t.min.y,Ta.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new Ee,Ja=class s{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new is),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ti=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new A,Ka=new A,Ju=new Ee,Zr=new pr,Ra=new wi,Wh=new A,$u=new A,ss=class extends pn{constructor(t=new we,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$a.fromBufferAttribute(e,i-1),Ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$a.distanceTo(Ka);t.setAttribute("lineDistance",new ee(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(i),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;Ju.copy(i).invert(),Zr.copy(t.ray).applyMatrix4(Ju);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=f,g=p-1;M<g;M+=c){let m=h.getX(M),b=h.getX(M+1),R=Aa(this,t,Zr,l,m,b,M);R&&e.push(R)}if(this.isLineLoop){let M=h.getX(p-1),g=h.getX(f),m=Aa(this,t,Zr,l,M,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let M=f,g=p-1;M<g;M+=c){let m=Aa(this,t,Zr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=Aa(this,t,Zr,l,p-1,f,p-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if($a.fromBufferAttribute(a,i),Ka.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Ka,Wh,$u)>n)return;Wh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Wh);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ku=new A,Qu=new A,lo=class extends ss{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ku.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ku.distanceTo(Qu);t.setAttribute("lineDistance",new ee(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qa=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new Ee,jh=new pr,Ca=new wi,Pa=new A,mr=class extends pn{constructor(t=new we,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;ju.copy(i).invert(),jh.copy(t.ray).applyMatrix4(ju);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,M=f;p<M;p++){let g=c.getX(p);Pa.fromBufferAttribute(d,g),tf(Pa,g,l,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,M=f;p<M;p++)Pa.fromBufferAttribute(d,p),tf(Pa,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(s,t,e,n,i,r,o){let a=jh.distanceSqToPoint(s);if(a<e){let l=new A;jh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends In{constructor(t=[],e=Wi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kn=class extends In{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends In{constructor(t,e,n=ui,i,r,o,a=Ye,l=Ye,c,h=Ei,d=1){if(h!==Ei&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends ki{constructor(t,e=ui,n=Wi,i,r,o=Ye,a=Ye,l,c=Ei){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wt=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(M,g,m,b,R,I,B,P,v,y,F){let z=I/v,N=B/y,V=I/2,q=B/2,O=P/2,Q=v+1,nt=y+1,Z=0,lt=0,rt=new A;for(let ot=0;ot<nt;ot++){let it=ot*N-q;for(let Ot=0;Ot<Q;Ot++){let Qt=Ot*z-V;rt[M]=Qt*b,rt[g]=it*R,rt[m]=O,c.push(rt.x,rt.y,rt.z),rt[M]=0,rt[g]=0,rt[m]=P>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Ot/v),d.push(1-ot/y),Z+=1}}for(let ot=0;ot<y;ot++)for(let it=0;it<v;it++){let Ot=u+it+Q*ot,Qt=u+it+Q*(ot+1),ht=u+(it+1)+Q*(ot+1),St=u+(it+1)+Q*ot;l.push(Ot,Qt,St),l.push(Qt,ht,St),lt+=6}a.addGroup(f,lt,F),f+=lt,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Is=class s extends we{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,M=i+1,g=new A,m=new A;for(let b=0;b<=p;b++){let R=0,I=0,B=0,P=0;if(b<=n){let F=b/n,z=F*Math.PI/2;I=-h-t*Math.cos(z),B=t*Math.sin(z),P=-t*Math.cos(z),R=F*d}else if(b<=n+r){let F=(b-n)/r;I=-h+F*e,B=t,P=0,R=d+F*u}else{let F=(b-n-r)/n,z=F*Math.PI/2;I=h+t*Math.sin(z),B=t*Math.cos(z),P=t*Math.sin(z),R=d+u+F*d}let v=Math.max(0,Math.min(1,R/f)),y=0;b===0?y=-.5/i:b===p&&(y=.5/i);for(let F=0;F<=i;F++){let z=F/i,N=z*Math.PI*2,V=Math.sin(N),q=Math.cos(N);m.x=-B*q,m.y=I,m.z=B*V,a.push(m.x,m.y,m.z),g.set(-B*q,P,B*V),g.normalize(),l.push(g.x,g.y,g.z),c.push(z+y,v)}if(b>0){let F=(b-1)*M;for(let z=0;z<i;z++){let N=F+z,V=F+z+1,q=b*M+z,O=b*M+z+1;o.push(N,V,q),o.push(V,O,q)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$e=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},he=class s extends we{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,M=[],g=n/2,m=0;b(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function b(){let I=new A,B=new A,P=0,v=(e-t)/n;for(let y=0;y<=r;y++){let F=[],z=y/r,N=z*(e-t)+t;for(let V=0;V<=i;V++){let q=V/i,O=q*l+a,Q=Math.sin(O),nt=Math.cos(O);B.x=N*Q,B.y=-z*n+g,B.z=N*nt,d.push(B.x,B.y,B.z),I.set(Q,v,nt).normalize(),u.push(I.x,I.y,I.z),f.push(q,1-z),F.push(p++)}M.push(F)}for(let y=0;y<i;y++)for(let F=0;F<r;F++){let z=M[F][y],N=M[F+1][y],V=M[F+1][y+1],q=M[F][y+1];(t>0||F!==0)&&(h.push(z,N,q),P+=3),(e>0||F!==r-1)&&(h.push(N,V,q),P+=3)}c.addGroup(m,P,0),m+=P}function R(I){let B=p,P=new bt,v=new A,y=0,F=I===!0?t:e,z=I===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,g*z,0),u.push(0,z,0),f.push(.5,.5),p++;let N=p;for(let V=0;V<=i;V++){let O=V/i*l+a,Q=Math.cos(O),nt=Math.sin(O);v.x=F*nt,v.y=g*z,v.z=F*Q,d.push(v.x,v.y,v.z),u.push(0,z,0),P.x=Q*.5+.5,P.y=nt*.5*z+.5,f.push(P.x,P.y),p++}for(let V=0;V<i;V++){let q=B+V,O=N+V;I===!0?h.push(O,O+1,q):h.push(O+1,O,q),y+=3}c.addGroup(m,y,I===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_e=class s extends he{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class s extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let R=new A,I=new A,B=new A;for(let P=0;P<e.length;P+=3)f(e[P+0],R),f(e[P+1],I),f(e[P+2],B),l(R,I,B,b)}function l(b,R,I,B){let P=B+1,v=[];for(let y=0;y<=P;y++){v[y]=[];let F=b.clone().lerp(I,y/P),z=R.clone().lerp(I,y/P),N=P-y;for(let V=0;V<=N;V++)V===0&&y===P?v[y][V]=F:v[y][V]=F.clone().lerp(z,V/N)}for(let y=0;y<P;y++)for(let F=0;F<2*(P-y)-1;F++){let z=Math.floor(F/2);F%2===0?(u(v[y][z+1]),u(v[y+1][z]),u(v[y][z])):(u(v[y][z+1]),u(v[y+1][z+1]),u(v[y+1][z]))}}function c(b){let R=new A;for(let I=0;I<r.length;I+=3)R.x=r[I+0],R.y=r[I+1],R.z=r[I+2],R.normalize().multiplyScalar(b),r[I+0]=R.x,r[I+1]=R.y,r[I+2]=R.z}function h(){let b=new A;for(let R=0;R<r.length;R+=3){b.x=r[R+0],b.y=r[R+1],b.z=r[R+2];let I=g(b)/2/Math.PI+.5,B=m(b)/Math.PI+.5;o.push(I,1-B)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let R=o[b+0],I=o[b+2],B=o[b+4],P=Math.max(R,I,B),v=Math.min(R,I,B);P>.9&&v<.1&&(R<.2&&(o[b+0]+=1),I<.2&&(o[b+2]+=1),B<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,R){let I=b*3;R.x=t[I+0],R.y=t[I+1],R.z=t[I+2]}function p(){let b=new A,R=new A,I=new A,B=new A,P=new bt,v=new bt,y=new bt;for(let F=0,z=0;F<r.length;F+=9,z+=6){b.set(r[F+0],r[F+1],r[F+2]),R.set(r[F+3],r[F+4],r[F+5]),I.set(r[F+6],r[F+7],r[F+8]),P.set(o[z+0],o[z+1]),v.set(o[z+2],o[z+3]),y.set(o[z+4],o[z+5]),B.copy(b).add(R).add(I).divideScalar(3);let N=g(B);M(P,z+0,b,N),M(v,z+2,R,N),M(y,z+4,I,N)}}function M(b,R,I,B){B<0&&b.x===1&&(o[R]=b.x-1),I.x===0&&I.z===0&&(o[R]=B/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new bt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fo=class extends ei{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends fo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ef=new A,nf=new A,Xh=new bd,qh=new bd,Yh=new bd,Gi=class extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(nf.subVectors(i[0],i[1]).add(i[0]),c=nf);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ef.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),p<1e-4&&(p=M),g<1e-4&&(g=M),Xh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,M,g),qh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,M,g),Yh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,M,g)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),qh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Xh.calc(l),qh.calc(l),Yh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function nm(s,t){let e=1-s;return e*e*t}function im(s,t){return 2*(1-s)*s*t}function sm(s,t){return s*s*t}function Kr(s,t,e,n){return nm(s,t)+im(s,e)+sm(s,n)}function rm(s,t){let e=1-s;return e*e*e*t}function om(s,t){let e=1-s;return 3*e*e*s*t}function am(s,t){return 3*(1-s)*s*s*t}function lm(s,t){return s*s*s*t}function Qr(s,t,e,n,i){return rm(s,t)+om(s,e)+am(s,n)+lm(s,i)}var el=class extends ei{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends ei{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y),Qr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends ei{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ei{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends ei{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends ei{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,i.x,r.x,o.x),Kr(t,i.y,r.y,o.y),Kr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(sf(a,l.x,c.x,h.x,d.x),sf(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new bt().fromArray(i))}return this}},cm=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Gi,CubicBezierCurve:el,CubicBezierCurve3:nl,EllipseCurve:fo,LineCurve:il,LineCurve3:sl,QuadraticBezierCurve:rl,QuadraticBezierCurve3:po,SplineCurve:ol});var wn=class s extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},mo=class s extends we{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=me(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new A,u=new bt,f=new A,p=new A,M=new A,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(p)}for(let b=0;b<=e;b++){let R=n+b*h*i,I=Math.sin(R),B=Math.cos(R);for(let P=0;P<=t.length-1;P++){d.x=t[P].x*I,d.y=t[P].y,d.z=t[P].x*B,o.push(d.x,d.y,d.z),u.x=b/e,u.y=P/(t.length-1),a.push(u.x,u.y);let v=l[3*P+0]*I,y=l[3*P+1],F=l[3*P+0]*B;c.push(v,y,F)}}for(let b=0;b<e;b++)for(let R=0;R<t.length-1;R++){let I=R+b*t.length,B=I,P=I+t.length,v=I+t.length+1,y=I+1;r.push(B,P,y),r.push(v,y,P)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],M=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let R=0;R<c;R++){let I=R*d-r;p.push(I,-b,0),M.push(0,0,1),g.push(R/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let R=b+c*m,I=b+c*(m+1),B=b+1+c*(m+1),P=b+1+c*m;f.push(R,I,P),f.push(I,B,P)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(M,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},en=class s extends we{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new A,p=new bt;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let M=0;M<i;M++){let g=M*(n+1);for(let m=0;m<n;m++){let b=m+g,R=b,I=b+n+1,B=b+n+2,P=b+1;a.push(R,I,P),a.push(I,B,P)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qt=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new A,u=new A,f=[],p=[],M=[],g=[];for(let m=0;m<=n;m++){let b=[],R=m/n,I=o+R*a,B=t*Math.cos(I),P=Math.sqrt(t*t-B*B),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let F=y/e,z=i+F*r;d.x=-P*Math.cos(z),d.y=B,d.z=P*Math.sin(z),p.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(F+v,1-R),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let R=h[m][b+1],I=h[m][b],B=h[m+1][b],P=h[m+1][b+1];(m!==0||o>0)&&f.push(R,I,P),(m!==n-1||l<Math.PI)&&f.push(I,B,P)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(M,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ue=class s extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new A,f=new A,p=new A;for(let M=0;M<=n;M++){let g=o+M/n*a;for(let m=0;m<=i;m++){let b=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=i;g++){let m=(i+1)*M+g-1,b=(i+1)*(M-1)+g-1,R=(i+1)*(M-1)+g,I=(i+1)*M+g;l.push(m,b,I),l.push(b,R,I)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rs=class s extends we{constructor(t=new po(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new bt,h=new A,d=[],u=[],f=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function M(){for(let R=0;R<e;R++)g(R);g(r===!1?e:0),b(),m()}function g(R){h=t.getPointAt(R/e,h);let I=o.normals[R],B=o.binormals[R];for(let P=0;P<=i;P++){let v=P/i*Math.PI*2,y=Math.sin(v),F=-Math.cos(v);l.x=F*I.x+y*B.x,l.y=F*I.y+y*B.y,l.z=F*I.z+y*B.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=e;R++)for(let I=1;I<=i;I++){let B=(i+1)*(R-1)+(I-1),P=(i+1)*R+(I-1),v=(i+1)*R+I,y=(i+1)*(R-1)+I;p.push(B,P,y),p.push(P,v,y)}}function b(){for(let R=0;R<=e;R++)for(let I=0;I<=i;I++)c.x=R/e,c.y=I/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(rf(i))i.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(rf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Tn(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function rf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var qi={clone:Fs,merge:Tn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gr=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ls=class extends ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var go=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},al=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-n;break;case Qh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,l=2*n-e;break;case Qh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),M=p*p,g=M*p,m=-u*g+2*u*M-u*p,b=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*p+1,R=(-1-f)*g+(1.5+f)*M+.5*p,I=f*g-f*M;for(let B=0;B!==a;++B)r[B]=m*o[h+B]+b*o[c+B]+R*o[l+B]+I*o[d+B];return r}},hl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},dl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends os{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),M=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let M=o[c+p],g=o[l+p],m=f*u+p*2,b=d[m],R=d[m+1],I=t*u+p*2,B=h[I],P=h[I+1],v=pm(n,e,b,B,i);r[p]=Qf(v,M,R,P,g)}return r}};function Qf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function fm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function pm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Qf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=fm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ia(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ia(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ia(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&_0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let M=e[d+p];if(M!==e[u+p]||M!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function of(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function af(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Xa;var as=class extends Gn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="color";var pl=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="number";var ml=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Gn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=jr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new xl,Ml=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mo=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new Ee,lf=new A,cf=new A,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},La=new A,Da=new ln,_i=new A,_o=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Da,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(La,Da,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,_i.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ns=new A,hf=new bt,df=new bt,bn=class extends _o{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,hf,df),e.subVectors(df,hf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var td=class extends yo{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Vn=class extends xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ds=class extends _o{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ed=class extends yo{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ir=-90,sr=1,Mr=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn(ir,sr,t,e);i.layers=this.layers,this.add(i);let r=new bn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new bn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new bn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new bn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new bn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Eo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=mm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mm(){this._document.hidden===!1&&this.reset()}var Td="\\[\\]\\.:\\/",gm=new RegExp("["+Td+"]","g"),Rd="[^"+Td+"]",xm="[^"+Td.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Rd),ym=/(WCOD+)?/.source.replace("WCOD",xm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),Em=new RegExp("^"+Mm+ym+_m+vm+"$"),Sm=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],nd=class{constructor(t,e,n){let i=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(t){let e=Em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(i)||za.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=nd;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var So=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var id=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Ad(s,t,e,n){let i=bm(n);switch(e){case md:return s*t;case bl:return s*t/i.components*i.byteLength;case wl:return s*t/i.components*i.byteLength;case ds:return s*t*2/i.components*i.byteLength;case Tl:return s*t*2/i.components*i.byteLength;case gd:return s*t*3/i.components*i.byteLength;case fi:return s*t*4/i.components*i.byteLength;case Rl:return s*t*4/i.components*i.byteLength;case zo:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Pl:return Math.max(s,8)*Math.max(t,8)/2;case Ll:case Dl:case Nl:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zl:case Fo:case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ql:case jl:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ho:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(s){switch(s){case Bn:case dd:return{byteLength:1,components:1};case _r:case ud:case xn:return{byteLength:2,components:1};case El:case Sl:return{byteLength:2,components:4};case ui:case vl:case zn:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Im(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let M=u[f],g=u[p];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,M=u.length;p<M;p++){let g=u[p];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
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
}`,Vx=`uniform float scale;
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
}`,Xx=`#include <common>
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:zm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Bm,aomap_fragment:Fm,aomap_pars_fragment:Hm,batching_pars_vertex:Om,batching_vertex:km,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:$m,color_fragment:Km,color_pars_fragment:Qm,color_pars_vertex:jm,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:dg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:yg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:vg,lights_pars_begin:Eg,lights_toon_fragment:bg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Bg,map_fragment:Fg,map_pars_fragment:Hg,map_particle_fragment:Og,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:Qg,normal_vertex:jg,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ox,premultiplied_alpha_fragment:ax,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:hx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:xx,skinning_pars_vertex:Mx,skinning_vertex:yx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:Ex,tonemapping_fragment:Sx,tonemapping_pars_fragment:bx,transmission_fragment:wx,transmission_pars_fragment:Tx,uv_pars_fragment:Rx,uv_pars_vertex:Ax,uv_vertex:Cx,worldpos_vertex:Px,background_vert:Ix,background_frag:Lx,backgroundCube_vert:Dx,backgroundCube_frag:zx,cube_vert:Nx,cube_frag:Ux,depth_vert:Bx,depth_frag:Fx,distance_vert:Hx,distance_frag:Ox,equirect_vert:kx,equirect_frag:Gx,linedashed_vert:Vx,linedashed_frag:Wx,meshbasic_vert:Xx,meshbasic_frag:qx,meshlambert_vert:Yx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:$x,meshnormal_vert:Kx,meshnormal_frag:Qx,meshphong_vert:jx,meshphong_frag:t1,meshphysical_vert:e1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:o1,shadow_vert:a1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},Vo=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new co(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Vi});r.uniforms.tEquirect.value=e;let o=new Y(i,r),a=e.minFilter;return e.minFilter===Us&&(e.minFilter=Pn),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Y(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(s,t,e){return new Vo(s,{minFilter:Us,generateMipmaps:t,type:xn,colorSpace:to,depthBuffer:e})}function wr(s,t,e){return new ke({name:s,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Ke,blending:Vi,depthTest:!1,depthWrite:!1})}function tp(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d1=256,np=256,u1=512,Id=class{constructor(t){this._cubeMapGenerator=new oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Oo(6/r),16),d1),a=Math.min(2*o,np),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ac(o,!1,!1),n.texture.minFilter=Pn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Wi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oo(i),np),u1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ii={basic:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Tn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Tn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Tn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new pt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Tn([Bt.points,Bt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Tn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Tn([Bt.common,Bt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Tn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Tn([Bt.sprite,Bt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Tn([Bt.common,Bt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Tn([Bt.lights,Bt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ii.physical={uniforms:Tn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var sc={r:0,b:0,g:0},p1=new Ee,Ep=new le;Ep.set(-1,0,0,0,1,0,0,0,1);function m1(s,t,e,n,i,r){let o=new pt(0),a=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function M(B){let P=B.isScene===!0?B.background:null;if(P&&P.isTexture){let v=P.mapping;(v===Wi||v===hs||v===Lo||v===Do)&&B.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=g(B):P=t.get(P)}return P}function g(B){let P=B.background,v=f.get(B);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(B,v));let y=B.backgroundBlurriness;if(v.texture!==P||v.version!==P.pmremVersion||v.blurriness!==y){let F=P.image;if(!(F&&(P.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Id(s)),v.renderTarget=p.fromTexture(P,y,v.renderTarget),v.texture!==P&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),P.addEventListener("dispose",v.onTextureDispose),v.texture=P),v.version=P.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(B){let P=!1,v=M(B);v===null?R(o,a):v&&v.isColor&&(R(v,1),P=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(B,P){let v=M(P);v&&v.isCubeTexture?(c===void 0&&(c=new Y(new wt(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Fs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(P.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ep),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==be,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Y(new Te(2,2),new ke({name:"BackgroundMaterial",uniforms:Fs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null))}function R(B,P){B.getRGB(sc,wd(s)),e.buffers.color.setClear(sc.r,sc.g,sc.b,P,r)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(B,P=1){o.set(B),a=P,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(B){a=B,R(o,a)},render:m,addToRenderList:b,dispose:I}}function g1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(N,V,q,O,Q){let nt=!1,Z=d(N,O,q,V);r!==Z&&(r=Z,c(r.object)),nt=f(N,O,q,Q),nt&&p(N,O,q,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,I(N,V,q,O),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,V,q,O){let Q=O.wireframe===!0,nt=n[V.id];nt===void 0&&(nt={},n[V.id]=nt);let Z=N.isInstancedMesh===!0?N.id:0,lt=nt[Z];lt===void 0&&(lt={},nt[Z]=lt);let rt=lt[q.id];rt===void 0&&(rt={},lt[q.id]=rt);let ot=rt[Q];return ot===void 0&&(ot=u(l()),rt[Q]=ot),ot}function u(N){let V=[],q=[],O=[];for(let Q=0;Q<e;Q++)V[Q]=0,q[Q]=0,O[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:O,object:N,attributes:{},index:null}}function f(N,V,q,O){let Q=r.attributes,nt=V.attributes,Z=0,lt=q.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let it=Q[rt],Ot=nt[rt];if(Ot===void 0&&(rt==="instanceMatrix"&&N.instanceMatrix&&(Ot=N.instanceMatrix),rt==="instanceColor"&&N.instanceColor&&(Ot=N.instanceColor)),it===void 0||it.attribute!==Ot||Ot&&it.data!==Ot.data)return!0;Z++}return r.attributesNum!==Z||r.index!==O}function p(N,V,q,O){let Q={},nt=V.attributes,Z=0,lt=q.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let it=nt[rt];it===void 0&&(rt==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),rt==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let Ot={};Ot.attribute=it,it&&it.data&&(Ot.data=it.data),Q[rt]=Ot,Z++}r.attributes=Q,r.attributesNum=Z,r.index=O}function M(){let N=r.newAttributes;for(let V=0,q=N.length;V<q;V++)N[V]=0}function g(N){m(N,0)}function m(N,V){let q=r.newAttributes,O=r.enabledAttributes,Q=r.attributeDivisors;q[N]=1,O[N]===0&&(s.enableVertexAttribArray(N),O[N]=1),Q[N]!==V&&(s.vertexAttribDivisor(N,V),Q[N]=V)}function b(){let N=r.newAttributes,V=r.enabledAttributes;for(let q=0,O=V.length;q<O;q++)V[q]!==N[q]&&(s.disableVertexAttribArray(q),V[q]=0)}function R(N,V,q,O,Q,nt,Z){Z===!0?s.vertexAttribIPointer(N,V,q,Q,nt):s.vertexAttribPointer(N,V,q,O,Q,nt)}function I(N,V,q,O){M();let Q=O.attributes,nt=q.getAttributes(),Z=V.defaultAttributeValues;for(let lt in nt){let rt=nt[lt];if(rt.location>=0){let ot=Q[lt];if(ot===void 0&&(lt==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),lt==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let it=ot.normalized,Ot=ot.itemSize,Qt=t.get(ot);if(Qt===void 0)continue;let ht=Qt.buffer,St=Qt.type,Gt=Qt.bytesPerElement,x=St===s.INT||St===s.UNSIGNED_INT||ot.gpuType===vl;if(ot.isInterleavedBufferAttribute){let T=ot.data,w=T.isInterleavedBuffer===!0?T.stride:T.itemSize,C=ot.offset;if(T.isInstancedInterleavedBuffer||T.isInstancedBufferAttribute){for(let E=0;E<rt.locationSize;E++)m(rt.location+E,T.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let E=0;E<rt.locationSize;E++)g(rt.location+E);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let E=0;E<rt.locationSize;E++)R(rt.location+E,Ot/rt.locationSize,St,it,w*Gt,(C+Ot/rt.locationSize*E)*Gt,x)}else{if(ot.isInstancedBufferAttribute){for(let T=0;T<rt.locationSize;T++)m(rt.location+T,ot.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let T=0;T<rt.locationSize;T++)g(rt.location+T);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let T=0;T<rt.locationSize;T++)R(rt.location+T,Ot/rt.locationSize,St,it,Ot*Gt,Ot/rt.locationSize*T*Gt,x)}}else if(Z!==void 0){let it=Z[lt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(rt.location,it);break;case 3:s.vertexAttrib3fv(rt.location,it);break;case 4:s.vertexAttrib4fv(rt.location,it);break;default:s.vertexAttrib1fv(rt.location,it)}}}}b()}function B(){F();for(let N in n){let V=n[N];for(let q in V){let O=V[q];for(let Q in O){let nt=O[Q];for(let Z in nt)h(nt[Z].object),delete nt[Z];delete O[Q]}}delete n[N]}}function P(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let q in V){let O=V[q];for(let Q in O){let nt=O[Q];for(let Z in nt)h(nt[Z].object),delete nt[Z];delete O[Q]}}delete n[N.id]}function v(N){for(let V in n){let q=n[V];for(let O in q){let Q=q[O];if(Q[N.id]===void 0)continue;let nt=Q[N.id];for(let Z in nt)h(nt[Z].object),delete nt[Z];delete Q[N.id]}}}function y(N){for(let V in n){let q=n[V],O=N.isInstancedMesh===!0?N.id:0,Q=q[O];if(Q!==void 0){for(let nt in Q){let Z=Q[nt];for(let lt in Z)h(Z[lt].object),delete Z[lt];delete Q[nt]}delete q[O],Object.keys(q).length===0&&delete n[V]}}}function F(){z(),o=!0,r!==i&&(r=i,c(r.object))}function z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:z,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:b}}function x1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function M1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==fi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Bn&&v!==zn&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),I=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=s.getParameter(s.MAX_SAMPLES),P=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:I,maxSamples:B,samples:P}}function y1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new di,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,R=b*4,I=m.clippingState||null;l.value=I,I=h(p,u,R,f);for(let B=0;B!==R;++B)I[B]=e[B];m.clippingState=I,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,p!==!0||g===null){let m=f+M*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,I=f;R!==M;++R,I+=4)o.copy(d[R]).applyMatrix4(b,a),o.normal.toArray(g,I),g[I+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var ip=256,_1=3,v1=20,Sp=256,bp=16,E1=3,S1=new A,b1=new pt,br=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=S1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(b1));let g=new Mr(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,Oo(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===hs?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),n=Math.log2(t)-_1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w1(),this._integrationMaterial=T1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-E1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function w1(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function T1(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function R1(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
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
	`)}function A1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Lo||f===Do)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let M=new Vo(p.height);return M.fromEquirectangularTexture(s,u),t.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Lo||f===Do,M=f===Wi||f===hs;if(p||M){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new br(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return p&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new br(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Lo?u.mapping=Wi:f===Do&&(u.mapping=hs),u}function l(u){let f=0,p=6;for(let M=0;M<p;M++)u[M]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function C1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vi("WebGLRenderer: "+n+" extension not supported."),i}}}function P1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return i[M.id]!==void 0||(M.addEventListener("dispose",a),i[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let g in M)t.update(M[g],s.ARRAY_BUFFER)}function d(p){let M=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=M!==null?M.count:g.count-1,R=g.count>=65535?fr:ur,I=new R(Math.ceil(b/3)*6,1),B=I.array;if(M!==null){let v=M.array;m=M.version;for(let y=0,F=0;y<b;y+=3){let z=v[y+0],N=v[y+1],V=v[y+2];B[F++]=z,B[F++]=N,B[F++]=N,B[F++]=V,B[F++]=V,B[F++]=z}}else{m=g.version;for(let v=0,y=0;v<b;v+=3){let F=v+0,z=v+1,N=v+2;B[y++]=F,B[y++]=z,B[y++]=z,B[y++]=N,B[y++]=N,B[y++]=F}}I.version=m;let P=r.get(p);P&&t.remove(P),r.set(p,I)}function u(p){let M=r.get(p);if(M){let g=p.index;g!==null&&M.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let M=i[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function I1(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function D1(s,t,e){let n=new WeakMap,i=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let F=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],R=0;f===!0&&(R=1),p===!0&&(R=2),M===!0&&(R=3);let I=a.attributes.position.count*R,B=1;I>t.maxTextureSize&&(B=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let P=new Float32Array(I*B*4*d),v=new io(P,I,B,d);v.type=zn,v.needsUpdate=!0;let y=R*4;for(let z=0;z<d;z++){let N=g[z],V=m[z],q=b[z],O=I*B*4*z;for(let Q=0;Q<N.count;Q++){let nt=Q*y;f===!0&&(i.fromBufferAttribute(N,Q),P[O+nt+0]=i.x,P[O+nt+1]=i.y,P[O+nt+2]=i.z,P[O+nt+3]=0),p===!0&&(i.fromBufferAttribute(V,Q),P[O+nt+4]=i.x,P[O+nt+5]=i.y,P[O+nt+6]=i.z,P[O+nt+7]=0),M===!0&&(i.fromBufferAttribute(q,Q),P[O+nt+8]=i.x,P[O+nt+9]=i.y,P[O+nt+10]=i.z,P[O+nt+11]=q.itemSize===4?i.w:1)}}u={count:d,texture:v,size:new bt(I,B)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function z1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var N1={[To]:"LINEAR_TONE_MAPPING",[Ro]:"REINHARD_TONE_MAPPING",[Ao]:"CINEON_TONE_MAPPING",[Ns]:"ACES_FILMIC_TONE_MAPPING",[Po]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};function U1(s,t,e,n,i,r){let o=new cn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Y(h,d),f=new Ds(-1,1,1,-1,0,1),p=null,M=null,g=!1,m,b=null,R=[],I=!1,B=performance.now();this.setSize=function(P,v){o.setSize(P,v),a!==null&&a.setSize(P,v),l!==null&&l.setSize(P,v);for(let y=0;y<R.length;y++){let F=R[y];F.setSize&&F.setSize(P,v)}},this.setEffects=function(P){R=P,I=R.length>0&&R[0].isRenderPass===!0;let v=o.width,y=o.height;R.length>0&&a===null&&(a=new cn(v,y,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(v,y,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let F=i===!0&&R.some(z=>z.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new ki(v,y),r===!0&&(c.format=Ci,c.type=Bs)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let z=0;z<R.length;z++){let N=R[z];N.setSize&&N.setSize(v,y),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(P,v){if(g||P.toneMapping===Ai&&R.length===0)return!1;if(b=v,v!==null){let y=v.width,F=v.height;(o.width!==y||o.height!==F)&&this.setSize(y,F)}return I===!1&&P.setRenderTarget(o),m=P.toneMapping,P.toneMapping=Ai,!0},this.hasRenderPass=function(){return I},this.end=function(P){P.toneMapping=m,g=!0;let v=performance.now(),y=(v-B)/1e3;B=v;let F=o,z=a;for(let N=0;N<R.length;N++){let V=R[N];V.enabled!==!1&&(V.render(P,z,F,y),V.needsSwap!==!1&&(F=z,z=z===a?l:a))}if(p!==P.outputColorSpace||M!==P.toneMapping){p=P.outputColorSpace,M=P.toneMapping,d.defines={},ye.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");let N=N1[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,P.setRenderTarget(b),P.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var wp=new In,Tp=new ki(1,1),Rp=new ho(1),Ap=new io,Cp=new Za,Pp=new co,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function Tr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=sp[i];if(r===void 0&&(r=new Float32Array(i),sp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function hn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function cc(s,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function B1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2fv(this.addr,t),dn(e,t)}}function H1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;s.uniform3fv(this.addr,t),dn(e,t)}}function O1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4fv(this.addr,t),dn(e,t)}}function k1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;lp.set(n),s.uniformMatrix2fv(this.addr,!1,lp),dn(e,n)}}function G1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;ap.set(n),s.uniformMatrix3fv(this.addr,!1,ap),dn(e,n)}}function V1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;op.set(n),s.uniformMatrix4fv(this.addr,!1,op),dn(e,n)}}function W1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function X1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2iv(this.addr,t),dn(e,t)}}function q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3iv(this.addr,t),dn(e,t)}}function Y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4iv(this.addr,t),dn(e,t)}}function Z1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function J1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2uiv(this.addr,t),dn(e,t)}}function $1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3uiv(this.addr,t),dn(e,t)}}function K1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4uiv(this.addr,t),dn(e,t)}}function hc(s){return s.version===0&&(s.compareFunction=yd,s.needsUpdate=!0),s}function Q1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hc(Tp):r=wp,e.setTexture2D(t||r,i)}function j1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Cp,i)}function tM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hc(Rp):r=Pp,e.setTextureCube(t||r,i)}function eM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ap,i)}function nM(s){switch(s){case 5126:return B1;case 35664:return F1;case 35665:return H1;case 35666:return O1;case 35674:return k1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}function iM(s,t){s.uniform1fv(this.addr,t)}function sM(s,t){let e=Tr(t,this.size,2);s.uniform2fv(this.addr,e)}function rM(s,t){let e=Tr(t,this.size,3);s.uniform3fv(this.addr,e)}function oM(s,t){let e=Tr(t,this.size,4);s.uniform4fv(this.addr,e)}function aM(s,t){let e=Tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function lM(s,t){let e=Tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cM(s,t){let e=Tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hM(s,t){s.uniform1iv(this.addr,t)}function dM(s,t){s.uniform2iv(this.addr,t)}function uM(s,t){s.uniform3iv(this.addr,t)}function fM(s,t){s.uniform4iv(this.addr,t)}function pM(s,t){s.uniform1uiv(this.addr,t)}function mM(s,t){s.uniform2uiv(this.addr,t)}function gM(s,t){s.uniform3uiv(this.addr,t)}function xM(s,t){s.uniform4uiv(this.addr,t)}function MM(s,t,e){let n=this.cache,i=t.length,r=cc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=hc(Tp):o=wp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function yM(s,t,e){let n=this.cache,i=t.length,r=cc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Cp,r[o])}function _M(s,t,e){let n=this.cache,i=t.length,r=cc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=hc(Rp):o=Pp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function vM(s,t,e){let n=this.cache,i=t.length,r=cc(e,i);hn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ap,r[o])}function EM(s){switch(s){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return dM;case 35668:case 35672:return uM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return vM}}var Ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nM(e.type)}},Dd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=EM(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function cp(s,t){s.seq.push(t),s.map[t.id]=t}function SM(s,t,e){let n=s.name,i=n.length;for(Cd.lastIndex=0;;){let r=Cd.exec(n),o=Cd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cp(e,c===void 0?new Ld(a,s,t):new Dd(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new zd(a),cp(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);SM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function hp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var bM=37297,wM=0;function TM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dp=new le;function RM(s){ye._getMatrix(dp,ye.workingColorSpace,s);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case eo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function up(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+TM(s.getShaderSource(t),a)}else return r}function AM(s,t){let e=RM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CM={[To]:"Linear",[Ro]:"Reinhard",[Ao]:"Cineon",[Ns]:"ACESFilmic",[Po]:"AgX",[Io]:"Neutral",[Co]:"Custom"};function PM(s,t){let e=CM[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new A;function IM(){ye.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function DM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Go(s){return s!==""}function fp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var NM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(s){return s.replace(NM,UM)}function UM(s,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nd(e)}var BM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(BM,FM)}function FM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var HM={[bo]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function OM(s){return HM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kM={[hs]:"ENVMAP_MODE_REFRACTION"};function GM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VM={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function WM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":VM[s.combine]||"ENVMAP_BLENDING_NONE"}function XM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=OM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=GM(e),d=WM(e),u=LM(e),f=DM(r),p=i.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),g.length>0&&(g+=`
`)):(M=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ai?PM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,AM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=Nd(o),o=fp(o,e),o=pp(o,e),a=Nd(a),a=fp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+M+o,R=m+g+a,I=hp(i,i.VERTEX_SHADER,b),B=hp(i,i.FRAGMENT_SHADER,R);i.attachShader(p,I),i.attachShader(p,B),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function P(z){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",V=i.getShaderInfoLog(I)||"",q=i.getShaderInfoLog(B)||"",O=N.trim(),Q=V.trim(),nt=q.trim(),Z=!0,lt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,I,B);else{let rt=up(i,I,"vertex"),ot=up(i,B,"fragment");se("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+O+`
`+rt+`
`+ot)}else O!==""?jt("WebGLProgram: Program Info Log:",O):(Q===""||nt==="")&&(lt=!1);lt&&(z.diagnostics={runnable:Z,programLog:O,vertexShader:{log:Q,prefix:M},fragmentShader:{log:nt,prefix:g}})}i.deleteShader(I),i.deleteShader(B),v=new Sr(i,p),y=zM(i,p)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(p,bM)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=I,this.fragmentShader=B,this}var qM=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bd(t),e.set(t,n)),n}},Bd=class{constructor(t){this.id=qM++,this.code=t,this.usedTimes=0}};function YM(s){return s===ds||s===Fo||s===Ho}function ZM(s,t,e,n,i,r){let o=new so,a=new Ud,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,F,z,N,V){let q=z.fog,O=N.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?z.environment:null,nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=t.get(v.envMap||Q,nt),lt=u[v.type],rt=n.precision;v.precision!==null&&(rt=n.getMaxPrecision(v.precision),rt!==v.precision&&jt("WebGLProgram.getParameters:",v.precision,"not supported, using",rt,"instead."));let ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=ot!==void 0?ot.length:0,Ot=0;O.morphAttributes.position!==void 0&&(Ot=1),O.morphAttributes.normal!==void 0&&(Ot=2),O.morphAttributes.color!==void 0&&(Ot=3);let Qt,ht,St,Gt;if(lt){let Ut=Ii[lt];Qt=Ut.vertexShader,ht=Ut.fragmentShader}else{Qt=v.vertexShader,ht=v.fragmentShader;let Ut=a.getVertexShaderStage(v),pe=a.getFragmentShaderStage(v);a.update(v,Ut,pe),St=Ut.id,Gt=pe.id}let x=s.getRenderTarget(),T=s.state.buffers.depth.getReversed(),w=N.isInstancedMesh===!0,C=N.isBatchedMesh===!0,E=!!v.map,_=!!v.matcap,S=!!Z,U=S&&Z.isPMREMTexture===!0,k=!!v.aoMap,K=!!v.lightMap,ut=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Rt=!!v.displacementMap,te=!!v.emissiveMap,Le=!!v.metalnessMap,Re=!!v.roughnessMap,Ue=v.anisotropy>0,$=v.clearcoat>0,$n=v.diffuseRoughness>0,Ve=v.dispersion>0,We=v.retroreflectivity>0,Ct=v.iridescence>0,on=v.sheen>0,ne=v.transmission>0,ce=Ue&&!!v.anisotropyMap,H=$&&!!v.clearcoatMap,L=$&&!!v.clearcoatNormalMap,j=$&&!!v.clearcoatRoughnessMap,gt=$n&&!!v.diffuseRoughnessMap,ft=Ct&&!!v.iridescenceMap,Tt=Ct&&!!v.iridescenceThicknessMap,Pt=on&&!!v.sheenColorMap,ct=on&&!!v.sheenRoughnessMap,dt=!!v.specularMap,At=!!v.specularColorMap,Vt=!!v.specularIntensityMap,X=ne&&!!v.transmissionMap,at=ne&&!!v.thicknessMap,xt=!!v.gradientMap,vt=!!v.alphaMap,zt=v.alphaTest>0,Nt=!!v.alphaHash,ie=!!v.extensions,Mt=Ai;v.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let de=U?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Jt={shaderID:lt,shaderType:v.type,shaderName:v.name,vertexShader:Qt,fragmentShader:ht,defines:v.defines,customVertexShaderID:St,customFragmentShaderID:Gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:rt,batching:C,batchingColor:C&&N._colorsTexture!==null,instancing:w,instancingColor:w&&N.instanceColor!==null,instancingMorph:w&&N.morphTexture!==null,outputColorSpace:x===null?s.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:E,matcap:_,envMap:S,envMapMode:S&&Z.mapping,envMapPMREM:U,envMapMaxLod:U?de.length-1:null,envMapSize:U?de[0].width:null,aoMap:k,lightMap:K,bumpMap:ut,normalMap:yt,displacementMap:Rt,emissiveMap:te,normalMapObjectSpace:yt&&v.normalMapType===Bf,normalMapTangentSpace:yt&&v.normalMapType===vr,packedNormalMap:yt&&v.normalMapType===vr&&YM(v.normalMap.format),metalnessMap:Le,roughnessMap:Re,anisotropy:Ue,anisotropyMap:ce,clearcoat:$,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:j,diffuseRoughness:$n,diffuseRoughnessMap:gt,dispersion:Ve,retroreflection:We,iridescence:Ct,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:on,sheenColorMap:Pt,sheenRoughnessMap:ct,specularMap:dt,specularColorMap:At,specularIntensityMap:Vt,transmission:ne,transmissionMap:X,thicknessMap:at,gradientMap:xt,opaque:v.transparent===!1&&v.blending===Ri&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:zt,alphaHash:Nt,combine:v.combine,mapUv:E&&f(v.map.channel),aoMapUv:k&&f(v.aoMap.channel),lightMapUv:K&&f(v.lightMap.channel),bumpMapUv:ut&&f(v.bumpMap.channel),normalMapUv:yt&&f(v.normalMap.channel),displacementMapUv:Rt&&f(v.displacementMap.channel),emissiveMapUv:te&&f(v.emissiveMap.channel),metalnessMapUv:Le&&f(v.metalnessMap.channel),roughnessMapUv:Re&&f(v.roughnessMap.channel),anisotropyMapUv:ce&&f(v.anisotropyMap.channel),clearcoatMapUv:H&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(v.sheenRoughnessMap.channel),specularMapUv:dt&&f(v.specularMap.channel),specularColorMapUv:At&&f(v.specularColorMap.channel),specularIntensityMapUv:Vt&&f(v.specularIntensityMap.channel),transmissionMapUv:X&&f(v.transmissionMap.channel),thicknessMapUv:at&&f(v.thicknessMap.channel),alphaMapUv:vt&&f(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||Ue),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(E||vt),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:T,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Ot,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,decodeVideoTexture:E&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:te&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===oe,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||C)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function M(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)y.push(F),y.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(g(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let y=u[v.type],F;if(y){let z=Ii[y];F=qi.clone(z.uniforms)}else F=v.uniforms;return F}function R(v,y){let F=h.get(y);return F!==void 0?++F.usedTimes:(F=new XM(s,y,v,i),c.push(F),h.set(y,F)),F}function I(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function B(v){a.remove(v)}function P(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:b,acquireProgram:R,releaseProgram:I,releaseShaderCache:B,programs:c,dispose:P}}function JM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $M(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,M,g,m){let b=s[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},s[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=o(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,f,p,M,g,m,b){b.reversedDepth===!0&&(g=-g);let R=a(u,f,p,M,g,m);p.transmission>0?n.push(R):p.transparent===!0?i.push(R):e.push(R)}function c(u,f,p,M,g,m){let b=a(u,f,p,M,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||$M),n.length>1&&n.sort(f||xp),i.length>1&&i.sort(f||xp)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function KM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Mp,s.set(n,[o])):i>=r.length?(o=new Mp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function QM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new pt};break;case"SpotLight":e={position:new A,direction:new A,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function jM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ty=0;function ey(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ny(s){let t=new QM,e=jM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new A,r=new Ee,o=new Ee;function a(c){let h=0,d=0,u=0,f=0,p=0,M=0,g=0,m=0,b=0,R=0,I=0,B=0,P=0,v=0,y=0,F=0;c.sort(ey);for(let N=0,V=c.length;N<V;N++){let q=c[N],O=q.color,Q=q.intensity,nt=q.distance,Z=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===ds?Z=q.shadow.map.texture:Z=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)h+=O.r*Q,d+=O.g*Q,u+=O.b*Q;else if(q.isSunLight){let lt=t.get(q);if(lt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let rt=q.shadow,ot=e.get(q);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[p]=ot,n.sunShadowMap[p]=Z;let it=rt.getViewportCount();for(let Ot=0;Ot<it;Ot++)n.sunShadowMatrix[M+Ot]=rt.getMatrix(Ot),n.sunShadowCascade[M+Ot]=rt._cascadeData[Ot];M+=it,p++}n.sun[f]=lt,f++}else if(q.isDirectionalLight){let lt=t.get(q);if(lt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let rt=q.shadow,ot=e.get(q);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,n.directionalShadow[g]=ot,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=q.shadow.matrix,B++}n.directional[g]=lt,g++}else if(q.isSpotLight){let lt=t.get(q);lt.position.setFromMatrixPosition(q.matrixWorld),lt.color.copy(O).multiplyScalar(Q),lt.distance=nt,lt.coneCos=Math.cos(q.angle),lt.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),lt.decay=q.decay,n.spot[b]=lt;let rt=q.shadow;if(q.map&&(n.spotLightMap[y]=q.map,y++,rt.updateMatrices(q),q.castShadow&&F++),n.spotLightMatrix[b]=rt.matrix,q.castShadow){let ot=e.get(q);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,n.spotShadow[b]=ot,n.spotShadowMap[b]=Z,v++}b++}else if(q.isRectAreaLight){let lt=t.get(q);lt.color.copy(O).multiplyScalar(Q),lt.halfWidth.set(q.width*.5,0,0),lt.halfHeight.set(0,q.height*.5,0),n.rectArea[R]=lt,R++}else if(q.isPointLight){let lt=t.get(q);if(lt.color.copy(q.color).multiplyScalar(q.intensity),lt.distance=q.distance,lt.decay=q.decay,q.castShadow){let rt=q.shadow,ot=e.get(q);ot.shadowIntensity=rt.intensity,ot.shadowBias=rt.bias,ot.shadowNormalBias=rt.normalBias,ot.shadowRadius=rt.radius,ot.shadowMapSize=rt.mapSize,ot.shadowCameraNear=rt.camera.near,ot.shadowCameraFar=rt.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=q.shadow.matrix,P++}n.point[m]=lt,m++}else if(q.isHemisphereLight){let lt=t.get(q);lt.skyColor.copy(q.color).multiplyScalar(Q),lt.groundColor.copy(q.groundColor).multiplyScalar(Q),n.hemi[I]=lt,I++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let z=n.hash;(z.sunLength!==f||z.directionalLength!==g||z.pointLength!==m||z.spotLength!==b||z.rectAreaLength!==R||z.hemiLength!==I||z.numSunShadows!==p||z.numDirectionalShadows!==B||z.numPointShadows!==P||z.numSpotShadows!==v||z.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=R,n.point.length=m,n.hemi.length=I,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-F,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=F,z.sunLength=f,z.directionalLength=g,z.pointLength=m,z.spotLength=b,z.rectAreaLength=R,z.hemiLength=I,z.numSunShadows=p,z.numDirectionalShadows=B,z.numPointShadows=P,z.numSpotShadows=v,z.numSpotMaps=y,n.version=ty++)}function l(c,h){let d=0,u=0,f=0,p=0,M=0,g=0,m=h.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let I=c[b];if(I.isSunLight){let B=n.sun[d];B.direction.setFromMatrixPosition(I.matrixWorld),B.direction.transformDirection(m),d++}else if(I.isDirectionalLight){let B=n.directional[u];B.direction.setFromMatrixPosition(I.matrixWorld),i.setFromMatrixPosition(I.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(m),u++}else if(I.isSpotLight){let B=n.spot[p];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(m),B.direction.setFromMatrixPosition(I.matrixWorld),i.setFromMatrixPosition(I.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(m),p++}else if(I.isRectAreaLight){let B=n.rectArea[M];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(m),o.identity(),r.copy(I.matrixWorld),r.premultiply(m),o.extractRotation(r),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),M++}else if(I.isPointLight){let B=n.point[f];B.position.setFromMatrixPosition(I.matrixWorld),B.position.applyMatrix4(m),f++}else if(I.isHemisphereLight){let B=n.hemi[g];B.direction.setFromMatrixPosition(I.matrixWorld),B.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function yp(s){let t=new ny(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new yp(s),t.set(i,[a])):r>=o.length?(a=new yp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,oy=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],ay=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],_p=new Ee,ko=new A,Pd=new A;function ly(s,t,e){let n=new is,i=new bt,r=new bt,o=new Ne,a=new al,l=new ll,c={},h=e.maxTextureSize,d={[cs]:Ke,[Ke]:cs,[oe]:oe},u=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Y(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let m=this.type;this.render=function(P,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;this.type===pf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let F=s.getRenderTarget(),z=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Vi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let q=m!==this.type;q&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(Q=>Q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,Q=P.length;O<Q;O++){let nt=P[O],Z=nt.shadow;if(Z===void 0){jt("WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let lt=Z.getFrameExtents();i.multiply(lt),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,Z.mapSize.y=r.y));let rt=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=rt,Z.map===null||q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===yr){if(nt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new cn(i.x,i.y,{format:ds,type:xn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),Z.map.texture.name=nt.name+".shadowMap",Z.map.depthTexture=new ki(i.x,i.y,zn),Z.map.depthTexture.name=nt.name+".shadowMapDepth",Z.map.depthTexture.format=Ei,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ye,Z.map.depthTexture.magFilter=Ye}else nt.isPointLight?(Z.map=new Vo(i.x),Z.map.depthTexture=new ho(i.x,ui)):(Z.map=new cn(i.x,i.y),Z.map.depthTexture=new ki(i.x,i.y,ui)),Z.map.depthTexture.name=nt.name+".shadowMap",Z.map.depthTexture.format=Ei,this.type===bo?(Z.map.depthTexture.compareFunction=rt?Md:xd,Z.map.depthTexture.minFilter=Pn,Z.map.depthTexture.magFilter=Pn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ye,Z.map.depthTexture.magFilter=Ye);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let ot=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();nt.isPointLight!==!0&&Z.updateMatrices(nt,y);let it=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:y.layers;for(let Ot=0;Ot<ot;Ot++){let Qt=Z.getCamera(Ot);if(nt.isPointLight){let ht=Z.camera,St=Z.matrix,Gt=nt.distance||ht.far;Gt!==ht.far&&(ht.far=Gt,ht.updateProjectionMatrix()),ko.setFromMatrixPosition(nt.matrixWorld),ht.position.copy(ko),Pd.copy(ht.position),Pd.add(oy[Ot]),ht.up.copy(ay[Ot]),ht.lookAt(Pd),ht.updateMatrixWorld(),St.makeTranslation(-ko.x,-ko.y,-ko.z),_p.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(_p,ht.coordinateSystem,ht.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,Ot),s.clear();else{Ot===0&&(s.setRenderTarget(Z.map),s.clear());let ht=Z.getViewport(Ot);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),V.viewport(o)}n=Z.getFrustum(Ot),I(v,y,Qt,nt,it,this.type)}Z.isPointLightShadow!==!0&&this.type===yr&&b(Z,y),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(F,z,N)};function b(P,v){let y=t.update(M);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new cn(i.x,i.y,{format:ds,type:xn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(v,null,y,u,M,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(v,null,y,f,M,null)}function R(P,v,y,F){let z=null,N=y.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)z=N;else if(z=y.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=z.uuid,q=v.uuid,O=c[V];O===void 0&&(O={},c[V]=O);let Q=O[q];Q===void 0&&(Q=z.clone(),O[q]=Q,v.addEventListener("dispose",B)),z=Q}if(z.visible=v.visible,z.wireframe=v.wireframe,F===yr?z.side=v.shadowSide!==null?v.shadowSide:v.side:z.side=v.shadowSide!==null?v.shadowSide:d[v.side],z.alphaMap=v.alphaMap,z.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,z.map=v.map,z.clipShadows=v.clipShadows,z.clippingPlanes=v.clippingPlanes,z.clipIntersection=v.clipIntersection,z.displacementMap=v.displacementMap,z.displacementScale=v.displacementScale,z.displacementBias=v.displacementBias,z.wireframeLinewidth=v.wireframeLinewidth,z.linewidth=v.linewidth,y.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let V=s.properties.get(z);V.light=y}return z}function I(P,v,y,F,z,N){if(P.visible===!1)return;if(P.layers.test(z)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&N===yr)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,P.matrixWorld);let O=t.update(P),Q=P.material;if(Array.isArray(Q)){let nt=O.groups;for(let Z=0,lt=nt.length;Z<lt;Z++){let rt=nt[Z],ot=Q[rt.materialIndex];if(ot&&ot.visible){let it=R(P,ot,F,N);P.onBeforeShadow(s,P,v,y,O,it,rt),s.renderBufferDirect(y,null,O,it,P,rt),P.onAfterShadow(s,P,v,y,O,it,rt)}}}else if(Q.visible){let nt=R(P,Q,F,N);P.onBeforeShadow(s,P,v,y,O,nt,null),s.renderBufferDirect(y,null,O,nt,P,null),P.onAfterShadow(s,P,v,y,O,nt,null)}}let q=P.children;for(let O=0,Q=q.length;O<Q;O++)I(q[O],v,y,F,z,N)}function B(P){P.target.removeEventListener("dispose",B);for(let y in c){let F=c[y],z=P.target.uuid;z in F&&(F[z].dispose(),delete F[z])}}}function cy(s,t){function e(){let X=!1,at=new Ne,xt=null,vt=new Ne(0,0,0,0);return{setMask:function(zt){xt!==zt&&!X&&(s.colorMask(zt,zt,zt,zt),xt=zt)},setLocked:function(zt){X=zt},setClear:function(zt,Nt,ie,Mt,de){de===!0&&(zt*=Mt,Nt*=Mt,ie*=Mt),at.set(zt,Nt,ie,Mt),vt.equals(at)===!1&&(s.clearColor(zt,Nt,ie,Mt),vt.copy(at))},reset:function(){X=!1,xt=null,vt.set(-1,0,0,0)}}}function n(){let X=!1,at=!1,xt=null,vt=null,zt=null;return{setReversed:function(Nt){if(at!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),at=Nt;let Mt=zt;zt=null,this.setClear(Mt)}},getReversed:function(){return at},setTest:function(Nt){Nt?T(s.DEPTH_TEST):w(s.DEPTH_TEST)},setMask:function(Nt){xt!==Nt&&!X&&(s.depthMask(Nt),xt=Nt)},setFunc:function(Nt){if(at&&(Nt=Zf[Nt]),vt!==Nt){switch(Nt){case Ba:s.depthFunc(s.NEVER);break;case Fa:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Ga:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=Nt}},setLocked:function(Nt){X=Nt},setClear:function(Nt){zt!==Nt&&(zt=Nt,at&&(Nt=1-Nt),s.clearDepth(Nt))},reset:function(){X=!1,xt=null,vt=null,zt=null,at=!1}}}function i(){let X=!1,at=null,xt=null,vt=null,zt=null,Nt=null,ie=null,Mt=null,de=null;return{setTest:function(Jt){X||(Jt?T(s.STENCIL_TEST):w(s.STENCIL_TEST))},setMask:function(Jt){at!==Jt&&!X&&(s.stencilMask(Jt),at=Jt)},setFunc:function(Jt,Ut,pe){(xt!==Jt||vt!==Ut||zt!==pe)&&(s.stencilFunc(Jt,Ut,pe),xt=Jt,vt=Ut,zt=pe)},setOp:function(Jt,Ut,pe){(Nt!==Jt||ie!==Ut||Mt!==pe)&&(s.stencilOp(Jt,Ut,pe),Nt=Jt,ie=Ut,Mt=pe)},setLocked:function(Jt){X=Jt},setClear:function(Jt){de!==Jt&&(s.clearStencil(Jt),de=Jt)},reset:function(){X=!1,at=null,xt=null,vt=null,zt=null,Nt=null,ie=null,Mt=null,de=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],M=null,g=!1,m=null,b=null,R=null,I=null,B=null,P=null,v=null,y=new pt(0,0,0),F=0,z=!1,N=null,V=null,q=null,O=null,Q=null,nt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,rt=s.getParameter(s.VERSION);rt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=lt>=1):rt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=lt>=2);let ot=null,it={},Ot=s.getParameter(s.SCISSOR_BOX),Qt=s.getParameter(s.VIEWPORT),ht=new Ne().fromArray(Ot),St=new Ne().fromArray(Qt);function Gt(X,at,xt,vt){let zt=new Uint8Array(4),Nt=s.createTexture();s.bindTexture(X,Nt),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<xt;ie++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,zt):s.texImage2D(at+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,zt);return Nt}let x={};x[s.TEXTURE_2D]=Gt(s.TEXTURE_2D,s.TEXTURE_2D,1),x[s.TEXTURE_CUBE_MAP]=Gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),x[s.TEXTURE_2D_ARRAY]=Gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),x[s.TEXTURE_3D]=Gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),T(s.DEPTH_TEST),o.setFunc(or),yt(!1),Rt(sd),T(s.CULL_FACE),K(Vi);function T(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function w(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function C(X,at){return X===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===at&&u[s.READ_FRAMEBUFFER]===at?!1:(s.bindFramebuffer(s.FRAMEBUFFER,at),u[s.DRAW_FRAMEBUFFER]=at,u[s.READ_FRAMEBUFFER]=at,!0):u[X]===at?!1:(s.bindFramebuffer(X,at),u[X]=at,!0)}function E(X){return X===s.FRAMEBUFFER&&(X=s.DRAW_FRAMEBUFFER),u[X]||null}function _(X,at){let xt=p,vt=!1;if(X){xt=f.get(at),xt===void 0&&(xt=[],f.set(at,xt));let zt=X.textures;if(xt.length!==zt.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,ie=zt.length;Nt<ie;Nt++)xt[Nt]=s.COLOR_ATTACHMENT0+Nt;xt.length=zt.length,vt=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,vt=!0);vt&&s.drawBuffers(xt)}function S(X){return M!==X?(s.useProgram(X),M=X,!0):!1}let U={[zs]:s.FUNC_ADD,[gf]:s.FUNC_SUBTRACT,[xf]:s.FUNC_REVERSE_SUBTRACT};U[Mf]=s.MIN,U[yf]=s.MAX;let k={[_f]:s.ZERO,[vf]:s.ONE,[Ef]:s.SRC_COLOR,[ad]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[Tf]:s.DST_COLOR,[bf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[ld]:s.ONE_MINUS_SRC_ALPHA,[Rf]:s.ONE_MINUS_DST_COLOR,[wf]:s.ONE_MINUS_DST_ALPHA,[Cf]:s.CONSTANT_COLOR,[Pf]:s.ONE_MINUS_CONSTANT_COLOR,[If]:s.CONSTANT_ALPHA,[Lf]:s.ONE_MINUS_CONSTANT_ALPHA};function K(X,at,xt,vt,zt,Nt,ie,Mt,de,Jt){if(X===Vi){g===!0&&(w(s.BLEND),g=!1);return}if(g===!1&&(T(s.BLEND),g=!0),X!==mf){if(X!==m||Jt!==z){if((b!==zs||B!==zs)&&(s.blendEquation(s.FUNC_ADD),b=zs,B=zs),Jt)switch(X){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFunc(s.ONE,s.ONE);break;case rd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case od:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",X);break}else switch(X){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case rd:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",X);break}R=null,I=null,P=null,v=null,y.set(0,0,0),F=0,m=X,z=Jt}return}zt=zt||at,Nt=Nt||xt,ie=ie||vt,(at!==b||zt!==B)&&(s.blendEquationSeparate(U[at],U[zt]),b=at,B=zt),(xt!==R||vt!==I||Nt!==P||ie!==v)&&(s.blendFuncSeparate(k[xt],k[vt],k[Nt],k[ie]),R=xt,I=vt,P=Nt,v=ie),(Mt.equals(y)===!1||de!==F)&&(s.blendColor(Mt.r,Mt.g,Mt.b,de),y.copy(Mt),F=de),m=X,z=!1}function ut(X,at){X.side===oe?w(s.CULL_FACE):T(s.CULL_FACE);let xt=X.side===Ke;at&&(xt=!xt),yt(xt),X.blending===Ri&&X.transparent===!1?K(Vi):K(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let vt=X.stencilWrite;a.setTest(vt),vt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Le(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?T(s.SAMPLE_ALPHA_TO_COVERAGE):w(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(X){N!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),N=X)}function Rt(X){X!==uf?(T(s.CULL_FACE),X!==V&&(X===sd?s.cullFace(s.BACK):X===ff?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):w(s.CULL_FACE),V=X}function te(X){X!==q&&(Z&&s.lineWidth(X),q=X)}function Le(X,at,xt){X?(T(s.POLYGON_OFFSET_FILL),(O!==at||Q!==xt)&&(O=at,Q=xt,o.getReversed()&&(at=-at,xt=-xt),s.polygonOffset(at,xt))):w(s.POLYGON_OFFSET_FILL)}function Re(X){X?T(s.SCISSOR_TEST):w(s.SCISSOR_TEST)}function Ue(X){X===void 0&&(X=s.TEXTURE0+nt-1),ot!==X&&(s.activeTexture(X),ot=X)}function $(X,at,xt){xt===void 0&&(ot===null?xt=s.TEXTURE0+nt-1:xt=ot);let vt=it[xt];vt===void 0&&(vt={type:void 0,texture:void 0},it[xt]=vt),(vt.type!==X||vt.texture!==at)&&(ot!==xt&&(s.activeTexture(xt),ot=xt),s.bindTexture(X,at||x[X]),vt.type=X,vt.texture=at)}function $n(){let X=it[ot];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ve(){try{s.compressedTexImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function We(){try{s.compressedTexImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function Ct(){try{s.texSubImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function on(){try{s.texSubImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function ce(){try{s.compressedTexSubImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function H(){try{s.texStorage2D(...arguments)}catch(X){se("WebGLState:",X)}}function L(){try{s.texStorage3D(...arguments)}catch(X){se("WebGLState:",X)}}function j(){try{s.texImage2D(...arguments)}catch(X){se("WebGLState:",X)}}function gt(){try{s.texImage3D(...arguments)}catch(X){se("WebGLState:",X)}}function ft(X){return d[X]!==void 0?d[X]:s.getParameter(X)}function Tt(X,at){d[X]!==at&&(s.pixelStorei(X,at),d[X]=at)}function Pt(X){ht.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ht.copy(X))}function ct(X){St.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),St.copy(X))}function dt(X,at){let xt=c.get(at);xt===void 0&&(xt=new WeakMap,c.set(at,xt));let vt=xt.get(X);vt===void 0&&(vt=s.getUniformBlockIndex(at,X.name),s.uniformBlockBinding(at,vt,vt),xt.set(X,vt))}function At(X,at,xt){let zt=c.get(at).get(X);l[zt]!==xt&&(s.bindBufferBase(s.UNIFORM_BUFFER,zt,xt),l[zt]=xt)}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},ot=null,it={},u={},l={},f=new WeakMap,p=[],M=null,g=!1,m=null,b=null,R=null,I=null,B=null,P=null,v=null,y=new pt(0,0,0),F=0,z=!1,N=null,V=null,q=null,O=null,Q=null,ht.set(0,0,s.canvas.width,s.canvas.height),St.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:T,disable:w,bindFramebuffer:C,getBoundFramebuffer:E,drawBuffers:_,useProgram:S,setBlending:K,setMaterial:ut,setFlipSided:yt,setCullFace:Rt,setLineWidth:te,setPolygonOffset:Le,setScissorTest:Re,activeTexture:Ue,bindTexture:$,unbindTexture:$n,compressedTexImage2D:Ve,compressedTexImage3D:We,texImage2D:j,texImage3D:gt,pixelStorei:Tt,getParameter:ft,updateUBOMapping:dt,uniformBlockBinding:At,texStorage2D:H,texStorage3D:L,texSubImage2D:Ct,texSubImage3D:on,compressedTexSubImage2D:ne,compressedTexSubImage3D:ce,scissor:Pt,viewport:ct,reset:Vt}}function hy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,M=new FinalizationRegistry(H=>p.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,L){return g?new OffscreenCanvas(H,L):no("canvas")}function b(H,L,j){let gt=1,ft=ce(H);if((ft.width>j||ft.height>j)&&(gt=j/Math.max(ft.width,ft.height)),gt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Tt=Math.floor(gt*ft.width),Pt=Math.floor(gt*ft.height);u===void 0&&(u=m(Tt,Pt));let ct=L?m(Tt,Pt):u;return ct.width=Tt,ct.height=Pt,ct.getContext("2d").drawImage(H,0,0,Tt,Pt),jt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Tt+"x"+Pt+")."),ct}else return"data"in H&&jt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),H;return H}function R(H){return H.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function I(H){s.generateMipmap(H)}function B(H){return H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?s.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(H,L,j,gt,ft,Tt=!1){if(H!==null){if(s[H]!==void 0)return s[H];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Pt;gt&&(Pt=t.get("EXT_texture_norm16"),Pt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=L;if(L===s.RED&&(j===s.FLOAT&&(ct=s.R32F),j===s.HALF_FLOAT&&(ct=s.R16F),j===s.UNSIGNED_BYTE&&(ct=s.R8),j===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.R16_EXT),j===s.SHORT&&Pt&&(ct=Pt.R16_SNORM_EXT)),L===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ct=s.R8UI),j===s.UNSIGNED_SHORT&&(ct=s.R16UI),j===s.UNSIGNED_INT&&(ct=s.R32UI),j===s.BYTE&&(ct=s.R8I),j===s.SHORT&&(ct=s.R16I),j===s.INT&&(ct=s.R32I)),L===s.RG&&(j===s.FLOAT&&(ct=s.RG32F),j===s.HALF_FLOAT&&(ct=s.RG16F),j===s.UNSIGNED_BYTE&&(ct=s.RG8),j===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RG16_EXT),j===s.SHORT&&Pt&&(ct=Pt.RG16_SNORM_EXT)),L===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ct=s.RG8UI),j===s.UNSIGNED_SHORT&&(ct=s.RG16UI),j===s.UNSIGNED_INT&&(ct=s.RG32UI),j===s.BYTE&&(ct=s.RG8I),j===s.SHORT&&(ct=s.RG16I),j===s.INT&&(ct=s.RG32I)),L===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),j===s.UNSIGNED_INT&&(ct=s.RGB32UI),j===s.BYTE&&(ct=s.RGB8I),j===s.SHORT&&(ct=s.RGB16I),j===s.INT&&(ct=s.RGB32I)),L===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),j===s.UNSIGNED_INT&&(ct=s.RGBA32UI),j===s.BYTE&&(ct=s.RGBA8I),j===s.SHORT&&(ct=s.RGBA16I),j===s.INT&&(ct=s.RGBA32I)),L===s.RGB&&(j===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RGB16_EXT),j===s.SHORT&&Pt&&(ct=Pt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),L===s.RGBA){let dt=Tt?eo:ye.getTransfer(ft);j===s.FLOAT&&(ct=s.RGBA32F),j===s.HALF_FLOAT&&(ct=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ct=dt===be?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Pt&&(ct=Pt.RGBA16_EXT),j===s.SHORT&&Pt&&(ct=Pt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(H,L){let j;return H?L===null||L===ui||L===Bs?j=s.DEPTH24_STENCIL8:L===zn?j=s.DEPTH32F_STENCIL8:L===_r&&(j=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ui||L===Bs?j=s.DEPTH_COMPONENT24:L===zn?j=s.DEPTH_COMPONENT32F:L===_r&&(j=s.DEPTH_COMPONENT16),j}function y(H,L){return R(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ye&&H.minFilter!==Pn?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function F(H){let L=new WeakRef(H);n.get(H).__ref=L,p.add(L),M.register(H,L,L)}function z(H){let L=n.get(H).__ref;L!==void 0&&(p.delete(L),M.unregister(L))}function N(H){q(H.target)}function V(H){O(H.target)}function q(H){H.removeEventListener("dispose",N),z(H),nt(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&d.delete(H)}function O(H){H.removeEventListener("dispose",V),z(H),lt(H)}function Q(){for(let H of p){let L=H.deref();L!==void 0&&(L.isRenderTarget===!0?O(L):q(L))}p.clear(),d.clear()}function nt(H){let L=n.get(H);if(L.__webglInit===void 0)return;let j=H.source,gt=f.get(j);if(gt){let ft=gt[L.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&Z(H),Object.keys(gt).length===0&&f.delete(j)}n.remove(H)}function Z(H){let L=n.get(H);s.deleteTexture(L.__webglTexture);let j=H.source,gt=f.get(j);delete gt[L.__cacheKey],o.memory.textures--}function lt(H){let L=n.get(H);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=H.depthTexture;if(j&&j.renderTarget===H&&q(j),H.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(L.__webglFramebuffer[ft]))for(let Tt=0;Tt<L.__webglFramebuffer[ft].length;Tt++)s.deleteFramebuffer(L.__webglFramebuffer[ft][Tt]);else s.deleteFramebuffer(L.__webglFramebuffer[ft]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[ft])}else{if(Array.isArray(L.__webglFramebuffer))for(let ft=0;ft<L.__webglFramebuffer.length;ft++)s.deleteFramebuffer(L.__webglFramebuffer[ft]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ft=0;ft<L.__webglColorRenderbuffer.length;ft++)L.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[ft]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let gt=H.textures;for(let ft=0,Tt=gt.length;ft<Tt;ft++){let Pt=n.get(gt[ft]);Pt.__webglTexture&&(s.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(gt[ft])}n.remove(H)}let rt=0;function ot(){rt=0}function it(){return rt}function Ot(H){rt=H}function Qt(){let H=rt;return H>=i.maxTextures&&jt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+i.maxTextures),rt+=1,H}function ht(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.mipmapsAutoUpdate),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function St(H,L){let j=n.get(H);if(H.isVideoTexture&&on(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&j.__version!==H.version){let gt=H.image;if(gt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,H,L);return}}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+L)}function Gt(H,L){let j=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){K(j,H,L);return}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+L)}function x(H,L){let j=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){K(j,H,L);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+L)}function T(H,L){let j=n.get(H);if(H.version>0&&j.__version!==H.version){ut(j,H,L);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+L)}let w={[Cs]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},C={[Ye]:s.NEAREST,[_l]:s.NEAREST_MIPMAP_NEAREST,[hd]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[Nf]:s.LINEAR_MIPMAP_NEAREST,[Us]:s.LINEAR_MIPMAP_LINEAR},E={[Hf]:s.NEVER,[yd]:s.ALWAYS,[Of]:s.LESS,[xd]:s.LEQUAL,[kf]:s.EQUAL,[Md]:s.GEQUAL,[Gf]:s.GREATER,[Vf]:s.NOTEQUAL};function _(H,L){let j=L.magFilter,gt=L.minFilter;if(L.type===zn&&L.format!==Ei&&L.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((j!==Ye||gt!==Ye&&gt!==_l)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ye,gt=gt!==Ye&&gt!==Pn&&L.mipmaps.length>0?_l:Ye),s.texParameteri(H,s.TEXTURE_WRAP_S,w[L.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,w[L.wrapT]),(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)&&s.texParameteri(H,s.TEXTURE_WRAP_R,w[L.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,C[j]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,C[gt]),L.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,E[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ye||L.minFilter!==hd&&L.minFilter!==Us||L.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");s.texParameterf(H,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function S(H,L){let j=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",N),F(L));let gt=L.source,ft=f.get(gt);ft===void 0&&(ft={},f.set(gt,ft));let Tt=ht(L);if(Tt!==H.__cacheKey){ft[Tt]===void 0&&(ft[Tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ft[Tt].usedTimes++;let Pt=ft[H.__cacheKey];Pt!==void 0&&(ft[H.__cacheKey].usedTimes--,Pt.usedTimes===0&&Z(L)),H.__cacheKey=Tt,H.__webglTexture=ft[Tt].texture}return j}function U(H,L,j){return Math.floor(Math.floor(H/j)/L)}function k(H,L,j,gt){let Tt=H.updateRanges;if(Tt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,j,gt,L.data);else{Tt.sort((Vt,X)=>Vt.start-X.start);let Pt=0;for(let Vt=1;Vt<Tt.length;Vt++){let X=Tt[Pt],at=Tt[Vt],xt=X.start+X.count,vt=U(at.start,L.width,4),zt=U(X.start,L.width,4);at.start<=xt+1&&vt===zt&&U(at.start+at.count-1,L.width,4)===vt?X.count=Math.max(X.count,at.start+at.count-X.start):(++Pt,Tt[Pt]=at)}Tt.length=Pt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),dt=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let Vt=0,X=Tt.length;Vt<X;Vt++){let at=Tt[Vt],xt=Math.floor(at.start/4),vt=Math.ceil(at.count/4),zt=xt%L.width,Nt=Math.floor(xt/L.width),ie=vt,Mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,zt,Nt,ie,Mt,j,gt,L.data)}H.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function K(H,L,j){let gt=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(gt=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(gt=s.TEXTURE_3D);let ft=S(H,L),Tt=L.source;e.bindTexture(gt,H.__webglTexture,s.TEXTURE0+j);let Pt=n.get(Tt);if(Tt.version!==Pt.__version||ft===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let Mt=ye.getPrimaries(ye.workingColorSpace),de=L.colorSpace===Xi?null:ye.getPrimaries(L.colorSpace),Jt=L.colorSpace===Xi||Mt===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment);let dt=b(L.image,!1,i.maxTextureSize);dt=ne(L,dt);let At=r.convert(L.format,L.colorSpace),Vt=r.convert(L.type),X=P(L.internalFormat,At,Vt,L.normalized,L.colorSpace,L.isVideoTexture);_(gt,L);let at,xt=L.mipmaps,vt=L.isVideoTexture!==!0,zt=Pt.__version===void 0||ft===!0,Nt=Tt.dataReady,ie=y(L,dt);if(L.isDepthTexture)X=v(L.format===Ci,L.type),zt&&(vt?e.texStorage2D(s.TEXTURE_2D,1,X,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,X,dt.width,dt.height,0,At,Vt,null));else if(L.isDataTexture)if(xt.length>0){vt&&zt&&e.texStorage2D(s.TEXTURE_2D,ie,X,xt[0].width,xt[0].height);for(let Mt=0,de=xt.length;Mt<de;Mt++)at=xt[Mt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,at.width,at.height,At,Vt,at.data):e.texImage2D(s.TEXTURE_2D,Mt,X,at.width,at.height,0,At,Vt,at.data);L.generateMipmaps=!1}else vt?(zt&&e.texStorage2D(s.TEXTURE_2D,ie,X,dt.width,dt.height),Nt&&k(L,dt,At,Vt)):e.texImage2D(s.TEXTURE_2D,0,X,dt.width,dt.height,0,At,Vt,dt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){vt&&zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,X,xt[0].width,xt[0].height,dt.depth);for(let Mt=0,de=xt.length;Mt<de;Mt++)if(at=xt[Mt],L.format!==fi)if(At!==null)if(vt){if(Nt)if(L.layerUpdates.size>0){let Jt=Ad(at.width,at.height,L.format,L.type);for(let Ut of L.layerUpdates){let pe=at.data.subarray(Ut*Jt/at.data.BYTES_PER_ELEMENT,(Ut+1)*Jt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,Ut,at.width,at.height,1,At,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,dt.depth,At,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Mt,X,at.width,at.height,dt.depth,0,at.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,dt.depth,At,Vt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Mt,X,at.width,at.height,dt.depth,0,At,Vt,at.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{vt&&zt&&e.texStorage2D(s.TEXTURE_2D,ie,X,xt[0].width,xt[0].height);for(let Mt=0,de=xt.length;Mt<de;Mt++)at=xt[Mt],L.format!==fi?At!==null?vt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Mt,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(s.TEXTURE_2D,Mt,X,at.width,at.height,0,at.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,at.width,at.height,At,Vt,at.data):e.texImage2D(s.TEXTURE_2D,Mt,X,at.width,at.height,0,At,Vt,at.data)}else if(L.isDataArrayTexture)if(vt){if(zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,X,dt.width,dt.height,dt.depth),Nt)if(L.layerUpdates.size>0){let Mt=Ad(dt.width,dt.height,L.format,L.type);for(let de of L.layerUpdates){let Jt=dt.data.subarray(de*Mt/dt.data.BYTES_PER_ELEMENT,(de+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,dt.width,dt.height,1,At,Vt,Jt)}L.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,Vt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,X,dt.width,dt.height,dt.depth,0,At,Vt,dt.data);else if(L.isData3DTexture)vt?(zt&&e.texStorage3D(s.TEXTURE_3D,ie,X,dt.width,dt.height,dt.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,Vt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,X,dt.width,dt.height,dt.depth,0,At,Vt,dt.data);else if(L.isFramebufferTexture){if(zt)if(vt)e.texStorage2D(s.TEXTURE_2D,ie,X,dt.width,dt.height);else{let Mt=dt.width,de=dt.height;for(let Jt=0;Jt<ie;Jt++)e.texImage2D(s.TEXTURE_2D,Jt,X,Mt,de,0,At,Vt,null),Mt>>=1,de>>=1}}else if(L.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Mt=s.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Mt){Mt.appendChild(dt),d.add(L),Mt.onpaint=pe=>{let je=pe.changedElements;for(let ri of d)je.includes(ri.image)&&(ri.needsUpdate=!0)},Mt.requestPaint();return}let de;try{de=Mt.getElementImageDefaultSize(dt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;Mt.requestPaint();return}let Jt=Math.ceil(de.width),Ut=Math.ceil(de.height);if(Jt===0||Ut===0)return;(zt||H.__width!==Jt||H.__height!==Ut)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Jt,Ut,0,s.RGBA,s.UNSIGNED_BYTE,null),H.__width=Jt,H.__height=Ut),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,dt,{width:Jt,height:Ut}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(vt&&zt){let Mt=ce(xt[0]);e.texStorage2D(s.TEXTURE_2D,ie,X,Mt.width,Mt.height)}for(let Mt=0,de=xt.length;Mt<de;Mt++)at=xt[Mt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,Mt,0,0,At,Vt,at):e.texImage2D(s.TEXTURE_2D,Mt,X,At,Vt,at);L.generateMipmaps=!1}else if(vt){if(zt){let Mt=ce(dt);e.texStorage2D(s.TEXTURE_2D,ie,X,Mt.width,Mt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Vt,dt)}else e.texImage2D(s.TEXTURE_2D,0,X,At,Vt,dt);R(L)&&L.mipmapsAutoUpdate===!0&&I(gt),Pt.__version=Tt.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function ut(H,L,j){if(L.image.length!==6)return;let gt=S(H,L),ft=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+j);let Tt=n.get(ft);if(ft.version!==Tt.__version||gt===!0){e.activeTexture(s.TEXTURE0+j);let Pt=ye.getPrimaries(ye.workingColorSpace),ct=L.colorSpace===Xi?null:ye.getPrimaries(L.colorSpace),dt=L.colorSpace===Xi||Pt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let At=L.isCompressedTexture||L.image[0].isCompressedTexture,Vt=L.image[0]&&L.image[0].isDataTexture,X=[];for(let Ut=0;Ut<6;Ut++)!At&&!Vt?X[Ut]=b(L.image[Ut],!0,i.maxCubemapSize):X[Ut]=Vt?L.image[Ut].image:L.image[Ut],X[Ut]=ne(L,X[Ut]);let at=X[0],xt=r.convert(L.format,L.colorSpace),vt=r.convert(L.type),zt=P(L.internalFormat,xt,vt,L.normalized,L.colorSpace),Nt=L.isVideoTexture!==!0,ie=Tt.__version===void 0||gt===!0,Mt=ft.dataReady,de=y(L,at);_(s.TEXTURE_CUBE_MAP,L);let Jt;if(L.isDepthTexture){if(zt=v(L.format===Ci,L.type),ie)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,zt,at.width,at.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,zt,at.width,at.height,0,xt,vt,null)}else if(At){Nt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,de,zt,at.width,at.height);for(let Ut=0;Ut<6;Ut++){Jt=X[Ut].mipmaps;for(let pe=0;pe<Jt.length;pe++){let je=Jt[pe];L.format!==fi?xt!==null?Nt?Mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,je.width,je.height,xt,je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,zt,je.width,je.height,0,je.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,je.width,je.height,xt,vt,je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,zt,je.width,je.height,0,xt,vt,je.data)}}}else{if(Jt=L.mipmaps,Nt&&ie){Jt.length>0&&de++;let Ut=ce(X[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,de,zt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Vt){Nt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,X[Ut].width,X[Ut].height,xt,vt,X[Ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,zt,X[Ut].width,X[Ut].height,0,xt,vt,X[Ut].data);for(let pe=0;pe<Jt.length;pe++){let ri=Jt[pe].image[Ut].image;Nt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,ri.width,ri.height,xt,vt,ri.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,zt,ri.width,ri.height,0,xt,vt,ri.data)}}else{Nt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,xt,vt,X[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,zt,xt,vt,X[Ut]);for(let pe=0;pe<Jt.length;pe++){let je=Jt[pe];Nt?Mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,xt,vt,je.image[Ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,zt,xt,vt,je.image[Ut])}}}R(L)&&L.mipmapsAutoUpdate===!0&&I(s.TEXTURE_CUBE_MAP),Tt.__version=ft.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function yt(H,L,j,gt,ft,Tt){let Pt=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),dt=P(j.internalFormat,Pt,ct,j.normalized,j.colorSpace),At=n.get(L),Vt=n.get(j);if(Vt.__renderTarget=L,!At.__hasExternalTextures){let X=Math.max(1,L.width>>Tt),at=Math.max(1,L.height>>Tt);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,Tt,dt,X,at,L.depth,0,Pt,ct,null):e.texImage2D(ft,Tt,dt,X,at,0,Pt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,H),Ct(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,ft,Vt.__webglTexture,0,We(L)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,gt,ft,Vt.__webglTexture,Tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(H,L,j){if(s.bindRenderbuffer(s.RENDERBUFFER,H),L.depthBuffer){let gt=L.depthTexture,ft=gt&&gt.isDepthTexture?gt.type:null,Tt=v(L.stencilBuffer,ft),Pt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ct(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(L),Tt,L.width,L.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(L),Tt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,H)}else{let gt=L.textures;for(let ft=0;ft<gt.length;ft++){let Tt=gt[ft],Pt=r.convert(Tt.format,Tt.colorSpace),ct=r.convert(Tt.type),dt=P(Tt.internalFormat,Pt,ct,Tt.normalized,Tt.colorSpace);Ct(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We(L),dt,L.width,L.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,We(L),dt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,dt,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(H,L,j){let gt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(L.depthTexture);ft.__renderTarget=L;let Tt=gt?L.depthTexture.image[0]:L.depthTexture.image;(!ft.__webglTexture||Tt.width!==L.width||Tt.height!==L.height)&&(Tt.width=L.width,Tt.height=L.height,L.depthTexture.needsUpdate=!0),gt?T(L.depthTexture,0):St(L.depthTexture,0);let Pt=ft.__webglTexture,ct=We(L),dt=gt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,At=L.depthTexture.format===Ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ei)Ct(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,dt,Pt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,At,dt,Pt,0);else if(L.depthTexture.format===Ci)Ct(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,dt,Pt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,At,dt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(H){let L=n.get(H),j=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let gt=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),gt){let ft=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,gt.removeEventListener("dispose",ft)};gt.addEventListener("dispose",ft),L.__depthDisposeCallback=ft}L.__boundDepthTexture=gt}if(H.depthTexture&&!L.__autoAllocateDepthBuffer)if(j)for(let gt=0;gt<6;gt++)te(L.__webglFramebuffer[gt],H,gt);else H.texture.mipmaps.length>0?te(L.__webglFramebuffer[0],H,0):te(L.__webglFramebuffer,H,0);else if(j){L.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[gt]),L.__webglDepthbuffer[gt]===void 0)L.__webglDepthbuffer[gt]=s.createRenderbuffer(),Rt(L.__webglDepthbuffer[gt],H,!1);else{let ft=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=L.__webglDepthbuffer[gt];s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,Tt)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),Rt(L.__webglDepthbuffer,H,!1);else{let ft=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,Tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(H,L,j){let gt=n.get(H);L!==void 0&&yt(gt.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Le(H)}function Ue(H){let L=H.texture,j=n.get(H),gt=n.get(L);H.addEventListener("dispose",V),F(H);let ft=H.textures,Tt=H.isWebGLCubeRenderTarget===!0,Pt=ft.length>1;if(Pt||(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=L.version,o.memory.textures++),Tt){j.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0){j.__webglFramebuffer[ct]=[];for(let dt=0;dt<L.mipmaps.length;dt++)j.__webglFramebuffer[ct][dt]=s.createFramebuffer()}else j.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(L.mipmaps.length>0){j.__webglFramebuffer=[];for(let ct=0;ct<L.mipmaps.length;ct++)j.__webglFramebuffer[ct]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let ct=0,dt=ft.length;ct<dt;ct++){let At=n.get(ft[ct]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),o.memory.textures++)}if(H.samples>0&&Ct(H)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ct=0;ct<ft.length;ct++){let dt=ft[ct];j.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[ct]);let At=r.convert(dt.format,dt.colorSpace),Vt=r.convert(dt.type),X=P(dt.internalFormat,At,Vt,dt.normalized,dt.colorSpace,H.isXRRenderTarget===!0),at=We(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,j.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(j.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),_(s.TEXTURE_CUBE_MAP,L);for(let ct=0;ct<6;ct++)if(L.mipmaps.length>0)for(let dt=0;dt<L.mipmaps.length;dt++)yt(j.__webglFramebuffer[ct][dt],H,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else yt(j.__webglFramebuffer[ct],H,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);R(L)?I(s.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ct=0,dt=ft.length;ct<dt;ct++){let At=ft[ct],Vt=n.get(At),X=s.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,Vt.__webglTexture),_(X,At),yt(j.__webglFramebuffer,H,At,s.COLOR_ATTACHMENT0+ct,X,0),R(At)&&I(X)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ct=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,gt.__webglTexture),_(ct,L),L.mipmaps.length>0)for(let dt=0;dt<L.mipmaps.length;dt++)yt(j.__webglFramebuffer[dt],H,L,s.COLOR_ATTACHMENT0,ct,dt);else yt(j.__webglFramebuffer,H,L,s.COLOR_ATTACHMENT0,ct,0);R(L)?I(ct):L.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&Le(H)}function $(H){let L=H.textures;for(let j=0,gt=L.length;j<gt;j++){let ft=L[j];if(R(ft)&&ft.mipmapsAutoUpdate===!0){let Tt=B(H),Pt=n.get(ft).__webglTexture;e.bindTexture(Tt,Pt),I(Tt),e.unbindTexture()}}}let $n=[];function Ve(H){if(H.samples>0){if(Ct(H)===!1){let L=H.textures,j=H.width,gt=H.height,ft=s.COLOR_BUFFER_BIT,Tt=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(H),ct=L.length>1;if(ct)for(let At=0;At<L.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<L.length;At++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let Vt=n.get(L[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,j,gt,0,0,j,gt,ft,s.NEAREST),l===!0&&($n.length=0,$n.push(s.COLOR_ATTACHMENT0+At),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&$n.push(Tt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$n))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<L.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let Vt=n.get(L[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let L=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function We(H){return Math.min(i.maxSamples,H.samples)}function Ct(H){let L=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function on(H){let L=o.render.frame;h.get(H)!==L&&(h.set(H,L),H.update())}function ne(H,L){let j=H.colorSpace,gt=H.format,ft=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||j!==to&&j!==Xi&&(ye.getTransfer(j)===be?(gt!==fi||ft!==Bn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",j)),L}function ce(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ot,this.getTextureUnits=it,this.setTextureUnits=Ot,this.setTexture2D=St,this.setTexture2DArray=Gt,this.setTexture3D=x,this.setTextureCube=T,this.rebindTextures=Re,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ct,this.dispose=Q}function dy(s,t){function e(n,i=Xi){let r,o=ye.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===El)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dd)return s.BYTE;if(n===ud)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===vl)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===md)return s.ALPHA;if(n===gd)return s.RGB;if(n===fi)return s.RGBA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Ci)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===ds)return s.RG;if(n===Tl)return s.RG_INTEGER;if(n===Rl)return s.RGBA_INTEGER;if(n===zo||n===No||n===Uo||n===Bo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===zl||n===Nl||n===Ul||n===Fo||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Hl||n===Ol||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===jl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Ho||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends Si{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,M=typeof XRWebGLBinding<"u",g=new Fd,m={},b=e.getContextAttributes(),R=null,I=null,B=[],P=[],v=new bt,y=null,F=null,z=new bn;z.viewport=new Ne;let N=new bn;N.viewport=new Ne;let V=[z,N],q=new yl,O=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=B[ht];return St===void 0&&(St=new dr,B[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=B[ht];return St===void 0&&(St=new dr,B[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=B[ht];return St===void 0&&(St=new dr,B[ht]=St),St.getHandSpace()};function nt(ht){let St=P.indexOf(ht.inputSource);if(St===-1)return;let Gt=B[St];Gt!==void 0&&(Gt.update(ht.inputSource,ht.frame,c||o),Gt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function Z(){i.removeEventListener("select",nt),i.removeEventListener("selectstart",nt),i.removeEventListener("selectend",nt),i.removeEventListener("squeeze",nt),i.removeEventListener("squeezestart",nt),i.removeEventListener("squeezeend",nt),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",lt);for(let ht=0;ht<B.length;ht++){let St=P[ht];St!==null&&(P[ht]=null,B[ht].disconnect(St))}O=null,Q=null,g.reset();for(let ht in m)delete m[ht];if(t.setRenderTarget(R),f=null,u=null,d=null,i=null,I=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),F!==null){let ht=F.camera;ht.fov=F.fov,ht.zoom=F.zoom,ht.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ht){if(i=ht,i!==null){if(R=t.getRenderTarget(),i.addEventListener("select",nt),i.addEventListener("selectstart",nt),i.addEventListener("selectend",nt),i.addEventListener("squeeze",nt),i.addEventListener("squeezestart",nt),i.addEventListener("squeezeend",nt),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",lt),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,x=null,T=null;b.depth&&(T=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=b.stencil?Ci:Ei,x=b.stencil?Bs:ui);let w={colorFormat:e.RGBA8,depthFormat:T,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(w),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),I=new cn(u.textureWidth,u.textureHeight,{format:fi,type:Bn,depthTexture:new ki(u.textureWidth,u.textureHeight,x,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Gt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Gt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),I=new cn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(ht){for(let St=0;St<ht.removed.length;St++){let Gt=ht.removed[St],x=P.indexOf(Gt);x>=0&&(P[x]=null,B[x].disconnect(Gt))}for(let St=0;St<ht.added.length;St++){let Gt=ht.added[St],x=P.indexOf(Gt);if(x===-1){for(let w=0;w<B.length;w++)if(w>=P.length){P.push(Gt),x=w;break}else if(P[w]===null){P[w]=Gt,x=w;break}if(x===-1)break}let T=B[x];T&&T.connect(Gt)}}function rt(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(i===null)return;let St=ht.near,Gt=ht.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Gt=g.depthFar)),q.near=N.near=z.near=St,q.far=N.far=z.far=Gt,(O!==q.near||Q!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),O=q.near,Q=q.far),q.layers.mask=ht.layers.mask|6,z.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;let x=ht.parent,T=q.cameras;rt(q,x);for(let w=0;w<T.length;w++)rt(T[w],x);q.projectionMatrix.copy(z.projectionMatrix),q.projectionMatrixInverse.copy(z.projectionMatrixInverse),F===null&&ht.isPerspectiveCamera&&(F={camera:ht,fov:ht.fov,zoom:ht.zoom}),ot(ht,q,x)};function ot(ht,St,Gt){Gt===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy(Gt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=cr*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ht)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(ht){return m[ht]};let it=null;function Ot(ht,St){if(h=St.getViewerPose(c||o),p=St,h!==null){let Gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(I,f.framebuffer),t.setRenderTarget(I));let x=!1;Gt.length!==q.cameras.length&&(q.cameras.length=0,x=!0);for(let E=0;E<Gt.length;E++){let _=Gt[E],S=null;if(f!==null)S=f.getViewport(_);else{let k=d.getViewSubImage(u,_);S=k.viewport,E===0&&(t.setRenderTargetTextures(I,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(I))}let U=V[E];U===void 0&&(U=new bn,U.layers.enable(E),U.viewport=new Ne,V[E]=U),U.matrix.fromArray(_.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(_.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(S.x,S.y,S.width,S.height),E===0&&(q.matrix.copy(U.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),x===!0&&q.cameras.push(U)}let T=i.enabledFeatures;if(T&&T.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let E=d.getDepthInformation(Gt[0]);E&&E.isValid&&E.texture&&g.init(E,i.renderState)}if(T&&T.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let E=0;E<Gt.length;E++){let _=Gt[E].camera;if(_){let S=m[_];S||(S=new uo,m[_]=S);let U=d.getCameraImage(_);S.sourceTexture=U}}}}for(let Gt=0;Gt<B.length;Gt++){let x=P[Gt],T=B[Gt];x!==null&&T!==void 0&&T.update(x,St,c||o)}it&&it(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),p=null}let Qt=new vp;Qt.setAnimationLoop(Ot),this.setAnimationLoop=function(ht){it=ht},this.dispose=function(){}}},py=new Ee,Ip=new le;Ip.set(-1,0,0,0,1,0,0,0,1);function my(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,R,I){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,I)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),R=b.envMap,I=b.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(I)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ip),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gy(s,t,e,n){let i={},r={};function o(b,R){let I=R.program;n.uniformBlockBinding(b,I,i[b.id])}function a(b,R){let I=i[b.id];I===void 0&&(p(b),I=l(b),i[b.id]=I,b.addEventListener("dispose",g));let B=R.program;n.updateUBOMapping(b,B);let P=t.render.frame;r[b.id]!==P&&(c(b),r[b.id]=P)}function l(b){let R=s.createBuffer(),I=b.__size,B=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,I,B),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function c(b){let R=i[b.id],I=b.uniforms,B=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let P=0,v=I.length;P<v;P++){let y=I[P];if(Array.isArray(y))for(let F=0,z=y.length;F<z;F++)h(y[F],P,F,B);else h(y,P,0,B)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,R,I,B){if(u(b,R,I,B)===!0){let P=b.__offset,v=b.value;if(Array.isArray(v)){let y=0;for(let F=0;F<v.length;F++){let z=v[F],N=M(z,!0);d(z,b.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,P,b.__data)}}function d(b,R,I){typeof b=="number"||typeof b=="boolean"?R[I]=b:b.isMatrix3?(R[I]=b.elements[0],R[I+1]=b.elements[1],R[I+2]=b.elements[2],R[I+3]=0,R[I+4]=b.elements[3],R[I+5]=b.elements[4],R[I+6]=b.elements[5],R[I+7]=0,R[I+8]=b.elements[6],R[I+9]=b.elements[7],R[I+10]=b.elements[8],R[I+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-I),I):b.toArray(R,I)}function u(b,R,I,B){let P=b.value,v=R+"_"+I;if(Array.isArray(P)){B[v]===void 0&&(B[v]=[]);let y=B[v],F=!1;for(let z=0;z<P.length;z++)f(P[z],y,z)===!0&&(F=!0);return F}return f(P,B,v)}function f(b,R,I){if(R[I]===void 0)return typeof b=="number"||typeof b=="boolean"?R[I]=b:ArrayBuffer.isView(b)?R[I]=b.slice():R[I]=b.clone(),!0;{let B=R[I];if(typeof b=="number"||typeof b=="boolean"){if(B!==b)return R[I]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(B.equals(b)===!1)return B.copy(b),!0}}return!1}function p(b){let R=b.uniforms,I=0,B=16;for(let v=0,y=R.length;v<y;v++){let F=Array.isArray(R[v])?R[v]:[R[v]];for(let z=0,N=F.length;z<N;z++){let V=F[z],q=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(R[v])||Array.isArray(V.value),Q=I;for(let Z=0,lt=q.length;Z<lt;Z++){let rt=q[Z],ot=M(rt,O),it=I%B,Ot=it%ot.boundary,Qt=it+Ot;I+=Ot,Qt!==0&&B-Qt<ot.storage&&(I+=B-Qt),Z===0&&(Q=I),I+=ot.storage}let nt=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new nt((I-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}let P=I%B;return P>0&&(I+=B-P),b.__size=I,b.__cache={},this}function M(b,R){let I={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(I.boundary=4,I.storage=4):b.isVector2?(I.boundary=8,I.storage=8):b.isVector3||b.isColor?(I.boundary=16,I.storage=12):b.isVector4?(I.boundary=16,I.storage=16):b.isMatrix3?(I.boundary=16,I.storage=48):b.isMatrix4?(I.boundary=16,I.storage=64):b.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(I.boundary=16,I.storage=b.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function g(b){let R=b.target;R.removeEventListener("dispose",g),s.deleteBuffer(i[R.id]),delete i[R.id],delete r[R.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:o,update:a,dispose:m}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function My(){return Pi===null&&(Pi=new ao(xy,16,16,ds,xn),Pi.name="DFG_LUT",Pi.minFilter=Pn,Pi.magFilter=Pn,Pi.wrapS=Qn,Pi.wrapT=Qn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var lc=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let M=f,g=new Set([Rl,Tl,wl]),m=new Set([Bn,ui,_r,Bs,El,Sl]),b=new Uint32Array(4),R=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,P=null,v=[],y=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,N=!1,V=null,q=null,O=null,Q=null;this._outputColorSpace=Xe;let nt=0,Z=0,lt=null,rt=-1,ot=null,it=new Ne,Ot=new Ne,Qt=null,ht=new pt(0),St=0,Gt=e.width,x=e.height,T=1,w=null,C=null,E=new Ne(0,0,Gt,x),_=new Ne(0,0,Gt,x),S=!1,U=new is,k=new Ja,K=!1,ut=!1,yt=new Ee,Rt=new A,te=new Ne,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ue(){return lt===null?T:1}let $=n;function $n(D,J){return e.getContext(D,J)}let Ve,We,Ct,on,ne,ce,H,L,j,gt,ft,Tt,Pt,ct,dt,At,Vt,X,at,xt,vt,zt,Nt;try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),$===null){let J="webgl2";if($=$n(J,D),$===null)throw $n(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(D){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),se("WebGLRenderer: "+D.message),D}function ie(){Ve=new C1($),Ve.init(),vt=new dy($,Ve),We=new M1($,Ve,t,vt),Ct=new cy($,Ve),We.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),q=$.createFramebuffer(),O=$.createFramebuffer(),Q=$.createFramebuffer(),on=new L1($),ne=new JM,ce=new hy($,Ve,Ct,ne,We,vt,on),H=new A1(z),L=new Im($),zt=new g1($,L),j=new P1($,L,on,zt),gt=new z1($,j,L,zt,on),X=new D1($,We,ce),dt=new y1(ne),ft=new ZM(z,H,Ve,We,zt,dt),Tt=new my(z,ne),Pt=new KM,ct=new iy(Ve),Vt=new m1(z,H,Ct,gt,p,l),At=new ly(z,gt,We),Nt=new gy($,on,We,Ct),at=new x1($,Ve,on),xt=new I1($,Ve,on),on.programs=ft.programs,z.capabilities=We,z.extensions=Ve,z.properties=ne,z.renderLists=Pt,z.shadowMap=At,z.state=Ct,z.info=on}M!==Bn&&(F=new U1(M,e.width,e.height,a,i,r));let Mt=new Hd(z,$);this.xr=Mt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let D=Ve.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ve.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(D){D===void 0||D===T||(T=D,this.setSize(Gt,x,!1))},this.getSize=function(D){return D.set(Gt,x)},this.setSize=function(D,J,st=!0){if(Mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=D,x=J,e.width=Math.floor(D*T),e.height=Math.floor(J*T),st===!0&&(e.style.width=D+"px",e.style.height=J+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(Gt*T,x*T).floor()},this.setDrawingBufferSize=function(D,J,st){Gt=D,x=J,T=st,e.width=Math.floor(D*st),e.height=Math.floor(J*st),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,D,J)},this.setEffects=function(D){if(M===Bn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let J=0;J<D.length;J++)if(D[J].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(it)},this.getViewport=function(D){return D.copy(E)},this.setViewport=function(D,J,st,tt){D.isVector4?E.set(D.x,D.y,D.z,D.w):E.set(D,J,st,tt),Ct.viewport(it.copy(E).multiplyScalar(Ue()).round())},this.getScissor=function(D){return D.copy(_)},this.setScissor=function(D,J,st,tt){D.isVector4?_.set(D.x,D.y,D.z,D.w):_.set(D,J,st,tt),Ct.scissor(Ot.copy(_).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return S},this.setScissorTest=function(D){Ct.setScissorTest(S=D)},this.setOpaqueSort=function(D){w=D},this.setTransparentSort=function(D){C=D},this.getClearColor=function(D){return D.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,st=!0){let tt=0;if(D){let et=!1;if(lt!==null){let It=lt.texture.format;et=g.has(It)}if(et){let It=lt.texture.type,Wt=m.has(It),Lt=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Kt=Lt.r,re=Lt.g,ve=Lt.b;Wt?(b[0]=Kt,b[1]=re,b[2]=ve,b[3]=Ft,$.clearBufferuiv($.COLOR,0,b)):(R[0]=Kt,R[1]=re,R[2]=ve,R[3]=Ft,$.clearBufferiv($.COLOR,0,R))}else tt|=$.COLOR_BUFFER_BIT}J&&(tt|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&$.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),V=D},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),F!==null&&F.dispose(),Vt.dispose(),Pt.dispose(),ct.dispose(),ce.dispose(),ne.dispose(),H.dispose(),gt.dispose(),j.dispose(),zt.dispose(),Nt.dispose(),ft.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",xu),Mt.removeEventListener("sessionend",Mu),vs.stop()};function de(D){D.preventDefault(),vd("WebGLRenderer: Context Lost."),N=!0}function Jt(){vd("WebGLRenderer: Context Restored."),N=!1;let D=on.autoReset,J=At.enabled,st=At.autoUpdate,tt=At.needsUpdate,et=At.type;ie(),on.autoReset=D,At.enabled=J,At.autoUpdate=st,At.needsUpdate=tt,At.type=et}function Ut(D){se("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function pe(D){let J=D.target;J.removeEventListener("dispose",pe),je(J)}function je(D){ri(D),ne.remove(D)}function ri(D){let J=ne.get(D).programs;J!==void 0&&(J.forEach(function(st){ft.releaseProgram(st)}),(D.isShaderMaterial||D.isNodeMaterial)&&ft.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,st,tt,et,It){J===null&&(J=Le);let Wt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Lt=m0(D,J,st,tt,et);Ct.setMaterial(tt,Wt);let Ft=st.index,Kt=1;if(tt.wireframe===!0){if(Ft=j.getWireframeAttribute(st),Ft===void 0)return;Kt=2}let re=st.drawRange,ve=st.attributes.position,Yt=re.start*Kt,Me=(re.start+re.count)*Kt;It!==null&&(Yt=Math.max(Yt,It.start*Kt),Me=Math.min(Me,(It.start+It.count)*Kt)),Ft!==null?(Yt=Math.max(Yt,0),Me=Math.min(Me,Ft.count)):ve!=null&&(Yt=Math.max(Yt,0),Me=Math.min(Me,ve.count));let Ze=Me-Yt;if(Ze<0||Ze===1/0)return;zt.setup(et,tt,Lt,st,Ft);let Be,ze=at;if(Ft!==null&&(Be=L.get(Ft),ze=xt,ze.setIndex(Be)),et.isMesh)tt.wireframe===!0?(Ct.setLineWidth(tt.wireframeLinewidth*Ue()),ze.setMode($.LINES)):ze.setMode($.TRIANGLES);else if(et.isLine){let _n=tt.linewidth;_n===void 0&&(_n=1),Ct.setLineWidth(_n*Ue()),et.isLineSegments?ze.setMode($.LINES):et.isLineLoop?ze.setMode($.LINE_LOOP):ze.setMode($.LINE_STRIP)}else et.isPoints?ze.setMode($.POINTS):et.isSprite&&ze.setMode($.TRIANGLES);if(et.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))ze.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let _n=et._multiDrawStarts,Xt=et._multiDrawCounts,Cn=et._multiDrawCount,Ae=Ft?L.get(Ft).bytesPerElement:1,Es=ne.get(tt).currentProgram.getUniforms();for(let vn=0;vn<Cn;vn++)Es.setValue($,"_gl_DrawID",vn),ze.render(_n[vn]/Ae,Xt[vn])}else if(et.isInstancedMesh)ze.renderInstances(Yt,Ze,et.count);else if(st.isInstancedBufferGeometry){let _n=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Xt=Math.min(st.instanceCount,_n);ze.renderInstances(Yt,Ze,Xt)}else ze.render(Yt,Ze)};function gu(D,J,st,tt){V!==null&&D.isNodeMaterial&&V.setObject(tt,D),K===!0&&dt.setState(D,st,!1),D.transparent===!0&&D.side===oe&&D.forceSinglePass===!1?(D.side=Ke,D.needsUpdate=!0,kr(D,J,tt),D.side=cs,D.needsUpdate=!0,kr(D,J,tt),D.side=oe):kr(D,J,tt)}this.compile=function(D,J,st=null){st===null&&(st=D),V!==null&&V.renderStart(D,J,st),P=ct.get(st),P.init(J),y.push(P),st.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(P.pushLight(et),et.castShadow&&P.pushShadow(et))}),D!==st&&D.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(P.pushLight(et),et.castShadow&&P.pushShadow(et))}),P.setupLights(),V!==null&&V.updateLights(P.state.lightsArray),ut=this.localClippingEnabled,K=dt.init(this.clippingPlanes,ut),K===!0&&dt.setGlobalState(this.clippingPlanes,J),V!==null&&At.render(P.state.shadowsArray,st,J);let tt=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){let Lt=It[Wt];gu(Lt,st,J,et),tt.add(Lt)}else gu(It,st,J,et),tt.add(It)}),P=y.pop(),V!==null&&V.renderEnd(),tt},this.compileAsync=function(D,J,st=null){let tt=this.compile(D,J,st);return new Promise(et=>{function It(){if(tt.forEach(function(Wt){let Ft=ne.get(Wt).currentProgram;(Ft===void 0||Ft.isReady())&&tt.delete(Wt)}),tt.size===0){et(D);return}setTimeout(It,10)}Ve.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let vh=null;function f0(D){vh&&vh(D)}function xu(){vs.stop()}function Mu(){vs.start()}let vs=new vp;vs.setAnimationLoop(f0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(D){vh=D,Mt.setAnimationLoop(D),D===null?vs.stop():vs.start()},Mt.addEventListener("sessionstart",xu),Mt.addEventListener("sessionend",Mu),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(D,J);let st=Mt.enabled===!0&&Mt.isPresenting===!0,tt=F!==null&&(lt===null||st)&&F.begin(z,lt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(J),J=Mt.getCamera()),D.isScene===!0&&D.onBeforeRender(z,D,J,lt),P=ct.get(D,y.length),P.init(J),P.state.textureUnits=ce.getTextureUnits(),y.push(P),yt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?k.setFromArrayCamera(J):U.setFromProjectionMatrix(yt,jn,J.reversedDepth),ut=this.localClippingEnabled,K=dt.init(this.clippingPlanes,ut),B=Pt.get(D,v.length),B.init(),v.push(B),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=z.xr.getDepthSensingMesh();Wt!==null&&Eh(Wt,J,-1/0,z.sortObjects)}Eh(D,J,0,z.sortObjects),B.finish(),V!==null&&V.updateLights(P.state.lightsArray),z.sortObjects===!0&&B.sort(w,C),Re=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Re&&Vt.addToRenderList(B,D),this.info.autoReset===!0&&this.info.reset(),K===!0&&dt.beginShadows();let et=P.state.shadowsArray;if(At.render(et,D,J),K===!0&&dt.endShadows(),(tt&&F.hasRenderPass())===!1){let Wt=B.opaque,Lt=B.transmissive;if(P.setupLights(),J.isArrayCamera){let Ft=J.cameras;if(Lt.length>0)for(let Kt=0,re=Ft.length;Kt<re;Kt++){let ve=Ft[Kt];_u(Wt,Lt,D,ve)}Re&&Vt.render(D);for(let Kt=0,re=Ft.length;Kt<re;Kt++){let ve=Ft[Kt];yu(B,D,ve,ve.viewport)}}else Lt.length>0&&_u(Wt,Lt,D,J),Re&&Vt.render(D),yu(B,D,J)}lt!==null&&Z===0&&(ce.updateMultisampleRenderTarget(lt),ce.updateRenderTargetMipmap(lt)),tt&&F.end(z),D.isScene===!0&&D.onAfterRender(z,D,J),zt.resetDefaultState(),rt=-1,ot=null,y.pop(),y.length>0?(P=y[y.length-1],ce.setTextureUnits(P.state.textureUnits),K===!0&&dt.setGlobalState(z.clippingPlanes,P.state.camera)):P=null,v.pop(),v.length>0?B=v[v.length-1]:B=null,V!==null&&V.renderEnd()};function Eh(D,J,st,tt){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)st=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)P.pushLight(D),D.castShadow&&P.pushShadow(D);else if(D.isSprite){let Wt=J.isArrayCamera?k:U;if(!D.frustumCulled||D.intersectsFrustum(Wt)){tt&&te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(yt);let Lt=gt.update(D),Ft=D.material;Ft.visible&&B.push(D,Lt,Ft,st,te.z,null,J)}}else if(D.isMesh||D.isLine||D.isPoints){let Wt=J.isArrayCamera?k:U;if(!D.frustumCulled||D.intersectsFrustum(Wt)){let Lt=gt.update(D),Ft=D.material;if(tt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),te.copy(D.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),te.copy(Lt.boundingSphere.center)),te.applyMatrix4(D.matrixWorld).applyMatrix4(yt)),Array.isArray(Ft)){let Kt=Lt.groups;for(let re=0,ve=Kt.length;re<ve;re++){let Yt=Kt[re],Me=Ft[Yt.materialIndex];Me&&Me.visible&&B.push(D,Lt,Me,st,te.z,Yt,J)}}else Ft.visible&&B.push(D,Lt,Ft,st,te.z,null,J)}}}let It=D.children;for(let Wt=0,Lt=It.length;Wt<Lt;Wt++)Eh(It[Wt],J,st,tt)}function yu(D,J,st,tt){let{opaque:et,transmissive:It,transparent:Wt}=D;P.setupLightsView(st),K===!0&&dt.setGlobalState(z.clippingPlanes,st),tt&&Ct.viewport(it.copy(tt)),et.length>0&&ia(et,J,st),It.length>0&&ia(It,J,st),Wt.length>0&&ia(Wt,J,st),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function _u(D,J,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[tt.id]===void 0){let Yt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[tt.id]=new cn(1,1,{generateMipmaps:!0,type:Yt?xn:Bn,minFilter:Us,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let It=P.state.transmissionRenderTarget[tt.id],Wt=tt.viewport||it;It.setSize(Wt.z*z.transmissionResolutionScale,Wt.w*z.transmissionResolutionScale);let Lt=z.getRenderTarget(),Ft=z.getActiveCubeFace(),Kt=z.getActiveMipmapLevel();z.setRenderTarget(It),z.getClearColor(ht),St=z.getClearAlpha(),St<1&&z.setClearColor(16777215,.5),z.clear(),Re&&Vt.render(st);let re=z.toneMapping;z.toneMapping=Ai;let ve=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),P.setupLightsView(tt),K===!0&&dt.setGlobalState(z.clippingPlanes,tt),ia(D,st,tt),ce.updateMultisampleRenderTarget(It),ce.updateRenderTargetMipmap(It),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Me=0,Ze=J.length;Me<Ze;Me++){let Be=J[Me],{object:ze,geometry:_n,material:Xt,group:Cn}=Be;if(Xt.side===oe&&ze.layers.test(tt.layers)){let Ae=Xt.side;Xt.side=Ke,Xt.needsUpdate=!0,vu(ze,st,tt,_n,Xt,Cn),Xt.side=Ae,Xt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ce.updateMultisampleRenderTarget(It),ce.updateRenderTargetMipmap(It))}z.setRenderTarget(Lt,Ft,Kt),z.setClearColor(ht,St),ve!==void 0&&(tt.viewport=ve),z.toneMapping=re}function ia(D,J,st){let tt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,It=D.length;et<It;et++){let Wt=D[et],{object:Lt,geometry:Ft,group:Kt}=Wt,re=Wt.material;re.allowOverride===!0&&tt!==null&&(re=tt),Lt.layers.test(st.layers)&&vu(Lt,J,st,Ft,re,Kt)}}function vu(D,J,st,tt,et,It){V!==null&&et.isNodeMaterial&&V.setObject(D,et),D.onBeforeRender(z,J,st,tt,et,It),D.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(z,J,st,tt,D,It),et.transparent===!0&&et.side===oe&&et.forceSinglePass===!1?(et.side=Ke,et.needsUpdate=!0,z.renderBufferDirect(st,J,tt,et,D,It),et.side=cs,et.needsUpdate=!0,z.renderBufferDirect(st,J,tt,et,D,It),et.side=oe):z.renderBufferDirect(st,J,tt,et,D,It),D.onAfterRender(z,J,st,tt,et,It)}function Eu(D){let J=0;for(let st of D)st.texture!==null&&J++;return J}function kr(D,J,st){J.isScene!==!0&&(J=Le);let tt=ne.get(D),et=P.state.lights,It=P.state.shadowsArray,Wt=et.state.version,Lt=ft.getParameters(D,et.state,It,J,st,P.state.lightProbeGridArray),Ft=ft.getProgramCacheKey(Lt),Kt=tt.programs;tt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?J.environment:null,tt.fog=J.fog;let re=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;tt.envMap=H.get(D.envMap||tt.environment,re),tt.envMapRotation=tt.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,Kt===void 0&&(D.addEventListener("dispose",pe),Kt=new Map,tt.programs=Kt,tt.programVariants=new Map);let ve=Kt.get(Ft);if(ve!==void 0){if(tt.currentProgram===ve&&tt.lightsStateVersion===Wt)return bu(D,Lt),ve}else Lt.uniforms=ft.getUniforms(D),V!==null&&D.isNodeMaterial&&V.build(D,st,Lt),D.onBeforeCompile(Lt,z),ve=ft.acquireProgram(Lt,Ft),Kt.set(Ft,ve),tt.uniforms=Lt.uniforms;let Yt=tt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Yt.clippingPlanes=dt.uniform),bu(D,Lt),tt.needsLights=x0(D),tt.lightsStateVersion=Wt,tt.needsLights&&(Yt.ambientLightColor.value=et.state.ambient,Yt.sunLights.value=et.state.sun,Yt.sunLightShadows.value=et.state.sunShadow,Yt.directionalLights.value=et.state.directional,Yt.directionalLightShadows.value=et.state.directionalShadow,Yt.spotLights.value=et.state.spot,Yt.spotLightShadows.value=et.state.spotShadow,Yt.rectAreaLights.value=et.state.rectArea,Yt.ltc_1.value=et.state.rectAreaLTC1,Yt.ltc_2.value=et.state.rectAreaLTC2,Yt.pointLights.value=et.state.point,Yt.pointLightShadows.value=et.state.pointShadow,Yt.hemisphereLights.value=et.state.hemi,Yt.sunShadowMatrix.value=et.state.sunShadowMatrix,Yt.sunShadowCascade.value=et.state.sunShadowCascade,Yt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Yt.spotLightMatrix.value=et.state.spotLightMatrix,Yt.spotLightMap.value=et.state.spotLightMap,Yt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=Eu(P.state.lightProbeGridArray),tt.currentProgram=ve,tt.uniformsList=null,ve}function p0(D,J,st,tt,et){let It=ne.get(D),Wt=It.currentProgram.id+","+tt+","+et,Lt=It.programVariants.get(Wt);return Lt===void 0?(Lt=kr(D,J,st),It.programVariants.set(Wt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=et),Lt}function Su(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=Sr.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function bu(D,J){let st=ne.get(D);st.outputColorSpace=J.outputColorSpace,st.batching=J.batching,st.batchingColor=J.batchingColor,st.instancing=J.instancing,st.instancingColor=J.instancingColor,st.instancingMorph=J.instancingMorph,st.skinning=J.skinning,st.morphTargets=J.morphTargets,st.morphNormals=J.morphNormals,st.morphColors=J.morphColors,st.morphTargetsCount=J.morphTargetsCount,st.numClippingPlanes=J.numClippingPlanes,st.numIntersection=J.numClipIntersection,st.vertexAlphas=J.vertexAlphas,st.vertexTangents=J.vertexTangents,st.toneMapping=J.toneMapping}function m0(D,J,st,tt,et){J.isScene!==!0&&(J=Le),ce.resetTextureUnits();let It=J.fog,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?J.environment:null,Lt=lt===null?z.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ye.workingColorSpace,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Kt=H.get(tt.envMap||Wt,Ft),re=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ve=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!st.morphAttributes.position,Me=!!st.morphAttributes.normal,Ze=!!st.morphAttributes.color,Be=Ai;tt.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Be=z.toneMapping);let ze=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,_n=ze!==void 0?ze.length:0,Xt=ne.get(tt),Cn=P.state.lights;if(K===!0&&(ut===!0||D!==ot)){let He=D===ot&&tt.id===rt;dt.setState(tt,D,He)}let Ae=!1,Es=!1;tt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Cn.state.version||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==Kt||tt.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==dt.numPlanes||Xt.numIntersection!==dt.numIntersection)||Xt.vertexAlphas!==re||Xt.vertexTangents!==ve||Xt.morphTargets!==Yt||Xt.morphNormals!==Me||Xt.morphColors!==Ze||Xt.morphTargetsCount!==_n||Xt.numLightProbeGrids!==Eu(P.state.lightProbeGridArray)?Ae=!0:(Xt.outputColorSpace!==Lt||Xt.toneMapping!==Be)&&(Es=!0):(Ae=!0,Xt.__version=tt.version);let vn=Xt.currentProgram;(Ae===!0||Es===!0)&&(vn=Es===!0?p0(tt,J,et,Lt,Be):kr(tt,J,et),V&&tt.isNodeMaterial&&V.onUpdateProgram(tt,vn,Xt));let sa=!1,Qi=!1,Ss=!1,Se=vn.getUniforms(),fn=Xt.uniforms;if(Ct.useProgram(vn.program)&&(sa=!0,Qi=!0,Ss=!0),tt.id!==rt&&(rt=tt.id,Qi=!0),sa||ot!==D){Ct.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Se.setValue($,"projectionMatrix",D.projectionMatrix),Se.setValue($,"viewMatrix",D.matrixWorldInverse);let an=Se.map.cameraPosition;an!==void 0&&an.setValue($,Rt.setFromMatrixPosition(D.matrixWorld)),We.logarithmicDepthBuffer&&Se.setValue($,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Se.setValue($,"isOrthographic",D.isOrthographicCamera===!0),ot!==D&&(ot=D,Qi=!0,Ss=!0)}if(Xt.needsLights&&(Cn.state.sunShadowMap.length>0&&Se.setValue($,"sunShadowMap",Cn.state.sunShadowMap,ce),Cn.state.directionalShadowMap.length>0&&Se.setValue($,"directionalShadowMap",Cn.state.directionalShadowMap,ce),Cn.state.spotShadowMap.length>0&&Se.setValue($,"spotShadowMap",Cn.state.spotShadowMap,ce),Cn.state.pointShadowMap.length>0&&Se.setValue($,"pointShadowMap",Cn.state.pointShadowMap,ce)),et.isSkinnedMesh){Se.setOptional($,et,"bindMatrix"),Se.setOptional($,et,"bindMatrixInverse");let He=et.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Se.setValue($,"boneTexture",He.boneTexture,ce))}et.isBatchedMesh&&(Se.setOptional($,et,"batchingTexture"),Se.setValue($,"batchingTexture",et._matricesTexture,ce),Se.setOptional($,et,"batchingIdTexture"),Se.setValue($,"batchingIdTexture",et._indirectTexture,ce),Se.setOptional($,et,"batchingColorTexture"),et._colorsTexture!==null&&Se.setValue($,"batchingColorTexture",et._colorsTexture,ce));let oi=st.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&X.update(et,st,vn),(Qi||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,Se.setValue($,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&J.environment!==null&&(fn.envMapIntensity.value=J.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=My()),Qi){if(Se.setValue($,"toneMappingExposure",z.toneMappingExposure),Xt.needsLights&&g0(fn,Ss),It&&tt.fog===!0&&Tt.refreshFogUniforms(fn,It),Tt.refreshMaterialUniforms(fn,tt,T,x,P.state.transmissionRenderTarget[D.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let He=I,an=0;for(let Mi of P.state.lightProbeGridArray)Mi.texture!==null&&(He.textures[an]=Mi.texture,He.min[an]=Mi.boundingBox.min,He.max[an]=Mi.boundingBox.max,He.resolution[an]=Mi.resolution,He.intensity[an]=Mi.intensity,an++);for(let Mi in He)He[Mi].length=an;fn.probesSH.value=He.textures,fn.probesMin.value=He.min,fn.probesMax.value=He.max,fn.probesResolution.value=He.resolution,fn.probesIntensity.value=He.intensity}Sr.upload($,Su(Xt),fn,ce)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Sr.upload($,Su(Xt),fn,ce),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Se.setValue($,"center",et.center),Se.setValue($,"modelViewMatrix",et.modelViewMatrix),Se.setValue($,"normalMatrix",et.normalMatrix),Se.setValue($,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let He=tt.uniformsGroups;for(let an=0,Mi=He.length;an<Mi;an++){let Tu=He[an];Nt.update(Tu,vn),Nt.bind(Tu,vn)}}return vn}function g0(D,J){D.ambientLightColor.needsUpdate=J,D.sunLights.needsUpdate=J,D.sunLightShadows.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function x0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(D,J,st){let tt=ne.get(D);tt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ne.get(D.texture).__webglTexture=J,ne.get(D.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){let st=ne.get(D);st.__webglFramebuffer=J,st.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,st=0){lt=D,nt=J,Z=st;let tt=null,et=!1,It=!1;if(D){let Lt=ne.get(D);if(Lt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer($.FRAMEBUFFER,Lt.__webglFramebuffer),it.copy(D.viewport),Ot.copy(D.scissor),Qt=D.scissorTest,Ct.viewport(it),Ct.scissor(Ot),Ct.setScissorTest(Qt),rt=-1;return}else if(Lt.__webglFramebuffer===void 0)ce.setupRenderTarget(D);else if(Lt.__hasExternalTextures)ce.rebindTextures(D,ne.get(D.texture).__webglTexture,ne.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let re=D.depthTexture;if(Lt.__boundDepthTexture!==re){if(re!==null&&ne.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(D)}}let Ft=D.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let Kt=ne.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Kt[J])?tt=Kt[J][st]:tt=Kt[J],et=!0):D.samples>0&&ce.useMultisampledRTT(D)===!1?tt=ne.get(D).__webglMultisampledFramebuffer:Array.isArray(Kt)?tt=Kt[st]:tt=Kt,it.copy(D.viewport),Ot.copy(D.scissor),Qt=D.scissorTest}else it.copy(E).multiplyScalar(T).round(),Ot.copy(_).multiplyScalar(T).round(),Qt=S;if(st!==0&&(tt=q),Ct.bindFramebuffer($.FRAMEBUFFER,tt)&&Ct.drawBuffers(D,tt),Ct.viewport(it),Ct.scissor(Ot),Ct.setScissorTest(Qt),et){let Lt=ne.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt.__webglTexture,st)}else if(It){let Lt=J;for(let Ft=0;Ft<D.textures.length;Ft++){let Kt=ne.get(D.textures[Ft]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,st,Lt)}}else if(D!==null&&st!==0){let Lt=ne.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Lt.__webglTexture,st)}rt=-1};function wu(D){let J=ne.get(D);return(J.__readFormat!==D.format||J.__readType!==D.type)&&(J.__readFormat=D.format,J.__readType=D.type,J.__formatReadable=We.textureFormatReadable(D.format),J.__typeReadable=We.textureTypeReadable(D.type)),J}this.readRenderTargetPixels=function(D,J,st,tt,et,It,Wt,Lt=0){if(!(D&&D.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ft=Ft[Wt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=Ct.getBoundFramebuffer($.READ_FRAMEBUFFER);Ct.bindFramebuffer($.READ_FRAMEBUFFER,Ft);try{let re=D.textures[Lt],ve=re.format,Yt=re.type;D.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Lt);let Me=wu(re);if(Me.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-tt&&st>=0&&st<=D.height-et&&$.readPixels(J,st,tt,et,vt.convert(ve),vt.convert(Yt),It)}finally{Ct.bindFramebuffer($.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,J,st,tt,et,It,Wt,Lt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ft=Ft[Wt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(J>=0&&J<=D.width-tt&&st>=0&&st<=D.height-et){let Kt=Ct.getBoundFramebuffer($.READ_FRAMEBUFFER);Ct.bindFramebuffer($.READ_FRAMEBUFFER,Ft);let re=D.textures[Lt],ve=re.format,Yt=re.type;D.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Lt);let Me=wu(re);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ze),$.bufferData($.PIXEL_PACK_BUFFER,It.byteLength,$.STREAM_READ),$.readPixels(J,st,tt,et,vt.convert(ve),vt.convert(Yt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer($.READ_FRAMEBUFFER,Kt);let Be=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Yf($,Be,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ze),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,It),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ze),$.deleteSync(Be),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(D.image.width*tt),It=Math.floor(D.image.height*tt),Wt=J!==null?J.x:0,Lt=J!==null?J.y:0;ce.setTexture2D(D,0),Ct.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,st,0,0,Wt,Lt,et,It),Ct.unbindTexture()},this.copyTextureToTexture=function(D,J,st=null,tt=null,et=0,It=0){let Wt,Lt,Ft,Kt,re,ve,Yt,Me,Ze,Be=D.isCompressedTexture?D.mipmaps[It]:D.image;if(st!==null)Wt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Ft=st.isBox3?st.max.z-st.min.z:1,Kt=st.min.x,re=st.min.y,ve=st.isBox3?st.min.z:0;else{let Se=Math.pow(2,-et);Wt=Math.floor(D.width*Se),Lt=Math.floor(D.height*Se),D.isDataArrayTexture?Ft=Be.depth:D.isData3DTexture?Ft=Math.floor(Be.depth*Se):Ft=1,Kt=0,re=0,ve=0}tt!==null?(Yt=tt.x,Me=tt.y,Ze=tt.z):(Yt=0,Me=0,Ze=0);let ze=vt.convert(J.format),_n=vt.convert(J.type),Xt;J.isData3DTexture?(ce.setTexture3D(J,0),Xt=$.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ce.setTexture2DArray(J,0),Xt=$.TEXTURE_2D_ARRAY):(ce.setTexture2D(J,0),Xt=$.TEXTURE_2D),Ct.activeTexture($.TEXTURE0),Ct.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),Ct.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ct.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment);let Cn=Ct.getParameter($.UNPACK_ROW_LENGTH),Ae=Ct.getParameter($.UNPACK_IMAGE_HEIGHT),Es=Ct.getParameter($.UNPACK_SKIP_PIXELS),vn=Ct.getParameter($.UNPACK_SKIP_ROWS),sa=Ct.getParameter($.UNPACK_SKIP_IMAGES);Ct.pixelStorei($.UNPACK_ROW_LENGTH,Be.width),Ct.pixelStorei($.UNPACK_IMAGE_HEIGHT,Be.height),Ct.pixelStorei($.UNPACK_SKIP_PIXELS,Kt),Ct.pixelStorei($.UNPACK_SKIP_ROWS,re),Ct.pixelStorei($.UNPACK_SKIP_IMAGES,ve);let Qi=D.isDataArrayTexture||D.isData3DTexture,Ss=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let Se=ne.get(D),fn=ne.get(J),oi=ne.get(Se.__renderTarget),He=ne.get(fn.__renderTarget);Ct.bindFramebuffer($.READ_FRAMEBUFFER,oi.__webglFramebuffer),Ct.bindFramebuffer($.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let an=0;an<Ft;an++)Qi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(D).__webglTexture,et,ve+an),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(J).__webglTexture,It,Ze+an)),$.blitFramebuffer(Kt,re,Kt+Wt,re+Lt,Yt,Me,Yt+Wt,Me+Lt,$.DEPTH_BUFFER_BIT,$.NEAREST);Ct.bindFramebuffer($.READ_FRAMEBUFFER,null),Ct.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||ne.has(D)){let Se=ne.get(D),fn=ne.get(J);Ct.bindFramebuffer($.READ_FRAMEBUFFER,O),Ct.bindFramebuffer($.DRAW_FRAMEBUFFER,Q);for(let oi=0;oi<Ft;oi++)Qi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Se.__webglTexture,et,ve+oi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Se.__webglTexture,et),Ss?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,fn.__webglTexture,It,Ze+oi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,fn.__webglTexture,It),et!==0?$.blitFramebuffer(Kt,re,Kt+Wt,re+Lt,Yt,Me,Yt+Wt,Me+Lt,$.COLOR_BUFFER_BIT,$.NEAREST):Ss?$.copyTexSubImage3D(Xt,It,Yt,Me,Ze+oi,Kt,re,Wt,Lt):$.copyTexSubImage2D(Xt,It,Yt,Me,Kt,re,Wt,Lt);Ct.bindFramebuffer($.READ_FRAMEBUFFER,null),Ct.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ss?D.isDataTexture||D.isData3DTexture?$.texSubImage3D(Xt,It,Yt,Me,Ze,Wt,Lt,Ft,ze,_n,Be.data):J.isCompressedArrayTexture?$.compressedTexSubImage3D(Xt,It,Yt,Me,Ze,Be.width,Be.height,Ft,ze,Be.data):$.texSubImage3D(Xt,It,Yt,Me,Ze,Wt,Lt,Ft,ze,_n,Be):D.isDataTexture?$.texSubImage2D($.TEXTURE_2D,It,Yt,Me,Wt,Lt,ze,_n,Be.data):D.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,It,Yt,Me,Be.width,Be.height,ze,Be.data):$.texSubImage2D($.TEXTURE_2D,It,Yt,Me,Wt,Lt,ze,_n,Be);Ct.pixelStorei($.UNPACK_ROW_LENGTH,Cn),Ct.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ae),Ct.pixelStorei($.UNPACK_SKIP_PIXELS,Es),Ct.pixelStorei($.UNPACK_SKIP_ROWS,vn),Ct.pixelStorei($.UNPACK_SKIP_IMAGES,sa),It===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&$.generateMipmap(Xt),Ct.unbindTexture()},this.initRenderTarget=function(D){ne.get(D).__webglFramebuffer===void 0&&ce.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ce.setTextureCube(D,0):D.isData3DTexture?ce.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ce.setTexture2DArray(D,0):ce.setTexture2D(D,0),Ct.unbindTexture()},this.resetState=function(){nt=0,Z=0,lt=null,Ct.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yy=new Ds(-1,1,1,-1,0,1),Od=class extends we{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},_y=new Od,ps=class{constructor(t){this._mesh=new Y(_y,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var dc=class extends Wn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ps(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends Wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},uc=class extends Wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dc(Rr),this.copyPass.material.blending=Vi,this.timer=new Eo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(o instanceof Wo?n=!0:o instanceof uc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends Wn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Lp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ar=class s extends Wn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new cn(r,o,{type:xn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new cn(r,o,{type:xn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Lp;this.highPassUniforms=qi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qi.clone(Rr.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader,premultipliedAlpha:!0,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new ps(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ke({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ar.BlurDirectionX=new bt(1,0);Ar.BlurDirectionY=new bt(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mc=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=qi.clone(Xo.uniforms),this.material=new gr({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===To?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Co&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gc=class extends Ps{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new wt;t.deleteAttribute("uv");let e=new Zt({side:Ke}),n=new Zt,i=new Vn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Y(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Dn(t,n,6),a=new pn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Y(t,Cr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Y(t,Cr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Y(t,Cr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Y(t,Cr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Y(t,Cr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Y(t,Cr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cr(s){return new go({color:0,emissive:16777215,emissiveIntensity:s})}function kd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][u]);let p=Dp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?zn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qe(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let M=h.getComponent(u,p);a.setComponent(u+d,p,M)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var vy=new Float64Array(1),kb=new Int32Array(vy.buffer);var pi=5.5,ms=4.2,zp=5.5,Ey=4.2,nn=1,Np=32,xc=Math.PI/2;function Mc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var gs=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new Ee,this.q=new ln,this.e=new Ln,this.vp=new A,this.vs=new A,this.onImpact=null,this.onStep=null,this.dmin=1e9,this.dmax=-1,this.ready=!1}set(t,e,n,i,r,o,a,l,c,h){let d=t*3;this.p[d]=e,this.p[d+1]=n,this.p[d+2]=i,this.r[d]=r,this.r[d+1]=o,this.r[d+2]=a,this.s[d]=l,this.s[d+1]=c,this.s[d+2]=h,this.o[d]=e,this.o[d+1]=n,this.o[d+2]=i,this.s0[d]=l,this.s0[d+1]=c,this.s0[d+2]=h,this.write(t)}write(t){t<this.dmin&&(this.dmin=t),t>this.dmax&&(this.dmax=t);let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,i,r=1){if(this.state[t]!==0)return!1;this.state[t]=1;let o=t*3;return this.v[o]=e,this.v[o+1]=n,this.v[o+2]=i,this.w[o]=(Math.random()-.5)*6*r,this.w[o+1]=(Math.random()-.5)*6*r,this.w[o+2]=(Math.random()-.5)*6*r,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],i=e*e;for(let r=0;r<this.n;r++){if(this.state[r]===0||this.state[r]===4)continue;let o=r*3,a=this.o[o]-t.x,l=this.o[o+2]-t.z;a*a+l*l>i||(this.ps[o]=this.p[o],this.ps[o+1]=this.p[o+1],this.ps[o+2]=this.p[o+2],this.rs[o]=this.r[o],this.rs[o+1]=this.r[o+1],this.rs[o+2]=this.r[o+2],this.state[r]===3&&(this.ps[o]=this.o[o],this.ps[o+1]=this.o[o+1]+60,this.ps[o+2]=this.o[o+2]),this.s[o]=this.s0[o],this.s[o+1]=this.s0[o+1],this.s[o+2]=this.s0[o+2],this.state[r]=4,this.age[r]=0,this.rew.push(r),n.push(r))}return n}update(t){let{p:e,v:n,r:i,w:r,active:o}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let c=this.rew[l],h=c*3;this.age[c]+=t/1.5,a=!0;let d=Math.min(1,this.age[c]),u=d*d*(3-2*d);e[h]=this.ps[h]+(this.o[h]-this.ps[h])*u,e[h+1]=this.ps[h+1]+(this.o[h+1]-this.ps[h+1])*u,e[h+2]=this.ps[h+2]+(this.o[h+2]-this.ps[h+2])*u,i[h]=this.rs[h]*(1-u),i[h+1]=this.rs[h+1]*(1-u),i[h+2]=this.rs[h+2]*(1-u),d>=1&&(i[h]=i[h+1]=i[h+2]=0,this.state[c]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(c)),this.write(c)}for(let l=o.length-1;l>=0;l--){let c=o[l];if(this.state[c]!==1){o[l]=o[o.length-1],o.pop();continue}let h=c*3;if(a=!0,n[h+1]-=Np*t,e[h]+=n[h]*t,e[h+1]+=n[h+1]*t,e[h+2]+=n[h+2]*t,i[h]+=r[h]*t,i[h+1]+=r[h+1]*t,i[h+2]+=r[h+2]*t,this.age[c]+=t,this.onStep&&this.onStep(c),this.state[c]!==1){this.write(c);continue}let d=this.hr?this.hr[c]:this.rad;if(e[h+1]<d){let u=Math.hypot(n[h],n[h+1],n[h+2]);this.onImpact&&-n[h+1]>5&&this.onImpact(c,-n[h+1]),e[h+1]=d,n[h+1]=-n[h+1]*.22,n[h]*=.62,n[h+2]*=.62,r[h]*=.5,r[h+1]*=.5,r[h+2]*=.5,(u<6||this.age[c]>18)&&(this.state[c]=2,this.rubble.push(c),i[h]=Math.round(i[h]/xc)*xc,i[h+2]=Math.round(i[h+2]/xc)*xc,n[h]=n[h+1]=n[h+2]=0,o[l]=o[o.length-1],o.pop())}e[h+1]<-60&&this.kill(c),this.write(c)}if(a||this.dirty){let l=this.mesh.instanceMatrix;l.needsUpdate=!0,this.dirty=!1,this.ready&&this.dmax>=this.dmin&&l.clearUpdateRanges&&(l.clearUpdateRanges(),l.addUpdateRange(this.dmin*16,(this.dmax-this.dmin+1)*16)),this.ready=!0,this.dmin=1e9,this.dmax=-1}}slam(t,e,n){let i=0;for(let r of this.active){let o=r*3,a=t.x-this.p[o],l=t.z-this.p[o+2];Math.hypot(a,l)>e||(this.v[o]=a*.6,this.v[o+2]=l*.6,this.v[o+1]=-n,i++)}return i}attract(t,e,n,i,r,o,a){let{p:l,v:c}=this,h=0;for(let d=this.active.length-1;d>=0;d--){let u=this.active[d],f=u*3,p=t.x-l[f],M=t.y-l[f+1],g=t.z-l[f+2],m=Math.hypot(p,M,g);if(m>e)continue;if(m<r){a&&a(l[f],l[f+1],l[f+2]),this.kill(u),h++;continue}let b=n*(1.2-m/e)*i/m;c[f]+=p*b+-g*b*o,c[f+1]+=M*b+Np*i*.9,c[f+2]+=g*b+p*b*o;let R=1-.6*i;c[f]*=R,c[f+2]*=R}return h}};function Sy(){let t=Mc(7),e=()=>{let c=document.createElement("canvas");return c.width=c.height=128,c},n=e(),i=e(),r=n.getContext("2d"),o=i.getContext("2d");r.fillStyle="#d9d4cb",r.fillRect(0,0,128,128);for(let c=0;c<600;c++)r.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,r.fillRect(t()*128,t()*128,3,3);o.fillStyle="#000",o.fillRect(0,0,128,128),r.fillStyle="rgba(0,0,0,0.18)",r.fillRect(0,0,128,4),r.fillRect(0,0,3,128);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let d=12+c*60,u=12+h*58,f=44,p=42;r.fillStyle="#222",r.fillRect(d-3,u-3,f+6,p+6);let M=t()<.42;r.fillStyle=M?"#ffd68a":t()<.5?"#1c2a40":"#27384f",r.fillRect(d,u,f,p);let g=r.createLinearGradient(d,u,d+f,u+p);g.addColorStop(0,"rgba(255,255,255,0.28)"),g.addColorStop(.5,"rgba(255,255,255,0)"),r.fillStyle=g,r.fillRect(d,u,f,p),r.fillStyle="#1a1a1a",r.fillRect(d+f/2-1,u,2,p),M&&(o.fillStyle="#ff9a3a",o.fillRect(d,u,f,p))}let a=new kn(n),l=new kn(i);return a.colorSpace=Xe,l.colorSpace=Xe,a.anisotropy=8,[a,l]}var Ir=25,ni=12,Nn=64,yc=12,Pr=(s,t)=>{let e=s-ni,n=t-ni;return s>=0&&t>=0&&s<Ir&&t<Ir&&Math.abs(e)<=yc&&Math.abs(n)<=yc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},Rn={x0:-96,x1:96,z0:-416,z1:-32};var qo=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Gd=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],Hs=(s,t,e)=>Gd.some(([n,i])=>Math.hypot(s-n,t-i)<e);function by(s,t){return Math.abs(s)<=1&&t>=-6&&t<=-1?"park":s>=5&&t>=7||s<=-8&&t>=-9&&t<=-3?"indus":Math.abs(s)<=3&&t>=-7&&t<=3||Math.abs(s)<=2&&t>=6&&t<=8?"downtown":Math.hypot(s,t*.9)<8.2?"mid":"resid"}var Up={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},wy=(s,t)=>Math.floor((s+1024)/32)*128+Math.floor((t+1024)/32),_c=class{constructor(t,e=Mc(1337),n={}){this.scene=t,this.rng=e,yc=n.lite?7:12,this.lite=!!n.lite,nn=n.lite?1:2,pi=zp/nn,ms=Ey/nn,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=qo,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return Pr(t,e)}onLand(t,e){return Pr(Math.floor((t+32)/Nn)+ni,Math.floor((e+32)/Nn)+ni)}tileTexture(){let e=512/Nn,n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=Mc(5),o=l=>(l+32)*e;i.fillStyle="#2b2c30",i.fillRect(0,0,512,512);for(let l=0;l<1800;l++)i.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${r()*.06})`,i.fillRect(r()*512,r()*512,4,4);i.fillStyle="#a2a19b",i.fillRect(o(-25),o(-25),50*e,50*e),i.fillStyle="#6f6e6a",i.fillRect(o(-23),o(-23),46*e,46*e),i.fillStyle="#c9c8c2",i.fillRect(o(-25),o(-25),50*e,.4*e),i.fillRect(o(-25),o(24.6),50*e,.4*e),i.fillRect(o(-25),o(-25),.4*e,50*e),i.fillRect(o(24.6),o(-25),.4*e,50*e),i.fillStyle="#d6a92a",i.fillRect(0,o(-25),.4*e,50*e),i.fillRect(512-.4*e,o(-25),.4*e,50*e),i.fillRect(o(-25),0,50*e,.4*e),i.fillRect(o(-25),512-.4*e,50*e,.4*e),i.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let c=-22;c<22;c+=8)i.fillRect(o(l-.12),o(c),.25*e,3.5*e),i.fillRect(o(c),o(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<4;h++){let d=28.8+h*1;i.fillRect(o(l>0?d:-d-.6),o(c>0?25.8:-28),.6*e,2.2*e),i.fillRect(o(l>0?25.8:-28),o(c>0?d:-d-.6),2.2*e,.6*e)}let a=new kn(n);return a.colorSpace=Xe,a.anisotropy=8,a.wrapS=a.wrapT=Qn,a}buildGround(){let t=[],e=[],n=[],i=[],r=0;this.cells=[];for(let c=0;c<Ir;c++)for(let h=0;h<Ir;h++){if(!Pr(c,h))continue;let d=(c-ni)*Nn,u=(h-ni)*Nn,f=Nn/2;this.cells.push([d,u]),t.push(d-f,0,u-f,d+f,0,u-f,d+f,0,u+f,d-f,0,u+f),e.push(0,1,1,1,1,0,0,0);for(let p=0;p<4;p++)i.push(0,1,0);n.push(r,r+2,r+1,r,r+3,r+2),r+=4}let o=new we;o.setAttribute("position",new ee(t,3)),o.setAttribute("uv",new ee(e,2)),o.setAttribute("normal",new ee(i,3)),o.setIndex(n),this.ground=new Y(o,new Zt({map:this.tileTexture(),roughness:.93,side:oe})),this.scene.add(this.ground);let a=new Dn(new wt(Nn,6,Nn),new Zt({color:7829103,roughness:1}),this.cells.length),l=new Ee;this.cells.forEach(([c,h],d)=>{l.makeTranslation(c,-3.05,h),a.setMatrixAt(d,l)}),this.scene.add(a),this.ocean=new Y(new Te(14e3,14e3).rotateX(-Math.PI/2),new Ls({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,i,r,o=.06){this.overlay.push({x:t,z:e,sx:n,sz:i,color:r,y:o})}buildBlocks(){let t=this.rng;for(let e=0;e<Ir;e++)for(let n=0;n<Ir;n++){if(!Pr(e,n))continue;let i=e-ni,r=n-ni,o=i*Nn,a=r*Nn,l=by(i,r);if(this.blocks.push({bx:o,bz:a,kind:l,u:i,v:r}),l!=="park")if(l==="resid"){this.ov(o,a,46,46,new pt().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let c of[-8.4,8.4])this.ov(o,a+c,46,3.4,3158068,.08),this.ov(o+c,a,3.4,46,3158068,.08)}else if(l==="indus"){if(this.ov(o,a,46,46,8092277),r===9){this.ov(o,a,Nn,9,5722956,.09);for(let c of[-1.7,1.7])this.ov(o,a+c,Nn,.35,10132122,.11)}}else this.ov(o,a+0,46,6,3026482,.08),this.ov(o,a,6,46,3026482,.08)}}buildOverlays(){let t=new Te(1,1).rotateX(-Math.PI/2),e=new Zt({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new Dn(t,e,this.overlay.length),i=new Ee,r=new pt;this.overlay.forEach((o,a)=>{i.compose(new A(o.x,o.y,o.z),new ln,new A(o.sx,1,o.sz)),n.setMatrixAt(a,i),n.setColorAt(a,r.set(o.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=Rn.x1-Rn.x0,e=Rn.z1-Rn.z0,n=5.3,i=document.createElement("canvas");i.width=Math.round(t*n),i.height=Math.round(e*n);let r=i.getContext("2d"),o=Mc(21),a=f=>(f-Rn.x0)*n,l=f=>(f-Rn.z0)*n;r.fillStyle="#3d6a2c",r.fillRect(0,0,i.width,i.height);for(let f=0;f<2600;f++)r.fillStyle=`rgba(${o()<.5?"70,120,50":"30,80,30"},0.2)`,r.beginPath(),r.arc(o()*i.width,o()*i.height,(3+o()*14)*n*.5,0,7),r.fill();r.fillStyle="rgba(130,170,80,0.35)";for(let[f,p,M,g]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])r.beginPath(),r.ellipse(a(f),l(p),M*n,g*n,.3,0,7),r.fill();let c=f=>{this.paths.push(f),r.strokeStyle="#cdbd97",r.lineWidth=3.4*n,r.lineCap=r.lineJoin="round",r.beginPath(),f.forEach(([p,M],g)=>g?r.lineTo(a(p),l(M)):r.moveTo(a(p),l(M))),r.stroke()};for(let f of qo){let p=[];for(let M=0;M<=6.4;M+=.25)p.push([f.x+Math.cos(M)*(f.rx+6),f.z+Math.sin(M)*(f.rz+6)]);c(p)}c([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),c([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),c([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),c([[94,-36],[60,-100],[40,-160],[30,-190]]),c([[0,-412],[0,-330],[0,-260],[0,-215]]),c([[0,-36],[0,-100],[0,-150]]),c([[-94,-190],[-60,-190],[-42,-190]]),c([[94,-190],[60,-190],[42,-190]]);for(let f of qo)r.fillStyle="#2a4f66",r.beginPath(),r.ellipse(a(f.x),l(f.z),f.rx*n,f.rz*n,0,0,7),r.fill(),r.strokeStyle="#8a8a7c",r.lineWidth=n,r.stroke();let h=new kn(i);h.colorSpace=Xe,h.anisotropy=8;let d=new Te(t,e).rotateX(-Math.PI/2),u=new Y(d,new Zt({map:h,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));u.position.set((Rn.x0+Rn.x1)/2,.1,(Rn.z0+Rn.z1)/2),this.scene.add(u);for(let f of qo){let p=new Y(new $e(1,48).rotateX(-Math.PI/2),new Ls({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));p.scale.set(f.rx,1,f.rz),p.position.set(f.x,.2,f.z),this.scene.add(p)}}distToPath(t,e){let n=1e9;for(let i of this.paths)for(let r=0;r<i.length-1;r++){let[o,a]=i[r],[l,c]=i[r+1],h=l-o,d=c-a,u=Math.max(0,Math.min(1,((t-o)*h+(e-a)*d)/(h*h+d*d||1)));n=Math.min(n,Math.hypot(t-o-h*u,e-a-d*u))}return n}buildRoundabouts(){let t=new Zt({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new Zt({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new kt({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Gd.forEach(([i,r],o)=>{if(!this.onLand(i,r)||!this.onLand(i+20,r+20)||!this.onLand(i-20,r-20))return;let a=new Y(new $e(23,48).rotateX(-Math.PI/2),t);a.position.set(i,.12,r);let l=new Y(new en(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(i,.14,r);let c=new Y(new $e(9.5,40).rotateX(-Math.PI/2),e);if(c.position.set(i,.16,r),this.scene.add(a,l,c),o===0||o===2){let h=new Y(new he(6.5,7,1.3,24),new Zt({color:12104614,roughness:.8}));h.position.set(i,.7,r);let d=new Y(new $e(5.8,24).rotateX(-Math.PI/2),new Ls({color:3837112,shininess:120,specular:16777215}));d.position.set(i,1.3,r);let u=new Y(new he(.6,1.1,5,10),h.material);u.position.set(i,3.4,r),this.scene.add(h,d,u),this.fountains.push({x:i,z:r})}})}buildBridges(){this.bridges=[];let r=new Zt({color:3487291,roughness:.85}),o=new Zt({color:12172482,roughness:.6,metalness:.4}),a=new Zt({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let c=l*Nn+32,h=p=>Pr(l+ni,p+ni)||Pr(l+1+ni,p+ni);if(!h(3)||!h(6))continue;let d=l===0;if(!d&&(l+13)%3!==0)continue;let u=new Y(new wt(14,1.4,134),r);u.position.set(c,.4,288),this.scene.add(u);let f=new Y(new wt(.4,.05,134),new kt({color:14068010}));f.position.set(c,1.12,288),this.scene.add(f);for(let p of[-1,1]){let M=new Y(new wt(.6,1.4,134),o);M.position.set(c+p*6.8,1.6,288),this.scene.add(M)}for(let p=0;p<4;p++){let M=new Y(new wt(5,8,3),o);M.position.set(c,-3,224+(p+.5)*128/4),this.scene.add(M)}if(this.bridges.push(c),d){for(let I of[-1,1])for(let B of[250,326]){for(let P of[-1,1]){let v=new Y(new wt(3,84,3),a);v.position.set(c+I*10,84/2,B+P*2.5),this.scene.add(v)}for(let P of[30,58,82]){let v=new Y(new wt(2.6,2.4,8),a);v.position.set(c+I*10,P,B),this.scene.add(v)}}for(let I of[80])for(let B of[250,326]){let P=new Y(new wt(23,2.6,2.6),a);P.position.set(c,I,B),this.scene.add(P)}let m=new Zt({color:14211292,metalness:.6,roughness:.4}),b=[];for(let I of[-1,1]){let B=[];for(let P=0;P<=24;P++){let v=P/24;B.push(new A(c+I*10,6+74*(2*v-1)**2,250+76*v))}this.scene.add(new Y(new rs(new Gi(B),60,.5,6),m));for(let P=1;P<24;P++)b.push(B[P].x,B[P].y,B[P].z,B[P].x,1.8,B[P].z);for(let[P,v]of[[250,-1],[326,1]]){let y=[];for(let F=0;F<=8;F++){let z=F/8;y.push(new A(c+I*10,80-78*z,P+v*40*z))}this.scene.add(new Y(new rs(new Gi(y),20,.4,5),m))}}let R=new we;R.setAttribute("position",new ee(b,3)),this.scene.add(new lo(R,new Ti({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=zp,i=(d,u,f,p,M,g)=>e.push({x0:u,z0:f,nx:p*nn,nz:M*nn,nf:g*nn,kind:d,col:Up[d][t()*Up[d].length|0]});for(let d of this.blocks){let{bx:u,bz:f,kind:p,u:M,v:g}=d;if(p==="park")continue;let m=Math.hypot(M,g+2),b=Math.max(0,1-m/9);if(p==="downtown"||p==="mid")for(let[R,I]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let B=u+R,P=f+I;if(Hs(B,P,38))continue;let v=t()<.7?3:4,y=t()<.7?3:4,F;p==="downtown"?(F=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(b,1.1))),b>.5&&t()<.16&&(F=42+(t()*14|0),v=y=4)):(F=3+Math.floor(t()*9),t()<.2&&(F=2+(t()*2|0),v=3,y=3));let z=v*n,N=y*n;i(p,B-z/2+(t()-.5)*(22-z),P-N/2+(t()-.5)*(22-N),v,y,F)}else if(p==="resid")for(let R of[-16.7,0,16.7])for(let I of[-16.7,0,16.7]){if(t()<.22)continue;let B=u+R+(t()-.5)*2,P=f+I+(t()-.5)*2;Hs(B,P,34)||i("resid",B-n,P-n,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let R of[-13,13]){if(t()<.1)continue;let I=t()<.5?3:4,B=u+(t()-.5)*10,P=f+R;Hs(B,P,40)||g===9&&Math.abs(R)<8||(i("indus",B-3*n,P-I*n/2,6,I,2+(t()*2|0)),t()<.35&&i("indus",u+(t()<.5?-20:20),P+(R>0?9:-9)*0,1,1,10+(t()*8|0)))}}let r=0;for(let d of e){d.f1=d.nf,d.f2=d.nf;let u=d.nf/nn,f=d.nx/nn,p=d.nz/nn;u>13&&f>=3&&p>=3&&(d.f1=Math.floor(u*(.55+t()*.15))*nn,u>26&&(d.f2=Math.floor(u*.86)*nn)),d.mx=(f-1>>1)*nn,d.mz=(p-1>>1)*nn,d.idx=new Int32Array(d.nx*d.nz*d.nf).fill(-1),d.base=r;let M=0;for(let g=0;g<d.nx;g++)for(let m=0;m<d.nz;m++)for(let b=0;b<d.nf;b++){let R=b<d.f1?0:b<d.f2?1:2,I=!0,B=0,P=d.nx-1,v=0,y=d.nz-1,F=0,z=d.f1-1;R===1&&(B=nn,P=d.nx-1-nn,v=nn,y=d.nz-1-nn,F=d.f1,z=d.f2-1,I=g>=B&&g<=P&&m>=v&&m<=y),R===2&&(B=d.mx,P=d.mx+nn-1,v=d.mz,y=d.mz+nn-1,F=d.f2,z=d.nf-1,I=g>=B&&g<=P&&m>=v&&m<=y),R===0&&d.f1===d.nf&&(z=d.nf-1),I&&(nn>1&&g>B&&g<P&&m>v&&m<y&&b>F&&b<z||(d.idx[(g*d.nz+m)*d.nf+b]=r+M,M++))}d.count=M,r+=M,d.alive=M}this.total=r;let[o,a]=Sy();this.sideMat=new Zt({map:o,emissiveMap:a,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let l=new Zt({color:12434877,roughness:.9}),c=new Dn(new wt(1,1,1),[this.sideMat,this.sideMat,l,l,this.sideMat,this.sideMat],r);c.frustumCulled=!1,this.chunkMesh=c,this.chunks=new gs(c,r,ms*.5),this.cb=new Int32Array(r),this.cix=new Int16Array(r),this.ciz=new Int16Array(r),this.ciy=new Int16Array(r);let h=new pt;e.forEach((d,u)=>{d.id=u,d.w=d.nx*pi,d.d=d.nz*pi,d.h=d.nf*ms,d.cx=d.x0+d.w/2,d.cz=d.z0+d.d/2,d.r=Math.hypot(d.w,d.d)/2;let f=new pt(d.col);for(let p=0;p<d.nx;p++)for(let M=0;M<d.nz;M++)for(let g=0;g<d.nf;g++){let m=d.idx[(p*d.nz+M)*d.nf+g];m<0||(this.cb[m]=u,this.cix[m]=p,this.ciz[m]=M,this.ciy[m]=g,this.chunks.set(m,d.x0+(p+.5)*pi,(g+.5)*ms,d.z0+(M+.5)*pi,0,0,0,pi,ms,pi),h.copy(f).multiplyScalar(.9+t()*.2),c.setColorAt(m,h))}for(let p=Math.floor((d.x0+1024)/32);p<=Math.floor((d.x0+d.w+1024)/32);p++)for(let M=Math.floor((d.z0+1024)/32);M<=Math.floor((d.z0+d.d+1024)/32);M++){let g=p*128+M,m=this.hash.get(g);m||this.hash.set(g,m=[]),m.push(d)}}),this.buildings=e,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.scene.add(c),this.chunks.onImpact=(d,u)=>{let f=d*3;this.dustCb&&this.dustCb(this.chunks.p[f],1,this.chunks.p[f+2],u)},this.chunks.onStep=d=>this.crush(d),this.chunks.onRestore=d=>{this.destroyed--,this.buildings[this.cb[d]].alive++}}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}alive(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.chunks.state[r]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],i=this.ciz[t],r=this.ciy[t],o=.1+Math.random()*.15;for(let[a,l,c]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let h=this.cell(e,n+a,i+l,r+c);h>=0&&this.chunks.state[h]===0&&this.queueCheck(h,o)}}detachChunk(t,e,n,i,r=1){return this.chunks.detach(t,e,n,i,r)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],i=this.ciz[t],r=this.ciy[t];if(r===0||this.alive(e,n,i,r-1))return!0;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+o,i+a,r)&&this.alive(e,n+o,i+a,r-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let i=this.buildings[this.cb[t]],r=this.cell(i,Math.floor((e.p[n]-i.x0)/pi),Math.floor((e.p[n+2]-i.z0)/pi),Math.floor((e.p[n+1]-ms*.5-.2)/ms));r>=0&&e.state[r]===0&&(this.detachChunk(r,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(!n||(n.t-=t,n.t>0))continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let i=n.c;if(this.chunks.state[i]===0&&!this.supported(i)){let r=i*3,o=this.chunks;this.detachChunk(i,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(o.p[r],o.p[r+1],o.p[r+2],5)}}this.pending.length>8e3&&(this.pending.length=8e3),this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let i=this.hash.get(wy(t,n));if(!i)return null;for(let r of i){if(t<r.x0||n<r.z0||t>r.x0+r.w||n>r.z0+r.d||e>r.h||e<0)continue;let o=this.cell(r,Math.floor((t-r.x0)/pi),Math.floor((n-r.z0)/pi),Math.floor(e/ms));if(o>=0&&this.chunks.state[o]===0)return o}return null}raycast(t,e,n=700,i=2.2){let r=new A,o=0;for(let a=i;a<=n;a+=i){if(r.copy(t).addScaledVector(e,a),r.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(r.x,r.y,r.z)!==null){let l=o,c=a;for(let h=0;h<4;h++){let d=(l+c)/2;r.copy(t).addScaledVector(e,d),this.solidAt(r.x,r.y,r.z)!==null?c=d:l=d}return{point:t.clone().addScaledVector(e,c),dist:c,ground:!1}}o=a}return null}randomTarget(t,e){let n=[];for(let o of this.buildings)o.alive>0&&Math.hypot(o.cx-t.x,o.cz-t.z)<e+o.r&&n.push(o);if(!n.length)return null;let i=n[Math.random()*n.length|0],r=null;for(let o=0;o<10;o++){let a=i.base+(Math.random()*i.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==i.id)continue;let l=this.chunks.p[a*3+1];(!r||l>r.y)&&(r=new A(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return r}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let i=this.chunks,r=0,o=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),c=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),h=Math.max(0,t.y-a.h);if(l*l+c*c+h*h>o)continue;let d=a.base+a.count;for(let u=a.base;u<d;u++){if(i.state[u]!==0)continue;let f=u*3,p=i.p[f]-t.x,M=i.p[f+1]-t.y,g=i.p[f+2]-t.z,m=p*p+M*M+g*g;if(m>o)continue;let b=Math.sqrt(m);if(b>e*.7&&Math.random()>1-(b/e-.7)/.3*.95)continue;let R=1-b/e,I=1/(b+.001),B=n*(.3+.7*R)*(.55+Math.random()*.9);this.detachChunk(u,p*I*B,M*I*B*.8+n*.25*R+Math.random()*6,g*I*B,1.4)&&r++}}for(let a of this.sets){let l=a.p;for(let c=0;c<a.n;c++){if(a.state[c]!==0)continue;let h=c*3,d=l[h]-t.x,u=l[h+1]-t.y,f=l[h+2]-t.z,p=Math.hypot(d,u,f);if(p>e*1.25)continue;let M=1/(p+.01),g=n*.6*(1.2-p/(e*1.25));a.detach(c,d*M*g,Math.max(u*M,.3)*g+8,f*M*g,1.5)}}return r}shockBand(t,e,n,i,r){let o=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let c=Math.hypot(l.cx-t.x,l.cz-t.z);if(c+l.r<e||c-l.r>n)continue;let h=l.base+l.count;for(let d=l.base;d<h;d++){if(o.state[d]!==0)continue;let u=d*3;if(o.p[u+1]>i)continue;let f=o.p[u]-t.x,p=o.p[u+2]-t.z,M=Math.hypot(f,p);if(M<e||M>n)continue;let g=1/(M+.01),m=.6+Math.random()*.8;this.detachChunk(d,f*g*r*.6,r*m*(1.2-o.p[u+1]/i*.6),p*g*r*.6,1.4)&&a++}}for(let l of this.sets)for(let c=0;c<l.n;c++){if(l.state[c]!==0)continue;let h=c*3,d=l.p[h]-t.x,u=l.p[h+2]-t.z,f=Math.hypot(d,u);if(f<e||f>n)continue;let p=1/(f+.01);l.detach(c,d*p*r*.7,r*.9,u*p*r*.7,2)}return a}pull(t,e,n,i,r,o){let a=this.chunks,l=0;for(let c of this.buildings){if(c.alive<=0||Math.hypot(c.cx-t.x,c.cz-t.z)-c.r>e)continue;let h=c.base+c.count;for(let d=c.base;d<h;d++){if(a.state[d]!==0)continue;let u=d*3,f=t.x-a.p[u],p=t.y-a.p[u+1],M=t.z-a.p[u+2],g=Math.hypot(f,p,M);if(!(g>e)&&Math.random()<n*(1.2+5*(1-g/e))*i){let m=1/(g+.01);this.detachChunk(d,f*m*12+(Math.random()-.5)*6,8+Math.random()*10,M*m*12+(Math.random()-.5)*6,1.5)}}}for(let c of this.sets){for(let h=0;h<c.n;h++){if(c.state[h]!==0)continue;let d=h*3,u=t.x-c.p[d],f=t.z-c.p[d+2];Math.hypot(u,f)<e&&Math.random()<n*3*i&&c.detach(h,u*.1,12,f*.1,2)}for(let h of c.rubble)if(c.state[h]===2){let d=h*3;Math.hypot(t.x-c.p[d],t.z-c.p[d+2])<e*.8&&Math.random()<n*2&&(c.wake(h),c.v[d+1]=6)}l+=c.attract(t,e,260*i,n,r,.55,o)}for(let c of a.rubble)if(a.state[c]===2){let h=c*3;Math.hypot(t.x-a.p[h],t.z-a.p[h+2])<e*.8&&Math.random()<n*2.5&&(a.wake(c),a.v[h+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(c=>a.state[c]===2)),l+=a.attract(t,e,300*i,n,r,.55,o),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let h=0;h<6e3&&e.length<n;h++){let d=Rn.x0+4+t()*(Rn.x1-Rn.x0-8),u=Rn.z0+4+t()*(Rn.z1-Rn.z0-8);qo.some(p=>((d-p.x)/(p.rx+5))**2+((u-p.z)/(p.rz+5))**2<1)||Math.sin(d*.045)*Math.cos(u*.05)+Math.sin(d*.11+u*.07)*.5<-.25&&t()<.8||this.distToPath(d,u)<3.4||e.push([d,u])}for(let h of this.blocks)if(h.kind!=="park"){if(h.kind==="resid"){for(let d of[-16.7,0,16.7])for(let u of[-16.7,0,16.7])for(let[f,p]of[[1,1],[-1,-1]])if(t()<.3){let M=h.bx+d+f*8.3,g=h.bz+u+p*8.3;Hs(M,g,26)||e.push([M,g])}}else for(let d=-22;d<=22;d+=11)for(let u of[-1,1])if(!(t()<.5))for(let[f,p]of[[h.bx+d,h.bz+u*26.4],[h.bx+u*26.4,h.bz+d]])Hs(f,p,24)||e.push([f,p])}Gd.forEach(([h,d])=>{if(!(!this.onLand(h,d)||!this.onLand(h+20,d+20)))for(let u=0;u<6;u++)e.push([h+Math.cos(u*1.05)*6.5,d+Math.sin(u*1.05)*6.5])});let i=new he(.35,.5,4,6).toNonIndexed();i.translate(0,2,0);let r=new wn(3.2,1);r.scale(1,1.25,1),r.translate(0,6.4,0);let o=(h,d)=>{let u=new pt(d),f=new Float32Array(h.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f[p]=u.r,f[p+1]=u.g,f[p+2]=u.b;h.setAttribute("color",new qe(f,3))};o(i,5913894),o(r,5212730);let a=new Dn(kd([i,r]),new Zt({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new gs(a,e.length,2.5),c=new pt;e.forEach(([h,d],u)=>{let f=.8+t()*.9;l.set(u,h,.1,d,0,t()*6,0,f,f*(.9+t()*.4),f),c.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(u,c.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(m,b)=>{let R=new pt(b),I=new Float32Array(m.attributes.position.count*3);for(let B=0;B<I.length;B+=3)I[B]=R.r,I[B+1]=R.g,I[B+2]=R.b;m.setAttribute("color",new qe(I,3))},i=new wt(4.4,.9,2).toNonIndexed();i.translate(0,.75,0);let r=new wt(2.3,.75,1.75).toNonIndexed();r.translate(-.2,1.55,0),n(i,16777215),n(r,3160648);let o=this.lite?300:900,a=new Dn(kd([i,r]),new Zt({vertexColors:!0,roughness:.4,metalness:.5}),o);a.frustumCulled=!1;let l=new gs(a,o,.8),c=new pt,h=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],d=(yc+.5)*Nn;for(let m=0;m<o;m++){let b=0,R=0,I=0;for(let B=0;B<40;B++){let P=(Math.floor(t()*26)-13)*Nn+32,v=(t()*2-1)*d,y=(t()<.5?-1:1)*(2+t()*3.2),F=t()<.5;if(b=F?v:P+y,R=F?P+y:v,I=(F?0:e)+(y>0?0:Math.PI),this.onLand(b,R)&&!Hs(b,R,24))break;b=99999}b===99999&&(b=0,R=99999),l.set(m,b,.1,R,0,I,0,1,1,1),c.setHex(h[t()*h.length|0]),a.setColorAt(m,c)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let u=new wt(12,3.2,3).toNonIndexed();u.translate(0,2.4,0);let f=new Dn(u,new Zt({roughness:.6,metalness:.3}),40);f.frustumCulled=!1;let p=new gs(f,40,1.6),M=this.blocks.filter(m=>m.kind==="indus"&&m.v===9);for(let m=0;m<40;m++){if(!M.length){p.set(m,0,.1,99999,0,0,0,1,1,1);continue}let b=M[m/4|0%M.length]||M[0];p.set(m,b.bx-28+m%4*15,.5,b.bz+(m%2?1.7:-1.7)*0,0,0,0,1,1,1),f.setColorAt(m,c.setHex([11680298,3824266,6974042,13144618][m%4]))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f),this.trains=p;let g=[];for(let m of this.blocks)for(let[b,R]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])Hs(m.bx+b,m.bz+R,24)||g.push(m.bx+b,3.6,m.bz+R);this.lamps=new Float32Array(g)}fold(t,e){let n=0,i=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let o=r.base+r.count;for(let a=r.base;a<o;a++){if(i.state[a]!==0)continue;let l=a*3,c=i.p[l]-t.x,h=i.p[l+2]-t.z,d=Math.hypot(c,h);if(d>e)continue;let u=1/(d+1);this.detachChunk(a,-h*u*14+(Math.random()-.5)*8,26+Math.random()*22,c*u*14+(Math.random()-.5)*8,2)&&n++}}for(let r of this.sets)for(let o=0;o<r.n;o++){if(r.state[o]!==0)continue;let a=o*3;Math.hypot(r.p[a]-t.x,r.p[a+2]-t.z)<e&&r.detach(o,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let i of[this.chunks,...this.sets])i.slam(t,e,n)}snap(t,e,n){let i=[],r=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let a=o.base+o.count;for(let l=o.base;l<a;l++){if(r.state[l]!==0||Math.random()>n)continue;let c=l*3;Math.hypot(r.p[c]-t.x,r.p[c+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&i.push([r,l])}}for(let o of this.sets)for(let a=0;a<o.n;a++){if(o.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(o.p[l]-t.x,o.p[l+2]-t.z)<e&&o.detach(a,0,1.5,0,.2)&&i.push([o,a])}return i}rewind(t,e){let n=[];for(let i of[this.chunks,...this.sets])for(let r of i.rewind(t,e))n.push([i,r]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function Bp(s){let t={sun:{value:new A(.5,.2,-.85)},horizon:{value:new A(1,.62,.36)},mid:{value:new A(.55,.38,.58)},top:{value:new A(.08,.12,.3)},cloudA:{value:new A(.95,.5,.35)},cloudB:{value:new A(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new ke({side:Ke,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`}),n=new Y(new qt(6e3,32,24),e);return n.renderOrder=-10,s.add(n),n.set=i=>{t.sun.value.copy(i.sun),t.horizon.value.set(...i.horizon),t.mid.value.set(...i.mid),t.top.value.set(...i.top),t.cloudA.value.set(...i.cloudA),t.cloudB.value.set(...i.cloudB),t.stars.value=i.stars,t.sunGlow.value=i.sunGlow},n}var Fp=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,Hp=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Ty=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Ec=class{constructor(t,e,n,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let r=new we;this.gp=new qe(this.pos,3).setUsage(us),this.gc=new qe(this.col,4).setUsage(us),this.gs=new qe(this.size,1).setUsage(us),r.setAttribute("position",this.gp),r.setAttribute("col",this.gc),r.setAttribute("size",this.gs),this.uniforms={uScale:{value:i}};let o=new ke({uniforms:this.uniforms,vertexShader:Fp,fragmentShader:n?Hp:Ty,transparent:!0,depthWrite:!1,blending:n?ae:Ri});this.points=new mr(r,o),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,i,r,o,a,l,c,h,d,u,f=.5,p=0){let M=this.i;this.i=(M+1)%this.n;let g=M*3;this.pos[g]=t,this.pos[g+1]=e,this.pos[g+2]=n,this.vel[g]=i,this.vel[g+1]=r,this.vel[g+2]=o,this.life[M]=a,this.max[M]=a,this.s0[M]=l,this.s1[M]=c,this.c0[g]=h[0],this.c0[g+1]=h[1],this.c0[g+2]=h[2],this.c1[g]=d[0],this.c1[g+1]=d[1],this.c1[g+2]=d[2],this.a0[M]=u,this.drag[M]=f,this.grav[M]=p}update(t){let{pos:e,vel:n,life:i,max:r,col:o,size:a,s0:l,s1:c,c0:h,c1:d,a0:u,drag:f,grav:p}=this;for(let M=0;M<this.n;M++){if(i[M]<=0){a[M]=0;continue}i[M]-=t;let g=1-Math.max(i[M],0)/r[M],m=M*3,b=M*4,R=Math.max(0,1-f[M]*t);n[m]*=R,n[m+1]=n[m+1]*R-p[M]*t,n[m+2]*=R,e[m]+=n[m]*t,e[m+1]+=n[m+1]*t,e[m+2]+=n[m+2]*t,e[m+1]<.2&&p[M]>0&&(e[m+1]=.2,n[m+1]*=-.3,n[m]*=.8,n[m+2]*=.8),a[M]=l[M]+(c[M]-l[M])*g,o[b]=h[m]+(d[m]-h[m])*g,o[b+1]=h[m+1]+(d[m+1]-h[m+1])*g,o[b+2]=h[m+2]+(d[m+2]-h[m+2])*g,o[b+3]=u[M]*Math.min(1,g*12)*(1-g)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},mi={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},green:{core:[1.4,3.6,1],mid:[.5,2.4,.3],end:[.05,.4,.05],spark:[2.4,3.4,1.2],light:6356816,ring:7405408},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},Sc=class{constructor(t,e,n){this.scene=t,this.camera=e;let r=n.domElement.height/2/Math.tan(mn.degToRad(e.fov)/2);this.add=new Ec(t,14e3,!0,r),this.smoke=new Ec(t,5e3,!1,r),this.uScale=r,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new Vn(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new en(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let o=new $e(1,24);o.rotateX(-Math.PI/2),this._decalGeo=o,this._decalMat=new kt({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(mn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,i=.9){let r=t.length/3,o=new we,a=new Float32Array(r*4),l=new Float32Array(r).fill(n);for(let d=0;d<r;d++)a[d*4]=e[0],a[d*4+1]=e[1],a[d*4+2]=e[2],a[d*4+3]=i;o.setAttribute("position",new qe(t,3)),o.setAttribute("col",new qe(a,4)),o.setAttribute("size",new qe(l,1));let c=new ke({uniforms:{uScale:{value:this.uScale}},vertexShader:Fp,fragmentShader:Hp,transparent:!0,depthWrite:!1,blending:ae}),h=new mr(o,c);return h.frustumCulled=!1,h.visible=!1,this.scene.add(h),this.glows.push(h),h}flashLight(t,e,n,i){let r=this.lights[0];for(let o of this.lights)if(o.t<=0){r=o;break}else o.t<r.t&&(r=o);r.l.position.copy(t),r.l.color.set(e),r.peak=n,r.dur=i,r.t=i}addRing(t,e,n,i,r=!1,o=1){let a=new kt({color:e,transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe});a.color.multiplyScalar(2.2);let l=new Y(this._ringGeo,a);l.position.copy(t),r&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:i,maxR:n,thick:o})}addDecal(t,e,n){if(this.decals.length>90){let r=this.decals.shift();this.scene.remove(r)}let i=new Y(this._decalGeo,this._decalMat);i.position.set(t,.12,e),i.scale.setScalar(n),i.rotation.y=Math.random()*6,this.scene.add(i),this.decals.push(i)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",i={}){let r=mi[n]||mi.fire,{add:o,smoke:a}=this,l=e,c=Math.min(90,14+l*2.2)|0;for(let f=0;f<c;f++){let p=vc(),M=l*(.5+Math.random()*1.6);o.emit(t.x+p[0]*l*.15,t.y+p[1]*l*.15,t.z+p[2]*l*.15,p[0]*M,p[1]*M*.9+l*.4,p[2]*M,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?r.core:r.mid,r.end,.95,2.4,-2)}o.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],r.core,1,0,0);let h=Math.min(150,20+l*4)|0;for(let f=0;f<h;f++){let p=vc(),M=l*(2+Math.random()*4);o.emit(t.x,t.y,t.z,p[0]*M,Math.abs(p[1])*M+l,p[2]*M,.6+Math.random()*1.2,.5+l*.04,.05,r.spark,r.mid,1,.8,30)}let d=Math.min(50,8+l*1.2)|0;for(let f=0;f<d;f++){let p=vc(),M=l*(.2+Math.random()*.6),g=.06+Math.random()*.08;a.emit(t.x+p[0]*l*.3,t.y+Math.abs(p[1])*l*.3,t.z+p[2]*l*.3,p[0]*M,Math.abs(p[1])*M+l*.5+Math.random()*l*.4,p[2]*M,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[g*1.6,g*1.4,g*1.3],[g,g,g],.8,.9,-1.2)}this.flashLight(t,r.light,40+l*14,.5+l*.02),t.y<l*2.2&&!i.noRing&&(this.addRing(new A(t.x,Math.max(.5,t.y*.2),t.z),r.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let u=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+u*.01)))),l>30&&this.flash(.55,"#fff"),r}burst(t,e,n,i,r=1){let o=mi[i]||mi.fire;for(let a=0;a<e;a++){let l=vc(),c=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*c,l[1]*c,l[2]*c,.3+Math.random()*.6,r*(.6+Math.random()),.05,o.spark,o.mid,1,1.2,10)}}dust(t,e,n,i=4,r=5){for(let o=0;o<i;o++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,r*.5,r*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],i=.28,r=0,o=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),c=[],h=new A().subVectors(e,t),d=h.length();for(let f=0;f<=l;f++){let p=f/l,M=t.clone().addScaledVector(h,p);if(f>0&&f<l){let g=d*o*Math.sin(p*Math.PI)*.6+.3;M.x+=(Math.random()-.5)*g*2,M.y+=(Math.random()-.5)*g*2,M.z+=(Math.random()-.5)*g*2}c.push(M)}let u=[];for(let f=0;f<3;f++){let p=new we().setFromPoints(c.map(m=>f===0?m:m.clone().add(new A((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),M=new Ti({color:new pt(n[0],n[1],n[2]).multiplyScalar(f===0?1.6:.8),transparent:!0,blending:ae,depthWrite:!1}),g=new ss(p,M);g.visible=r<=0,g.frustumCulled=!1,this.scene.add(g),u.push(g)}return this.bolts.push({lines:u,t:i,life:i,delay:r,pts:c,color:n}),c}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let i=n.t/n.dur;if(i>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let r=1-(1-i)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*r)),n.m.material.opacity=(1-i)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let i=n.s,r=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*i,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*i,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*i*r,.6,mi.fire.mid,mi.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*i,10*i,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*r,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(o=>o.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(o=>{this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}),this.bolts.splice(e,1);continue}let i=n.t/n.life,r=.6+.4*Math.random();n.lines.forEach(o=>{o.material.opacity=i*r})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function vc(){let s=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-s*s);return[e*Math.cos(t),s,e*Math.sin(t)]}function Vd(){let s=new $t,t=new Zt({color:4870496,metalness:.6,roughness:.4}),e=new kt({color:new pt(1.4,2.6,4.4)}),n=new Y(new he(.09,.09,2.6,8),t);n.position.y=.4,s.add(n);let i=new Y(new he(.55,.55,1.5,14),t);i.rotation.z=Math.PI/2,i.position.y=1.7,s.add(i);for(let o of[-1,1]){let a=new Y(new _e(.4,.5,10),t);a.rotation.z=-o*Math.PI/2,a.position.set(o*1,1.7,0),s.add(a);let l=new Y(new ue(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(o*.5,1.7,0),s.add(l)}let r=new Y(new qt(.16,8,8),e);return r.position.y=-.95,s.add(r),s}var Xn=class{constructor(t,e="king"){let n=e==="mage",i=e==="storm",r=e==="witch",o=e==="titan",a=e==="tech",l=e==="void",c=e==="fire",h=e==="nature",d=e==="trick",u=n||i||r||o||a||l||c||h||d;this.root=new $t,t.add(this.root),this.body=new $t,this.root.add(this.body);let f=new Zt({color:2829622,metalness:.9,roughness:.32}),p=new Zt({color:4869980,metalness:.9,roughness:.28}),M=new Zt({color:3808368,roughness:.85,side:oe}),g=new Zt({color:1904445,roughness:.9,side:oe}),m=new Zt({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new kt({color:new pt(2.5,.8,3.6)});let b=r?new Zt({color:2754320,roughness:.8}):o?f:i?new Zt({color:14672874,roughness:.9}):M;i&&(f.color.set(5858426),p.color.set(9082026),M.color.set(2371662),g.color.set(1383474),m.color.set(6737151),m.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),r&&(f.color.set(5902108),p.color.set(10099760),M.color.set(11538480),g.color.set(4851220),m.color.set(16734842),m.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),o&&(f.color.set(6965910),p.color.set(13214266),M.color.set(3811930),g.color.set(2364736),m.color.set(16765514),m.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(f.color.set(2767442),p.color.set(14673906),p.metalness=1,p.roughness=.18,M.color.set(1920922),g.color.set(1189962),m.color.set(7268607),m.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(f.color.set(328968),p.color.set(1447454),f.metalness=.3,p.metalness=.4,M.color.set(460555),g.color.set(197381),m.color.set(16777215),m.emissive.set(13156607),m.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),c&&(f.color.set(1707272),p.color.set(3807760),M.color.set(9051141),g.color.set(3803650),m.color.set(16747040),m.emissive.set(16734720),m.emissiveIntensity=1.6,this.glow.color.setRGB(4,1.5,.3)),h&&(f.color.set(3811866),p.color.set(5929530),M.color.set(2779690),g.color.set(1194516),m.color.set(10157920),m.emissive.set(4247584),this.glow.color.setRGB(1.4,3.6,.9)),d&&(f.color.set(928282),p.color.set(1919532),M.color.set(1002026),g.color.set(468506),m.color.set(13148746),m.emissive.set(4259728),m.emissiveIntensity=.9,this.glow.color.setRGB(.8,4,1.6)),n&&(f.color.set(13482112),p.color.set(15852733),M.color.set(15722194),g.color.set(2915462),m.color.set(16762960),m.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let R=(z,N,V,q=0,O=0,Q=0)=>{let nt=new Y(N,V);return nt.position.set(q,O,Q),z.add(nt),nt},I=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([z,N])=>new bt(z,N)),B=R(this.body,new mo(I,14),M,0,.1,0);B.scale.set(1,1,.8),R(this.body,new he(.62,.55,.28,12),f,0,2.55,0).scale.z=.8,R(this.body,new wt(.34,.3,.12),m,0,2.55,.5);let P=R(this.body,new he(.78,.6,1.5,10),p,0,3.3,0);P.scale.z=.7,R(this.body,new wt(.5,1,.12),m,0,3.35,.5).material=m,R(this.body,new ue(.72,.06,6,18),f,0,3.95,0).rotation.x=bc();for(let z of[-1,1]){let N=new $t;if(N.position.set(z*.98,3.95,0),this.body.add(N),R(N,new qt(.5,12,8,0,Math.PI*2,0,Math.PI*.6),f).scale.set(1.15,1,1),i&&R(N,new qt(.62,10,8),new Zt({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!u){let V=R(N,new _e(.16,.9,6),p,z*.25,.45,0);V.rotation.z=-z*.5}R(N,new ue(.42,.045,6,16),m,0,.05,0).rotation.x=bc()}this.head=new $t,this.head.position.set(0,4.55,0),this.body.add(this.head);let v=R(this.head,new qt(.62,16,12),b,0,.1,-.05);v.scale.set(1.05,1.15,1.05),!i&&!r&&!o&&!a&&(R(this.head,new _e(.55,.9,12),M,0,.9,-.2).rotation.x=-.35);let y=R(this.head,new qt(.42,16,12),r?new Zt({color:15320754,roughness:.7}):f,0,.05,.22);y.scale.set(.9,1.1,.9),R(this.head,new wt(.5,.28,.2),p,0,-.22,.43),R(this.head,new wt(.08,.5,.1),p,0,.05,.6);for(let z of[-1,1]){let N=R(this.head,new wt(.2,.055,.06),this.glow,z*.17,.12,.6);if(N.rotation.z=-z*.28,!u){let V=R(this.head,new _e(.1,.9,6),p,z*.46,.65,.05);V.rotation.z=-z*.7,V.rotation.x=-.2}}R(this.head,new ue(.46,.04,6,16),m,0,.5,.2).rotation.x=bc()-.2,this.arms=[];for(let z of[-1,1]){let N=new $t;N.position.set(z*1,3.9,0),this.body.add(N);let V=R(N,new he(.2,.17,.95,8),M,0,-.45,0),q=new $t;q.position.set(0,-.95,0),N.add(q),R(q,new he(.2,.15,.9,8),p,0,-.42,0),R(q,new qt(.2,8,6),f,0,0,0);let O=new $t;O.position.set(0,-.95,0),q.add(O),R(O,new wt(.3,.34,.2),f,0,-.12,0);for(let nt=0;nt<4;nt++)R(O,new wt(.055,.26,.06),p,-.1+nt*.067,-.38,0);let Q=R(O,new qt(.14,8,8),this.glow,0,-.2,.14);Q.name="orb",this.arms.push({sh:N,el:q,hand:O,s:z,up:V})}let F=new Te(2.2,3.7,8,12);if(F.translate(0,-1.85,0),this.cape=new Y(F,g),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=F.attributes.position.array.slice(),i){let z=R(this.head,new _e(.36,.95,8),b,0,-.6,.38);z.rotation.x=Math.PI-.15;for(let V of[-1,1]){let q=R(this.head,new _e(.2,1.5,6),b,V*.25,-.85,-.5);q.rotation.x=Math.PI}R(this.head,new ue(.5,.05,6,20),m,0,.45,.15).rotation.x=Math.PI/2,this.hammer=Vd(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){B.visible=!1,this.cape.visible=!1,v.visible=!1,y.visible=!1;for(let N of[-1,1]){R(this.body,new he(.34,.26,1.3,10),p,N*.38,1.85,0),R(this.body,new he(.26,.22,1.2,10),f,N*.38,.65,0),R(this.body,new wt(.5,.3,.85),p,N*.38,.1,.12),R(this.body,new qt(.27,8,8),m,N*.38,1.2,.1);let V=R(this.body,new _e(.12,.5,8),this.glow,N*.38,-.2,0);V.rotation.x=Math.PI}let z=R(this.body,new he(.34,.34,.12,20),this.glow,0,3.55,.5);z.rotation.x=Math.PI/2,z.scale.set(1,1,1),R(this.body,new ue(.4,.06,8,24),p,0,3.55,.52);for(let N=0;N<3;N++)R(this.body,new wt(.14,.7,.1),p,(N-1)*.3,3,.52).rotation.z=(N-1)*.2;R(this.head,new wt(.86,.9,.9),p,0,.05,.05),R(this.head,new wt(.62,.62,.1),f,0,.12,.52),R(this.head,new wt(.4,.5,.1),p,0,-.15,.55);for(let N of[-1,1])R(this.head,new wt(.2,.07,.06),this.glow,N*.17,.2,.585),R(this.head,new wt(.09,.8,.85),p,N*.47,.05,.05);for(let N of this.arms){let V=N.hand.getObjectByName("orb");V&&V.scale.setScalar(2.2),R(N.hand,new he(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new $t,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let z=new Zt({color:197382,roughness:.3,metalness:.6});for(let N=0;N<14;N++){let V=N/14*Math.PI*2,q=2.3+N%3*.5,O=R(this.halo,new _e(.22,1.5+N%4*.35,5),z,Math.cos(V)*q,Math.sin(V)*q,N%2*.4);O.rotation.z=V-Math.PI/2}R(this.halo,new ue(2,.05,6,64),this.glow),R(this.head,new qt(.2,8,8),this.glow,0,.42,.52),R(this.body,new ue(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(c){for(let z=0;z<7;z++){let N=(z-3)*.32,V=R(this.head,new _e(.1,.8+(3-Math.abs(z-3))*.3,6),this.glow,Math.sin(N)*.55,.55+Math.cos(N)*.25,0);V.rotation.z=-N}for(let z of[-1,1])R(this.body,new qt(.62,10,8),m,z*1,4.1,0).scale.set(1.1,.8,1);R(this.body,new ue(.8,.09,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(h){for(let z of[-1,1])for(let N=0;N<3;N++){let V=R(this.head,new _e(.07,.9-N*.15,5),p,z*(.3+N*.12),.6+N*.28,0);V.rotation.z=-z*(.5+N*.35)}for(let z=0;z<9;z++){let N=R(this.body,new qt(.3,8,6),m,Math.cos(z/9*6.28)*.85,4.05,Math.sin(z/9*6.28)*.5);N.scale.set(1,.3,1.6),N.rotation.y=z}R(this.body,new ue(.75,.08,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(d){let z=new Zt({color:1183240,metalness:.9,roughness:.25,emissive:6967312,emissiveIntensity:.5});for(let N of[-1,1]){let V=R(this.head,new ue(1.1,.07,6,24,2.3),z,N*.5,.5,0);V.rotation.z=N>0?.05:Math.PI-.05-2.3+.05,V.rotation.y=0,V.scale.set(.8,1.35,1)}R(this.head,new ue(.6,.08,6,20),z,0,.5,0).rotation.x=bc();for(let N=0;N<6;N++){let V=R(this.body,new Te(.25,2.2+N%3*.7),this.glow,Math.cos(N/6*6.28)*1.5,2.6,Math.sin(N/6*6.28)*.9);V.rotation.y=N,V.material=new kt({color:new pt(.6,3,1.2),transparent:!0,opacity:.45,side:oe,blending:ae,depthWrite:!1})}}if(r){for(let V of[-1,1]){let q=R(this.head,new _e(.1,1.1,6),m,V*.4,.8,.05);q.rotation.z=-V*.55;let O=R(this.head,new _e(.08,.7,6),m,V*.18,.9,.1);O.rotation.z=-V*.25}R(this.head,new _e(.1,.9,6),m,0,.95,.1),R(this.head,new qt(.6,12,10),b,0,0,-.25).scale.set(1.05,1.4,1);for(let V of[-1,1]){let q=R(this.head,new _e(.22,1.7,6),b,V*.45,-.6,-.1);q.rotation.x=Math.PI}let N=R(this.head,new qt(.09,8,8),this.glow,0,.45,.5);for(let V of this.arms){let q=V.hand.getObjectByName("orb");q&&q.scale.setScalar(1.8)}}if(o){R(this.head,new wt(.75,.55,.5),f,0,-.25,.3);for(let V of[-1,1]){let q=R(this.head,new wt(.12,.5,.1),p,V*.3,.45,.45);q.rotation.z=V*.4}R(this.head,new he(.55,.62,.35,12),p,0,.55,-.05);let z=this.arms[0].hand;R(z,new wt(.46,.5,.34),p,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((V,q)=>R(z,new qt(.07,8,8),new kt({color:new pt(V).multiplyScalar(2.2)}),-.17+q%3*.17,-.05-Math.floor(q/3)*.17,.19))}if(n){R(this.head,new qt(.09,10,8),this.glow,0,.42,.58),this.halo=new $t,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[z,N]of[[2.7,.08],[2.05,.05]])R(this.halo,new ue(z,N,8,64),m);for(let z=0;z<12;z++){let N=z/12*Math.PI*2,V=R(this.halo,new wt(.26,.5,.08),this.glow,Math.cos(N)*2.4,Math.sin(N)*2.4,0);V.rotation.z=N}R(this.body,new ue(.66,.1,6,18),m,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new bt,this.vel=new A,this.aimDir=new A(0,0,-1),this._v=new A,this.light=new Vn(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),i=this.handPos(1);return n.add(i).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new A).add(new A(0,0,0))}update(t,e,n,i){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let r=e-this.root.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.root.rotation.y+=r*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let o=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*o-n.z*a,c=n.x*a+n.z*o;this.lean.x+=(-c/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let h=this.cast;for(let p of this.arms){let M=Math.sin(this.t*2+p.s)*.06;p.sh.rotation.z=mn.lerp(p.s*.25+M,p.s*.12,h),p.sh.rotation.x=mn.lerp(.1,-1.45,h),p.el.rotation.x=mn.lerp(-.25,-.15,h)}let d=this.cape.geometry.attributes.position,u=this.capeBase,f=Math.min(1,n.length()/60);for(let p=0;p<d.count;p++){let M=u[p*3],g=u[p*3+1],m=Math.min(1,-g/3.7);d.array[p*3+2]=u[p*3+2]+m*(.35+f*1.4)+Math.sin(this.t*3+g*1.6+M)*.16*m,d.array[p*3]=M+Math.sin(this.t*2+g)*.08*m}d.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function bc(){return Math.PI/2}var Ry="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Ay=`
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
}`,Yo=mn.lerp,Wd=mn.clamp;function Cy(s,t,e,n){let i=s.clone().sub(e),r=i.dot(t),o=i.dot(i)-n*n,a=r*r-o;if(a<0)return null;let l=-r-Math.sqrt(a);return l>0?l:-r+Math.sqrt(a)>0?.01:null}var wc=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new A,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new $t;this.scene.add(t);let e=new Zt({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new Zt({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),i=new Zt({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),r=new wn(70,4),o=r.attributes.position,a=new A;for(let u=0;u<o.count;u++){a.fromBufferAttribute(o,u);let f=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(f),o.setXYZ(u,a.x,a.y,a.z)}r.computeVertexNormals(),this.core=new Y(r,e),t.add(this.core),this.veinMat=new kt({color:new pt(3,.8,.5)}),this.veinBase=new pt(3,.8,.5);for(let u=0;u<22;u++){let f=new A(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),p=new A(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),M=[];for(let g=0;g<=26;g++){let m=g/26,b=f.clone().lerp(p,m).normalize();b.x+=Math.sin(m*19+u)*.04,b.y+=Math.cos(m*23+u)*.04,b.normalize().multiplyScalar(71.2),b.z>52&&Math.hypot(b.x,b.y)<55&&(b.z=52),M.push(b)}t.add(new Y(new rs(new Gi(M),26,.7,4),this.veinMat))}for(let u=0;u<60;u++){let f=new A(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(f.z>.5&&Math.hypot(f.x,f.y)<.8)continue;let p=10+Math.random()*22,M=new Y(new _e(3+Math.random()*4,p,5),n);M.geometry.rotateX(Math.PI/2),M.position.copy(f).multiplyScalar(68),M.lookAt(f.clone().multiplyScalar(200)),t.add(M)}let l=new Y(new he(56,50,26,40,1,!0).rotateX(Math.PI/2),new Zt({color:1182746,roughness:.5,metalness:.6,side:oe}));l.position.z=58,t.add(l);let c=new Y(new ue(56,9,12,56),n);c.position.z=71,t.add(c),this.mawU={time:{value:0},glow:{value:.35}};let h=new Y(new $e(50,48),new ke({uniforms:this.mawU,vertexShader:Ry,fragmentShader:Ay}));h.position.z=52,t.add(h),this.rings=[];for(let[u,f,p,M,g]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let m=new $t;m.position.z=p,t.add(m);for(let b=0;b<u;b++){let R=b/u*Math.PI*2,I=new Y(new _e(3.8,M,6).rotateX(Math.PI/2),i);I.position.set(Math.cos(R)*f,Math.sin(R)*f,0),I.lookAt(0,0,p-0+M*2.2+30),m.add(I)}this.rings.push({g:m,dir:g,spd:.25+.1*Math.abs(g)})}this.eyes=[];let d=new kt({color:new pt(3.4,.4,2.2)});for(let u of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let f=new A(...u).normalize().multiplyScalar(69),p=new Y(new qt(6,14,10),d);p.position.copy(f),p.scale.set(1,.7,1),p.lookAt(f.clone().multiplyScalar(2)),t.add(p),this.eyes.push(p)}this.tent=[];for(let u=0;u<6;u++){let f=u/6*Math.PI*2+.3,p=new A(Math.cos(f),Math.sin(f),-.55).normalize(),M=[];for(let b=0;b<18;b++){let R=new Y(new qt(1,10,8),b%3===2?n:e),I=Yo(11,2.2,b/17);R.scale.setScalar(I),t.add(R),M.push(R)}let g=new A().crossVectors(p,new A(0,1,.2)).normalize(),m=new A().crossVectors(p,g).normalize();this.tent.push({base:p,side:g,up:m,segs:M,ph:u*1.3})}this.rocks=[];for(let u=0;u<30;u++){let f=new Y(new wn(2+Math.random()*6,0),e);t.add(f),this.rocks.push({m:f,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new Vn(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new A(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:Cy(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new A(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,i=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let r=i.pos.x-this.pos.x,o=i.pos.z-this.pos.z,a=Math.hypot(r,o),c=Math.atan2(r,o)-this.yaw;if(c=Math.atan2(Math.sin(c),Math.cos(c)),this.yaw+=c*Math.min(1,t*1.6),this.state!=="dying"){let M=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,g=230+Math.sin(this.time*.6)*14,m=Math.min(1,t*.5),b=a>1?-r/a:0,R=a>1?-o/a:1,I=i.pos.x+b*M,B=i.pos.z+R*M,P=this.state==="intro"?.9:.35;this.pos.x=Yo(this.pos.x,I,Math.min(1,t*P*.6)),this.pos.z=Yo(this.pos.z,B,Math.min(1,t*P*.6)),this.pos.y=Yo(this.pos.y,g,m)}let h=this.state==="dying"?1:0;this.group.position.copy(this.pos),h&&this.group.position.add(new A((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let d=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(M=>{M.g.rotation.z+=t*M.dir*M.spd*d*(1+this.glow*2)}),this.tent.forEach(M=>{let g=M.base.clone().multiplyScalar(60);for(let m=0;m<M.segs.length;m++){let b=m/(M.segs.length-1),R=22*b*b+4*b,I=M.base.clone().addScaledVector(M.side,Math.sin(this.time*1.4+M.ph+m*.35)*.55*b).addScaledVector(M.up,Math.cos(this.time*1.1+M.ph*.7+m*.3)*.45*b).normalize();g.addScaledVector(I,11.5-4*b),M.segs[m].position.copy(g)}}),this.rocks.forEach(M=>{M.a+=t*M.s,M.m.position.set(Math.cos(M.a)*M.r,M.y,Math.sin(M.a)*M.r*.7),M.m.rotation.x+=t,M.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let u=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+u*.5+Math.sin(this.time*3)*.15);for(let M of this.eyes)M.material.color.setRGB(3.4+u*2,.4,2.2-u*1.2);let f=this.attack?this.attack.glow??1:.35;this.glow=Yo(this.glow,f,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let p=this.mouth();if(Math.random()<.7&&n.add.emit(p.x+(Math.random()-.5)*40,p.y+(Math.random()-.5)*40,p.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,p,i):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let M=this.orbs.length-1;M>=0;M--){let g=this.orbs[M];g.m.position.addScaledVector(g.v,t),g.life-=t;let m=g.m.position;n.add.emit(m.x,m.y,m.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let b=m.distanceTo(i.pos)<12,R=m.y<=1||e.city.solidAt(m.x,m.y,m.z)!==null;(b||R||g.life<=0)&&(this.scene.remove(g.m),this.orbs.splice(M,1),e.explode(m.clone(),26,75,"crimson",!0,!0),m.distanceTo(i.pos)<38&&e.hurt(170))}for(let M of this.marks)M.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,i=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(i,r)||1,a=-r/o,l=i/o,c=150;this.attack.T0=new A(n.x-a*c,0,n.z-l*c),this.attack.T1=new A(n.x+a*c,0,n.z+l*c);for(let u of[this.attack.T0,this.attack.T1]){let f=new Y(new en(12,16,32).rotateX(-Math.PI/2),new kt({color:new pt(3,.3,.3),transparent:!0,blending:ae,depthWrite:!1}));f.position.set(u.x,1,u.z),this.scene.add(f),this.marks.push(f)}let h=new we().setFromPoints([this.attack.T0,this.attack.T1]),d=new ss(h,new Ti({color:new pt(3,.3,.3),transparent:!0}));d.position.y=1,d.material.opacity=.8,this.scene.add(d),this.marks.push(d),this.beam=this.beam||{core:new Y(new he(1,1,1,16,1,!0),new kt({color:new pt(5,3.5,4),transparent:!0,blending:ae,depthWrite:!1})),glow:new Y(new he(1,1,1,16,1,!0),new kt({color:new pt(3,.35,1.2),transparent:!0,opacity:.5,blending:ae,depthWrite:!1}))};for(let u of[this.beam.core,this.beam.glow])u.frustumCulled=!1,u.visible=!1,this.scene.add(u)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let i=this.attack,r=this.ctx,o=r.fx;if(i.t+=t,i.kind===0){if(i.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,c=60+Math.random()*80,h=new A(e.x+Math.cos(l)*c,e.y+Math.sin(l)*c,e.z+(Math.random()-.5)*c),d=e.clone().sub(h).multiplyScalar(2.2);o.add.emit(h.x,h.y,h.z,d.x,d.y,d.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}o.doShake(.3+i.t*.25),o.flashLight(e,16726688,400*i.t,.12),i.t>2.4&&(i.phase=1,i.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),r.sfx.boom(5,1),r.sfx.rumble(3.4,1),o.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(i.phase===1){let a=Wd(i.t/3.4,0,1),l=a*a*(3-2*a),c=i.T0.clone().lerp(i.T1,l),h=c.clone().sub(e).normalize(),d=r.city.raycast(e,h,2200,3),u=d?d.point:c.clone(),f=e.distanceTo(u),p=e.clone().add(u).multiplyScalar(.5),M=new ln().setFromUnitVectors(new A(0,1,0),h.clone()),g=1+Math.sin(this.time*40)*.12;for(let[I,B]of[[this.beam.core,3.2*g],[this.beam.glow,9*g]])I.position.copy(p),I.quaternion.copy(M),I.scale.set(B,f,B);i.tick-=t,o.doShake(1),o.flashLight(u,16726656,600,.12);for(let I=0;I<36;I++){let B=Math.random()*f,P=e.clone().addScaledVector(h,B);o.add.emit(P.x+(Math.random()-.5)*8,P.y+(Math.random()-.5)*8,P.z+(Math.random()-.5)*8,h.x*120,h.y*120,h.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let I=0;I<6;I++)o.add.emit(u.x,u.y,u.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);i.tick<=0&&(i.tick=.09,r.city.blast(u,20,52),o.explosion(u,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&o.addFire(new A(u.x,Math.max(0,u.y-3),u.z),14));let m=u.clone().sub(e),b=Wd(n.pos.clone().sub(e).dot(m)/m.lengthSq(),0,1);e.clone().addScaledVector(m,b).distanceTo(n.pos)<20&&r.hurt(260*t),i.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(i.kind===1)if(i.phase===0)i.glow=1,i.t>1&&(i.phase=1,i.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",r.sfx.rumble(5,1),r.sfx.charge(4.5,1));else{let l=Wd(i.t/1.2,0,1);r.city.pull(e,520,t,1.3*l,45,(d,u,f)=>{Math.random()<.2&&o.add.emit(d,u,f,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let d=0;d<90;d++){let u=Math.random()*6.28,f=(Math.random()-.3)*1.2,p=120+Math.random()*380,M=new A(e.x+Math.cos(u)*Math.cos(f)*p,e.y+Math.sin(f)*p*.8,e.z+Math.sin(u)*Math.cos(f)*p),g=e.clone().sub(M).multiplyScalar(.9);o.add.emit(M.x,Math.max(2,M.y),M.z,g.x,g.y,g.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}o.doShake(.6),o.flashLight(e,16726688,500,.1);let c=e.clone().sub(n.pos),h=c.length();if(h<640){let d=150*Math.pow(1-h/640,.75)*l;r.push(c.normalize().multiplyScalar(d*t))}h<55&&r.hurt(420*t),i.t>5.2&&(r.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(i.glow=.9,i.tick-=t,i.tick<=0&&i.shots<9){i.tick=.3,i.shots++,r.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,i.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),c=new Y(new qt(8,14,10),new kt({color:new pt(3.6,.8,1.8)}));c.position.copy(e),this.scene.add(c),this.orbs.push({m:c,v:l.multiplyScalar(190),life:9}),o.burst(e,20,60,"crimson",3)}i.shots>=9&&i.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(new A((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"crimson",!0,!0),n.addRing(i,16736320,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};var Yi=5e5,qn=256,Tc=128,kp=3900,Rc=Math.ceil(kp/qn),Ac=1340,Fn=9e3;function ii(s,t,e){let n=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296}function Xd(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),l=o*o*(3-2*o),c=ii(n,i,e),h=ii(n+1,i,e),d=ii(n,i+1,e),u=ii(n+1,i+1,e);return c+(h-c)*a+(d-c)*l+(c-h-d+u)*a*l}function Py(s,t){return .55*Xd(s/14e3,t/14e3,7)+.3*Xd(s/4200,t/4200,11)+.15*Xd(s/1300,t/1300,13)}function Op(s){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle=s?"#000":"#d8d4cc",e.fillRect(0,0,64,64),[[6,6],[38,6],[6,38],[38,38]].forEach(([r,o],a)=>{e.fillStyle=s?a===2?"#000":"#ffc070":"#24313f",e.fillRect(r,o,20,20)});let i=new kn(t);return i.wrapS=i.wrapT=Cs,i.anisotropy=4,s?i.colorSpace=Xe:i.colorSpace=Xe,i}function Iy(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#7d7f7a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){let r=105+Math.random()*40;e.fillStyle=`rgb(${r},${r+2},${r-4})`,e.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*10,3+Math.random()*10)}e.fillStyle="#2b2d31";for(let i of[0,256])e.fillRect(i-14,0,28,512),e.fillRect(0,i-14,512,28),e.fillRect(i-14+512,0,28,512),e.fillRect(0,i-14+512,512,28);e.fillStyle="#d8c060";for(let i of[0,256])for(let r=0;r<512;r+=32)e.fillRect(i-1,r,2,16),e.fillRect(r,i-1,16,2);e.fillStyle="#5a5c60";for(let i of[0,256])e.fillRect(i-18,0,4,512),e.fillRect(i+14,0,4,512),e.fillRect(0,i-18,512,4),e.fillRect(0,i+14,512,4);let n=new kn(t);return n.wrapS=n.wrapT=Cs,n.colorSpace=Xe,n.anisotropy=8,n.repeat.set(36,36),n}var Cc=class{constructor(t,e){this.scene=t,this.fx=e,this.dead=new Set,this.falling=[],this.cx=1e9,this.cz=1e9,this.n=0,this.killed=0,this.bx=new Float32Array(Fn),this.bz=new Float32Array(Fn),this.bw=new Float32Array(Fn),this.bd=new Float32Array(Fn),this.bh=new Float32Array(Fn),this.by=new Float32Array(Fn),this.cg=new Array(3e4),this.cc=new Int16Array(3e4*3),this.cb=new Uint8Array(3e4),this.key=new Float64Array(Fn),this.top=new Int32Array(Fn),this.col=new Float32Array(Fn*3),this.gone=new Uint8Array(Fn);let n=Op(!1),i=Op(!0);this.mat=new Zt({map:n,emissiveMap:i,emissive:16777215,emissiveIntensity:.6,roughness:.7,metalness:.25}),this.mat.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`)},this.mesh=new Dn(new wt(1,1,1).translate(0,.5,0),this.mat,Fn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceColor=new Oi(new Float32Array(Fn*3),3),this.mesh.instanceMatrix.setUsage(us),t.add(this.mesh);let r=Iy();this.land=new Y(new Te(9216,9216).rotateX(-Math.PI/2),new Zt({map:r,roughness:.95,metalness:0})),this.land.material.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("void main() {",`void main() { if (abs(vWp.x) < ${Ac.toFixed(1)} && abs(vWp.z) < ${Ac.toFixed(1)}) discard;`)},this.land.position.y=-.05,this.land.receiveShadow=!1,t.add(this.land),this.m=new Ee,this.q=new ln,this.s=new A,this.p=new A,this.c=new pt;let o=3e4;this.MC=o,this.cmesh=new Dn(new wt(1,1,1),this.mat,o),this.cmesh.frustumCulled=!1,this.cmesh.count=o,this.cmesh.instanceColor=new Oi(new Float32Array(o*3),3),this.cmesh.instanceMatrix.setUsage(us),this.bs=new gs(this.cmesh,o,4),this.bs.hr=new Float32Array(o);for(let a=0;a<o;a++)this.bs.state[a]=3,this.bs.set(a,0,-9999,0,0,0,0,0,0,0);this.free=[];for(let a=o-1;a>=0;a--)this.free.push(a);this.groups=[],this.pend=[],this.ax=0,this.az=0,this.cmesh.position.set(0,0,0),t.add(this.cmesh),this.bs.onImpact=(a,l)=>{if(l>22&&this.dustBudget>0&&Math.random()<.12){this.dustBudget--;let c=a*3;this.fx.dust(this.bs.p[c]+this.ax,2,this.bs.p[c+2]+this.az,5,12)}},this.dustBudget=0,this.hit=null}shatter(t){let e=this.bw[t],n=this.bd[t],i=this.bh[t],r=this.top[t],o=r>=0?this.bh[r]:0,a=Math.max(3,Math.min(8,Math.round(e/8))),l=Math.max(3,Math.min(8,Math.round(n/8))),c=Math.max(4,Math.min(26,Math.ceil(i/7))),h=o>0?3:0,d=c+h,u=(O,Q,nt)=>O===0||Q===0||O===a-1||Q===l-1||nt===0||nt===c-1,f=h;for(let O=0;O<a;O++)for(let Q=0;Q<l;Q++)for(let nt=0;nt<c;nt++)u(O,Q,nt)&&f++;if(f>this.free.length){let O=this.groups.shift();if(O)for(let Q of O.ids)this.bs.kill(Q),this.free.push(Q),O.alive=!1}if(f>this.free.length)return!1;let p=this.bx[t],M=this.bz[t];if(this.groups.length===0&&Math.hypot(p-this.ax,M-this.az)>3e3)this.ax=p,this.az=M,this.cmesh.position.set(this.ax,0,this.az);else if(Math.hypot(p-this.ax,M-this.az)>3e4)return!1;let g={nx:a,nz:l,nf:d,nfm:c,ids:[],idx:new Int32Array(a*l*d).fill(-1),alive:!0,nxt:0,hit:this.hit},m=e/a,b=n/l,R=i/c,I=o/Math.max(1,h),B=this.bs,P=this.c.setRGB(this.col[t*3],this.col[t*3+1],this.col[t*3+2]),v=(O,Q,nt,Z,lt,rt,ot,it,Ot)=>{let Qt=this.free.pop();g.idx[(O*l+Q)*d+nt]=Qt,g.ids.push(Qt),B.state[Qt]=0,B.hr[Qt]=it/2,B.set(Qt,Z-this.ax,lt,rt-this.az,0,0,0,ot,it,Ot),this.cmesh.setColorAt(Qt,P.clone().multiplyScalar(.92+Math.random()*.16)),this.cb[Qt]=0,this.cg[Qt]=g,this.cc[Qt*3]=O,this.cc[Qt*3+1]=Q,this.cc[Qt*3+2]=nt};for(let O=0;O<a;O++)for(let Q=0;Q<l;Q++)for(let nt=0;nt<c;nt++)u(O,Q,nt)&&v(O,Q,nt,p-e/2+(O+.5)*m,(nt+.5)*R,M-n/2+(Q+.5)*b,m,R,b);let y=a-1>>1,F=l-1>>1;for(let O=0;O<h;O++)v(y,F,c+O,p,i+(O+.5)*I,M,e*.62,I,n*.62);this.cmesh.instanceMatrix.needsUpdate=!0,this.cmesh.instanceColor.needsUpdate=!0,this.groups.push(g);let z=this.hit,N=this.bs,V=0,q=(O,Q)=>{let nt=O*3,Z=N.p[nt]+this.ax-(z?z.c.x:p),lt=N.p[nt+2]+this.az-(z?z.c.z:M),rt=Math.hypot(Z,lt)+.01,ot=(z?z.f:30)*Q*(.5+Math.random()*.8);this.detach(g,O,Z/rt*ot,6+Math.random()*14+ot*.25,lt/rt*ot,1.2)};for(let O of g.ids){let Q=O*3;z&&z.c.distanceTo(this.p.set(N.p[Q]+this.ax,N.p[Q+1],N.p[Q+2]+this.az))<z.R*.55&&(q(O,1),V++)}if(!V)for(let O of g.ids)this.cc[O*3+2]===0&&Math.random()<.6&&(q(O,.25),V++);return!0}detach(t,e,n,i,r,o){if(!this.bs.detach(e,n,i,r,o))return!1;let a=this.cc[e*3],l=this.cc[e*3+1],c=this.cc[e*3+2];for(let[h,d,u]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let f=this.cell(t,a+h,l+d,c+u);f>=0&&this.bs.state[f]===0&&this.pend.push({c:f,t:.12+Math.random()*.2})}return!0}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}live(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.bs.state[r]===0}supportedBlock(t){let e=this.cg[t],n=this.cc[t*3],i=this.cc[t*3+1],r=this.cc[t*3+2];if(r===0||this.live(e,n,i,r-1))return!0;if(r>=e.nfm)return!1;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.live(e,n+o,i+a,r)&&this.live(e,n+o,i+a,r-1))return!0;return!1}setWin(t){this.mat.emissiveIntensity=t*.55}gen(t,e){let n=Math.floor(t/qn),i=Math.floor(e/qn);this.cx=n,this.cz=i;let r=0;this.baseX=n*qn,this.baseZ=i*qn,this.mesh.position.set(this.baseX,0,this.baseZ);let o=[[.78,.76,.72],[.62,.66,.72],[.7,.62,.5],[.5,.56,.66],[.82,.8,.76],[.46,.5,.56],[.72,.5,.42]];for(let a=n-Rc;a<=n+Rc;a++)for(let l=i-Rc;l<=i+Rc;l++)for(let c=0;c<4;c++){let h=a*qn+(c&1)*Tc+Tc/2,d=l*qn+(c>>1)*Tc+Tc/2;if(Math.abs(h)<Ac+40&&Math.abs(d)<Ac+40||Math.abs(h)>Yi||Math.abs(d)>Yi||Math.hypot(h-t,d-e)>kp)continue;let u=((a+4096)*8192+(l+4096))*4+c;if(this.dead.has(u))continue;let f=Py(h,d),p=ii(a,l,c*3+1),M=ii(a,l,c*3+2),g=ii(a,l,c*3+3);if(p<.1-f*.08)continue;if(r>=Fn-2)break;let m=40+M*54,b=40+g*54,R=14+Math.pow(ii(a,l,c+40),2)*(30+f*f*520),I=(ii(a,l,c+50)-.5)*10,B=(ii(a,l,c+60)-.5)*10,P=o[ii(a,l,c+70)*o.length|0],v=.85+ii(a,l,c+80)*.3,y=-1,F=r++;this.bx[F]=h+I,this.bz[F]=d+B,this.bw[F]=m,this.bd[F]=b,this.bh[F]=R,this.by[F]=0,this.key[F]=u,this.gone[F]=0,this.top[F]=-1,this.col.set([P[0]*v,P[1]*v,P[2]*v],F*3),R>90&&r<Fn-2&&(y=r++,this.bx[y]=h+I,this.bz[y]=d+B,this.bw[y]=m*.62,this.bd[y]=b*.62,this.bh[y]=R*.35,this.by[y]=R,this.key[y]=u,this.gone[y]=0,this.top[y]=-2,this.col.set([P[0]*v*.9,P[1]*v*.9,P[2]*v],y*3),this.top[F]=y)}this.n=r,this.mesh.count=r,this.falling.length=0;for(let a=0;a<r;a++)this.write(a,1,0),this.mesh.setColorAt(a,this.c.setRGB(this.col[a*3],this.col[a*3+1],this.col[a*3+2]));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}write(t,e,n){this.p.set(this.bx[t]-this.baseX,this.by[t]*(this.top[t]===-2,1),this.bz[t]-this.baseZ),this.s.set(this.bw[t],Math.max(.001,this.bh[t]*e),this.bd[t]),this.q.setFromAxisAngle(this.p.set(1,0,0),0),n&&this.q.setFromEuler(new Ln(n*.12,0,n*.08)),this.p.set(this.bx[t]-this.baseX,this.by[t]*e,this.bz[t]-this.baseZ),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(t,this.m)}kill(t){if(this.gone[t])return;this.gone[t]=1,this.dead.add(this.key[t]),this.killed++;let e=this.top[t];e>=0&&!this.gone[e]&&(this.gone[e]=1),this.shatter(t)?(this.write(t,1e-4,0),e>=0&&this.write(e,1e-4,0),this.mesh.instanceMatrix.needsUpdate=!0):(this.falling.push({i:t,t:0}),e>=0&&this.falling.push({i:e,t:0})),this.fxBudget>0&&(this.fxBudget--,this.fx.dust(this.bx[t],Math.min(30,this.bh[t]*.4),this.bz[t],6,14),Math.random()<.3&&this.fx.addFire(new A(this.bx[t],3,this.bz[t]),7))}scan(t,e,n,i){this.fxBudget=40,this.dustBudget=30;let r=0;for(let o=0;o<this.n;o++){if(this.gone[o]||this.top[o]===-2)continue;let a=this.bx[o]-t,l=this.bz[o]-e;a*a+l*l>(n+70)*(n+70)||i(o,a,l)&&(this.kill(o),r++)}return r}blast(t,e){return this.hit={c:t.clone?t.clone():t,R:e,f:45},this.scan(t.x,t.z,e,(n,i,r)=>{let o=Math.max(0,Math.abs(i)-this.bw[n]/2),a=Math.max(0,Math.abs(r)-this.bd[n]/2),l=Math.max(0,t.y-this.bh[n]*1.2);return o*o+a*a+l*l<e*e*1.1})}band(t,e,n,i){return this.hit={c:t,R:0,f:55},this.scan(t.x,t.z,n,(r,o,a)=>{let l=Math.hypot(o,a);return l>=e-20&&l<=n+20&&this.by[r]<i})}disc(t,e,n){return this.hit={c:t,R:0,f:40},this.scan(t.x,t.z,e,(i,r,o)=>Math.hypot(r,o)<e&&Math.random()<n)}update(t,e){let n=Math.floor(t.x/qn),i=Math.floor(t.z/qn);this.land.position.set(Math.round(t.x/qn)*qn,-.05,Math.round(t.z/qn)*qn),(n!==this.cx||i!==this.cz)&&this.gen(t.x,t.z);for(let r=this.pend.length-1;r>=0;r--){let o=this.pend[r];if(o.t-=e,o.t>0)continue;this.pend[r]=this.pend[this.pend.length-1],this.pend.pop();let a=o.c;this.bs.state[a]!==0||!this.cg[a]||!this.cg[a].alive||this.supportedBlock(a)||this.detach(this.cg[a],a,(Math.random()-.5)*6,-1,(Math.random()-.5)*6,.6)}if(this.pend.length>6e3&&(this.pend.length=6e3),this.bs.update(e),this.falling.length){for(let r=this.falling.length-1;r>=0;r--){let o=this.falling[r];o.t+=e;let a=Math.min(1,o.t/.9);this.write(o.i,1-a*a,a),a>=1&&(this.write(o.i,1e-4,0),this.falling.splice(r,1))}this.mesh.instanceMatrix.needsUpdate=!0}}};function Gp(s){let{fx:t,city:e,sfx:n,P:i,look:r,scene:o,explode:a,later:l,vol:c,gaim:h,gboss:d,aimBoss:u,bossPoint:f,groundPoint:p,hand:M,setInv:g,ups:m,setSlow:b,heal:R,getHero:I,setDist:B,held:P}=s,v=(x,T)=>x>=T&&(!P()||x>=T*3),y=(x,T,w)=>new A(x,T,w),F=x=>m.push(x),z=()=>Math.random()*6.283,N=(x,T,w)=>{let C=d();C&&C.alive&&C.contains(x,T)&&C.damage(w,x)},V=()=>{let x=y(r.x,0,r.z);return x.lengthSq()<1e-4&&x.set(0,0,-1),x.normalize()},q=(x,T=1)=>new pt(x[0]*T,x[1]*T,x[2]*T),O=(x,T=1,w=!0)=>new kt({color:q(x),transparent:T<1||w,opacity:T,blending:w?ae:Ri,depthWrite:!1,side:oe}),Q=(x,T,w=.5)=>new Zt({color:x,metalness:.7,roughness:.35,emissive:T,emissiveIntensity:w}),nt=(x,T=.9)=>new Y(new he(1,1,1,24,1,!0),O(x,T)),Z=(...x)=>x.forEach(T=>o.remove(T)),lt=(x,T,w,C=.04,E=[1,1,1])=>{for(let _=0;_<T;_++)t.smoke.emit(x.x+(Math.random()-.5)*8,x.y+(Math.random()-.5)*8,x.z+(Math.random()-.5)*8,(Math.random()-.5)*12,3+Math.random()*8,(Math.random()-.5)*12,2,w*.4,w,[C*E[0],C*E[1],C*E[2]],[0,0,0],.8,.5,0)},rt=(x,T,w,C=20,E=.5,_=3)=>{for(let S=0;S<T;S++)t.add.emit(x.x,x.y,x.z,(Math.random()-.5)*C,(Math.random()-.5)*C,(Math.random()-.5)*C,E,_,.2,w,[w[0]*.2,w[1]*.2,w[2]*.2],.9,1,0)},ot=(x,T)=>{for(let w in T)w==="position"?x.position.copy(T[w]):x[w]=T[w];return x},it={};it.legion=()=>{let x=V(),T=[],w=Q(3817290,4259728,.4);for(let E=0;E<5;E++){let _=new $t,S=new Y(new wt(2.2,3,1.4),w),U=new Y(new wt(1.4,1.4,1.4),w),k=new Y(new wt(1,.2,.2),O([1.2,3.4,1.8]));U.position.y=2.4,k.position.set(0,2.5,.75),_.add(S,U,k),_.scale.setScalar(3.2);let K=y(-x.z,0,x.x),ut=i.pos.clone().addScaledVector(x,25).addScaledVector(K,(E-2)*15);ut.y=6,_.position.copy(ut),o.add(_),T.push({g:_,tick:Math.random()*.4})}let C=0;n.charge(.8,.9),F(E=>{C+=E;for(let _ of T)if(_.g.position.addScaledVector(x,40*E),_.g.position.y=6+Math.abs(Math.sin(C*7))*1.2,_.g.rotation.y=Math.atan2(x.x,x.z),_.tick-=E,_.tick<=0){_.tick=.4;let S=e.randomTarget(_.g.position,150)||p(_.g.position.x+x.x*90+(Math.random()-.5)*90,_.g.position.z+x.z*90+(Math.random()-.5)*90);t.addBolt(_.g.position.clone().add(y(0,8,0)),S,[1.2,3.4,1.8],.12,0,.04,1.6),a(S.clone(),12,48,"cyan",!1),N(S,12,120)}if(C>=6.5){for(let _ of T)a(_.g.position.clone(),24,85,"fire",!1),Z(_.g);return!0}})},it.gauntlet=()=>{let x=h().clone(),T=new $t,w=Q(2764088,8405247,.6),C=new Y(new wt(22,9,24),w);T.add(C);for(let K=0;K<4;K++){let ut=new Y(new wt(4.6,5,17),w);ut.position.set(-8.4+K*5.6,0,20),T.add(ut)}let E=new Y(new wt(5,5,14),w);E.position.set(14,0,4),E.rotation.y=.7,T.add(E);let _=new Y(new ue(13,.8,8,24),O([2.6,.8,3.6]));_.rotation.x=Math.PI/2,_.position.y=-5,T.add(_),T.scale.setScalar(1.8),T.position.set(x.x,Math.max(x.y,0)+420,x.z),o.add(T);let S=60,U=0,k=!1;n.rumble(2,.9),n.whoosh(1),F(K=>{if(!k)S+=700*K,T.position.y-=S*K,lt(T.position,2,18,.03),T.position.y<=x.y+8&&(k=!0,T.position.y=x.y+8,a(x.clone(),55,135,"violet",!0),t.addRing(y(x.x,2,x.z),11559167,220,1.1),t.addRing(y(x.x,2,x.z),16777215,120,.7),e.shockBand(x,0,130,60,75),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),N(x,70,3500));else if(U+=K,T.position.y+=K*4,U>1.2)return Z(T),!0})},it.timeplat=()=>{let x=new Y(new $e(1,48).rotateX(-Math.PI/2),O([.6,.3,1.4],.55));x.position.set(i.pos.x,1,i.pos.z),o.add(x);let T=0;b(!0),n.charge(.7,1),t.flash(.4,"#c8a0ff"),t.addRing(i.pos.clone(),11559167,180,1.2),F(w=>{if(T+=w/Math.max(.2,s.timeScale()),x.scale.setScalar(Math.min(150,T*400)),x.material.opacity=.55*Math.max(0,1-T/5)+.05,x.rotation.y+=w,T>5)return b(!1),Z(x),!0})},it.prison=()=>{let x=h().clone(),T=[];for(let C=0;C<8;C++){let E=C/8*6.283,_=nt([2.4,.8,3.6],.8);_.scale.set(4,1,4),_.userData.a=E,o.add(_),T.push(_)}let w=0;n.charge(1.4,1),F(C=>{w+=C;let E=Math.min(1,w/.8),_=w<1.4?0:Math.min(1,(w-1.4)/.5),S=90*(1-_*.95);for(let U of T)U.scale.y=260*E,U.position.set(x.x+Math.cos(U.userData.a)*S,x.y+130*E,x.z+Math.sin(U.userData.a)*S);if(w<.9)for(let U of T)e.blast(y(U.position.x,5,U.position.z),14,40);if(t.doShake(.3+_),w>=1.9)return a(x.clone(),72,135,"violet",!0),t.addRing(y(x.x,2,x.z),11559167,200,1),t.flash(.8,"#e0c8ff"),t.doShake(3.5),n.boom(5,1),N(x,80,3800),Z(...T),!0})},it.mines=()=>{let x=h().clone(),T=[];for(let C=0;C<8;C++){let E=z(),_=22+Math.random()*75,S=p(x.x+Math.cos(E)*_,x.z+Math.sin(E)*_),U=new Y(new wn(2.6,0),O([3.6,.6,.4],1,!1));U.position.set(S.x,S.y+2.6,S.z),o.add(U),T.push({m:U,pt:S,at:1.3+C*.22})}let w=0;n.small(.6),F(C=>{w+=C;let E=0;for(let _ of T)_.done||(E++,_.m.scale.setScalar(1+Math.sin(w*22)*.2),w>=_.at&&(_.done=!0,Z(_.m),a(_.pt.clone(),30,92,"fire",!1),t.addRing(y(_.pt.x,_.pt.y+2,_.pt.z),16736320,70,.6),N(_.pt,30,700)));return E===0})},it.cannon=()=>{let x=M(2),T=h().clone(),w=T.clone().sub(x).normalize(),C=new Y(new qt(1,20,14),O([2.6,.8,3.6],.9));C.position.copy(x),o.add(C);let E=0;n.charge(.8,1),F(_=>{E+=_,C.position.addScaledVector(w,210*_),C.scale.setScalar(5+E*9);let S=C.position;for(let k=0;k<6;k++)t.add.emit(S.x+(Math.random()-.5)*C.scale.x,S.y+(Math.random()-.5)*C.scale.x,S.z+(Math.random()-.5)*C.scale.x,0,0,0,.4,6,.5,[2.6,.8,3.6],[.3,.1,.5],.8,.5,0);t.flashLight(S,11559167,350,.1),t.doShake(.3);let U=d();if(S.y<=4||e.solidAt(S.x,S.y,S.z)!==null||U&&U.alive&&U.contains(S,4)||E>6){let k=S.clone();return Z(C),a(k,100,150,"violet",!0),t.addRing(y(k.x,2,k.z),11559167,300,1.4),t.addRing(y(k.x,2,k.z),16777215,170,1),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),e.shockBand(k,0,180,120,80),!0}})},it.hellfire=()=>{let x=h().clone();n.rumble(2,1),[[40,12,0],[90,20,.45],[150,28,.9]].forEach(([T,w,C])=>{for(let E=0;E<w;E++){let _=E/w*6.283+T,S=p(x.x+Math.cos(_)*T,x.z+Math.sin(_)*T);l(C+E*.01,()=>{let U=nt([4,1.4,.3],.85);U.scale.set(6,1,6),U.position.set(S.x,S.y,S.z),o.add(U),a(S.clone(),15,58,"fire",!1),t.addFire(y(S.x,S.y,S.z),12),N(S,15,250);let k=0;F(K=>{if(k+=K,U.scale.y=110*Math.min(1,k*5),U.position.y=S.y+U.scale.y/2,U.material.opacity=.85*Math.max(0,1-k/.9),k>.9)return Z(U),!0})})}t.addRing(y(x.x,2,x.z),16736288,T,.5)})},it.bands=()=>{let x=h().clone(),T=[];for(let C=0;C<5;C++){let E=new Y(new ue(1,.03,8,64),O([3.4,1.8,.4]));E.rotation.x=Math.PI/2,o.add(E),T.push(E)}let w=0;n.charge(1.5,1),F(C=>{w+=C;let E=Math.min(1,w/1.7),_=70*(1-E*.92);if(T.forEach((S,U)=>{S.scale.set(_,_,_*.04+.1),S.scale.set(_,_,1),S.position.set(x.x,x.y+8+U*16+Math.sin(w*4+U)*3,x.z),S.rotation.z+=C*(U%2?4:-4),S.geometry.dispose}),w<1.7&&Math.random()<.4&&e.blast(y(x.x,x.y+20,x.z),_*.9,40),t.doShake(.3+E),w>=1.9)return a(x.clone(),48,115,"gold",!0),t.addRing(y(x.x,2,x.z),16762960,160,.9),t.flash(.6,"#ffe0a0"),t.doShake(3),n.boom(4,1),N(x,60,3e3),Z(...T),!0})},it.astral=()=>{let x=i.pos.clone().add(y(0,3,0)),T=h().clone().add(y(0,8,0)),w=T.clone().sub(x),C=w.length();w.normalize();let E=new $t;E.add(new Y(new Is(1.1,3,4,10),O([2.4,2,.8],.5)),ot(new Y(new qt(1,12,10),O([3,2.6,1.2],.55)),{position:y(0,3.2,0)})),E.scale.setScalar(2.4),E.position.copy(x),o.add(E);let _=0;n.whoosh(1),n.charge(.6,.8),F(S=>{_+=330*S,E.position.copy(x).addScaledVector(w,_),E.rotation.y=Math.atan2(w.x,w.z);for(let U=0;U<6;U++)t.add.emit(E.position.x+(Math.random()-.5)*4,E.position.y+Math.random()*6,E.position.z+(Math.random()-.5)*4,0,6,0,.7,4,.3,[3,2.2,.8],[.4,.2,.1],.7,.5,0);if(_>=C){Z(E);for(let U=0;U<3;U++)l(U*.18,()=>{a(T.clone(),26+U*14,90+U*15,"gold",U===2),t.addRing(y(T.x,T.y,T.z),16765040,100+U*40,.6)});return N(T,40,2200),!0}})},it.cloak=()=>{let x=[];for(let w=0;w<6;w++){let C=new Y(new ue(4,.6,6,14,2.4),O([3.4,2.2,.6]));o.add(C),x.push({m:C,a:w/6*6.283})}let T=0;n.whoosh(1),F(w=>{T+=w;for(let C of x)C.a+=w*6,C.m.position.set(i.pos.x+Math.cos(C.a)*22,i.pos.y+Math.sin(T*3+C.a)*5,i.pos.z+Math.sin(C.a)*22),C.m.rotation.set(Math.PI/2,C.a,T*8),Math.random()<.5&&e.blast(C.m.position,9,55),Math.random()<.2&&t.explosion(C.m.position.clone(),4,"gold",{noRing:!0}),Math.random()<.2&&N(C.m.position,6,80);if(v(T,7))return Z(...x.map(C=>C.m)),!0})},it.gale=()=>{let x=V(),T=0,w=0;n.whoosh(1),n.rumble(2.6,.7),F(C=>{T+=C,w-=C;let E=i.pos;for(let _=0;_<40;_++){let S=20+Math.random()*200,U=(Math.random()-.5)*S*.9,k=y(-x.z,0,x.x);t.add.emit(E.x+x.x*S+k.x*U,E.y+(Math.random()-.3)*30,E.z+x.z*S+k.z*U,x.x*220,10,x.z*220,.5,1.8,.2,[2.6,2.8,3],[.6,.7,.8],.6,.3,0)}if(w<=0){w=.07;let _=40+Math.random()*230,S=(Math.random()-.5)*_*.8,U=y(-x.z,0,x.x),k=y(E.x+x.x*_+U.x*S,12,E.z+x.z*_+U.z*S);e.blast(k,24,48),N(k,20,60)}if(t.doShake(.5),v(T,2.6))return!0})},it.bifrost=()=>{let x=h().clone(),T=[[3,.4,.4],[3,2,.3],[.4,3,.4],[.4,1.6,3],[2,.5,3]].map((E,_)=>{let S=nt(E,.8);return S.scale.set(8-_*1.4,1,8-_*1.4),S.position.set(x.x,x.y+350,x.z),S.visible=!0,o.add(S),S}),w=0,C=!1;n.charge(1,1),n.zap(1),F(E=>{w+=E;let _=Math.min(1,w/.5);if(T.forEach(S=>{S.scale.y=700*_,S.position.y=x.y+350*_,S.rotation.y+=E*3}),!C&&w>.95){C=!0,i.pos.set(x.x,x.y+12,x.z),i.vel.set(0,0,0),a(x.clone(),42,105,"bolt",!0);for(let S=0;S<5;S++)t.addRing(y(x.x,2+S*6,x.z),[16732240,16760896,6356832,6332671,11559167][S],90+S*18,.8);t.flash(.8,"#fff"),t.doShake(3),n.boom(4,1),N(x,50,2500)}if(w>1.8&&T.forEach(S=>S.material.opacity=Math.max(0,.8-(w-1.8)*2)),w>2.4)return Z(...T),!0})},it.web=()=>{let x=h().clone();n.zap(1);let T=[{p:x,d:0}];for(let w=0;w<4;w++){let C=[];for(let E of T)for(let _=0;_<(w===0?3:2);_++){let S=e.randomTarget(E.p,110)||p(E.p.x+(Math.random()-.5)*150,E.p.z+(Math.random()-.5)*150),U=E.p.clone(),k=S.clone();l(w*.2+_*.03,()=>{t.addBolt(U,k,[1.6,2.6,4.4],.4,0,.18,1.4),a(k.clone(),12,50,"bolt",!1),N(k,12,160),n.zap(.3*c(k))}),C.push({p:S,d:w+1})}T=C}},it.twister=()=>{let x=V(),T=i.pos.clone().addScaledVector(x,40),w=[];for(let _=0;_<7;_++){let S=new Y(new he(6+_*3,4+_*2.6,16,14,1,!0),O([1.4,1.6,1.9],.35));o.add(S),w.push(S)}let C=0,E=0;n.rumble(6,1),F(_=>{C+=_,T.addScaledVector(x,55*_);let S=p(T.x,T.z);w.forEach((U,k)=>{U.position.set(T.x+Math.sin(C*3+k*.7)*4,S.y+8+k*15,T.z+Math.cos(C*3+k*.7)*4),U.rotation.y+=_*(8-k)});for(let U=0;U<12;U++){let k=z(),K=Math.random()*100;t.add.emit(T.x+Math.cos(k)*(8+K*.35),S.y+K,T.z+Math.sin(k)*(8+K*.35),-Math.sin(k)*70,18,Math.cos(k)*70,.6,3,.3,[1.8,2,2.3],[.5,.5,.6],.6,.3,0)}if(E-=_,E<=0&&(E=.1,e.pull(y(T.x,S.y+10,T.z),80,.1,1.6,8),e.blast(y(T.x,S.y+14,T.z),28,62),N(T,30,160)),t.doShake(.4),v(C,6.5))return Z(...w),!0})},it.flight=()=>{let x=0,T=0;g(6.2),n.zap(1),n.whoosh(1),F(w=>{x+=w,T-=w;let C=r.clone().normalize(),E=i.pos.clone();if(i.pos.addScaledVector(C,290*w),i.pos.y=Math.max(4,i.pos.y),i.vel.copy(C).multiplyScalar(90),t.addBolt(E,i.pos.clone().addScaledVector(C,-30),[1.6,2.6,4.4],.25,0,.3,1.2),rt(i.pos,4,[1.6,2.6,4.4],40,.4,3),T<=0){T=.06;let _=i.pos.clone().add(y(0,-8,0));e.blast(_,22,62),t.explosion(_,6,"bolt",{noRing:!0}),N(i.pos,20,140)}if(t.doShake(.5),v(x,6))return!0})},it.field=()=>{let x=i.pos.clone(),T=85,w=new Y(new en(T-2,T,64).rotateX(-Math.PI/2),O([1.6,2.6,4.4],.8)),C=new Y(new $e(T,48).rotateX(-Math.PI/2),O([.3,.6,1.2],.25));w.position.set(x.x,1.2,x.z),C.position.set(x.x,1,x.z),o.add(w,C);let E=0,_=0;n.rumble(8,.6),F(S=>{if(E+=S,_-=S,C.material.opacity=.2+Math.sin(E*20)*.08,_<=0){_=.07;for(let U=0;U<2;U++){let k=z(),K=Math.random()*T,ut=z(),yt=Math.random()*T,Rt=y(x.x+Math.cos(k)*K,2,x.z+Math.sin(k)*K),te=y(x.x+Math.cos(ut)*yt,22+Math.random()*20,x.z+Math.sin(ut)*yt);t.addBolt(Rt,te,[1.6,2.6,4.4],.14,0,.2,1.1),e.blast(Rt,11,44),a(Rt.clone(),5,20,"bolt",!1)}N(x,T,90)}if(v(E,8))return Z(w,C),!0})},it.curtain=()=>{let x=V(),T=y(-x.z,0,x.x),w=i.pos.clone().addScaledVector(x,30),C=new Y(new Te(520,240),O([.8,1.6,3.4],.4));C.rotation.y=Math.atan2(x.x,x.z),o.add(C);let E=0,_=0,S=!1;n.rumble(4,1),n.zap(1),F(U=>{E+=U,w.addScaledVector(x,115*U),C.position.set(w.x,120+Math.max(0,i.pos.y-100)*0,w.z),C.material.opacity=.35+Math.sin(E*40)*.08,_-=U;for(let k=0;k<4;k++){let K=(Math.random()-.5)*500,ut=y(w.x+T.x*K,0,w.z+T.z*K);t.addBolt(y(ut.x,220,ut.z),y(ut.x,2,ut.z),[1.8,3,4.6],.1,0,.12,1)}if(_<=0){_=.06;for(let K=-5;K<=5;K++){let ut=y(w.x+T.x*K*46,14,w.z+T.z*K*46);e.blast(ut,30,75),Math.random()<.15&&t.explosion(y(ut.x,8,ut.z),8,"bolt",{noRing:!0})}let k=d();k&&k.alive&&!S&&Math.abs((k.pos.x-w.x)*x.x+(k.pos.z-w.z)*x.z)<k.R&&(S=!0,k.damage(3200,k.pos))}if(t.doShake(.6),v(E,4))return Z(C),!0})};let Ot=()=>e.chunks;it.flip=()=>{let x=h().clone();e.fold(x,150),t.addRing(y(x.x,2,x.z),16724064,150,1),n.charge(1,1);let T=0;F(w=>{T+=w;let C=Ot();for(let E of C.active){if(C.state[E]!==1)continue;let _=E*3;Math.hypot(C.p[_]-x.x,C.p[_+2]-x.z)>170||T>.4&&(C.v[_+1]=Math.min(C.v[_+1]+260*w,120),C.p[_+1]>420&&C.kill(E))}for(let E=0;E<8;E++){let _=z(),S=Math.random()*150;t.add.emit(x.x+Math.cos(_)*S,5,x.z+Math.sin(_)*S,0,110,0,1.2,3,.3,[3.6,.5,1.1],[.4,0,.1],.8,.2,0)}if(t.doShake(.5),T>3.2)return!0})},it.roulette=()=>{let x=h().clone(),T=0,w=0;n.charge(.6,.8),F(C=>{if(T+=C,w-=C,w<=0){w=.2;let E=z(),_=Math.random()*140,S=p(x.x+Math.cos(E)*_,x.z+Math.sin(E)*_),U=Math.random()*6|0;if(U===0)a(S.clone(),22,80,"crimson",!1);else if(U===1)t.addBolt(y(S.x,260,S.z),S,[3.6,.5,1.1],.3,0,.1,2),a(S.clone(),16,70,"bolt",!1);else if(U===2)t.addRing(y(S.x,3,S.z),16724064,90,.6),e.shockBand(S,0,60,90,50);else if(U===3)t.addFire(y(S.x,S.y,S.z),12),e.blast(S,24,60);else if(U===4)e.fold(S,50),t.burst(y(S.x,S.y+4,S.z),18,60,"violet",1.5);else for(let k=0;k<5;k++)l(k*.05,()=>a(y(S.x+(Math.random()-.5)*50,S.y,S.z+(Math.random()-.5)*50),9,50,"gold",!1));N(S,20,180),n.zap(.25)}if(t.flashLight(x.clone().setY(40),16724064,150,.1),T>6)return!0})},it.hurl=()=>{let x=h().clone(),T=V();e.fold(x,115);for(let w=0;w<8;w++)t.addBolt(M(w%2),y(x.x+(Math.random()-.5)*90,x.y+30+Math.random()*40,x.z+(Math.random()-.5)*90),[3.6,.5,1.1],.8,w*.05,.2,1.2);n.charge(1,1),l(1,()=>{let w=Ot(),C=0,E=u()&&d()&&d().alive?d().pos.clone():x.clone().addScaledVector(T,220);for(let _ of w.active){if(w.state[_]!==1)continue;let S=_*3;if(Math.hypot(w.p[S]-x.x,w.p[S+2]-x.z)>190)continue;let U=E.clone().sub(y(w.p[S],w.p[S+1],w.p[S+2])).normalize();w.v[S]=U.x*300+(Math.random()-.5)*30,w.v[S+1]=U.y*200+30,w.v[S+2]=U.z*300+(Math.random()-.5)*30,C++}t.flash(.4,"#ffb0c0"),t.doShake(2),n.boom(3,1),t.addRing(y(x.x,x.y+20,x.z),16724064,120,.6),N(E,120,1500)})},it.mist=()=>{let x=V(),T=h().clone(),w=0,C=0;n.rumble(7,.6),F(E=>{w+=E,C-=E,T.addScaledVector(x,34*E);let _=50+w*5;for(let S=0;S<16;S++){let U=z(),k=Math.sqrt(Math.random())*_;t.smoke.emit(T.x+Math.cos(U)*k,T.y+6+Math.random()*40,T.z+Math.sin(U)*k,x.x*10,5,x.z*10,2.4,22,48,[.45,.04,.1],[.1,0,.03],.55,.3,0)}if(C<=0){C=.1;let S=z(),U=Math.sqrt(Math.random())*_,k=p(T.x+Math.cos(S)*U,T.z+Math.sin(S)*U);e.blast(y(k.x,k.y+8,k.z),13,42),Math.random()<.3&&t.explosion(k,5,"crimson",{noRing:!0}),N(T,_,90)}if(v(w,7))return!0})},it.shatter=()=>{let x=h().clone().add(y(0,55,0)),T=[],w=new Zt({color:16765144,metalness:1,roughness:.05,emissive:16719952,emissiveIntensity:.5,side:oe});for(let E=0;E<26;E++){let _=new Y(new Te(7,11),w);_.position.copy(x).add(y((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)),_.rotation.set(z(),z(),z()),o.add(_),T.push({m:_,v:_.position.clone().sub(x).normalize().multiplyScalar(240),alive:!0})}let C=0;n.charge(.8,.9),t.flashLight(x,16724064,500,.7),F(E=>{C+=E;let _=0;for(let S of T){if(!S.alive)continue;if(_++,C<.8){S.m.rotation.x+=E*5,S.m.rotation.y+=E*4;continue}S.v.y-=120*E,S.m.position.addScaledVector(S.v,E),S.m.rotation.x+=E*9;let U=S.m.position;t.add.emit(U.x,U.y,U.z,0,0,0,.2,2,.2,[3.6,.6,1.2],[.4,0,.1],.9,0,0),(U.y<2||e.solidAt(U.x,U.y,U.z)!==null)&&(S.alive=!1,Z(S.m),a(U.clone(),11,55,"crimson",!1),N(U,10,160))}return _===0||C>5})},it.phoenix=()=>{let x=i.pos.clone().add(y(0,6,0)),T=h().clone(),w=T.clone().sub(x),C=w.length();w.normalize();let E=new $t,_=new Te(14,6),S=O([4,1.4,.3],.8),U=new Y(_,S),k=new Y(_,S);U.position.x=-8,k.position.x=8,E.add(U,k,new Y(new _e(2,9,8).rotateX(Math.PI/2),O([4,2,.5])),ot(new Y(new _e(1.5,12,6).rotateX(-Math.PI/2),O([3,.5,.2],.7)),{position:y(0,0,-9)})),E.scale.setScalar(1.8),o.add(E);let K=0,ut=0;n.whoosh(1),F(yt=>{ut+=yt,K+=300*yt;let Rt=x.clone().addScaledVector(w,K);Rt.y+=Math.sin(K*.03)*14,E.position.copy(Rt),E.rotation.y=Math.atan2(w.x,w.z),U.rotation.z=Math.sin(ut*18)*.7,k.rotation.z=-Math.sin(ut*18)*.7;for(let te=0;te<8;te++)t.add.emit(Rt.x+(Math.random()-.5)*10,Rt.y+(Math.random()-.5)*6,Rt.z+(Math.random()-.5)*10,0,-6,0,.8,4,.3,[4,1.5,.3],[.5,.1,0],.8,.3,0);if(K>=C){Z(E),a(T.clone(),80,140,"crimson",!0),t.addRing(y(T.x,2,T.z),16736304,220,1.1);for(let te=0;te<8;te++){let Le=te/8*6.283;l(.1+te*.04,()=>{let Re=p(T.x+Math.cos(Le)*60,T.z+Math.sin(Le)*60);a(Re,14,60,"fire",!1),t.addFire(y(Re.x,Re.y,Re.z),10)})}return t.flash(.8,"#ffd0a0"),t.doShake(3),n.boom(5,1),N(T,80,3400),!0}})},it.spiral=()=>{let x=h().clone();n.rumble(2,.8);for(let T=0;T<3;T++)for(let w=0;w<16;w++){let C=T*2.094+w*.42,E=10+w*11,_=p(x.x+Math.cos(C)*E,x.z+Math.sin(C)*E);l(w*.07,()=>{a(_.clone(),14,60,"crimson",!1),t.addBolt(x.clone().setY(x.y+40),y(_.x,_.y+20,_.z),[3.6,.5,1.1],.2,0,.1,1),N(_,14,140)})}l(1.2,()=>{a(x.clone(),40,100,"crimson",!0),t.addRing(y(x.x,2,x.z),16724064,200,.9),t.doShake(2)})},it.sentinels=()=>{let x=h().clone(),T=[];for(let C=0;C<4;C++){let E=new $t,_=C/4*6.283;E.add(new Y(new qt(3.2,14,12),O([3.4,.4,.9],.9,!1)),ot(new Y(new qt(1.5,10,8),O([.1,0,.05],1,!1)),{position:y(0,0,2.6)}),ot(new Y(new ue(5,.3,6,24),O([3.6,.8,1.2])),{})),E.position.set(x.x+Math.cos(_)*60,x.y+38,x.z+Math.sin(_)*60),o.add(E),T.push({g:E,tick:C*.12}),t.burst(E.position,14,50,"crimson",1.5)}let w=0;n.charge(.8,1),F(C=>{w+=C;for(let E of T)if(E.g.position.y+=Math.sin(w*3)*.05,E.g.children[2].rotation.x+=C*2,E.tick-=C,E.tick<=0&&w<8){E.tick=.45;let _=u()&&d()&&d().alive?f():p(x.x+(Math.random()-.5)*150,x.z+(Math.random()-.5)*150);t.addBolt(E.g.position.clone(),_,[3.6,.5,1.1],.18,0,.08,2),a(_.clone(),14,56,"crimson",!1),N(_,12,180)}if(w>=8.4){for(let E of T)Z(E.g),a(E.g.position.clone(),20,70,"crimson",!1);return!0}})},it.scatter=()=>{let x=i.pos.clone();t.flash(.8,"#ff2050"),n.charge(1.2,1),n.rumble(3,1),t.addRing(y(x.x,2,x.z),16724064,340,1.2),l(1,()=>{let T=e.snap(x,340,.55);for(let[w,C]of T){let E=C*3;w.v[E]=(Math.random()-.5)*220,w.v[E+1]=Math.random()*160+20,w.v[E+2]=(Math.random()-.5)*220}t.flash(1,"#ff6080"),t.doShake(3.5),n.boom(6,1),t.explosion(x.clone().setY(x.y+5),30,"crimson"),N(x,340,4500)})},it.fissure=()=>{let x=V(),T=y(i.pos.x,0,i.pos.z).addScaledVector(x,25),w=430,C=new Y(new wt(7,.6,1),O([.05,.02,.06],1,!1)),E=new Y(new wt(3,.7,1),O([3.4,1.2,.4],.9));o.add(C,E);let _=0;n.rumble(2.5,1),n.boom(3,1),F(S=>{_+=S;let U=w*Math.min(1,_/.9);for(let K of[C,E])K.scale.z=U,K.position.copy(T).addScaledVector(x,U/2).setY(1.2),K.rotation.y=Math.atan2(x.x,x.z);let k=T.clone().addScaledVector(x,U);if(e.blast(y(k.x,6,k.z),30,75),t.explosion(y(k.x,3,k.z),8,"violet",{noRing:!0}),t.doShake(.8),N(k,25,220),_>3&&(C.material.opacity=Math.max(0,1-(_-3)),_>4))return Z(C,E),!0})},it.harvest=()=>{let x=[];for(let w=0;w<36;w++){let C=e.randomTarget(i.pos,190)||p(i.pos.x+(Math.random()-.5)*280,i.pos.z+(Math.random()-.5)*280);l(w*.05,()=>{e.blast(C,12,46),x.push({p:C.clone().setY(C.y+4),t:0,a:z()}),n.zap(.2*c(C))})}n.charge(2.2,.9),t.flash(.2,"#d8a8ff");let T=0;F(w=>{T+=w;for(let C=x.length-1;C>=0;C--){let E=x[C];E.t+=w;let _=i.pos.clone().add(y(0,5,0)).sub(E.p),S=_.length();_.normalize();let U=y(-_.z,0,_.x).multiplyScalar(Math.sin(E.t*6+E.a)*30);E.p.addScaledVector(_,(120+E.t*160)*w).addScaledVector(U,w);for(let k=0;k<3;k++)t.add.emit(E.p.x,E.p.y,E.p.z,0,0,0,.5,2.6,.2,[3.2,1.2,3.6],[.5,.2,.6],.9,0,0);S<6&&(R(8),t.burst(i.pos,3,20,"violet",.8),x.splice(C,1))}return T>2.5&&x.length===0||T>6})},it.swarm=()=>{let x=h().clone(),T=V(),w=[];n.whoosh(1);for(let E=0;E<34;E++)l(E*.05,()=>{let _=new $t;_.add(new Y(new wt(2.6,.9,5),Q(2443858,4251856,.8)),ot(new Y(new wt(5.4,.3,1.6),Q(1716792,4251856,.6)),{position:y(0,0,1)})),_.scale.setScalar(1.7),_.position.copy(i.pos).add(y((Math.random()-.5)*20,4+Math.random()*14,(Math.random()-.5)*20)),o.add(_),w.push({g:_,tgt:p(x.x+(Math.random()-.5)*190,x.z+(Math.random()-.5)*190),v:T.clone().multiplyScalar(90).add(y(0,40,0)),t:0})});let C=0;F(E=>{C+=E;for(let _=w.length-1;_>=0;_--){let S=w[_];S.t+=E;let U=S.tgt.clone().add(y(0,6,0)).sub(S.g.position).normalize().multiplyScalar(250);S.v.lerp(U,Math.min(1,E*1.6)),S.g.position.addScaledVector(S.v,E),S.g.lookAt(S.g.position.clone().add(S.v)),t.add.emit(S.g.position.x,S.g.position.y,S.g.position.z,0,0,0,.3,2.4,.3,[1,3.2,3],[.1,.4,.4],.9,0,0),(S.g.position.distanceTo(S.tgt)<10||S.t>5)&&(a(S.tgt.clone(),13,58,"cyan",!1),N(S.tgt,12,150),Z(S.g),w.splice(_,1))}return C>1.8&&w.length===0})},it.gems=()=>{let x=h().clone(),T=[[3.6,.4,.4],[3.6,3,.4],[.4,3.4,.5],[.5,1.6,3.8],[3.6,1.6,.3],[2.6,.6,3.6]],w=T.map((E,_)=>{let S=new Y(new qt(2.4,12,10),O(E,1,!1)),U=_/6*6.283;return S.userData={a:U,col:E},o.add(S),S}),C=0;n.charge(1.6,1),F(E=>{C+=E;let _=Math.min(1,C/2.2);if(w.forEach(S=>{let U=S.userData.a+_*3.2,k=95*Math.sin(_*Math.PI)+4,K=20+_*40;S.position.set(x.x+Math.cos(U)*k,x.y+K,x.z+Math.sin(U)*k),t.add.emit(S.position.x,S.position.y,S.position.z,0,0,0,.6,4,.3,S.userData.col,[.2,.1,.3],.9,0,0),Math.random()<.2&&t.addBolt(S.position.clone(),x.clone().setY(x.y+30),S.userData.col,.1,0,.1,1)}),_>=1)return Z(...w),a(x.clone(),64,128,"gold",!0),T.forEach((S,U)=>t.addRing(y(x.x,2+U*3,x.z),new pt(Math.min(1,S[0]/3.6),Math.min(1,S[1]/3.6),Math.min(1,S[2]/3.6)).getHex(),90+U*25,.8)),t.flash(.9,"#fff"),t.doShake(3.5),n.boom(5,1),N(x,70,3600),!0})},it.spears=()=>{let x=h().clone(),T=[];for(let w=0;w<6;w++){let C=w/6*6.283,E=25+Math.random()*55,_=p(x.x+Math.cos(C)*E,x.z+Math.sin(C)*E),S=new $t;S.add(new Y(new he(.5,.5,26,8),Q(3811930,10502399,.6)),ot(new Y(new _e(1.6,7,8),Q(13214266,16760896,.8)),{position:y(0,-16,0)})),S.rotation.z=.35,S.position.set(_.x+90,_.y+400,_.z),o.add(S),T.push({g:S,pt:_,st:0,landed:!1,t:0,n:w})}n.whoosh(1),F(w=>{let C=0;for(let E of T){if(E.dead){C++;continue}E.t+=w,E.landed?(E.g.children[1].material.emissiveIntensity=.8+Math.sin(E.t*20)*.6,E.t>1.2+E.n*.15&&(E.dead=!0,Z(E.g),a(E.pt.clone(),32,98,"violet",!1),t.addRing(y(E.pt.x,E.pt.y+2,E.pt.z),12607743,80,.6),N(E.pt,30,800))):(E.g.position.y-=520*w,E.g.position.x-=120*w,E.g.position.y<=E.pt.y+10&&(E.landed=!0,E.g.position.set(E.pt.x,E.pt.y+10,E.pt.z),t.dust(E.pt.x,E.pt.y+3,E.pt.z,6,14),t.doShake(.6),E.t=0))}return C===T.length})},it.lava=()=>{let x=h().clone(),T=90,w=new Y(new $e(T,48).rotateX(-Math.PI/2),O([3,.7,.1],.75));w.position.set(x.x,Math.max(x.y,0)+.8,x.z),o.add(w),e.blast(x,T,55),t.addRing(y(x.x,2,x.z),16736288,T+20,.8),n.rumble(8,1);let C=0,E=0;F(_=>{if(C+=_,E-=_,w.material.opacity=.55+Math.sin(C*5)*.2,lt(y(x.x+(Math.random()-.5)*T,8,x.z+(Math.random()-.5)*T),2,24,.05,[1,.8,.7]),E<=0){E=.22;let S=z(),U=Math.sqrt(Math.random())*T,k=p(x.x+Math.cos(S)*U,x.z+Math.sin(S)*U);a(k.clone(),13,58,"fire",!1),t.addFire(y(k.x,k.y,k.z),10),t.add.emit(k.x,k.y,k.z,0,90,0,1,5,.5,[4,1.4,.3],[.5,.1,0],.9,.2,-60),N(x,T,120)}if(v(C,8))return Z(w),!0})},it.stasis=()=>{let x=i.pos.clone(),T=0;n.charge(1,1),t.addRing(y(x.x,2,x.z),4259712,400,1.2),t.flash(.4,"#b0ffd0"),F(w=>{T+=w;let C=Ot();if(T<3.6){for(let E of C.active){if(C.state[E]!==1)continue;let _=E*3;Math.hypot(C.p[_]-x.x,C.p[_+2]-x.z)>420||(C.v[_]=C.v[_+1]=C.v[_+2]=0,C.w[_]=C.w[_+1]=C.w[_+2]=.2)}for(let E=0;E<3;E++){let _=z(),S=Math.random()*300;t.add.emit(x.x+Math.cos(_)*S,20+Math.random()*120,x.z+Math.sin(_)*S,0,0,0,1,3,.4,[.8,3.2,1.4],[.1,.5,.2],.7,0,0)}Math.random()<.2&&t.addRing(y(x.x,2,x.z),4259712,300,.5)}else{for(let E of C.active){if(C.state[E]!==1)continue;let _=E*3,S=C.p[_]-x.x,U=C.p[_+2]-x.z,k=Math.hypot(S,U)+1;k>420||(C.v[_]=S/k*120+(Math.random()-.5)*20,C.v[_+1]=10+Math.random()*40,C.v[_+2]=U/k*120+(Math.random()-.5)*20)}return t.flash(.5,"#fff"),t.doShake(2.5),n.boom(4,1),N(x,420,1500),!0}})},it.hulk=()=>{let x=I(),T=x.root.scale.x,w=0,C=0;g(8.5),B(46),n.charge(1,1),t.flash(.4,"#aef"),t.addRing(i.pos.clone(),6741503,120,.8),F(E=>{w+=E;let _=Math.min(1,w/.6);if(x.root.scale.setScalar(T*(1+2.4*_)),C-=E,C<=0&&w>.6){C=.75;let S=i.pos.clone();S.y=3,a(S,34,95,"cyan",!1),t.addRing(y(S.x,2,S.z),6741503,110,.5),e.shockBand(S,0,90,40,60),t.doShake(1.6),n.boom(3,.9),N(S,90,700)}if(w>=8)return x.root.scale.setScalar(T),B(17),!0})},it.lockon=()=>{let x=h().clone(),T=[];for(let E=0;E<9;E++)T.push(E===0&&u()&&d()&&d().alive?f():e.randomTarget(x,210)||p(x.x+(Math.random()-.5)*300,x.z+(Math.random()-.5)*300));let w=T.map(E=>{let _=new Y(new en(.85,1,32).rotateX(-Math.PI/2),O([3.6,.4,.4],.9));return _.position.set(E.x,E.y+1.5,E.z),o.add(_),_}),C=0;n.charge(1.3,.9),F(E=>{if(C+=E,w.forEach((_,S)=>{let U=30*Math.max(.3,1-C/1.4)+5;_.scale.set(U,1,U),_.rotation.y+=E*5,_.material.opacity=.5+Math.sin(C*30+S)*.4}),C>=1.4)return Z(...w),T.forEach((_,S)=>{t.addBolt(y(_.x,_.y+420,_.z),_,[1.5,3.4,4.6],.4,0,.02,3.2),a(_.clone(),24,82,"cyan",!1),N(_,14,650)}),n.boom(3,1),t.doShake(2),!0})},it.plunge=()=>{let x=h().clone(),T=0,w=0;g(3),n.charge(.6,1),n.whoosh(1),F(C=>{if(w+=C,T===0)i.pos.y+=520*C,rt(i.pos,4,[1.5,3.4,4.6],30,.4,4),t.addBolt(i.pos.clone(),i.pos.clone().add(y(0,-40,0)),[1.5,3.4,4.6],.15,0,.1,2),w>.55&&(T=1,w=0);else if(T===1&&w<.25)i.vel.set(0,0,0);else{T=2;let E=x.clone().add(y(0,10,0)).sub(i.pos),_=E.length();if(E.normalize(),i.pos.addScaledVector(E,Math.min(_,900*C)),t.addBolt(i.pos.clone(),i.pos.clone().addScaledVector(E,-40),[1.5,3.4,4.6],.15,0,.1,2),t.doShake(.6),_<14||w>3)return a(x.clone(),58,135,"cyan",!0),t.addRing(y(x.x,2,x.z),6741503,200,1),e.shockBand(x,0,140,80,80),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),N(x,60,3300),!0}})},it.flame=()=>{let x=0,T=0;n.rumble(2.8,1),F(w=>{x+=w,T-=w;let C=M(2),E=r.clone().normalize();for(let _=0;_<40;_++){let S=160+Math.random()*90;t.add.emit(C.x,C.y,C.z,E.x*S+(Math.random()-.5)*36,E.y*S+(Math.random()-.5)*36,E.z*S+(Math.random()-.5)*36,.6,3,9,[4,1.8,.4],[.6,.1,0],.8,.8,-8)}if(lt(C.clone().addScaledVector(E,90),2,24,.05),T<=0){T=.06;let _=C.clone().addScaledVector(E,60+Math.random()*100);_.y<4&&(_.y=4),e.blast(_,22,44),Math.random()<.25&&t.addFire(y(_.x,Math.max(0,_.y-3),_.z),9),N(_,20,90)}if(t.doShake(.3),v(x,2.8))return!0})},it.nuke=()=>{let x=h().clone(),T=new Y(new en(40,44,48).rotateX(-Math.PI/2),O([3.6,.3,.3],.9));T.position.set(x.x,Math.max(x.y,0)+1,x.z),o.add(T);let w=0,C=!1,E,_;n.charge(1.6,1),F(S=>{if(w+=S,!C)T.material.opacity=.4+Math.sin(w*24)*.5,T.scale.setScalar(1+w%.4*2),w>=1.6&&(C=!0,w=0,Z(T),a(x.clone(),120,170,"fire",!0),e.shockBand(x,0,280,400,85),t.addRing(y(x.x,2,x.z),16777215,340,1.4),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),N(x,130,6e3),E=new Y(new he(1,1.6,1,18,1,!0),O([3.4,1.4,.4],.7)),_=new Y(new qt(1,20,14),O([3.6,1.6,.5],.65)),o.add(E,_));else{let U=Math.min(1,w/2.6);if(E.scale.set(22,220*U,22),E.position.set(x.x,x.y+110*U,x.z),_.scale.set(70*U+8,40*U+6,70*U+8),_.position.set(x.x,x.y+220*U+10,x.z),lt(y(x.x,x.y+220*U,x.z),6,60,.12,[1,.8,.6]),E.material.opacity=_.material.opacity=.7*(1-Math.max(0,(w-2.2)/1.2)),w>3.4)return Z(E,_),!0}})},it.tentacles=()=>{let x=h().clone(),T=[],w=Q(460553,6303936,.5);for(let E=0;E<7;E++){let _=E/7*6.283,S=10+Math.random()*40,U=p(x.x+Math.cos(_)*S,x.z+Math.sin(_)*S),k=[];for(let K=0;K<12;K++){let ut=new Y(new qt(3.4-K*.2,8,6),w);o.add(ut),k.push(ut)}T.push({pt:U,segs:k,ph:Math.random()*6,tick:.3+E*.1})}let C=0;n.rumble(5,1),n.charge(.8,.8),F(E=>{C+=E;let _=Math.min(1,C/.8)*(C>5?Math.max(0,1-(C-5)*2):1);for(let S of T){S.segs.forEach((k,K)=>{let ut=K*7*_;k.position.set(S.pt.x+Math.sin(C*3+S.ph+K*.5)*(4+K*2.2),S.pt.y+ut,S.pt.z+Math.cos(C*2.4+S.ph+K*.5)*(4+K*2.2)),k.scale.setScalar(Math.max(.01,_))});let U=S.segs[11].position;if(S.tick-=E,S.tick<=0&&C<5){S.tick=.3;let k=p(U.x,U.z);t.addBolt(U.clone(),k,[1.2,.6,2.6],.12,0,.2,1.5),a(k.clone(),14,55,"violet",!1),lt(k,3,20,.02),N(k,14,160)}}if(C>5.6){for(let S of T)Z(...S.segs);return!0}})},it.rebirth=()=>{R(9999),g(3.5),t.flash(.7,"#1a0830"),t.addRing(i.pos.clone(),11575551,140,.9),t.addRing(i.pos.clone(),3149920,90,.7,!0),n.charge(1,1),n.boom(3,.9),t.burst(i.pos.clone().add(y(0,4,0)),40,80,"violet",2),e.shockBand(y(i.pos.x,2,i.pos.z),0,70,60,50),lt(i.pos,14,30,.02),N(i.pos,60,800);let x=0;F(T=>(x+=T,lt(i.pos.clone().add(y(0,3,0)),2,16,.02),rt(i.pos,2,[2.4,2,3.6],20,.5,2),x>3))},it.hounds=()=>{let x=V(),T=[],w=Q(328967,8413439,.6);for(let E=0;E<5;E++){let _=new $t;_.add(new Y(new wt(2,2,5),w),ot(new Y(new wt(1.6,1.6,2.2),w),{position:y(0,.6,3.4)}),ot(new Y(new _e(.5,3,5).rotateX(-Math.PI/2),w),{position:y(0,.8,-3.6)}),ot(new Y(new wt(.9,.2,.2),O([3,3,4.6])),{position:y(0,1.1,4.4)})),_.scale.setScalar(2.2);let S=y(-x.z,0,x.x);_.position.copy(i.pos).addScaledVector(x,14).addScaledVector(S,(E-2)*12),_.position.y=Math.max(2.5,_.position.y-3),_.rotation.y=Math.atan2(x.x,x.z),o.add(_),T.push({g:_,d:0,bite:0,off:(Math.random()-.5)*.6})}let C=0;n.whoosh(1),n.rumble(2,.8),F(E=>{C+=E;for(let _ of T){let S=115*E;if(_.g.position.addScaledVector(x,S),_.g.position.x+=Math.sin(C*5+_.off*9)*.6,_.d+=S,_.g.position.y=2.6+Math.abs(Math.sin(C*12+_.off*5))*1.6,lt(_.g.position,2,18,.02),_.bite-=S,_.bite<=0){_.bite=22;let U=y(_.g.position.x,4,_.g.position.z);a(U,13,55,"violet",!1),N(U,14,150)}}if(C>=3.2){for(let _ of T)t.burst(_.g.position,16,60,"violet",1.6),lt(_.g.position,8,26,.02),Z(_.g);return!0}})},it.collapse=()=>{let x=h().clone(),T=new $t;T.add(new Y(new he(260,260,14,48),new kt({color:0})),ot(new Y(new ue(262,2.4,8,64).rotateX(Math.PI/2),O([2.6,2.2,4.2])),{position:y(0,7,0)})),T.position.set(x.x,Math.max(x.y,0)+520,x.z),o.add(T);let w=40,C=0,E=!1;n.rumble(3.5,1),n.charge(2,1),t.flash(.3,"#100020"),F(_=>{if(!E)w+=520*_,T.position.y-=w*_,t.doShake(.6),T.position.y<=x.y+10&&(E=!0,T.position.y=x.y+10,a(x.clone(),90,150,"violet",!0),e.shockBand(x,0,320,600,95),e.blast(x,160,120),t.addRing(y(x.x,2,x.z),11575551,380,1.3),t.addRing(y(x.x,2,x.z),16777215,220,.9),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),lt(x,30,80,.03),N(x,260,6e3));else if(C+=_,T.children[0].material.opacity=1,C>1.1)return Z(T),!0})},it.clones=()=>{let x=[],T=O([3.2,2.4,.8],.6);for(let C=0;C<4;C++){let E=new $t;E.add(new Y(new Is(1.2,3.4,4,10),T),ot(new Y(new qt(1.2,12,10),T),{position:y(0,3.3,0)}),ot(new Y(new ue(2.6,.12,6,28),O([3.6,2.8,1])),{position:y(0,1.5,1.2)})),E.scale.setScalar(2.6);let _=C/4*6.283+.78;E.position.set(i.pos.x+Math.cos(_)*34,i.pos.y+2,i.pos.z+Math.sin(_)*34),o.add(E),x.push({g:E,a:_,tick:.5+C*.25,k:C}),t.burst(E.position,14,40,"gold",1.4)}let w=0;n.charge(.8,1.1),F(C=>{w+=C;for(let E of x)if(E.a+=C*.7,E.g.position.set(i.pos.x+Math.cos(E.a)*34,i.pos.y+2+Math.sin(w*3+E.k)*1.5,i.pos.z+Math.sin(E.a)*34),E.g.rotation.y=-E.a,E.g.children[2].rotation.z+=C*3,E.tick-=C,E.tick<=0&&w<6.5){E.tick=.9;let _=e.randomTarget(i.pos,230)||p(i.pos.x+(Math.random()-.5)*300,i.pos.z+(Math.random()-.5)*300),S=E.g.position.clone().add(y(0,5,0));if(E.k%2===0)t.addBolt(S,_,[3.4,2.4,.7],.25,0,.06,2.2),a(_.clone(),20,72,"gold",!1);else{t.addRing(y(_.x,_.y+2,_.z),16762960,50,.5);for(let U=0;U<3;U++)l(U*.12,()=>a(y(_.x+(Math.random()-.5)*30,_.y,_.z+(Math.random()-.5)*30),12,55,"gold",!1))}N(_,20,260),n.zap(.3*c(_))}if(w>=7.2){for(let E of x)t.burst(E.g.position,20,50,"gold",1.5),Z(E.g);return!0}})},it.rewind=()=>{let T=new Y(new ue(120,1.6,8,72).rotateX(Math.PI/2),O([3.4,2.6,.9])),w=new Y(new $e(120,48).rotateX(-Math.PI/2),O([1.4,1.1,.4],.18)),C=new Y(new wt(2,.6,120*.9).translate(0,0,-120*.45),O([3.6,3,1.2])),E=new Y(new wt(2.4,.6,120*.6).translate(0,0,-120*.3),O([3.6,3,1.2])),_=new $t;_.add(T,w,C,E),o.add(_);let S=0,U=0,k=[];n.charge(1.2,.8),t.flash(.3,"#ffe9a0"),R(200),F(K=>{S+=K,U-=K;let ut=p(i.pos.x,i.pos.z);if(_.position.set(i.pos.x,Math.max(ut.y,0)+1.5,i.pos.z),T.rotation.y-=K*.8,C.rotation.y+=K*3.2,E.rotation.y+=K*.5,w.material.opacity=.14+Math.sin(S*6)*.05,U<=0){U=.18;let yt=e.rewind(y(i.pos.x,0,i.pos.z),120);yt.length&&k.push(yt.length>300?yt.filter((Rt,te)=>te%Math.ceil(yt.length/300)===0):yt),R(6),k.length>12&&k.shift()}for(let yt of k)for(let Rt=0;Rt<6&&yt.length;Rt++){let[te,Le]=yt[Math.random()*yt.length|0],Re=Le*3;te.state[Le]===4&&t.add.emit(te.p[Re],te.p[Re+1],te.p[Re+2],0,5,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}if(v(S,3))return Z(_),!0})};let Qt=0;it.g1=x=>{if(Qt-=x,Qt>0)return;Qt=.11;let T=h(),w=z(),C=Math.random()*32,E=p(T.x+Math.cos(w)*C,T.z+Math.sin(w)*C),_=nt([4,1.5,.3],.85);_.scale.set(7,1,7),_.position.set(E.x,E.y,E.z),o.add(_),a(E.clone(),24,100,"fire",!1),t.addFire(y(E.x,E.y,E.z),9),N(E,22,260),n.boom(1,.5*c(E));for(let U=0;U<14;U++)t.add.emit(E.x,E.y+2,E.z,(Math.random()-.5)*60,90+Math.random()*90,(Math.random()-.5)*60,1.1,5,1,[4,1.6,.3],[.6,.1,0],.9,.2,-90);let S=0;F(U=>{if(S+=U,_.scale.y=90*Math.min(1,S*7),_.position.y=E.y+_.scale.y/2,_.material.opacity=.85*Math.max(0,1-S/.5),S>.5)return Z(_),!0})},it.volcano=()=>{let x=p(h().x,h().z),T=Q(2756616,16726528,.7),w=new Y(new _e(1,1,18,1,!0),T),C=[];w.position.set(x.x,x.y,x.z),o.add(w),e.blast(x.clone().setY(5),70,130),t.addRing(y(x.x,2,x.z),16736288,200,1),n.rumble(6,1),t.doShake(2);let E=0,_=0;F(S=>{E+=S;let U=Math.min(1,E/1.5);if(w.scale.set(110*U,90*U,110*U),w.position.y=x.y+45*U,_-=S,E>1.2&&E<7.2&&_<=0){_=.12;let k=z(),K=90+Math.random()*130,ut=new Y(new qt(3+Math.random()*3,8,6),O([4,1.6,.3],1,!1));ut.position.set(x.x,x.y+95,x.z),o.add(ut),C.push({m:ut,v:y(Math.cos(k)*K,150+Math.random()*120,Math.sin(k)*K)}),t.burst(y(x.x,x.y+95,x.z),10,70,"fire",1.2)}for(let k=C.length-1;k>=0;k--){let K=C[k];K.v.y-=120*S,K.m.position.addScaledVector(K.v,S),t.add.emit(K.m.position.x,K.m.position.y,K.m.position.z,0,0,0,.5,4,.5,[4,1.5,.3],[.5,.1,0],.8,.5,0);let ut=K.m.position;(ut.y<3||e.solidAt(ut.x,ut.y,ut.z)!==null)&&(a(ut.clone(),30,105,"fire",!1),t.addFire(y(ut.x,2,ut.z),10),N(ut,30,600),Z(K.m),C.splice(k,1))}if(lt(y(x.x,x.y+95,x.z),2,40,.05,[1,.7,.6]),t.flashLight(y(x.x,x.y+100,x.z),16732192,500,.1),E>8){Z(w);for(let k of C)Z(k.m);return!0}})},it.pyro=()=>{let x=y(i.pos.x,0,i.pos.z),T=new Y(new ue(1,.05,8,64).rotateX(Math.PI/2),O([4,1.4,.3],.7));T.position.copy(x).setY(10),o.add(T);let w=0,C=0;n.rumble(4,1),n.boom(4,1),t.flash(.5,"#ff9040"),F(E=>{w+=E;let _=Math.min(300,w*190);T.scale.set(_,_*.3,_),T.material.opacity=.7*(1-_/340),e.shockBand(x,C,_+12,200,85),e.blast(y(x.x+Math.cos(w*9)*_,15,x.z+Math.sin(w*9)*_),24,70);for(let S=0;S<18;S++){let U=z();t.smoke.emit(x.x+Math.cos(U)*_,6+Math.random()*40,x.z+Math.sin(U)*_,Math.cos(U)*60,10,Math.sin(U)*60,2,20,50,[.15,.1,.08],[.05,.03,.02],.7,.3,0),t.add.emit(x.x+Math.cos(U)*_,5+Math.random()*20,x.z+Math.sin(U)*_,Math.cos(U)*80,12,Math.sin(U)*80,.6,12,2,[4,1.5,.3],[.5,.1,0],.8,.5,0)}if(N(x,_,90),C=_-10,t.doShake(1),_>=300)return Z(T),!0})},it.dome=()=>{let x=h().clone(),T=new Y(new qt(1,28,14,0,6.283,0,1.5708),O([4,1.3,.2],.35));T.position.set(x.x,Math.max(x.y,0),x.z),o.add(T),n.charge(1,.8);let w=0,C=0;F(E=>{w+=E,C-=E;let _=w<.6?w/.6:w>4.2?Math.max(0,1-(w-4.2)/.4):1,S=115;if(T.scale.setScalar(S*_+.01),T.rotation.y+=E,w>.6&&w<4.2&&C<=0){C=.045;for(let U=0;U<2;U++){let k=z(),K=Math.sqrt(Math.random())*S*.95,ut=p(x.x+Math.cos(k)*K,x.z+Math.sin(k)*K),yt=y(ut.x,ut.y+140+Math.random()*60,ut.z);t.addBolt(yt,ut,[4,1.5,.3],.12,0,.08,1.8),a(ut.clone(),17,80,"fire",!1)}N(x,S,90)}if(w>=4.6)return Z(T),a(x.clone(),80,150,"fire",!0),e.shockBand(x,0,150,100,80),t.addRing(y(x.x,2,x.z),16736288,240,1),t.flash(.7,"#ffb060"),t.doShake(3.5),n.boom(5,1),N(x,100,3e3),!0})},it.dragon=()=>{let x=V(),T=y(-x.z,0,x.x),w=26,C=[],E=[],_=O([4,1.4,.3],.85);for(let yt=0;yt<w;yt++){let Rt=new Y(new qt(1,10,8),_);Rt.scale.setScalar(Math.max(2,7-yt*.18)),o.add(Rt),C.push(Rt)}let S=new $t;S.add(ot(new Y(new _e(4,12,8).rotateX(Math.PI/2),O([4.4,2,.5])),{}),ot(new Y(new _e(1.2,8,6),O([4,1.6,.4])),{position:y(3,4,-2)}),ot(new Y(new _e(1.2,8,6),O([4,1.6,.4])),{position:y(-3,4,-2)})),o.add(S);let U=i.pos.clone().addScaledVector(x,30).add(y(0,45,0)),k=0,K=0,ut=0;n.rumble(3,1),n.whoosh(1),F(yt=>{k+=yt,ut+=210*yt;let Rt=Math.sin(k*2.2)*90,te=55+Math.sin(k*3.1)*25;U.copy(i.pos).addScaledVector(x,30+ut).addScaledVector(T,Rt),U.y=te,E.unshift(U.clone()),E.length>400&&E.pop(),S.position.copy(U);let Le=E[Math.min(E.length-1,4)];if(S.lookAt(U.clone().add(U.clone().sub(Le).add(x))),C.forEach((Re,Ue)=>{let $=E[Math.min(E.length-1,5+Ue*5)];Re.position.copy($),Ue%2===0&&t.add.emit($.x,$.y,$.z,0,-6,0,.7,6,.5,[4,1.5,.3],[.5,.1,0],.8,.3,0)}),K-=yt,K<=0){K=.07;let Re=U.clone().addScaledVector(x,50),Ue=p(Re.x,Re.z);t.addBolt(U.clone(),Ue,[4,1.6,.4],.12,0,.3,2.4),a(Ue.clone(),26,95,"fire",!1),t.addFire(y(Ue.x,Ue.y,Ue.z),9),N(Ue,26,300)}if(t.doShake(.4),k>=5.2)return Z(S,...C),t.burst(U,40,100,"fire",2),!0})},it.fists=()=>{let x=V(),T=y(i.pos.x,0,i.pos.z);n.rumble(2.5,1);for(let w=0;w<8;w++){let C=p(T.x+x.x*(30+w*34),T.z+x.z*(30+w*34)),E=26+w*3.5;l(w*.26,()=>{let _=new Y(new wt(1,.8,1),Q(3806216,16730624,.9));_.scale.set(E*.9,E*.7,E*.9),_.position.set(C.x,C.y+140,C.z),o.add(_);let S=0;F(U=>{if(S+=U,S<.14?_.position.y=C.y+140-S/.14*(140-E*.35):S<.15&&(_.position.y=C.y+E*.35,a(C.clone(),E,100+w*7,"fire",!0),t.addRing(y(C.x,2,C.z),16736288,E*3,.7),t.doShake(1.5),n.boom(3,1),e.shockBand(C,0,E*1.6,40,55),N(C,E,700),t.flash(.2,"#ff9040")),S>.7)return Z(_),!0})})}},it.napalm=()=>{let x=h().clone(),T=[];for(let w=0;w<3;w++){let C=w/3*6.283+.4,E=w===0?0:55,_=p(x.x+Math.cos(C)*E,x.z+Math.sin(C)*E),S=M(w%2),U=new Y(new he(2,2,6,10),Q(3355443,16734720,.8));U.position.copy(S),o.add(U);let k=1.1,K=_.clone().sub(S).multiplyScalar(1/k);K.y=(_.y-S.y)/k+.5*90*k,T.push({m:U,v:K,tg:_})}n.whoosh(1),F(w=>{let C=0;for(let E of T)if(!E.done&&(C++,E.v.y-=90*w,E.m.position.addScaledVector(E.v,w),E.m.rotation.x+=w*8,t.add.emit(E.m.position.x,E.m.position.y,E.m.position.z,0,0,0,.4,3,.4,[4,1.5,.3],[.4,.1,0],.8,.5,0),E.m.position.y<=E.tg.y+3)){E.done=!0,Z(E.m),a(E.tg.clone(),36,110,"fire",!0);let _=new Y(new $e(48,32).rotateX(-Math.PI/2),O([4,1.2,.2],.6));_.position.set(E.tg.x,E.tg.y+.8,E.tg.z),o.add(_);let S=0,U=0;F(k=>{if(S+=k,U-=k,_.material.opacity=.5+Math.sin(S*9)*.15,U<=0&&S<5){U=.2;let K=z(),ut=Math.sqrt(Math.random())*46,yt=p(E.tg.x+Math.cos(K)*ut,E.tg.z+Math.sin(K)*ut);a(yt.clone(),16,75,"fire",!1),t.addFire(y(yt.x,yt.y,yt.z),10),N(yt,16,120)}if(S>5.5)return Z(_),!0})}return C===0})},it.star=()=>{let x=i.pos.clone(),T=[];for(let C=0;C<8;C++)T.push({a:C*.7854+.2,d:0});let w=0;n.charge(.5,1.2),n.boom(3,1),t.flash(.4,"#ff9040"),t.addRing(y(x.x,2,x.z),16736288,120,.6),F(C=>{w+=C;for(let E of T){E.d+=360*C;let _=p(x.x+Math.cos(E.a)*E.d,x.z+Math.sin(E.a)*E.d);t.addBolt(y(x.x,x.y,x.z),y(_.x,_.y+6,_.z),[4,1.5,.3],.07,0,.12,3),e.blast(y(_.x,_.y+8,_.z),26,100),t.explosion(y(_.x,_.y+3,_.z),9,"fire",{noRing:!0}),N(_,24,110)}if(t.doShake(1),w>=1.4)return t.addRing(y(x.x,2,x.z),16736288,520,.6),!0})},it.golem=()=>{let x=V(),T=Q(3805190,16730624,.9),w=new $t,C=(ut,yt,Rt,te,Le,Re)=>{let Ue=new Y(new wt(ut,yt,Rt),T);return Ue.position.set(te,Le,Re),w.add(Ue),Ue};C(9,13,6,0,14,0),C(6,6,6,0,23,0),C(3.6,17,3.6,-6.4,13,0);let E=C(3.6,17,3.6,6.4,13,0),_=C(4,12,4,-2.6,6,0),S=C(4,12,4,2.6,6,0);ot(new Y(new wt(5,.8,.5),O([4,2,.5])),{position:y(0,23.5,3.1)}),w.add(ot(new Y(new wt(5,.8,.5),O([4,2,.5])),{position:y(0,23.5,3.1)})),w.scale.setScalar(3.2),w.position.copy(i.pos).addScaledVector(x,70).setY(0),w.rotation.y=Math.atan2(x.x,x.z),o.add(w);let U=0,k=0,K=.9;n.rumble(5,1),t.burst(w.position.clone().setY(20),40,80,"fire",2),F(ut=>{U+=ut,w.position.addScaledVector(x,26*ut);let yt=Math.sin(U*5);if(_.rotation.x=yt*.5,S.rotation.x=-yt*.5,k-=ut,K-=ut,lt(w.position.clone().setY(60),1,30,.05,[1,.7,.6]),t.add.emit(w.position.x,60+Math.random()*30,w.position.z,0,20,0,.8,8,1,[4,1.5,.3],[.5,.1,0],.7,.3,0),k<=0){k=.62;let Rt=w.position.clone().setY(2);a(Rt,32,105,"fire",!1),t.doShake(1.2),e.shockBand(Rt,0,70,30,40),N(Rt,40,300)}if(K<=0&&U<7.4){K=1.5,E.rotation.x=-2.2;let Rt=w.position.clone().addScaledVector(x,55).setY(14);l(.2,()=>{E.rotation.x=0,a(Rt,40,135,"fire",!0),t.addRing(y(Rt.x,2,Rt.z),16736288,110,.6),N(Rt,45,900)})}if(U>=8){let Rt=w.position.clone().setY(15);return Z(w),a(Rt,70,150,"fire",!0),t.addRing(y(Rt.x,2,Rt.z),16736288,200,.9),t.doShake(3),!0}})},it.sun=()=>{let x=h().clone(),T=new Y(new qt(1,28,20),O([5,3,1],1,!1)),w=new Y(new qt(1,20,14),O([4,1.4,.2],.3));T.position.set(x.x,Math.max(x.y,0)+620,x.z),o.add(T,w);let C=0,E=0;n.charge(5,.6),t.flash(.3,"#ffe0a0"),F(_=>{C+=_,E-=_;let S=Math.min(1,C/5),U=620-S*500,k=22+S*48;if(T.position.y=x.y+U,T.scale.setScalar(k),w.position.copy(T.position),w.scale.setScalar(k*1.7+Math.sin(C*9)*4),t.flashLight(T.position,16752720,2e3,.1),t.doShake(.3+S*1.4),E<=0&&S<1){E=.08-S*.04;for(let K=0;K<2;K++){let ut=z(),yt=Math.random()*180,Rt=p(x.x+Math.cos(ut)*yt,x.z+Math.sin(ut)*yt);e.blast(y(Rt.x,Rt.y+10,Rt.z),18+S*12,60+S*40),t.addFire(y(Rt.x,Rt.y,Rt.z),9),t.explosion(y(Rt.x,Rt.y+3,Rt.z),6,"fire",{noRing:!0})}}if(S>=1)return Z(T,w),a(x.clone(),140,175,"fire",!0),e.shockBand(x,0,360,520,92),e.blast(x,190,150),t.addRing(y(x.x,2,x.z),16777215,420,1.4),t.addRing(y(x.x,2,x.z),16744496,300,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),N(x,200,6500),!0})};let ht=0;it.g2=x=>{if(ht-=x,ht>0)return;ht=.17;let T=h().clone(),w=z(),C=Math.random()*20,E=p(T.x+Math.cos(w)*C,T.z+Math.sin(w)*C),_=M(1);t.addBolt(_,y(E.x,E.y+4,E.z),[1.2,3.4,.7],.2,0,.55,3.2),t.addBolt(_,y(E.x,E.y+4,E.z),[2,3.6,1.2],.14,.03,.25,1.6),a(E.clone(),22,95,"green",!1),t.addRing(y(E.x,E.y+2,E.z),7405408,55,.4);for(let S=0;S<10;S++)t.add.emit(E.x,E.y+3,E.z,(Math.random()-.5)*80,20+Math.random()*50,(Math.random()-.5)*80,.8,4,.5,[1.4,3.6,.8],[.2,.6,.1],.8,.5,-50);N(E,22,260),n.zap(.3*c(E))},it.roots=()=>{let x=h().clone(),T=[],w=Q(4861720,2120208,.5);for(let E=0;E<14;E++){let _=E/14*6.283+Math.random()*.4,S=8+Math.random()*75,U=p(x.x+Math.cos(_)*S,x.z+Math.sin(_)*S),k=new Y(new he(1.2,6.5,1,9).translate(0,.5,0),w);k.position.set(U.x,U.y,U.z),k.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),o.add(k),T.push({m:k,pt:U,d:E*.07})}let C=0;n.rumble(3,1),n.boom(3,1),F(E=>{C+=E;for(let _ of T){let S=Math.max(0,Math.min(1,(C-_.d)/.5));_.m.scale.set(1,150*S,1),_.m.rotation.y+=E*2,S>0&&!_.hit&&(_.hit=!0,e.blast(y(_.pt.x,_.pt.y+6,_.pt.z),30,125),a(_.pt.clone(),24,105,"green",!1),t.dust(_.pt.x,_.pt.y+2,_.pt.z,8,20)),S>0&&S<1&&e.blast(y(_.pt.x,_.pt.y+150*S,_.pt.z),20,70),C>2.6&&(_.m.scale.y=Math.max(.01,150*(1-(C-2.6)/.6)))}if(C%.4<E&&N(x,90,500),t.doShake(.8),C>3.2){for(let _ of T)Z(_.m);return!0}})},it.worldtree=()=>{let x=p(h().x,h().z),T=new Y(new he(7,11,1,12).translate(0,.5,0),Q(4861720,2120208,.4)),w=[];T.position.set(x.x,x.y,x.z),o.add(T);for(let _=0;_<7;_++){let S=new Y(new qt(1,12,10),Q(2787882,4247584,.5));S.userData={a:_/7*6.283,r:_===0?0:36},o.add(S),w.push(S)}let C=0,E=!1;n.rumble(5,1),F(_=>{C+=_;let S=Math.min(1,C/1.8),U=260*S;if(T.scale.set(1,U,1),w.forEach(k=>{k.scale.setScalar(Math.max(.1,34*S)),k.position.set(x.x+Math.cos(k.userData.a)*k.userData.r*S,x.y+U+6*(k.userData.r?0:1)-(k.userData.r?10:0),x.z+Math.sin(k.userData.a)*k.userData.r*S)}),C<2&&(e.blast(y(x.x,12,x.z),70*S+20,120),t.doShake(1.5)),!E&&C>=3.3){E=!0;let k=y(x.x,x.y+U,x.z);Z(...w);for(let K=0;K<26;K++){let ut=K/26*6.283,yt=90+Math.random()*90,Rt=new Y(new qt(3,8,6),O([1.4,3.6,.8],1,!1));Rt.position.copy(k),o.add(Rt);let te=y(Math.cos(ut)*yt,20+Math.random()*80,Math.sin(ut)*yt);F(Le=>{if(te.y-=90*Le,Rt.position.addScaledVector(te,Le),t.add.emit(Rt.position.x,Rt.position.y,Rt.position.z,0,0,0,.5,3,.4,[1.4,3.6,.8],[.2,.5,.1],.8,.5,0),Rt.position.y<3||e.solidAt(Rt.position.x,Rt.position.y,Rt.position.z)!==null)return a(Rt.position.clone(),26,100,"green",!1),N(Rt.position,26,500),Z(Rt),!0})}a(k,50,110,"green",!0),t.flash(.5,"#c0ffa0")}if(E&&(T.scale.y=Math.max(.01,T.scale.y-_*400),C>3.9))return a(x.clone(),90,150,"green",!0),e.shockBand(x,0,150,120,80),t.addRing(y(x.x,2,x.z),7405408,240,1),t.doShake(3.5),n.boom(5,1),N(x,100,3200),Z(T),!0})},it.sink=()=>{let x=h().clone(),T=120,w=new Y(new $e(T,40).rotateX(-Math.PI/2),new kt({color:133634})),C=new Y(new en(T-4,T,48).rotateX(-Math.PI/2),O([1.2,3.4,.7],.8));w.position.set(x.x,Math.max(x.y,0)+.6,x.z),C.position.copy(w.position).setY(w.position.y+.2),o.add(w,C);let E=0,_=0;n.rumble(4,1),F(S=>{if(E+=S,_-=S,w.scale.setScalar(Math.min(1,E*3)),C.scale.copy(w.scale),C.rotation.y+=S,e.slam(x,T,70),_<=0&&(_=.1,e.shockBand(x,0,T,35,30),e.blast(y(x.x+(Math.random()-.5)*T,6,x.z+(Math.random()-.5)*T),28,80),t.dust(x.x+(Math.random()-.5)*T,2,x.z+(Math.random()-.5)*T,6,24),N(x,T,120)),t.doShake(1),E>3)return a(x.clone(),70,120,"green",!0),t.addRing(y(x.x,2,x.z),7405408,200,.9),t.doShake(3),n.boom(4,1),Z(w,C),!0})},it.stampede=()=>{let x=V(),T=y(-x.z,0,x.x),w=[],C=Q(6982234,4247584,.5);for(let _=0;_<3;_++){let S=new $t,U=(K,ut,yt,Rt)=>{let te=new Y(K,C);return te.position.set(ut,yt,Rt),S.add(te),te};U(new qt(1,12,10),0,3.4,0).scale.set(2.2,1.7,3.2),U(new qt(1.5,10,8),0,3.8,4.2);for(let K of[-1,1]){let ut=U(new _e(.4,4,6),K*1.2,2.2,6.2);ut.rotation.x=Math.PI/2-.4,ut.material=O([3.4,3.4,2.4])}let k=[];for(let K of[-1.4,1.4])for(let ut of[-2,2])k.push(U(new he(.6,.7,3.2,8),K,1.6,ut));S.userData.legs=k,S.scale.setScalar(4.4),S.position.copy(i.pos).addScaledVector(x,30).addScaledVector(T,(_-1)*48).setY(0),S.rotation.y=Math.atan2(x.x,x.z),o.add(S),w.push({g:S,tk:_*.08}),t.burst(S.position.clone().setY(8),18,60,"green",1.6)}let E=0;n.rumble(4.5,1),F(_=>{E+=_;for(let S of w)if(S.g.position.addScaledVector(x,95*_),S.g.userData.legs.forEach((U,k)=>U.rotation.x=Math.sin(E*11+k*1.6)*.6),S.g.position.y=Math.abs(Math.sin(E*11))*1.4,S.tk-=_,S.tk<=0){S.tk=.22;let U=S.g.position.clone().setY(3),k=U.clone().addScaledVector(x,40);a(U,24,100,"green",!1),e.blast(y(k.x,12,k.z),30,110),t.doShake(.8),N(U,30,260)}if(E>=4.2){for(let S of w)t.burst(S.g.position.clone().setY(8),24,70,"green",2),Z(S.g);return!0}})},it.thorns=()=>{let x=V(),T=y(-x.z,0,x.x),w=y(i.pos.x,0,i.pos.z),C=[];n.rumble(3,1);for(let _=0;_<7;_++)for(let S=-3;S<=3;S++){let U=w.x+x.x*(32+_*30)+T.x*(S*30+(Math.random()-.5)*12),k=w.z+x.z*(32+_*30)+T.z*(S*30+(Math.random()-.5)*12),K=p(U,k),ut=new Y(new _e(1,1,8).translate(0,.5,0),Q(4876836,6344736,.5));ut.position.set(K.x,K.y,K.z),ut.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),o.add(ut),C.push({m:ut,pt:K,d:_*.17+Math.random()*.05})}let E=0;F(_=>{E+=_;for(let S of C){let U=Math.max(0,Math.min(1,(E-S.d)/.22)),k=E>2.2?Math.max(0,1-(E-2.2)/.5):1;S.m.scale.set(7*U,95*U*k+.01,7*U),U>0&&!S.hit&&(S.hit=!0,e.blast(y(S.pt.x,S.pt.y+20,S.pt.z),24,110),a(S.pt.clone(),18,90,"green",!1),N(S.pt,16,260))}if(t.doShake(.6),E>2.8){for(let S of C)Z(S.m);return!0}})},it.earthwave=()=>{let x=V(),T=y(-x.z,0,x.x),w=y(i.pos.x,0,i.pos.z).addScaledVector(x,25),C=new Y(new wt(1,1,1),Q(5917226,2117648,.3));C.scale.set(210,26,26),C.rotation.y=Math.atan2(x.x,x.z),o.add(C);let E=0,_=0;n.rumble(4,1),n.boom(3,1),F(S=>{E+=S,w.addScaledVector(x,175*S);let U=p(w.x,w.z);if(C.position.set(w.x,U.y+6+Math.sin(E*8)*4,w.z),C.scale.y=26+Math.sin(E*10)*6,_-=S,_<=0){_=.05;for(let k=-3;k<=3;k++){let K=y(w.x+T.x*k*32,10,w.z+T.z*k*32);e.blast(K,30,100),Math.random()<.3&&(t.dust(K.x,4,K.z,6,26),t.explosion(y(K.x,5,K.z),8,"green",{noRing:!0}))}N(w,80,220)}if(t.doShake(1),E>2.6)return Z(C),!0})},it.lens=()=>{let x=h().clone(),T=[0,1,2].map(E=>{let _=new Y(new ue(1,.05,8,48).rotateX(Math.PI/2),O([1.6,3.6,1.2]));return _.scale.setScalar(70-E*14),_.position.set(x.x,200+E*38,x.z),o.add(_),_}),w=0,C=0;n.charge(1.2,1),F(E=>{if(w+=E,T.forEach((_,S)=>{_.rotation.y+=E*(3-S),_.scale.setScalar((70-S*14)*(1+Math.sin(w*6+S)*.04))}),w>1.1&&w<4.4){let _=(w-1.1)/3.3;C+=E*6;let S=_*150,U=p(x.x+Math.cos(C)*S,x.z+Math.sin(C)*S),k=y(x.x,290,x.z);for(let K=0;K<2;K++)t.addBolt(k,y(U.x,U.y+2,U.z),[2.6,4,1.6],.08,0,.02,K?5:2);e.blast(y(U.x,U.y+8,U.z),26,105),t.explosion(y(U.x,U.y+3,U.z),12,"green",{noRing:!0}),t.addFire(y(U.x,U.y,U.z),6),N(U,20,160),t.doShake(.8)}if(w>4.8)return Z(...T),!0})},it.bloom=()=>{let x=p(h().x,h().z),T=new Y(new he(1.5,2.5,1,8).translate(0,.5,0),Q(2779690,4247584,.4)),w=[];T.position.set(x.x,x.y,x.z),o.add(T);for(let _=0;_<8;_++){let S=new $t,U=new Y(new Te(14,44).translate(0,22,0),O([3.4,1.2,2.4],.9));U.rotation.x=-Math.PI/2+.3,S.add(U),S.rotation.y=_/8*6.283,o.add(S),w.push({g:S,a:_/8*6.283,m:U,d:0})}let C=0,E=!1;n.charge(1.6,1.1),F(_=>{C+=_;let S=Math.min(1,C/1.2),U=x.y+70*S;T.scale.set(1,70*S,1);for(let k of w)if(!E)k.g.position.set(x.x,U,x.z),k.m.rotation.x=-Math.PI/2+.3+S*1;else{k.d+=330*_,k.g.position.set(x.x+Math.cos(k.a)*k.d,16+Math.sin(k.d*.1)*6,x.z+Math.sin(k.a)*k.d),k.g.rotation.y+=_*14;let K=k.g.position;Math.random()<.7&&(e.blast(y(K.x,12,K.z),20,95),t.explosion(y(K.x,6,K.z),7,"green",{noRing:!0})),N(K,14,40)}if(!E&&C>1.7&&(E=!0,a(y(x.x,U,x.z),60,125,"green",!0),t.flash(.5,"#e0ffd0"),t.addRing(y(x.x,2,x.z),7405408,160,.8),n.boom(4,1),t.doShake(3)),E&&(T.scale.y=Math.max(.01,T.scale.y-_*150),C>3.2))return Z(T,...w.map(k=>k.g)),!0})},it.overgrowth=()=>{let x=h().clone(),T=[],w=Q(2779674,4247584,.5);for(let _=0;_<14;_++){let S=[];for(let U=0;U<11;U++){let k=new Y(new qt(1,8,6),w);k.scale.setScalar(5.5-U*.3),o.add(k),S.push(k)}T.push({a:_/14*6.283,segs:S})}let C=0,E=0;n.rumble(6,1),F(_=>{C+=_,E-=_;let S=Math.min(1,C/2),U=C>2?Math.min(1,(C-2)/1.2):0,k=150*(1-U*.85);for(let K of T)K.segs.forEach((ut,yt)=>{let Rt=yt/10*S,te=k*(1-Rt*.75),Le=190*Math.sin(Rt*1.5708)*(1-U*.4),Re=K.a+Rt*1.8+C*.4;ut.position.set(x.x+Math.cos(Re)*te,x.y+Le,x.z+Math.sin(Re)*te)});if(E<=0){E=.1;for(let K=0;K<3;K++){let ut=z(),yt=y(x.x+Math.cos(ut)*k,10,x.z+Math.sin(ut)*k);e.blast(yt,30,90+U*50),t.explosion(y(yt.x,6,yt.z),7,"green",{noRing:!0})}U>0&&(e.shockBand(x,k-20,k+10,120,55),N(x,160,200))}if(t.doShake(.6+U),C>3.6)return Z(...T.flatMap(K=>K.segs)),a(x.clone(),110,160,"green",!0),e.shockBand(x,0,170,160,85),t.addRing(y(x.x,2,x.z),7405408,300,1.1),t.flash(.8,"#d0ffb0"),t.doShake(4.5),n.boom(6,1),N(x,140,4800),!0})};let St=[.7,3.6,1.4],Gt=0;return it.g3=x=>{if(Gt-=x,Gt>0)return;Gt=.13;let T=h().clone();for(let w=0;w<5;w++){let C=z(),E=8+Math.random()*48,_=p(T.x+Math.cos(C)*E,T.z+Math.sin(C)*E),S=M(w%2);t.addBolt(S,y(_.x,_.y+5,_.z),St,.3,w*.02,.9,1.1),w<3&&(a(_.clone(),17,88,"green",!1),N(_,18,150))}n.zap(.3)},it.blink=()=>{let x=h().clone(),T=[];for(let _=0;_<6;_++){let S=_/6*6.283+Math.random()*.5,U=70+Math.random()*50,k=p(x.x+Math.cos(S)*U,x.z+Math.sin(S)*U);T.push(y(k.x,k.y+12,k.z))}let w=0,C=i.pos.clone();g(2.4),n.whoosh(1);let E=()=>{if(w>=T.length){let K=x.clone();i.pos.set(K.x,K.y+14,K.z),a(K,70,140,"green",!0),t.addRing(y(K.x,2,K.z),6356880,220,.9),t.flash(.6,"#c0ffd8"),t.doShake(3),N(K,80,2600);return}let _=T[w++];t.addBolt(C.clone(),_.clone(),St,.3,0,.2,2),t.burst(C,14,60,"green",1.5),i.pos.copy(_),i.vel.set(0,0,0);let S=new Y(new Is(1.4,3,4,8),O(St,.5));S.position.copy(_).add(y(0,1,0)),S.scale.setScalar(2.4),o.add(S);let U=0;F(K=>{if(U+=K,S.material.opacity=.5*Math.max(0,1-U*1.5),U>.7)return Z(S),!0});let k=y(x.x,4,x.z);t.addBolt(_.clone(),k,St,.15,0,.1,2.2),a(k.clone().add(y((Math.random()-.5)*70,0,(Math.random()-.5)*70)),28,100,"green",!1),C=_,l(.22,E)};E()},it.daggers=()=>{let x=[],T=O([1.4,4,2.2],.95),w=h().clone();for(let E=0;E<44;E++){let _=new Y(new _e(.9,9,4).rotateX(Math.PI/2),T);o.add(_),x.push({m:_,a:E/44*6.283,h:Math.random()*18,tg:e.randomTarget(w,220)||p(w.x+(Math.random()-.5)*260,w.z+(Math.random()-.5)*260),go:!1,v:y()})}let C=0;n.charge(1.2,1.3),F(E=>{C+=E;let _=0;for(let S of x)if(!S.dead)if(_++,C<1.4+S.a*.2){let U=S.a+C*2;S.m.position.set(i.pos.x+Math.cos(U)*20,i.pos.y+6+S.h+Math.sin(C*4+S.a)*2,i.pos.z+Math.sin(U)*20),S.m.lookAt(S.m.position.clone().add(y(Math.cos(U+1.57),0,Math.sin(U+1.57))))}else S.go||(S.go=!0,S.v.copy(S.tg).sub(S.m.position).normalize().multiplyScalar(340)),S.m.position.addScaledVector(S.v,E),S.m.lookAt(S.m.position.clone().add(S.v)),t.add.emit(S.m.position.x,S.m.position.y,S.m.position.z,0,0,0,.3,2.4,.2,[1.4,4,2],[.2,.6,.3],.9,0,0),(S.m.position.distanceTo(S.tg)<14||S.m.position.y<2)&&(S.dead=!0,Z(S.m),a(S.tg.clone(),22,92,"green",!1),N(S.tg,20,260));return _===0||C>8})},it.spear=()=>{let x=M(1).clone(),T=r.clone().normalize(),w=new $t;w.add(new Y(new he(.5,.5,40,8).rotateX(Math.PI/2),O([1.2,4,2])),ot(new Y(new _e(2.6,10,8).rotateX(Math.PI/2),O([2,4.4,2.6])),{position:y(0,0,24)})),w.position.copy(x),w.lookAt(x.clone().add(T)),o.add(w);let C=0;n.charge(.6,1.4),n.whoosh(1),F(E=>{C+=760*E;let _=x.clone().addScaledVector(T,C);w.position.copy(_),t.addBolt(_.clone().addScaledVector(T,-120),_,St,.2,0,.1,2);for(let U=0;U<8;U++)t.add.emit(_.x,_.y,_.z,(Math.random()-.5)*40,(Math.random()-.5)*40,(Math.random()-.5)*40,.5,4,.3,[1.2,4,2],[.2,.6,.3],.8,.5,0);e.blast(_,24,100);let S=d();if(S&&S.alive&&S.contains(_,6)&&S.damage(500,_),_.y<3&&(_.y=3),Math.random()<.5&&t.explosion(_.clone(),9,"green",{noRing:!0}),C>1500||_.y<=2||e.solidAt(_.x,_.y,_.z)!==null&&C>1300)return Z(w),a(_.clone(),70,145,"green",!0),t.addRing(y(_.x,2,_.z),6356880,240,1),t.doShake(3),n.boom(5,1),N(_,80,3e3),!0})},it.throne=()=>{let x=i.pos.clone(),T=new $t,w=Q(6967312,13148192,.5);T.add(ot(new Y(new wt(9,3,9),w),{position:y(0,1.5,0)}),ot(new Y(new wt(9,16,2),w),{position:y(0,9,-4)}));for(let S of[-1,1])T.add(ot(new Y(new ue(7,.5,6,24,3),w),{position:y(S*3,21,-4)}));T.scale.setScalar(1.6);let C=p(x.x,x.z);T.position.set(x.x,C.y,x.z),o.add(T),i.pos.y=C.y+12;let E=0,_=0;n.charge(1.2,1),n.rumble(5,.8),F(S=>{if(E+=S,_-=S,T.rotation.y=i.yaw,T.position.set(i.pos.x,p(i.pos.x,i.pos.z).y,i.pos.z),_<=0){_=.1;for(let U=0;U<8;U++){let k=z(),K=40+Math.random()*220,ut=p(i.pos.x+Math.cos(k)*K,i.pos.z+Math.sin(k)*K);t.addBolt(M(U%2),y(ut.x,ut.y+4,ut.z),St,.25,0,1,1.4),U<3&&(a(ut.clone(),20,95,"green",!1),N(ut,20,130))}}if(t.doShake(.6),v(E,3.5))return Z(T),!0})},it.echo=()=>{s.echoOn(5.5),t.flash(.5,"#c0ffd8"),t.addRing(i.pos.clone(),6356880,160,.8),t.addRing(i.pos.clone(),12648408,100,1.2,!0),n.charge(1,1.5);let x=0,T=new Y(new ue(10,.25,6,40),O(St,.8));o.add(T),F(w=>{if(x+=w,T.position.copy(i.pos).add(y(0,8,0)),T.rotation.x+=w*3,T.rotation.y+=w*2,T.scale.setScalar(1+Math.sin(x*8)*.12),x>5.5)return Z(T),!0})},it.serpents=()=>{let x=V(),T=y(-x.z,0,x.x),w=[];for(let E=0;E<16;E++){let _=[],S=O([1,3.6,1.4],.95);for(let U=0;U<9;U++){let k=new Y(new qt(1,6,5),S);k.scale.setScalar(Math.max(.8,2.2-U*.15)),o.add(k),_.push(k)}w.push({segs:_,hist:[],p:i.pos.clone().addScaledVector(x,20).setY(0),a:(E-7.5)*.09,ph:Math.random()*6,d:0,dead:!1})}n.whoosh(1);let C=0;F(E=>{C+=E;let _=0;for(let S of w){if(S.dead)continue;_++,S.d+=150*E;let U=Math.atan2(x.z,x.x)+S.a,k=Math.sin(S.d*.06+S.ph)*.9,K=y(Math.cos(U+k*.4),0,Math.sin(U+k*.4));S.p.addScaledVector(K,150*E);let ut=p(S.p.x,S.p.z);S.p.y=ut.y+1.5,S.hist.unshift(S.p.clone()),S.hist.length>60&&S.hist.pop(),S.segs.forEach((yt,Rt)=>yt.position.copy(S.hist[Math.min(S.hist.length-1,Rt*3)])),Math.random()<.35&&(a(y(S.p.x,S.p.y+2,S.p.z),15,78,"green",!1),N(S.p,16,90)),(e.solidAt(S.p.x+K.x*6,3,S.p.z+K.z*6)!==null||S.d>520)&&(S.dead=!0,S.segs.forEach(yt=>Z(yt)),a(S.p.clone(),36,115,"green",!0),t.addRing(y(S.p.x,2,S.p.z),6356880,90,.5),N(S.p,36,500))}return _===0||C>6})},it.shell=()=>{let x=h().clone(),T=y(-r.z,0,r.x).normalize(),w=[],C=Math.random()*3|0;for(let U=0;U<3;U++){let k=new Y(new qt(1,16,10,0,6.283,0,1.5708),O(St,.55));k.scale.setScalar(26),o.add(k),w.push({m:k,slot:U})}let E=0,_=!1;n.charge(1.6,1.2),t.addRing(y(x.x,2,x.z),6356880,90,.7);let S=U=>{let k=x.clone().addScaledVector(T,(U-1)*70),K=p(k.x,k.z);return y(k.x,K.y,k.z)};F(U=>{E+=U;let k=E*3.2;if(w.forEach((K,ut)=>{let yt=(ut-1)*70+Math.sin(k+ut*2.1)*70*(E<2.4?1:0),Rt=x.clone().addScaledVector(T,yt),te=p(Rt.x,Rt.z);K.m.position.set(Rt.x,te.y,Rt.z),K.m.position.z+=Math.cos(k+ut*2.1)*18*(E<2.4?1:0)}),!_&&E>3.2)return _=!0,w.forEach((K,ut)=>{let yt=K.m.position.clone();Z(K.m),ut===C?(a(yt,85,150,"green",!0),t.addRing(y(yt.x,2,yt.z),6356880,280,1),t.flash(.7,"#c0ffd8"),t.doShake(3.5),n.boom(5,1),N(yt,90,3400),e.shockBand(yt,0,160,90,75)):(t.burst(yt.clone().add(y(0,8,0)),30,80,"green",2),a(yt,26,90,"green",!1))}),!0})},it.timedoor=()=>{let x=V(),T=i.pos.clone().addScaledVector(x,24),w=new $t,C=O([3.6,2.8,1]);w.add(ot(new Y(new wt(2,40,1),C),{position:y(-11,20,0)}),ot(new Y(new wt(2,40,1),C),{position:y(11,20,0)}),ot(new Y(new wt(24,2,1),C),{position:y(0,41,0)}),ot(new Y(new Te(22,40),O(St,.35)),{position:y(0,20,0)})),w.position.copy(T).setY(Math.max(0,T.y-6)),w.lookAt(w.position.clone().add(x)),w.scale.setScalar(1.6),o.add(w);let E=[],_=0,S=0,U=0;n.charge(.8,1.2),F(k=>{if(_+=k,S-=k,_>.5&&U<16&&S<=0){S=.12,U++;let K=new Y(new ue(1,.04,8,36),O(St,.9));K.scale.setScalar(26),K.position.copy(w.position).add(y(0,32,0)),K.lookAt(K.position.clone().add(x)),o.add(K),E.push({r:K,d:0}),n.zap(.4)}for(let K=E.length-1;K>=0;K--){let ut=E[K];ut.d+=430*k,ut.r.position.addScaledVector(x,430*k),ut.r.scale.setScalar(26+ut.d*.05),ut.r.position.y+=(24-ut.r.position.y)*.02;let yt=ut.r.position.clone();e.blast(y(yt.x,Math.max(10,yt.y-12),yt.z),36,105),Math.random()<.6&&t.explosion(y(yt.x,8,yt.z),11,"green",{noRing:!0}),N(yt,38,140),ut.d>900&&(Z(ut.r),E.splice(K,1))}if(t.doShake(.8),_>2.8&&E.length===0)return Z(w),!0})},it.apocalypse=()=>{let x=h().clone(),T=[];n.charge(4,.8),n.rumble(5,1),t.flash(.3,"#80ffb0");let w=new Y(new en(300,306,64).rotateX(-Math.PI/2),O(St,.7));w.position.set(x.x,Math.max(x.y,0)+1.5,x.z),o.add(w);for(let _=0;_<50;_++){let S=z(),U=Math.random()*280,k=p(x.x+Math.cos(S)*U,x.z+Math.sin(S)*U),K=new Y(new qt(10+Math.random()*14,10,8),O([.8,3,1.4],.35));K.position.set(k.x+200,700+Math.random()*500,k.z),o.add(K),T.push({m:K,p:k,at:Math.random()*3.2})}let C=0,E=!1;F(_=>{C+=_,w.rotation.y+=_;for(let S of T)C>S.at&&S.m.position.lerp(S.p,Math.min(1,_*1.4)),S.m.material.opacity=.35+Math.sin(C*20+S.at)*.15,t.add.emit(S.m.position.x,S.m.position.y,S.m.position.z,0,0,0,.4,7,.5,[.8,3,1.4],[.1,.5,.2],.6,.5,0);if(t.doShake(.4+C*.2),!E&&C>4.2){E=!0,Z(w),T.forEach(S=>Z(S.m)),t.flash(1,"#e0ffe8");for(let S=0;S<44;S++){let U=z(),k=Math.sqrt(Math.random())*300,K=p(x.x+Math.cos(U)*k,x.z+Math.sin(U)*k);l(Math.random()*.9,()=>{a(K.clone(),36,120,"green",!0),N(K,36,400)})}return a(x.clone(),110,165,"green",!0),e.shockBand(x,0,330,300,90),t.addRing(y(x.x,2,x.z),6356880,420,1.4),t.doShake(5),n.boom(8,1),N(x,220,6e3),!0}})},it}var Vp=mn.clamp,De=(s=0,t=0,e=0)=>new A(s,t,e),qd=(s,t=1)=>new kt({color:new pt(s[0],s[1],s[2]),transparent:!0,opacity:t,blending:ae,depthWrite:!1,side:oe}),Pc=class{constructor(t,e,n){this.scene=t,this.ctx=e,this.maxHp=n.hp,this.hp=n.hp,this.R=n.R,this.alive=!0,this.dead=!1,this.orbs=[],this.pos=De(),this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.yaw=0,this.dying=0,this.marks=[],this.hurt=0,this.group=new $t,t.add(this.group),this.names=n.names,this.dist=n.dist,this.alt=n.alt}mouth(){return this.pos.clone()}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){if(this.dead)return null;let n=t.clone().sub(this.pos),i=n.dot(e),r=n.dot(n)-this.R*this.R,o=i*i-r;if(o<0)return null;let a=-i-Math.sqrt(o);return a>0?a:-i+Math.sqrt(o)>0?.01:null}damage(t){this.dead||this.state==="intro"||(this.hp=Math.max(0,this.hp-t),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1)))}mark(t,e,n=[3,.4,.2]){let i=new Y(new en(e*.8,e,40).rotateX(-Math.PI/2),qd(n,.8));return i.position.set(t.x,Math.max(t.y,0)+1.2,t.z),this.scene.add(i),this.marks.push(i),i}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=De(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=this.alt+200,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ffb080"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.player;this.time+=t,this.t+=t;let i=n.pos.x-this.pos.x,r=n.pos.z-this.pos.z,o=Math.hypot(i,r);if(this.state!=="dying"){let a=Math.atan2(i,r)-this.yaw;if(a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*Math.min(1,t*1.6),!(this.attack&&this.attack.lock)){let l=this.dist+(this.attack&&this.attack.dd||0),c=n.pos.x-i/(o||1)*l,h=n.pos.z-r/(o||1)*l,d=(this.state==="intro"?.9:.35)*.6*this.walk;this.pos.x+=(c-this.pos.x)*Math.min(1,t*d),this.pos.z+=(h-this.pos.z)*Math.min(1,t*d),this.pos.y+=(this.alt+this.bob()-this.pos.y)*Math.min(1,t*.6)}}if(this.hurt=Math.max(0,this.hurt-t),this.group.position.copy(this.pos),this.group.rotation.y=this.yaw,this.anim(t),this.state==="intro"){this.warn="",(this.t>5||o<900)&&(this.state="idle",this.t=0,this.cd=2.2);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let a=this.orbs.length-1;a>=0;a--)this.stepProjectile(a,t);for(let a of this.marks)a.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.attack={kind:t,phase:0,t:0,tick:0,n:0,lock:!1},this.warn=this.names[t],this.init(this.attack)}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.5:2.6,this.warn="",this.clearMarks()}stepProjectile(){}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(De((Math.random()-.5)*this.R*1.5,(Math.random()-.5)*this.R,(Math.random()-.5)*this.R*1.5));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!0,!0)}if(this.group.position.add(De((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5)),this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"fire",!0,!0),n.addRing(i,16744512,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#fff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",e.onDeath&&e.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m)}},Ic=class extends Pc{constructor(t,e){super(t,e,{hp:26e3,R:95,dist:560,alt:260,names:["\u26A0 METEOR BARRAGE \u2014 \u0E2B\u0E19\u0E35\u0E27\u0E07\u0E41\u0E14\u0E07\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19!","\u26A0 INFERNO BREATH \u2014 \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E44\u0E1F!","\u26A0 DIVE BOMB \u2014 \u0E21\u0E31\u0E19\u0E08\u0E30\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48\u0E04\u0E38\u0E13!"]}),this.walk=1;let n=new Zt({color:3804680,roughness:.4,metalness:.6,emissive:4198400,emissiveIntensity:.5,flatShading:!0}),i=new Zt({color:14207136,roughness:.5});this.eyeMat=new kt({color:new pt(4,2.4,.5)}),this.segs=[];for(let o=0;o<28;o++){let a=new Y(new qt(1,12,10),n);if(a.scale.setScalar(Math.max(8,34-o*.95)),this.group.add(a),this.segs.push(a),o>2&&o%3===0){let l=new Y(new _e(.5,1.4,5),i);l.position.y=.9,a.add(l)}}this.head=new $t,this.group.add(this.head),this.head.add(new Y(new wt(34,26,54),n));let r=new Y(new wt(30,8,44),n);r.position.set(0,-14,4),this.head.add(r);for(let o of[-1,1]){let a=new Y(new _e(5,46,6),i);a.position.set(o*14,18,-14),a.rotation.set(-.7,0,-o*.35),this.head.add(a);let l=new Y(new qt(3.4,8,8),this.eyeMat);l.position.set(o*12,6,24),this.head.add(l)}this.fire=new Vn(16736288,0,800,1.4),this.head.add(this.fire),this.wings=[];for(let o of[-1,1]){let a=new Y(new Te(190,80).translate(o*95,0,0),new Zt({color:6296584,side:oe,emissive:8396800,emissiveIntensity:.6,roughness:.8}));a.position.y=25,this.group.add(a),this.wings.push({w:a,s:o})}this.dive=null}bob(){return Math.sin(this.time*.7)*16}mouth(){return this.head.localToWorld(De(0,-4,30))}anim(t){let e=this.time,n=this.dive;this.segs.forEach((r,o)=>{let a=e*.5-o*.26,l=(66-o*1.7)*(n?.3:1);r.position.set(Math.cos(a)*l,Math.sin(o*.5+e*1.3)*16-o*.6,Math.sin(a)*l-(n?o*14:0))});let i=this.segs[0].position;this.head.position.set(i.x,i.y+10,i.z+6),this.head.lookAt(this.group.localToWorld(De(i.x+0,i.y+4,i.z+200))),this.wings.forEach(r=>{r.w.rotation.z=r.s*Math.sin(e*2.6)*.5}),this.eyeMat.color.setRGB(4+this.hurt*6,2.4,.5),this.fire.intensity=300+(this.attack?900:0),Math.random()<.6&&this.ctx.fx.add.emit(this.pos.x+(Math.random()-.5)*120,this.pos.y+(Math.random()-.5)*60,this.pos.z+(Math.random()-.5)*120,0,15,0,1.4,5,.4,[3,1.2,.3],[.5,.1,0],.7,.2,0)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(2,1),t.kind===0){t.pts=[];for(let i=0;i<9;i++){let r=Math.random()*6.28,o=i===0?0:30+Math.random()*190,a=De(n.x+Math.cos(r)*o,0,n.z+Math.sin(r)*o);t.pts.push({p:a,m:this.mark(a,42),at:1.6+i*.28,done:!1})}}else if(t.kind===1){let i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z)||1,r=-(n.z-this.pos.z)/i,o=(n.x-this.pos.x)/i;t.T0=De(n.x-r*170,0,n.z-o*170),t.T1=De(n.x+r*170,0,n.z+o*170),this.mark(t.T0,14),this.mark(t.T1,14)}else t.tg=n.clone(),t.tg.y=0,this.mark(t.tg,80),t.lock=!1,t.dd=120}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,r=n.player;if(e.t+=t,e.kind===0){i.doShake(.3);for(let o of e.pts)if(!o.done&&e.t>=o.at){o.done=!0,this.scene.remove(o.m);let a=De(o.p.x+120,700,o.p.z),l=new Y(new qt(14,12,10),qd([4,1.4,.3],1));l.position.copy(a),this.scene.add(l),this.orbs.push({m:l,v:o.p.clone().sub(a).normalize().multiplyScalar(520),tg:o.p,kind:"met"})}e.t>1.6+9*.28+1.8&&this.finish()}else if(e.kind===1){let o=this.mouth();if(e.phase===0)e.lock=!0,i.doShake(.3+e.t*.2),i.flashLight(o,16740384,300*e.t,.12),e.t>1.8&&(e.phase=1,e.t=0,n.sfx.rumble(3.4,1),n.sfx.boom(4,1),this.clearMarks());else{let a=Vp(e.t/3,0,1),l=e.T0.clone().lerp(e.T1,a*a*(3-2*a)),c=l.clone().sub(o).normalize(),h=n.city.raycast(o,c,2e3,3),d=h?h.point:l.clone(),u=o.distanceTo(d);for(let g=0;g<70;g++){let m=Math.random()*u,b=o.clone().addScaledVector(c,m);i.add.emit(b.x+(Math.random()-.5)*14,b.y+(Math.random()-.5)*14,b.z+(Math.random()-.5)*14,c.x*150,c.y*150,c.z*150,.5,7+m/u*12,14,[4,1.6,.3],[.6,.1,0],.8,.4,0)}e.tick-=t,i.doShake(1),e.tick<=0&&(e.tick=.08,n.city.blast(d,24,70),i.explosion(d,12,"fire",{noRing:!0}),i.addFire(De(d.x,Math.max(0,d.y-3),d.z),12));let f=d.clone().sub(o),p=Vp(r.pos.clone().sub(o).dot(f)/f.lengthSq(),0,1);o.clone().addScaledVector(f,p).distanceTo(r.pos)<26&&n.hurt(240*t),e.t>3&&this.finish()}}else if(e.phase===0)e.t>1.8&&(e.phase=1,e.t=0,e.lock=!0,this.dive=!0,e.from=this.pos.clone(),n.sfx.whoosh(1));else if(e.phase===1){let o=e.tg.clone().add(De(0,40,0)).sub(this.pos),a=o.length();o.normalize(),this.pos.addScaledVector(o,Math.min(a,760*t)),i.addBolt(this.pos.clone(),this.pos.clone().addScaledVector(o,-160),[4,1.6,.3],.15,0,.3,4),i.doShake(1),(a<90||e.t>3)&&(e.phase=2,e.t=0,n.explode(e.tg.clone(),75,140,"fire",!0,!0),i.addRing(De(e.tg.x,2,e.tg.z),16736288,320,1.1),i.flash(.6,"#ffb060"),i.doShake(3.5),n.sfx.boom(5,1),n.city.shockBand(e.tg,0,200,90,80),r.pos.distanceTo(e.tg)<110&&n.hurt(320),this.clearMarks())}else this.dive=null,this.pos.y+=(this.alt-this.pos.y)*Math.min(1,t*1.5),e.t>1.6&&this.finish()}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,r=n.m.position;r.addScaledVector(n.v,e),i.fx.add.emit(r.x,r.y,r.z,0,0,0,.6,18,2,[4,1.5,.3],[.6,.1,0],.8,.2,0),(r.y<=3||i.city.solidAt(r.x,r.y,r.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(r.clone(),40,105,"fire",!0,!0),i.fx.addRing(De(r.x,2,r.z),16736288,110,.7),r.distanceTo(i.player.pos)<50&&i.hurt(200))}},Lc=class extends Pc{constructor(t,e){super(t,e,{hp:34e3,R:115,dist:520,alt:125,names:["\u26A0 GROUND POUND \u2014 \u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01!","\u26A0 BOULDER VOLLEY \u2014 \u0E2B\u0E25\u0E1A\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19!","\u26A0 SEISMIC FISSURE \u2014 \u0E02\u0E22\u0E31\u0E1A\u0E2B\u0E19\u0E35\u0E41\u0E19\u0E27\u0E41\u0E22\u0E01!"]}),this.walk=.5;let n=new Zt({color:4867392,roughness:.9,metalness:.1,flatShading:!0}),i=new Zt({color:2762274,roughness:.9,flatShading:!0});this.glowMat=new kt({color:new pt(1.2,3.2,3.6)});let r=(a,l,c,h,d,u=this.body=this.body||new $t)=>{let f=new Y(a,l);return f.position.set(c,h,d),u.add(f),f};this.body=new $t,this.group.add(this.body);let o=this.body;r(new wt(70,80,46),n,0,10,0,o),r(new wt(46,36,30),i,0,-42,0,o),this.head=new $t,this.head.position.set(0,66,6),o.add(this.head),r(new wt(34,30,30),n,0,0,0,this.head);for(let a of[-1,1])r(new wt(8,6,4),this.glowMat,a*8,3,15.5,this.head),r(new _e(5,26,5),i,a*20,24,-4,o===this.head?o:this.head).rotation.z=-a*.5;r(new wt(10,36,4),this.glowMat,0,14,23.5,o),this.arms=[-1,1].map(a=>{let l=new $t;return l.position.set(a*46,40,0),o.add(l),r(new wt(22,70,22),n,0,-30,0,l),r(new wt(32,30,32),i,0,-76,0,l),l}),this.legs=[-1,1].map(a=>{let l=new $t;return l.position.set(a*20,-40,0),this.group.add(l),r(new wt(26,70,28),n,0,-34,0,l),r(new wt(34,12,44),i,0,-74,6,l),l}),this.group.scale.setScalar(1.15),this.step=0,this.stepT=0}bob(){return Math.abs(Math.sin(this.time*2))*4}mouth(){return this.head.localToWorld(De(0,0,18))}anim(t){let e=Math.sin(this.time*2);this.legs[0].rotation.x=e*.35,this.legs[1].rotation.x=-e*.35,this.body.rotation.z=e*.03;let n=this.attack,i=n&&n.kind===0&&n.phase===0?Math.min(1,n.t/1.2):0,r=n&&n.kind===0&&n.phase===1?1-Math.min(1,n.t/.2):0;if(this.arms.forEach((o,a)=>{o.rotation.x=n&&n.kind===0?-2.7*(n.phase===0?i:r):n&&n.kind===1&&n.phase===0?-2.2:(a?e:-e)*.4}),this.stepT-=t,this.state!=="dying"&&this.stepT<=0&&!(this.attack&&this.attack.lock)){this.stepT=.95;let o=De(this.pos.x,2,this.pos.z),a=this.ctx;a.explode(o,34,100,"fire",!1,!0),a.city.shockBand(o,0,80,40,40),a.fx.doShake(.8),a.sfx.boom(2,.9)}this.glowMat.color.setRGB(1.2+this.hurt*6,3.2,3.6)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(1.8,.7),t.kind===0)t.lock=!0,this.mark(De(this.pos.x,0,this.pos.z),120,[3,2,.4]);else if(t.kind===1)t.lock=!0;else{let i=De(n.x-this.pos.x,0,n.z-this.pos.z).normalize();t.dir=i,t.o=De(this.pos.x,0,this.pos.z).addScaledVector(i,110),t.len=0;let r=t.o.clone().addScaledVector(i,700);this.mark(r,30,[3,1.5,.3])}}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,r=n.player;if(e.t+=t,e.kind===0)if(e.phase===0){if(i.doShake(.3+e.t*.4),e.t>1.4){e.phase=1,e.t=0,this.clearMarks();let o=De(this.pos.x,0,this.pos.z);n.explode(o.clone(),60,140,"fire",!0,!0),i.flash(.5,"#ffd0a0"),i.doShake(3.5),n.sfx.boom(6,1),e.ring=new Y(new ue(1,.03,8,64).rotateX(Math.PI/2),qd([3.4,2.6,1],.8)),e.ring.position.set(o.x,6,o.z),this.scene.add(e.ring),e.prev=0,e.c=o}}else{let o=e.t*340,a=e.c;e.ring.scale.set(o,o*.06,o),e.ring.material.opacity=Math.max(0,.8-o/520),n.city.shockBand(a,e.prev,o+14,120,85),i.addRing(De(a.x,2,a.z),16760960,o,.15),i.doShake(1.2);let l=Math.hypot(r.pos.x-a.x,r.pos.z-a.z);Math.abs(l-o)<28&&r.pos.y<36&&!e.hit&&(e.hit=!0,n.hurt(280)),e.prev=o-10,o>520&&(this.scene.remove(e.ring),this.finish())}else if(e.kind===1){if(e.phase===0&&e.t>1.2&&(e.phase=1,e.t=0),e.phase===1){if(e.tick-=t,e.tick<=0&&e.n<7){e.tick=.4,e.n++,n.sfx.whoosh(.7);let o=this.mouth().add(De(0,40,0)),a=r.pos.clone().addScaledVector(r.vel,1.6);a.x+=(Math.random()-.5)*70,a.z+=(Math.random()-.5)*70,e.n%3===0&&a.copy(r.pos),a.y=Math.max(0,a.y-3);let l=2.4,c=a.clone().sub(o).multiplyScalar(1/l);c.y=(a.y-o.y)/l+.5*90*l;let h=new Y(new wn(15,0),new Zt({color:5920074,emissive:16734736,emissiveIntensity:.6,flatShading:!0}));h.position.copy(o),this.scene.add(h),this.orbs.push({m:h,v:c,kind:"rock"}),i.burst(o,16,60,"fire",2)}e.n>=7&&e.t>4.4&&this.finish()}}else{e.len+=330*t;let o=e.o.clone().addScaledVector(e.dir,e.len),a=n.city.raycast(De(o.x,400,o.z),De(0,-1,0),800,3);i.doShake(1),n.city.blast(De(o.x,8,o.z),30,110),n.explode(De(o.x,4,o.z),22,85,"fire",!1,!0),i.dust(o.x,3,o.z,8,30),i.addBolt(De(o.x,60,o.z),De(o.x,0,o.z),[3.4,2,.5],.1,0,.3,2),Math.hypot(r.pos.x-o.x,r.pos.z-o.z)<32&&r.pos.y<50&&!e.hit&&(e.hit=!0,n.hurt(250)),e.len>700&&this.finish()}}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,r=n.m.position;n.v.y-=90*e,r.addScaledVector(n.v,e),n.m.rotation.x+=e*3,n.m.rotation.z+=e*2,i.fx.add.emit(r.x,r.y,r.z,0,0,0,.5,10,1,[3.4,1.4,.3],[.5,.1,0],.7,.3,0),(r.y<=5||i.city.solidAt(r.x,r.y,r.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(r.clone(),34,110,"fire",!0,!0),i.fx.doShake(1.4),r.distanceTo(i.player.pos)<46&&i.hurt(190))}};var Ge=null,Lr=null,Yd=null;function Wp(){if(Ge){Ge.state==="suspended"&&Ge.resume();return}let s=window.AudioContext||window.webkitAudioContext;if(!s)return;Ge=new s,Lr=Ge.createGain(),Lr.gain.value=.55;let t=Ge.createDynamicsCompressor();Lr.connect(t),t.connect(Ge.destination),Yd=Ge.createBuffer(1,Ge.sampleRate*2,Ge.sampleRate);let e=Yd.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Os(s,t,e,n,i="lowpass",r=1){if(!Ge)return;let o=Math.max(2e-4,n||0),a=Ge.createBufferSource();a.buffer=Yd,a.loop=!0;let l=Ge.createBiquadFilter();l.type=i,l.Q.value=r;let c=Ge.createGain(),h=Ge.currentTime;l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+s),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(o,h+.015),c.gain.exponentialRampToValueAtTime(1e-4,h+s),a.connect(l),l.connect(c),c.connect(Lr),a.start(h,Math.random()),a.stop(h+s+.05)}function Dc(s,t,e,n,i){if(!Ge)return;let r=Math.max(2e-4,i||0),o=Ge.createOscillator();o.type=s;let a=Ge.createGain(),l=Ge.currentTime;o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(r,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(a),a.connect(Lr),o.start(l),o.stop(l+n+.05)}var _t={boom(s=1,t=1){Os(.5+s*.5,700+s*200,40,.9*t),Dc("sine",90,25,.5+s*.4,.9*t)},small(s=.5){Os(.25,1500,200,.5*s)},crash(s=.5){Os(.5,2500,300,.3*s,"bandpass",.7)},zap(s=.6){Os(.35,6e3,800,.6*s,"highpass",2),Dc("sawtooth",1800,200,.25,.15*s)},whoosh(s=.5){Os(.9,300,3e3,.5*s,"bandpass",1.5)},charge(s=2,t=.7){Dc("sawtooth",50,400,s,.25*t),Os(s,200,4e3,.4*t,"bandpass",2)},rumble(s=2,t=.8){Os(s,200,30,t,"lowpass")},select(){Dc("triangle",500,900,.12,.25)}},Zo=null;function Xp(s){if(Ge){if(s&&!Zo){let t=Ge.createOscillator(),e=Ge.createOscillator(),n=Ge.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,Ge.currentTime+.1),t.connect(n),e.connect(n),n.connect(Lr),t.start(),e.start(),Zo={o:t,o2:e,g:n}}else if(!s&&Zo){let t=Zo;Zo=null;let e=Ge.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var fe=s=>document.getElementById(s),yn=new lc({antialias:!1,powerPreference:"high-performance"}),jo=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;jo&&document.body.classList.add("touch");yn.setPixelRatio(jo?1:Math.min(window.devicePixelRatio,1.5));yn.setSize(innerWidth,innerHeight);yn.toneMapping=Ns;yn.toneMappingExposure=.95;fe("game").appendChild(yn.domElement);var Dt=new Ps,Ly=new A(.5,.2,-.85).normalize();Dt.fog=new ro(15311475,300,4200);var sn=new bn(66,innerWidth/innerHeight,1,9e3),Dy=new br(yn);Dt.environment=Dy.fromScene(new gc,.04).texture;Dt.environmentIntensity=.35;var cu=Bp(Dt),Qo=new vo(16756848,2.8);Qo.position.copy(Ly).multiplyScalar(600);Dt.add(Qo);var Bc=new Mo(9085144,4206636,1);Dt.add(Bc);var Et=new _c(Dt,void 0,{lite:jo}),G=new Sc(Dt,sn,yn),uh=[new Xn(Dt,"king"),new Xn(Dt,"mage"),new Xn(Dt,"storm"),new Xn(Dt,"witch"),new Xn(Dt,"titan"),new Xn(Dt,"tech"),new Xn(Dt,"void"),new Xn(Dt,"fire"),new Xn(Dt,"nature"),new Xn(Dt,"trick")];uh.forEach((s,t)=>{s.root.visible=t===0});var Pe=uh[0],Un=0,$p=0,na=new fc(yn);na.addPass(new pc(Dt,sn));var Kp=new Ar(new bt(innerWidth/2,innerHeight/2),.85,.65,.92);na.addPass(Kp);na.addPass(new mc);addEventListener("resize",()=>{yn.setSize(innerWidth,innerHeight),na.setSize(innerWidth,innerHeight),sn.aspect=innerWidth/innerHeight,sn.updateProjectionMatrix(),G.resize(yn)});var mt={pos:new A(0,110,60),vel:new A,yaw:0,pitch:-.18,dist:17},Qe={},ys=!1,Ce=!1,Vs=!1,Gs=1,uw=new A,An=new A,zc=new A,xe=new A,hu=!1,W=null,$o=[],un=(s,t)=>$o.push({t:s,fn:t}),Jn=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]},{name:"PYRRAX",powers:[]},{name:"VERDALUNE",powers:[]},{name:"SYLTHAR",powers:[]}],si=Jn[0].powers,Yn=0,Ur=new Array(10).fill(0),qp=fe("powers");function uu(){qp.innerHTML="",si.forEach((s,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${s.icon}</span><small>${s.name}</small>`,e.onclick=()=>Ji(t),qp.appendChild(e)})}function Ji(s){Yn=s,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===s)),fe("ptip").textContent=si[s].th,_t.select()}function gh(s){Un=s,uh.forEach((t,e)=>{t.root.visible=e===s}),Pe=uh[s],si=Jn[s].powers,Ur.fill(0),rn.on=!1,ys=!1,uu(),Ji(0),fe("heroName").textContent=Jn[s].name,xi=0}uu();Ji(0);fe("dumBtn").onmousedown=s=>s.stopPropagation();fe("dumBtn").onclick=s=>{s.stopPropagation(),Ce&&Mh(6),fe("dumBtn").blur()};document.querySelectorAll(".hc").forEach(s=>{s.onclick=()=>{$p=+s.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===s))}});var zy=G.makeGlow(Et.lamps,[2.4,1.6,.8],3.2,.8),Ny=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],fu=0,Zi=new Cc(Dt,G),Zd=0,Dr=1;function xh(s){fu=s;let t=Ny[s],e=new A(...t.sun).normalize();Qo.position.copy(e).multiplyScalar(600),Qo.color.setHex(t.sunCol),Qo.intensity=t.sunI,Bc.color.setHex(t.hs),Bc.groundColor.setHex(t.hg),Bc.intensity=t.hI,Dt.fog.color.setHex(t.fog),yn.toneMappingExposure=t.exp,Et.sideMat.emissiveIntensity=t.win,Zi.setWin(t.win),Dt.environmentIntensity=t.env,Kp.strength=t.bloom,zy.visible=t.lamps,cu.set({...t.sky,sun:e});let n=fe("timeName");n&&(n.textContent=t.name)}xh(0);var Zn=1e3,Br=1e3,du=!1,gn=!1,xi=0,Ki=0;function Qp(s){if(!(du||Ki>0)){if(xi>0){G.burst(mt.pos,6,40,"gold",1.5);return}Zn-=s,fe("vign").style.opacity=Math.min(.85,.35+s/300),Zn<=0&&(Zn=0,du=!0,fe("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",fe("endT").style.color="#ff6a6a",fe("end").style.display="flex")}}var Uy={fx:G,city:Et,sfx:_t,player:mt,hurt:Qp,explode:(...s)=>Je(...s),push:s=>{xi>0&&s.multiplyScalar(.25),mt.pos.add(s),mt.pos.y=Math.max(3,mt.pos.y)},onDeath:()=>{ta("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},Ms=[];function ta(s){let t=fe("toast");t.textContent=s,t.style.opacity=1,clearTimeout(ta.h),ta.h=setTimeout(()=>{t.style.opacity=0},2500)}function jp(){let s=null,t=1e12;for(let e of Ms){if(!e.alive)continue;let n=e.pos.distanceTo(mt.pos)+(e.dead?5e3:0);n<t&&(t=n,s=e)}W=s}var By=0;function pu(){if(!Ce||Ms.filter(n=>n.alive).length>=12)return;let s=[[wc,"ORBIVORE"],[Ic,"EMBERWYRM"],[Lc,"STONEWARDEN"]],t=s[By++%3],e=new t[0](Dt,{...Uy,onDeath:()=>ta(t[1]+" \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")});ta("\u0E1A\u0E2D\u0E2A\u0E1B\u0E23\u0E32\u0E01\u0E0F: "+t[1]),e.start(mt.pos,Math.random()*6.28),Ms.push(e),jp(),fe("bossbar").style.display="block",_t.boom(6,1)}fe("endB").onclick=()=>location.reload();var t0=0;Et.dustCb=(s,t,e,n)=>{t0-- >0&&(G.dust(s,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&_t.crash(Math.max(0,.4-sn.position.distanceTo(new A(s,t,e))/500)))};function Li(s){return Math.max(.05,1-sn.position.distanceTo(s)/700)}var fh=0,Jd=!1;function Je(s,t,e,n="fire",i=!1,r=!1){if(fh>0&&!Jd&&t>=9){let a=s.clone(),l=t*1.35,c=Math.min(190,e*1.2);un(1.1,()=>{Jd=!0,G.addRing(new A(a.x,a.y+2,a.z),6356880,l*2.2,.5),Je(a,l,c,"green",i,r),Jd=!1})}let o=Et.blast(s,t,e);if(!r)for(let a of Ms)a.alive&&!a.dead&&s.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,s),G.burst(s,14,50,"fire",3));return G.explosion(s,t,n),_t.boom(t/18,Li(s)),o>3&&t>=7&&Math.random()<(i?1:.35)&&G.addFire(new A(s.x,Math.max(0,s.y-3),s.z),12+Math.random()*8),o}var Fy=new A(0,1,0),rn={on:!1,core:null,glow:null,tick:0,hit:new A};{let s=new kt({color:new pt(4,4,4.5),transparent:!0,blending:ae,depthWrite:!1}),t=new kt({color:new pt(1.6,.4,2.8),transparent:!0,opacity:.55,blending:ae,depthWrite:!1}),e=new he(1,1,1,12,1,!0);rn.core=new Y(e,s),rn.glow=new Y(e,t),rn.core.visible=rn.glow.visible=!1,rn.core.frustumCulled=rn.glow.frustumCulled=!1,Dt.add(rn.core,rn.glow)}function Hy(s){let t=rn.on&&Ce;if(rn.core.visible=rn.glow.visible=t,Xp(t),!t)return;let e=Pe.handPos(2),n=xe.clone().sub(e).normalize(),i=Et.raycast(e,n,1400,2.8),r=W&&W.alive?W.rayHit(e,n):null;r!==null&&(!i||r<i.dist)&&(i={point:e.clone().addScaledVector(n,r),dist:r,ground:!1,boss:!0});let o=i?i.point:e.clone().addScaledVector(n,900);rn.hit.copy(o);let a=e.distanceTo(o),l=e.clone().add(o).multiplyScalar(.5),c=new ln().setFromUnitVectors(Fy,n),h=1+Math.sin(performance.now()*.06)*.15;for(let[d,u]of[[rn.core,.55*h],[rn.glow,1.7*h]])d.position.copy(l),d.quaternion.copy(c),d.scale.set(u,a,u);for(let d=0;d<40;d++){let u=Math.random()*a,f=e.clone().addScaledVector(n,u),p=Math.random()*6.28,M=1.2+Math.random()*1.4;G.add.emit(f.x+Math.cos(p)*M,f.y+Math.sin(p)*M,f.z+Math.cos(p*2)*M,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(i){rn.tick-=s,G.burst(o,8,40,"violet",1.4);for(let d=0;d<3;d++)G.add.emit(o.x,o.y,o.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(G.flashLight(o,11559167,90,.15),rn.tick<=0){rn.tick=.1,i.boss&&W.damage(65,o);let d=Et.blast(o,8.5,34);G.explosion(o,5.5,"violet",{noRing:!0}),G.doShake(.35),d>4&&Math.random()<.15&&G.addFire(new A(o.x,Math.max(0,o.y-3),o.z),12),i.ground&&G.addDecal(o.x,o.z,5)}}}var Fc=[],Hc=[],Oc=[],kc=[],Gc=[],Oy=new wn(1,1),ky=new kt({color:new pt(3.4,1.4,.4)});function Gy(){Hc.push({c:xe.clone(),t:0,dur:3.4,acc:0,boss:gn}),G.addRing(new A(xe.x,.6,xe.z),16733474,70,3.4),_t.whoosh(.7)}function Vy(s,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,i=t&&W&&W.alive?W.pos.clone().add(new A((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new A(s.x+Math.cos(e)*n,0,s.z+Math.sin(e)*n),r=new A(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),o=i.clone().addScaledVector(r,-380),a=new Y(Oy,ky),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(o),Dt.add(a),Fc.push({m:a,v:r.multiplyScalar(170+Math.random()*40),s:l})}function Wy(s){for(let t=Hc.length-1;t>=0;t--){let e=Hc[t];for(e.t+=s,e.acc+=s;e.acc>.17&&e.t<e.dur;)e.acc-=.17,Vy(e.c,e.boss);e.t>e.dur&&Hc.splice(t,1)}for(let t=Fc.length-1;t>=0;t--){let e=Fc[t],n=2,i=!1;for(let o=0;o<n&&!i;o++){e.m.position.addScaledVector(e.v,s/n);let a=e.m.position;(a.y<=1||Et.solidAt(a.x,a.y,a.z)!==null||W&&W.alive&&!W.dead&&W.contains(a))&&(i=!0)}let r=e.m.position;for(let o=0;o<6;o++)G.add.emit(r.x+(Math.random()-.5)*2,r.y+(Math.random()-.5)*2,r.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,mi.fire.core,mi.fire.end,.9,0,0);Math.random()<.5&&G.smoke.emit(r.x,r.y,r.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),i&&(Dt.remove(e.m),Fc.splice(t,1),Je(r.clone(),15+Math.random()*5,62,"fire",!0),G.flash(.2,"#ffb070"))}}function Xy(){let s=new A(mt.pos.x,0,mt.pos.z);Oc.push({c:s,t:0,dur:2,R:0,maxR:240}),G.addRing(new A(s.x,1,s.z),7855615,240,2),G.addRing(new A(s.x,1,s.z),16777215,190,1.7),G.addRing(new A(mt.pos.x,mt.pos.y,mt.pos.z),7855615,40,.7,!0),G.explosion(new A(s.x,2,s.z),10,"cyan"),G.doShake(1.6),G.flash(.5,"#bff"),_t.boom(2.5,1),_t.rumble(2.2,.9)}function qy(s){for(let t=Oc.length-1;t>=0;t--){let e=Oc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),W&&W.alive&&!e.hitBoss&&Math.abs(Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)-e.R)<W.R&&(e.hitBoss=!0,W.damage(4e3,W.pos),G.explosion(W.pos.clone().setY(W.pos.y-60),30,"cyan"));let i=Et.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let r=0;r<90;r++){let o=Math.random()*6.28,a=e.c.x+Math.cos(o)*e.R,l=e.c.z+Math.sin(o)*e.R;G.add.emit(a,.6,l,Math.cos(o)*20,5+Math.random()*14,Math.sin(o)*20,.5,3.5,.4,mi.cyan.core,mi.cyan.end,.7,2,0),r%6===0&&G.smoke.emit(a,1,l,Math.cos(o)*8,4+Math.random()*6,Math.sin(o)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}G.doShake(.8*(1-e.t/e.dur)+.2),i>0&&Math.random()<.3&&G.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Oc.splice(t,1)}}function Yy(){let s=Pe.handPos(2),t=xe.clone(),e=Et.randomTarget(t,25);e&&hu&&!gn&&(t=e);let n=15,i=s.clone();_t.zap(.9);for(let r=0;r<n;r++){let o=r*.07;G.addBolt(i,t,[1.6,2.4,4.2],.32,o,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,G.addBolt(a,t,[2,2.6,4.2],.35,o,.05,1.5);for(let h=0;h<2;h++)G.addBolt(t,t.clone().add(new A((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,o,.15);let l=t.clone();un(o,()=>{W&&W.alive&&W.contains(l,14)&&W.damage(1100,l),Et.blast(l,10,40),G.explosion(l,8,"bolt"),_t.zap(.35*Li(l)),_t.boom(.6,.5*Li(l)),G.flashLight(l,8961023,140,.25),Math.random()<.3&&G.addFire(new A(l.x,Math.max(0,l.y-3),l.z),9)}),i=t.clone();let c=Et.randomTarget(t,75);if(gn&&W&&W.alive&&r%5===4){let h=new A(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();c=W.pos.clone().addScaledVector(h,W.R*.95)}if(!c)break;t=c}G.doShake(.6)}function Zy(){let s=xe.clone();s.y=Math.max(s.y+10,24);let t=new Y(new qt(1,24,16),new kt({color:0})),e=new kt({color:new pt(3.2,1,3.8),transparent:!0,blending:ae,depthWrite:!1,side:oe}),n=new Y(new ue(1.5,.12,8,64),e),i=new Y(new ue(2.1,.22,8,64),new kt({color:new pt(2.4,.5,1.2),transparent:!0,opacity:.6,blending:ae,depthWrite:!1})),r=new $t;r.add(t,n,i),r.position.copy(s),r.rotation.x=.35,Dt.add(r),kc.push({pos:s,t:0,dur:7.5,g:r,sphere:t,ring:n,ring2:i,R:95}),_t.charge(1.5,.7),_t.rumble(6,.6)}function Jy(s){for(let t=kc.length-1;t>=0;t--){let e=kc[t];e.t+=s;let n=e.t/e.dur,i=Math.min(1,e.t/1.2),r=7*i*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(r),e.ring.scale.setScalar(r*1.2),e.ring2.scale.setScalar(r*1.25),e.ring.rotation.z+=s*3,e.ring2.rotation.z-=s*1.6;let o=e.R*Math.min(1,.35+e.t/3),a=Et.pull(e.pos,o,s,1,r*.9,(l,c,h)=>{Math.random()<.3&&G.add.emit(l,c,h,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});W&&W.alive&&e.pos.distanceTo(W.pos)<W.R+90&&W.damage(520*s,e.pos);for(let l=0;l<70;l++){let c=Math.random()*6.28,h=8+Math.random()*o*.75,d=e.pos.x+Math.cos(c)*h,u=e.pos.z+Math.sin(c)*h,f=e.pos.y+(Math.random()-.5)*h*.25,p=25+3e3/(h+15);G.add.emit(d,f,u,-Math.sin(c)*p-Math.cos(c)*8,-2+(e.pos.y-f)*.3,Math.cos(c)*p-Math.sin(c)*8,.5+h*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}G.flashLight(e.pos,9453823,120,.1),G.doShake(.25+.5*i),e.t>=e.dur&&(Dt.remove(e.g),kc.splice(t,1),Je(e.pos.clone(),36,80,"violet",!0),G.addRing(e.pos.clone(),12615935,140,1.2),G.addRing(e.pos.clone(),16777215,90,.8),G.addRing(new A(e.pos.x,1,e.pos.z),12615935,110,1.2),G.flash(.8,"#e0c0ff"),G.doShake(3),_t.boom(4,1))}}var $d=null;function e0(s="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let i=(a,l,c)=>{n.beginPath();for(let h=0;h<=l;h++){let d=h*c/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(d)*a,Math.sin(d)*a)}n.stroke()};i(330,7,3),i(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(r[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let o=new kn(e);return o.colorSpace=Xe,o}function $y(){$d=$d||e0();let s=70,t=new A(xe.x,0,xe.z),e=()=>new kt({map:$d,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new pt(3,3,3),opacity:0}),n=new Te(1,1).rotateX(-Math.PI/2),i=new Y(n,e()),r=new Y(n,e());i.position.set(t.x,.4,t.z),r.position.set(t.x,.7,t.z),r.scale.setScalar(.1),Dt.add(i,r);let o=[],a=new he(1.1,1.1,1,8,1,!0),l=new kt({color:new pt(3,.8,.4),transparent:!0,opacity:.6,blending:ae,depthWrite:!1,side:oe});for(let c=0;c<12;c++){let h=new Y(a,l),d=c/12*6.283;h.position.set(t.x+Math.cos(d)*s*.88,0,t.z+Math.sin(d)*s*.88),h.userData.ang=d,Dt.add(h),o.push(h)}Gc.push({c:t,t:0,charge:2.6,R:s,a:i,b:r,pillars:o,done:!1,col:null}),_t.charge(2.6,1),G.doShake(.5)}function Ky(s){for(let t=Gc.length-1;t>=0;t--){let e=Gc[t];if(e.t+=s,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let i=30*(1-n*.7);e.col.scale.set(Math.max(1,i),500,Math.max(1,i))}n>=1&&(Dt.remove(e.a,e.b),e.col&&Dt.remove(e.col),Gc.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),i=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*i+.1),e.b.scale.setScalar(e.R*1.5*i+.1),e.a.rotation.y+=s*.5,e.b.rotation.y-=s*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(r=>{let o=30+170*n*n;r.scale.set(1,o,1),r.position.y=o/2,r.scale.x=r.scale.z=1+n*2});for(let r=0;r<50;r++){let o=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;G.add.emit(e.c.x+Math.cos(o)*a,1,e.c.z+Math.sin(o)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(G.doShake(.15+n*.7),G.flashLight(new A(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let r=new A(e.c.x,6,e.c.z);W&&W.alive&&Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)<170&&W.damage(5500,W.pos),Je(r,64,100,"crimson",!0),G.addRing(new A(e.c.x,1,e.c.z),16736320,200,1.4),G.addRing(new A(e.c.x,1,e.c.z),16765072,130,1),G.addRing(new A(e.c.x,40,e.c.z),16736320,150,1.1),G.flash(1,"#ffd0a0"),G.doShake(3.5),_t.boom(5,1),_t.rumble(3,1);let o=new Y(new he(1,1,1,20,1,!0),new kt({color:new pt(4,1.6,.8),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));o.position.set(e.c.x,250,e.c.z),o.scale.set(30,500,30),Dt.add(o),e.col=o;for(let a=0;a<9;a++){let l=Math.random()*6.283,c=Math.random()*e.R*1.2,h=new A(e.c.x+Math.cos(l)*c,4+Math.random()*20,e.c.z+Math.sin(l)*c);un(.1+a*.13,()=>{Je(h,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>Dt.remove(a))}}}}var Yp={};function Hr(s){return Yp[s]||(Yp[s]=e0(s))}var n0=!1,Kd=0,Jo=null;function Qy(s){Jo||(Jo=new Y(new Te(14,14),new kt({map:Hr("#ffc850"),transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new pt(3.4,2.6,1.1)})),Jo.visible=!1,Dt.add(Jo));let t=Jo;if(t.visible=n0&&Ce&&Un===1,!t.visible)return;let e=xe.clone().sub(mt.pos).normalize(),n=mt.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),G.flashLight(n,16760912,60,.1),Kd-=s,Kd>0)return;Kd=.11;let i=Math.random()*6.28,r=Math.random()*4.5,o=new A().crossVectors(e,new A(0,1,0)).normalize(),a=new A().crossVectors(o,e),l=n.clone().addScaledVector(o,Math.cos(i)*r).addScaledVector(a,Math.sin(i)*r),c=xe.clone().sub(l).normalize();Fr.push({kind:"orb",p:l,v:c.multiplyScalar(560),t:0,life:2.2}),_t.small(.2),G.burst(l,4,30,"gold",.8)}var Vc=[];function jy(){let s=xe.clone(),t=new A(s.x,Math.max(s.y+190,230),s.z),e=Hr("#ffc850"),n=new Y(new Te(1,1).rotateX(-Math.PI/2),new kt({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new pt(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),Dt.add(n);let i=new Y(new he(1,1,1,24,1,!0),new kt({color:new pt(4,3,1.2),transparent:!0,opacity:.8,blending:ae,depthWrite:!1,side:oe})),r=t.y-s.y;i.position.set(s.x,s.y+r/2,s.z),i.scale.set(.1,r,.1),i.visible=!1,Dt.add(i);let o=Pe.handPos(2);G.addRing(o,16762960,14,.6,!0),Vc.push({tgt:s,top:t,ring:n,col:i,t:0,tick:0,len:r}),_t.charge(.9,.8)}function t_(s){for(let t=Vc.length-1;t>=0;t--){let e=Vc[t];e.t+=s;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=s*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,G.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let i=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(i,e.len,i),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=s,G.doShake(.8),G.flashLight(e.tgt,16760912,300,.1);for(let r=0;r<20;r++){let o=Math.random()*6.28,a=Math.random()*22;G.add.emit(e.tgt.x+Math.cos(o)*a,e.tgt.y+1,e.tgt.z+Math.sin(o)*a,Math.cos(o)*25,15+Math.random()*30,Math.sin(o)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,Et.blast(e.tgt,27,62),G.explosion(e.tgt,11,"gold"),Math.random()<.3&&G.addFire(new A(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),W&&W.alive&&W.contains(e.tgt,28)&&W.damage(1500*s,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(Dt.remove(e.ring,e.col),Vc.splice(t,1))}}var Wc=[];function e_(){let s=xe.clone(),t=120,e=new Te(10,26),n=new kt({color:new pt(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:ae,depthWrite:!1,side:oe}),i=[];for(let a=0;a<28;a++){let l=new Y(e,n);l.visible=!1,Dt.add(l),i.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let r=Hr("#9ae8ff"),o=new Y(new Te(1,1).rotateX(-Math.PI/2),new kt({map:r,transparent:!0,blending:ae,depthWrite:!1,color:new pt(2.4,3,3.4),opacity:0,side:oe}));o.position.set(s.x,Math.max(.6,.5),s.z),o.scale.setScalar(1),Dt.add(o),G.addRing(new A(s.x,1,s.z),10152191,t*1.6,1),G.addRing(new A(s.x,1,s.z),16765040,t*1.1,.8),Wc.push({c:s,R:t,t:0,lifted:!1,slammed:!1,shards:i,disc:o}),_t.charge(1.2,.9)}function n_(s){for(let t=Wc.length-1;t>=0;t--){let e=Wc[t];e.t+=s;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=s*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,Et.fold(e.c,e.R*.95),G.doShake(1.4),_t.boom(2,.8),G.flash(.3,"#bff"),e.shards.forEach(i=>{i.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(i=>{i.a+=s*i.s*2.2,i.y+=s*14;let r=i.r*(1-Math.max(0,e.t-1.5)*.9);i.m.position.set(e.c.x+Math.cos(i.a)*r,20+i.y,e.c.z+Math.sin(i.a)*r),i.m.rotation.set(.3,-i.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let i=0;i<40;i++){let r=Math.random()*6.28,o=Math.random()*e.R;G.add.emit(e.c.x+Math.cos(r)*o,10+Math.random()*80,e.c.z+Math.sin(r)*o,-Math.sin(r)*25,10,Math.cos(r)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,Et.slam(e.c,e.R*1.15,95),G.doShake(2.6),G.flash(.5,"#fff"),_t.boom(5,1),_t.rumble(2,1),G.explosion(new A(e.c.x,4,e.c.z),36,"gold"),G.addRing(new A(e.c.x,1,e.c.z),16777215,e.R*2,1),W&&W.alive&&Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)<e.R+60&&W.damage(2600,W.pos),e.shards.forEach(i=>Dt.remove(i.m))),e.t>3.4&&(Dt.remove(e.disc),Wc.splice(t,1))}}var Xc=[];function i_(){let s=xe.clone(),t=Et.rewind(s,150);G.addRing(new A(s.x,1,s.z),16765040,150,1.4),G.addRing(new A(s.x,1,s.z),16777215,110,1),G.flash(.35,"#ffe9a0"),_t.charge(1.4,.8),Zn=Math.min(Br,Zn+300),Xc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function s_(s){for(let t=Xc.length-1;t>=0;t--){let e=Xc[t];e.t+=s;for(let n=0;n<60&&e.list.length;n++){let[i,r]=e.list[Math.random()*e.list.length|0],o=r*3;i.state[r]===4&&G.add.emit(i.p[o],i.p[o+1],i.p[o+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&Xc.splice(t,1)}}var xs=(()=>{let s=new $t,t=new Y(new wn(10,2),new kt({color:new pt(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:ae,depthWrite:!1})),e=new Y(new Te(26,26),new kt({color:new pt(3,2.4,1.2),transparent:!0,opacity:.85,blending:ae,depthWrite:!1,side:oe}));return s.add(t,e),s.userData={sph:t,man:e},s.visible=!1,Dt.add(s),s})(),Qd=0;function r_(){xi=6.5,xs.userData.man.material.map=Hr("#ffc850"),xs.userData.man.material.needsUpdate=!0,G.addRing(mt.pos.clone(),16762960,40,.6),G.flash(.25,"#ffe9a0"),_t.charge(.8,.8)}function o_(s){if(xi>0){xi-=s,xs.visible=!0,xs.position.copy(mt.pos);let t=xs.userData,e=new A(-Math.sin(mt.yaw),0,-Math.cos(mt.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,mt.yaw,performance.now()*.0015),t.sph.rotation.y+=s,t.sph.material.opacity=(xi<1?xi:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,xi)*.85,Qd-=s,Qd<=0&&(Qd=.55,G.addRing(mt.pos.clone(),16762960,30,.5)),W&&W.alive)for(let n=W.orbs.length-1;n>=0;n--){let i=W.orbs[n];i.m.position.distanceTo(mt.pos)<34&&(G.explosion(i.m.position.clone(),8,"gold",{noRing:!0}),W.damage(700,W.pos),Dt.remove(i.m),W.orbs.splice(n,1),_t.zap(.5))}}else xs.visible=!1}var qc=[];function a_(){let s=xe.clone(),t=new A(s.x,Math.max(s.y+280,330),s.z),e=Hr("#ffc850"),n=new Y(new Te(1,1).rotateX(-Math.PI/2),new kt({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new pt(3.2,2.6,1.2),opacity:0})),i=new Y(new $e(1,40).rotateX(-Math.PI/2),new kt({color:0,side:oe})),r=new Y(new en(1,1.35,48).rotateX(-Math.PI/2),new kt({color:new pt(4.2,3,1.1),transparent:!0,blending:ae,depthWrite:!1,side:oe}));[n,i,r].forEach(o=>{o.position.copy(t),Dt.add(o)}),i.position.y-=.5,qc.push({c:s,top:t,ring:n,core:i,corona:r,t:0,next:1.2,n:0,onBoss:gn}),_t.charge(1.4,1),_t.rumble(5,.8),G.doShake(.6)}function l_(s){for(let t=qc.length-1;t>=0;t--){let e=qc[t];e.t+=s;let n=Math.min(1,e.t/1.2),i=1-(1-n)**3;e.ring.scale.setScalar(250*i+1),e.ring.rotation.y+=s*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*i+1),e.corona.scale.setScalar(70*i+1),e.corona.rotation.y-=s*.4,e.corona.material.opacity=e.ring.material.opacity;for(let r=0;r<6;r++){let o=Math.random()*6.28;G.add.emit(e.top.x+Math.cos(o)*72*i,e.top.y,e.top.z+Math.sin(o)*72*i,Math.cos(o)*10,-10,Math.sin(o)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(G.flashLight(new A(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let r;if(e.onBoss&&W&&W.alive){let c=new A(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();r=W.pos.clone().addScaledVector(c,W.R*.9)}else{let c=Math.random()*6.28,h=Math.sqrt(Math.random())*105;r=new A(e.c.x+Math.cos(c)*h,0,e.c.z+Math.sin(c)*h);let d=Et.raycast(new A(r.x,400,r.z),new A(0,-1,0),450,3);d&&r.copy(d.point)}let o=e.top.y-r.y,a=new Y(new he(7,7,o,14,1,!0),new kt({color:new pt(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));a.position.set(r.x,r.y+o/2,r.z),Dt.add(a),un(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),Je(r.clone(),23,70,"gold",!0)}if(e.cols)for(let r=e.cols.length-1;r>=0;r--){let o=e.cols[r];o.t+=s,o.m.material.opacity=Math.max(0,.9-o.t*2.8),o.t>.4&&(Dt.remove(o.m),e.cols.splice(r,1))}if(!e.done&&e.t>4.9){e.done=!0;let r=e.onBoss&&W&&W.alive?W.pos.clone():new A(e.c.x,8,e.c.z);Je(r,60,110,"gold",!0),G.addRing(new A(e.c.x,1,e.c.z),16765040,200,1.4),G.addRing(new A(e.c.x,1,e.c.z),16777215,130,1),G.flash(.9,"#fff3c0"),G.doShake(3),_t.boom(5,1),e.onBoss&&W&&W.alive&&W.damage(4500,W.pos)}e.t>6.2&&(Dt.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(r=>Dt.remove(r.m)),qc.splice(t,1))}}var i0=!1,jd=0,Di=[2.4,3.2,4.6];function c_(s){if(!i0||!Ce||(jd-=s,jd>0))return;jd=.1;let t;if(gn&&W&&W.alive){let n=new A(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=W.pos.clone().addScaledVector(n,W.R*.95)}else{t=xe.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=Et.raycast(new A(t.x,500,t.z),new A(0,-1,0),520,3);n&&t.copy(n.point)}let e=new A(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);G.addBolt(e,t,Di,.2,0,.06,1.1),G.addBolt(Pe.handPos(Math.random()<.5?0:1),Pe.handPos(2).add(new A((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Di,.12,0,.2,.5),Et.blast(t,9,40),G.explosion(t,6,"bolt",{noRing:!0}),G.flashLight(t,8961023,120,.15),G.doShake(.25),W&&W.alive&&W.contains(t,14)&&W.damage(48,t),Math.random()<.4&&_t.zap(.35)}var Yc=[];function h_(){let s=Pe.handPos(1),t=xe.clone(),e=t.clone().sub(s),n=e.length();e.normalize();let i=Vd();i.scale.setScalar(2.6),i.position.copy(s),Dt.add(i),Pe.hammer&&(Pe.hammer.visible=!1),Yc.push({m:i,dir:e,dist:n,travel:0,back:!1,t:0}),_t.whoosh(.8)}function d_(s){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t],n=e.m.position;if(e.t+=s,e.back){let i=Pe.handPos(1).sub(n),r=i.length();n.addScaledVector(i.normalize(),Math.min(r,520*s)),e.m.rotateY(s*20),G.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),r<4&&(Dt.remove(e.m),Yc.splice(t,1),Pe.hammer&&(Pe.hammer.visible=!0),G.burst(Pe.handPos(1),12,40,"bolt",1.5))}else{let i=420*s,r=3,o=!1;for(let a=0;a<r&&!o;a++)n.addScaledVector(e.dir,i/r),e.travel+=i/r,(n.y<=1||Et.solidAt(n.x,n.y,n.z)!==null||W&&W.alive&&W.contains(n)||e.travel>=e.dist)&&(o=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new A(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)G.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&G.addBolt(n.clone(),n.clone().add(new A((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Di,.1,0,.1,.4),o){let a=n.clone();Je(a,30,90,"bolt",!0),G.addRing(new A(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),G.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let c=Et.randomTarget(a,70);c&&(G.addBolt(a,c,Di,.3,l*.05,.1,1),un(l*.05,()=>{Et.blast(c,11,45),G.explosion(c,7,"bolt")}))}e.back=!0,_t.zap(1)}}}}var Zc=[];function u_(){Zc.push({c:xe.clone(),t:0,dur:6.5,tick:0,boss:gn}),_t.rumble(6.5,.8),_t.whoosh(.8)}function f_(s){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t];e.t+=s,e.tick-=s;let n=Math.max(e.c.y+230,260),i=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let r=0;r<30;r++){let o=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;G.smoke.emit(e.c.x+Math.cos(o)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(o)*a,-Math.sin(o)*18,0,Math.cos(o)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*i,.3,0)}if(Math.random()<.3&&G.flashLight(new A(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let r;if(e.boss&&W&&W.alive&&Math.random()<.6){let o=new A(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();r=W.pos.clone().addScaledVector(o,W.R*.95)}else{let o=Math.random()*6.28,a=Math.sqrt(Math.random())*125;r=new A(e.c.x+Math.cos(o)*a,0,e.c.z+Math.sin(o)*a);let l=Et.raycast(new A(r.x,480,r.z),new A(0,-1,0),500,3);l&&r.copy(l.point)}G.addBolt(new A(r.x+(Math.random()-.5)*40,n,r.z+(Math.random()-.5)*40),r,Di,.25,0,.07,1.3),Je(r,14,52,"bolt",!1),_t.zap(.5*Li(r))}e.t>=e.dur&&Zc.splice(t,1)}}var Jc=[];function p_(){let s=mt.pos.clone();Jc.push({c:s,t:0,dur:1.1,R:0,maxR:260,hit:!1}),G.addRing(new A(s.x,1,s.z),13625599,260,1.1),G.addRing(new A(s.x,1,s.z),7842559,200,.9),G.addRing(s.clone(),16777215,120,.7,!0),G.explosion(s.clone(),14,"bolt"),G.flash(.7,"#fff"),G.doShake(2.2),_t.boom(4,1),_t.zap(1)}function m_(s){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),Et.shockBand(e.c,n-3,e.R+5,700,62);for(let i=0;i<80;i++){let r=Math.random()*6.28;G.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*140,e.c.z+Math.sin(r)*e.R,Math.cos(r)*30,6,Math.sin(r)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&G.addBolt(new A(e.c.x,e.c.y,e.c.z),new A(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Di,.12,0,.12,.8),W&&W.alive&&!e.hit&&Math.abs(Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)-e.R)<W.R&&(e.hit=!0,W.damage(3500,W.pos),G.explosion(W.pos.clone().setY(W.pos.y-60),28,"bolt")),G.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&Jc.splice(t,1)}}var $c=null;function g_(){$c={t:0,dur:.38,dir:An.clone().normalize(),bossHit:!1},Ki=.55,_t.zap(1),_t.whoosh(1),G.flash(.35,"#cfe8ff")}function x_(s){if(Ki=Math.max(0,Ki-s),!$c)return;let t=$c;t.t+=s;let e=mt.pos.clone();mt.pos.addScaledVector(t.dir,720*s),mt.pos.y=Math.max(3,mt.pos.y),mt.vel.copy(t.dir).multiplyScalar(60),G.addBolt(e,mt.pos.clone(),Di,.35,0,.1,1.5),G.addBolt(e.clone().add(new A(0,2,0)),mt.pos.clone().add(new A((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Di,.25,0,.2,1);let n=mt.pos.clone();n.y=Math.max(n.y-6,4),Et.blast(n,18,55),G.explosion(n,8,"bolt",{noRing:!0}),G.doShake(.9),W&&W.alive&&!t.bossHit&&W.contains(mt.pos,10)&&(t.bossHit=!0,W.damage(1800,mt.pos)),t.t>=t.dur&&($c=null)}var Kc=[];function M_(){let s=xe.clone(),t=new Y(new he(1,1,1,24,1,!0),new kt({color:new pt(4,5,6),transparent:!0,opacity:.95,blending:ae,depthWrite:!1,side:oe}));t.scale.set(1,700,1),t.position.set(s.x,s.y+350,s.z),t.visible=!1,Dt.add(t);let e=new Y(new en(48,54,48).rotateX(-Math.PI/2),new kt({color:new pt(1.6,2.6,4.4),transparent:!0,blending:ae,depthWrite:!1}));e.position.set(s.x,Math.max(s.y,0)+1,s.z),Dt.add(e),Kc.push({c:s,col:t,mark:e,t:0,done:!1,onBoss:gn}),_t.charge(1.9,1),_t.rumble(3,1)}function y_(s){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];if(e.t+=s,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(Dt.remove(e.col),Kc.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=s;for(let i=0;i<3;i++){let r=Math.random()*6.28,o=Math.random()*120;G.addBolt(new A(e.c.x+Math.cos(r)*o,380,e.c.z+Math.sin(r)*o),new A(e.c.x+Math.cos(r)*o*.6,e.c.y+250,e.c.z+Math.sin(r)*o*.6),Di,.12,0,.12,.8)}if(G.flashLight(new A(e.c.x,200,e.c.z),8961023,300*n,.1),G.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,Dt.remove(e.mark),Je(e.c.clone(),72,125,"bolt",!0),G.addRing(new A(e.c.x,1,e.c.z),13625599,220,1.3),G.addRing(new A(e.c.x,1,e.c.z),16777215,140,.9),G.addRing(new A(e.c.x,60,e.c.z),10079487,160,1),G.flash(1,"#e8f4ff"),G.doShake(3.5),_t.boom(6,1),_t.zap(1),e.onBoss&&W&&W.alive&&W.damage(5e3,W.pos);for(let i=0;i<22;i++){let r=Et.randomTarget(e.c,170);r&&(G.addBolt(e.c.clone().setY(e.c.y+6),r,Di,.4,i*.05,.12,1.4),un(i*.05,()=>{Je(r.clone(),12,45,"bolt",!1)}))}}}}}var ea=[3.6,.5,1.1],s0=!1,tu=0,r0=!1,eu=0;function Or(){let s=new A(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return W.pos.clone().addScaledVector(s,W.R*.95)}function _s(s,t){let e=new A(s,0,t),n=Et.raycast(new A(s,500,t),new A(0,-1,0),520,3);return n&&e.copy(n.point),e}function __(s){if(!s0||!Ce||(tu-=s,tu>0))return;tu=.3;let t=gn&&W&&W.alive?W.pos.clone():xe.clone();for(let e=0;e<3;e++){let n=Pe.handPos(e%2),i=t.clone().sub(n).normalize(),r=e*2.09+Math.random(),o=new A().crossVectors(i,new A(0,1,0)).normalize(),a=new A().crossVectors(o,i);Fr.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:i,side:o,up:a,ph:r,t:0,life:2.4,tgt:t})}_t.whoosh(.25)}var Qc=[];function v_(){let s=xe.clone();s.y=Math.max(s.y,30)+25;let t=new Y(new qt(1,24,16),new kt({color:new pt(3.6,.3,.9),transparent:!0,opacity:.7,blending:ae,depthWrite:!1}));t.position.copy(s),Dt.add(t),Qc.push({c:s,m:t,t:0,dur:2.8}),_t.charge(2,.8),_t.rumble(3,.6)}function E_(s){for(let t=Qc.length-1;t>=0;t--){let e=Qc[t];e.t+=s;let n=e.t/e.dur;S_(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),Et.pull(e.c,120,s,1.1,12);for(let i=0;i<4;i++){let r=Math.random()*6.28,o=40+Math.random()*70,a=(Math.random()-.5)*60;G.add.emit(e.c.x+Math.cos(r)*o,e.c.y+a,e.c.z+Math.sin(r)*o,-Math.cos(r)*60,-a*.5,-Math.sin(r)*60,.7,3,.3,ea,[.5,0,.1],.9,.2,0)}G.doShake(.25+n*.5),G.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(Dt.remove(e.m),Je(e.c.clone(),58,105,"crimson",!0),G.addRing(new A(e.c.x,2,e.c.z),16724064,190,1.1),G.addRing(e.c.clone(),16777215,120,.7,!0),G.flash(.8,"#ffb0c0"),G.doShake(3),_t.boom(5,1),W&&W.alive&&W.contains(e.c,70)&&W.damage(1500,e.c),Qc.splice(t,1))}}function S_(s,t){s.scale.setScalar(t)}var jc=[];function b_(){jc.push({t:0,tick:0,dur:4.5,c:xe.clone(),onBoss:gn}),_t.charge(1,.8)}var Nc=[];function w_(s){for(let t=jc.length-1;t>=0;t--){let e=jc[t];if(e.t+=s,e.tick-=s,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&W&&W.alive?Or():_s(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),i=Math.random()*6.28,r=mt.pos.clone().add(new A(Math.cos(i)*6,8+Math.random()*5,Math.sin(i)*6));Nc.push({p:r,tgt:n,v:new A(Math.cos(i)*80,120,Math.sin(i)*80),t:0}),_t.zap(.3)}e.t>=e.dur+3&&jc.splice(t,1)}for(let t=Nc.length-1;t>=0;t--){let e=Nc[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,s*(2+e.t*4))),e.p.addScaledVector(e.v,s);for(let r=0;r<4;r++)G.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,ea,[.5,0,.1],.9,1,0);(i<10||e.t>4)&&(Je(e.tgt.clone(),18,65,"crimson",!1),W&&W.alive&&W.contains(e.tgt,12)&&W.damage(260,e.tgt),_t.zap(.4*Li(e.tgt)),Nc.splice(t,1))}}function T_(){let s=xe.clone();Et.fold(s,135),G.addRing(new A(s.x,2,s.z),16724064,135,.7),G.flash(.3,"#ffb0c0"),G.doShake(1.4),_t.boom(2,.8);for(let t=0;t<6;t++)G.addBolt(Pe.handPos(2),new A(s.x+(Math.random()-.5)*120,s.y+20+Math.random()*40,s.z+(Math.random()-.5)*120),ea,.4,t*.05,.12,1.2);un(.9,()=>{Et.slam(s,160,100),G.addRing(new A(s.x,2,s.z),16777215,190,1),G.explosion(new A(s.x,4,s.z),20,"crimson"),G.flash(.5,"#fff"),G.doShake(2.8),_t.boom(5,1),_t.rumble(2,1),W&&W.alive&&W.contains(s,100)&&W.damage(1500,s)})}function R_(){xi=5.5,xs.userData.man.material.map=Hr("#ff3060"),xs.userData.man.material.needsUpdate=!0,G.addRing(mt.pos.clone(),16724064,40,.6),G.flash(.25,"#ffb0c0"),_t.charge(.8,.8)}var th=[];function A_(){let s=mt.pos.clone(),t=new Y(new qt(1,32,20),new kt({color:new pt(3.2,.25,.7),transparent:!0,opacity:.45,blending:ae,depthWrite:!1,side:oe}));t.position.copy(s),Dt.add(t),Et.blast(new A(s.x,4,s.z),90,110),th.push({c:s,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),G.addRing(new A(s.x,1,s.z),16724064,280,1.5),G.addRing(s.clone(),16777215,150,.8,!0),G.explosion(s.clone(),14,"crimson"),G.flash(.9,"#ff9ab0"),G.doShake(3),_t.boom(6,1),_t.charge(1.2,1)}function C_(s){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=s;let n=e.R,i=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-i)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-i),Et.shockBand(e.c,n-3,e.R+5,800,64),G.doShake(1.2*(1-i)+.1);for(let r=0;r<60;r++){let o=Math.random()*6.28;G.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*120,e.c.z+Math.sin(o)*e.R,Math.cos(o)*25,8,Math.sin(o)*25,.5,5,.3,ea,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let r=Math.random()*6.28;G.addBolt(e.c.clone(),new A(e.c.x+Math.cos(r)*e.R,3,e.c.z+Math.sin(r)*e.R),ea,.15,0,.12,1)}W&&W.alive&&!e.hit&&Math.abs(Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)-e.R)<W.R&&(e.hit=!0,W.damage(5e3,W.pos)),e.t>=e.dur&&(Dt.remove(e.m),th.splice(t,1))}}var o0=[[3.4,1,3.8],[3.6,2.6,.6]];function P_(s){if(!r0||!Ce||(eu-=s,eu>0))return;eu=.38;let t=Pe.handPos(2).add(new A(0,1,0)),e=(gn&&W&&W.alive?W.pos.clone():xe.clone()).sub(t).normalize(),n=new A().crossVectors(e,new A(0,1,0)).normalize(),i=new A().crossVectors(n,e);for(let r=-3;r<=3;r++){let o=e.clone().addScaledVector(n,r*.07).addScaledVector(i,(Math.random()-.5)*.08).normalize();Fr.push({kind:"shard",p:t.clone(),v:o.multiplyScalar(620),t:0,life:1.6,c:r%2?0:1})}G.burst(t,10,60,"violet",1.2),_t.boom(.6,.5),G.doShake(.35)}var eh=[];function I_(){let s=xe.clone(),t=new Y(new wn(16,2),new Zt({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(s.x-160,Math.max(s.y,0)+520,s.z-90),Dt.add(t),eh.push({m:t,c:s,v:s.clone().sub(t.position).normalize().multiplyScalar(340)}),_t.rumble(3,.8),_t.whoosh(1)}function L_(s){for(let t=eh.length-1;t>=0;t--){let e=eh[t],n=e.m.position;n.addScaledVector(e.v,s),e.m.rotation.x+=s,e.m.rotation.y+=s*.6;for(let i=0;i<8;i++)G.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let i=0;i<2;i++)G.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(G.flashLight(n,16740400,400,.1),n.y<=5||Et.solidAt(n.x,n.y,n.z)!==null||W&&W.alive&&W.contains(n,4)){let i=n.clone();Dt.remove(e.m),eh.splice(t,1),Je(i,85,140,"fire",!0),G.addRing(new A(i.x,2,i.z),16752720,260,1.3),G.addRing(new A(i.x,2,i.z),16777215,150,.9),G.flash(1,"#ffe0b0"),G.doShake(4),_t.boom(6,1),_t.rumble(3,1)}}}var nh=[];function D_(){let s=mt.pos.clone();s.y=2,nh.push({c:s,t:0,dur:.8,R:0,maxR:190,hit:!1}),G.addRing(new A(s.x,1,s.z),12607743,190,.8),G.addRing(new A(s.x,1,s.z),16765024,130,.6),G.explosion(new A(s.x,3,s.z),16,"violet"),G.doShake(3),_t.boom(5,1),_t.rumble(2,1),Et.slam(s,120,60)}function z_(s){for(let t=nh.length-1;t>=0;t--){let e=nh[t];e.t+=s;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),Et.shockBand(e.c,n-3,e.R+4,400,72);for(let i=0;i<40;i++){let r=Math.random()*6.28;G.dust(e.c.x+Math.cos(r)*e.R,2,e.c.z+Math.sin(r)*e.R,1,10)}W&&W.alive&&!e.hit&&Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)-e.R<W.R&&W.pos.y<260&&(e.hit=!0,W.damage(2500,W.pos)),G.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&nh.splice(t,1)}}function N_(){let s=0;for(let t=0;t<14;t++){let e=Et.randomTarget(mt.pos,140);e&&(s++,un(t*.06,()=>{G.addBolt(e,mt.pos.clone().add(new A(0,4,0)),o0[t%2],.4,0,.1,1.2),Et.blast(e,14,50),G.explosion(e,8,"violet"),_t.zap(.3)}))}Zn=Math.min(Br,Zn+120+s*22),G.addRing(mt.pos.clone(),12607743,150,.9),G.flash(.35,"#e0b0ff"),_t.charge(.9,.9),W&&W.alive&&W.contains(mt.pos,160)&&W.damage(900,W.pos)}function U_(){let s=xe.clone();for(let t=0;t<16;t++){let e=_s(s.x+(Math.random()-.5)*210,s.z+(Math.random()-.5)*210),n=new A(e.x+60,e.y+400,e.z+40);un(t*.12,()=>{G.addBolt(n,e,o0[t%2],.25,0,.03,2),_t.whoosh(.3)}),un(t*.12+.25,()=>{Je(e.clone(),24,78,"violet",!1),W&&W.alive&&W.contains(e,10)&&W.damage(350,e)})}}function B_(){_t.charge(1.4,1),_t.rumble(2,1),G.flash(.4,"#ffe9a0"),G.addRing(mt.pos.clone(),16765514,60,1.2),un(1.2,()=>{let s=mt.pos.clone(),t=Et.snap(s,420,.5);G.flash(1,"#fff"),G.doShake(3),_t.boom(6,1),G.addRing(new A(s.x,2,s.z),16765514,420,1.6),G.addRing(s.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,i]=t[e],r=i*3;G.dust(n.p[r],n.p[r+1],n.p[r+2],1,8),G.add.emit(n.p[r],n.p[r+1],n.p[r+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}un(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);G.flash(.4,"#ffe9a0")}),W&&W.alive&&W.damage(W.hp*.3+1500,W.pos)})}var $i=[],a0=0,nu=new Zt({color:15249482,roughness:.7}),iu=new Zt({color:3832789,roughness:.8}),F_=new Zt({color:15782576,roughness:.7});function H_(){let s=new $t,t=(n,i,r,o,a,l=s)=>{let c=new Y(n,i);return c.position.set(r,o,a),l.add(c),c};t(new wt(2,2.6,1.1),nu,0,4.1,0),t(new qt(.8,12,10),F_,0,6,0),t(new wt(1.7,.3,.2),iu,0,4.6,.58);let e=(n,i,r,o,a)=>{let l=new $t;return l.position.set(n,i,0),s.add(l),t(new wt(r,o,r),a,0,-o/2,0,l),l};return t(new qt(.35,8,8),new kt({color:new pt(1,3,1.5)}),0,8.2,0),s.scale.setScalar(1.8),s.userData={armL:e(-1.35,5.2,.6,2.4,nu),armR:e(1.35,5.2,.6,2.4,nu),legL:e(-.5,2.8,.75,2.8,iu),legR:e(.5,2.8,.75,2.8,iu)},s}function O_(s,t){for(let e of Et.sets){let n=e.p;for(let i=0;i<e.n;i++){if(e.state[i]!==0)continue;let r=i*3;if(Math.abs(n[r]-s)<9&&Math.abs(n[r+2]-t)<9&&n[r+1]>-5)return!0}}return!1}function Mh(s=6){for(let t=0;t<s&&$i.length<40;t++){let e=null;for(let i=0;i<30&&!e;i++){let r=Math.random()*6.28,o=35+Math.random()*70,a=mt.pos.x+Math.cos(r)*o,l=mt.pos.z+Math.sin(r)*o;(Et.onLand(a,l)||Math.hypot(mt.pos.x,mt.pos.z)>1400)&&Et.solidAt(a,3,l)===null&&Et.solidAt(a,9,l)===null&&!O_(a,l)&&(e=new A(a,0,l))}if(!e)continue;let n=H_();n.position.copy(e),Dt.add(n),$i.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new A,spin:new A,rest:0}),G.burst(e.clone().setY(4),14,30,"cyan",1.2),G.addRing(e.clone().setY(.5),6741503,10,.5)}_t.select(),ph()}function ph(){let s=fe("dum");s&&(s.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${$i.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${a0}`)}function k_(s,t,e=40){if(s.dead)return;s.dead=!0,a0++;let n=s.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),s.v.set(n.x*e,25+e*.4,n.z*e),s.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),s.pos.y=Math.max(s.pos.y,1),G.burst(s.pos.clone().setY(s.pos.y+6),16,50,"fire",1.4),_t.small(.5),ph()}function zr(s,t){for(let e of $i)!e.dead&&s(e)&&k_(e,ks,t)}var ks=new A;{let s=Et.blast.bind(Et),t=Et.shockBand.bind(Et),e=Et.pull.bind(Et),n=Et.fold.bind(Et),i=Et.slam.bind(Et),r=Et.snap.bind(Et);Et.blast=(o,a,l)=>(ks=o,zr(c=>Math.hypot(c.pos.x-o.x,c.pos.y+3-o.y,c.pos.z-o.z)<a*1.1+4,l),Zi.blast(o,a),s(o,a,l)),Et.shockBand=(o,a,l,c,h)=>(ks=o,zr(d=>{let u=Math.hypot(d.pos.x-o.x,d.pos.z-o.z);return u>=a-4&&u<=l+4},h*.6),Zi.band(o,a,l,c),t(o,a,l,c,h)),Et.pull=(o,a,l,c,h,d)=>(ks=o,zr(u=>Math.hypot(u.pos.x-o.x,u.pos.z-o.z)<a*.8,20),Zi.disc(o,a*.8,Math.min(1,l*1.2)),e(o,a,l,c,h,d)),Et.fold=(o,a)=>(ks=o,zr(l=>Math.hypot(l.pos.x-o.x,l.pos.z-o.z)<a,30),Zi.disc(o,a,.5),n(o,a)),Et.slam=(o,a,l)=>(ks=o,zr(c=>Math.hypot(c.pos.x-o.x,c.pos.z-o.z)<a,30),Zi.disc(o,a,.5),i(o,a,l)),Et.snap=(o,a,l)=>(ks=o,zr(c=>Math.hypot(c.pos.x-o.x,c.pos.z-o.z)<a&&Math.random()<l,6),Zi.disc(o,a,l),r(o,a,l))}function G_(s){for(let t=$i.length-1;t>=0;t--){let e=$i[t],n=e.m.userData;if(e.t+=s,e.dead)e.v.y-=90*s,e.pos.addScaledVector(e.v,s),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*s,e.m.rotation.z+=e.spin.z*s,e.m.position.copy(e.pos),e.rest+=s,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(Dt.remove(e.m),$i.splice(t,1),ph());else{e.turn-=s,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let i=9,r=e.pos.x+Math.sin(e.yaw)*i*s,o=e.pos.z+Math.cos(e.yaw)*i*s;(Et.onLand(r,o)||Math.hypot(r,o)>1400)&&Et.solidAt(r,3,o)===null&&Et.solidAt(r,9,o)===null?(e.pos.x=r,e.pos.z=o):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-mt.pos.x,e.pos.z-mt.pos.z)>900&&(Dt.remove(e.m),$i.splice(t,1),ph())}}}var yh=[1.5,3.4,4.6],V_=[4,3,1],l0=!1,su=0,Zp=0;function W_(s){if(!l0||!Ce||(su-=s,su>0))return;su=.04,Zp^=1;let t=gn&&W&&W.alive?Or():xe.clone().add(new A((Math.random()-.5)*14,0,(Math.random()-.5)*14));G.addBolt(Pe.handPos(Zp),t,V_,.05,0,.004,.7),Et.blast(t,6.5,34),G.burst(t,3,40,"gold",.6),G.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),G.doShake(.08),W&&W.alive&&W.contains(t,14)&&W.damage(30,t),Math.random()<.35&&_t.small(.25)}var ih=[];function X_(){let s=xe.clone(),t=gn;for(let e=0;e<14;e++)un(e*.07,()=>{let n=t&&W&&W.alive?Or():_s(s.x+(Math.random()-.5)*150,s.z+(Math.random()-.5)*150),i=e%2?1:-1,r=Pe.handPos(e%2).add(new A(0,3,0));ih.push({p:r,tgt:n,v:new A(i*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),_t.whoosh(.3)})}function q_(s){for(let t=ih.length-1;t>=0;t--){let e=ih[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,s*(1.5+e.t*5))),e.p.addScaledVector(e.v,s),G.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let r=.5;G.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[r,r,r],[r*.6,r*.6,r*.6],.5,.5,0),(i<9||e.t>4||Et.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&(Je(e.p.clone(),17,64,"fire",!1),W&&W.alive&&W.contains(e.p,8)&&W.damage(230,e.p),_t.small(.5*Li(e.p)),ih.splice(t,1))}}var sh=[];function Y_(){let s=Math.random()*3.14,t=new A(Math.cos(s),0,Math.sin(s)),e=xe.clone(),n=new Y(new he(1,1,1,16,1,!0),new kt({color:new pt(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));n.scale.set(5,900,5),n.visible=!1,Dt.add(n);let i=new Y(new Te(1,1).rotateX(-Math.PI/2),new kt({color:new pt(.4,1.2,1.8),transparent:!0,opacity:.6,blending:ae,depthWrite:!1}));i.scale.set(280,1,10),i.position.set(e.x,Math.max(e.y,0)+1.5,e.z),i.rotation.y=-s,Dt.add(i),sh.push({c:e,dir:t,col:n,warn:i,t:0,ph:0,hit:0}),_t.charge(1,.9)}function Z_(s){for(let t=sh.length-1;t>=0;t--){let e=sh[t];if(e.t+=s,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,Dt.remove(e.warn),G.flash(.3,"#cfeaff"),_t.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),i=_s(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(i.x,i.y+450,i.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,Et.blast(i,19,72),Je(i.clone(),12,40,"cyan",!1),G.addBolt(new A(i.x,i.y+25,i.z),i,yh,.1,0,.3,1),G.doShake(.6),G.flashLight(i,6741503,300,.1);for(let r=0;r<6;r++)G.add.emit(i.x+(Math.random()-.5)*14,i.y+1,i.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);W&&W.alive&&W.contains(i,20)&&(e.hit-=s,e.hit<=0&&(e.hit=.1,W.damage(320,i))),e.t>3.4&&(Dt.remove(e.col),sh.splice(t,1))}}var rh=[];function J_(){let s=[];for(let t=0;t<5;t++){let e=new $t,n=new Y(new qt(1.1,10,8),new Zt({color:14673906,metalness:1,roughness:.2})),i=new Y(new qt(.5,8,8),new kt({color:new pt(1.5,3.4,4.6)}));i.position.z=.9,e.add(n,i);let r=new Y(new ue(1.7,.12,6,20),new kt({color:new pt(1.5,3.4,4.6)}));r.rotation.x=Math.PI/2,e.add(r),Dt.add(e),s.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}rh.push({group:s,t:0,dur:9,c:xe.clone(),onB:gn}),G.addRing(mt.pos.clone(),6741503,40,.6),_t.charge(.8,.8)}function $_(s){for(let t=rh.length-1;t>=0;t--){let e=rh[t];e.t+=s;let n=e.t>e.dur-.6;for(let i of e.group)if(i.a+=s*1.8,i.g.position.set(mt.pos.x+Math.cos(i.a)*16,mt.pos.y+9+Math.sin(i.a*2)*3,mt.pos.z+Math.sin(i.a)*16),i.g.rotation.y+=s*4,i.tick-=s,i.tick<=0&&!n){i.tick=.3+Math.random()*.2;let r=e.onB&&W&&W.alive?Or():_s(xe.x+(Math.random()-.5)*160,xe.z+(Math.random()-.5)*160);G.addBolt(i.g.position.clone(),r,yh,.12,0,.03,1.2),Et.blast(r,10,42),G.explosion(r,6,"cyan",{noRing:!0}),W&&W.alive&&W.contains(r,12)&&W.damage(90,r),_t.zap(.2*Li(r))}if(e.t>=e.dur){for(let i of e.group)Dt.remove(i.g),G.burst(i.g.position,10,30,"cyan",1);rh.splice(t,1)}}}function K_(){let s=new A(An.x,0,An.z).normalize(),t=xe.clone();for(let e=0;e<14;e++){let n=_s(t.x+s.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+s.z*(e-6.5)*20+(Math.random()-.5)*8),i=new A(n.x-s.x*40,n.y+330,n.z-s.z*40);un(e*.11,()=>{G.addBolt(i,n,[4,2.2,.6],.3,0,.01,1.6),_t.whoosh(.25)}),un(e*.11+.3,()=>{Je(n.clone(),28,88,"fire",e===13),W&&W.alive&&W.contains(n,14)&&W.damage(420,n)})}G.addBolt(new A(t.x-s.x*500,t.y+360,t.z-s.z*500),new A(t.x+s.x*500,t.y+360,t.z+s.z*500),yh,1.6,0,0,.8)}var oh=[];function Q_(){let s=(n,i)=>new Y(new he(n,n,1,16,1,!0),new kt({color:new pt(1.6,3.4,4.6),transparent:!0,opacity:i,blending:ae,depthWrite:!1,side:oe})),t=s(2.6,.95),e=s(6,.35);t.visible=e.visible=!1,Dt.add(t,e),oh.push({a:t,b:e,t:0,tick:0,onB:gn}),_t.charge(1.3,1),G.flash(.2,"#aef")}function j_(s){for(let t=oh.length-1;t>=0;t--){let e=oh[t];e.t+=s;let n=Pe.handPos(2).add(new A(0,1.2,0)),i=Math.min(1,e.t/1.3);if(e.t<1.3){G.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+i*3,.5,yh,[.2,.5,1],.9,0,0),G.flashLight(n,6741503,80*i,.1),G.doShake(.2*i);continue}let r=e.onB&&W&&W.alive?W.pos.clone():xe.clone(),o=r.clone().sub(n),a=o.length();o.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(o,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new A(0,1,0),o);e.tick-=s,e.tick<=0&&(e.tick=.05,Et.blast(r,22,80),G.explosion(r,11,"cyan",{noRing:!0}),G.flashLight(r,8969727,400,.1),Math.random()<.4&&G.addRing(new A(r.x,r.y+1,r.z),8969727,40,.4),W&&W.alive&&W.contains(r,20)&&W.damage(150,r)),G.doShake(.9),Math.random()<.15&&_t.zap(.5),e.t>3.4&&(Dt.remove(e.a,e.b),oh.splice(t,1))}}var c0=!1,ru=0,Nr=0;function Ws(s,t=3,e=14){for(let n=0;n<t;n++)G.smoke.emit(s.x+(Math.random()-.5)*6,s.y+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Uc=[];function tv(s){for(let e=Uc.length-1;e>=0;e--){let n=Uc[e];n.t+=s;let i=n.R;n.R=44*Math.min(1,n.t/.55),Et.shockBand(n.c,i-2,n.R+3,140,38);for(let r=0;r<6;r++){let o=Math.random()*6.28;Ws(new A(n.c.x+Math.cos(o)*n.R,3,n.c.z+Math.sin(o)*n.R),1,12)}n.t>=.55&&Uc.splice(e,1)}if(!c0||!Ce||(ru-=s,ru>0))return;ru=.2;let t=xe.clone();t.y=Math.max(t.y,1)+1,Uc.push({c:t,t:0,R:0}),G.addRing(t.clone(),13154559,44,.55),G.addRing(t.clone(),4202656,30,.45),G.doShake(.45),_t.small(.35),W&&W.alive&&W.contains(t,40)&&W.damage(70,t)}var Fr=[];function ev(s){for(let t=Fr.length-1;t>=0;t--){let e=Fr[t];e.t+=s;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*s);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,s);let i=e.p;if(e.kind==="orb")G.add.emit(i.x,i.y,i.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),G.add.emit(i.x,i.y,i.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)G.add.emit(i.x,i.y,i.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else G.add.emit(i.x,i.y,i.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let r=i.y<=1,o=!r&&Et.solidAt(i.x,i.y,i.z)!==null,a=W&&W.alive&&W.contains(i,2);(r||o||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(Et.blast(i,10,44),G.explosion(i,6,"gold",{noRing:!0}),G.flashLight(i,16760912,90,.1),a&&W.damage(55,i)):e.kind==="wisp"?(Et.blast(i,11,46),G.explosion(i,6,"crimson",{noRing:!0}),G.flashLight(i,16719952,90,.1),a&&W.damage(60,i)):(Et.blast(i,9,52),G.explosion(i,5,"violet",{noRing:!0}),a&&W.damage(42,i)),Math.random()<.4&&_t.small(.3*Li(i))),Fr.splice(t,1))}}function nv(){let s=new A(An.x,0,An.z).normalize(),t=new A(mt.pos.x,0,mt.pos.z).addScaledVector(s,30),e=380,n=Math.atan2(s.x,s.z),i=(h,d)=>{let u=new Y(new Te(e,h),new kt({color:new pt(d,d*.9,d*1.4),transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe}));return u.position.copy(t).addScaledVector(s,e/2).setY(Math.max(mt.pos.y,60)),u.rotation.y=n+Math.PI/2,Dt.add(u),u},r=i(2.2,3.2),o=i(14,.7);_t.whoosh(1),G.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let h=(performance.now()-a)/900;if(h>=1){Dt.remove(r,o);return}r.material.opacity=1-h,o.material.opacity=1-h,o.scale.y=1+h*3,requestAnimationFrame(l)};l();let c=[];for(let h=0;h<=28;h++){let d=t.clone().addScaledVector(s,h*e/28);un(.35+h*.015,()=>{let u=d.clone().setY(55);Et.blast(u,44,95),Ws(new A(d.x,20,d.z),4,20),G.explosion(new A(d.x,10,d.z),9,"violet",{noRing:!0}),G.doShake(.6),W&&W.alive&&W.contains(u,20)&&!c.length&&(c.push(1),W.damage(3200,u))})}un(.35,()=>{_t.boom(4,1),G.doShake(2)})}var ah=[];function iv(){ah.push({c:mt.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),G.addRing(new A(mt.pos.x,1,mt.pos.z),9072895,320,4.5),_t.rumble(4.5,.9),G.flash(.3,"#b8a8ff")}function sv(s){for(let t=ah.length-1;t>=0;t--){let e=ah[t];e.t+=s,e.tick-=s;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,Et.snap(e.c,n,.045);for(let i=0;i<6;i++){let r=Math.random()*6.28,o=Math.random()*n;Ws(new A(e.c.x+Math.cos(r)*o,8+Math.random()*40,e.c.z+Math.sin(r)*o),1,22)}G.doShake(.4)}W&&W.alive&&!e.hit&&Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)<n+W.R*.5&&(e.hit=!0,W.damage(1500,W.pos)),e.t>=e.dur&&ah.splice(t,1)}}function h0(s){Pe.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=s,t.material.opacity=s?.35:1,t.material.needsUpdate=!0)})}function rv(){Nr=4.5,Ki=4.5,h0(!0),G.flash(.3,"#201030"),G.burst(mt.pos,30,60,"violet",2),Ws(mt.pos,12,28),_t.whoosh(1),_t.charge(.6,.7)}function ov(s){Nr<=0||(Nr-=s,Ki=Math.max(Ki,Nr>0?.2:0),Math.random()<.8&&Ws(mt.pos,1,14),Math.random()<.3&&G.add.emit(mt.pos.x,mt.pos.y,mt.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Nr<=0&&(h0(!1),G.burst(mt.pos,20,50,"violet",1.6)))}var lh=[];function av(){let s=xe.clone(),t=new A(s.x,Math.max(s.y,0)+170,s.z),e=new $t;e.add(new Y(new qt(20,24,18),new kt({color:0})));let n=new Y(new ue(24,1.6,8,48),new kt({color:new pt(3.4,3,4.6)}));e.add(n);let i=new Y(new ue(31,.8,8,48),new kt({color:new pt(1.6,1.2,3)}));i.rotation.x=1.2,e.add(i),e.position.copy(t),e.scale.setScalar(.1),Dt.add(e),lh.push({g:e,ring:n,ring2:i,pos:t,c:s,t:0,dur:6,tick:0,onB:gn}),_t.charge(1.5,1),_t.rumble(5,.8)}function lv(s){for(let t=lh.length-1;t>=0;t--){let e=lh[t];if(e.t+=s,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=s*2,e.ring2.rotation.z-=s*3,e.ring.rotation.x=Math.sin(e.t)*.3,G.flashLight(e.pos,11176191,200,.1),Ws(e.pos,1,24),G.doShake(.3),e.tick-=s,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&W&&W.alive?Or():_s(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);G.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),G.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),Je(n.clone(),16,62,"violet",!1),Ws(n,3,18),W&&W.alive&&W.contains(n,12)&&W.damage(380,n),_t.zap(.3*Li(n))}e.t>=e.dur&&(Dt.remove(e.g),lh.splice(t,1))}}var ch=[];function cv(){let s=mt.pos.clone(),t=new Y(new qt(1,36,24),new kt({color:0,transparent:!0,opacity:.88,side:oe}));t.position.copy(s),Dt.add(t);let e=new Y(new qt(1,36,24),new kt({color:new pt(1.2,1,2.4),transparent:!0,opacity:.35,blending:ae,depthWrite:!1,side:Ke}));e.position.copy(s),Dt.add(e),ch.push({c:s,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),_t.charge(1.5,1),_t.rumble(4,1),G.flash(.5,"#150020"),G.doShake(2)}function hv(s){for(let t=ch.length-1;t>=0;t--){let e=ch[t];e.t+=s;let n=Math.min(1,e.t/e.dur),i=e.maxR*(1-(1-n)**2),r=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,i*.97)),e.rim.scale.setScalar(Math.max(1,i*1.02)),e.m.material.opacity=.88*r,e.rim.material.opacity=.35*r,e.tick-=s,e.tick<=0&&e.t<=e.dur){e.tick=.07;let o=Et.snap(e.c,i,1);un(.4,()=>{for(let[a,l]of o)a.state[l]===1&&a.kill(l)}),G.addRing(new A(e.c.x,1,e.c.z),11575551,i,.3)}G.doShake(1.2*(1-n)+.2),W&&W.alive&&!e.hit&&Math.hypot(W.pos.x-e.c.x,W.pos.z-e.c.z)<i+W.R*.5&&(e.hit=!0,W.damage(7e3,W.pos)),e.t>=e.dur+.8&&(Dt.remove(e.m,e.rim),ch.splice(t,1))}}function mh(s){Ce&&(Ur[s]>0||(Ur[s]=si[s].cd,Pe.setCasting(!0,si[s].col),Ko=.7,mu[Un][s]?.()))}var Ko=0,mu=[[null,Gy,Xy,Yy,Zy,$y],[null,jy,e_,i_,r_,a_],[null,h_,u_,p_,g_,M_],[null,v_,b_,T_,R_,A_],[null,I_,D_,N_,U_,B_],[null,X_,Y_,J_,K_,Q_],[null,nv,iv,rv,av,cv],[null],[null],[null]],hh=[],dh=Gp({fx:G,city:Et,sfx:_t,P:mt,look:An,scene:Dt,explode:(...s)=>Je(...s),later:un,vol:Li,gaim:()=>xe,gboss:()=>W,aimBoss:()=>gn,bossPoint:Or,groundPoint:_s,hand:s=>Pe.handPos(s),setInv:s=>{Ki=Math.max(Ki,s)},ups:hh,setSlow:s=>{Gs=s?.25:1,fe("slowmo").style.opacity=s?1:0},timeScale:()=>Gs,echoOn:s=>{fh=s},heal:s=>{Zn=Math.min(Br,Zn+s)},getHero:()=>Pe,held:()=>ys||Qe["Digit"+(Yn+1)]||Yn===9&&Qe.Digit0,setDist:s=>{mt.dist=s}}),dv=[{col:[2.6,.8,3.6]},{col:[3.4,2.4,.7]},{col:[1.6,2.6,4.4]},{col:[3.6,.5,1]},{col:[3.4,1,3.6]},{col:[1.5,3.4,4.6]},{col:[2.4,2.2,3.6]},{col:[4,1.5,.3]},{col:[1.4,3.6,.9]},{col:[.7,3.6,1.4]}],Ie=(s,t)=>{let e=Jn[s].powers.findIndex(n=>n.name===t);return{p:Jn[s].powers[e],c:mu[s][e]}},Ht=(s,t,e,n,i,r)=>({p:{name:e,th:n,icon:i,cd:r,col:dv[s].col},c:dh[t]}),_h=[[Ie(0,"Void Lance"),Ht(0,"legion","Doom Legion","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E2B\u0E38\u0E48\u0E19\u0E40\u0E01\u0E23\u0E32\u0E30 5 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u265C",14),Ht(0,"gauntlet","Iron Gauntlet","\u0E01\u0E33\u0E1B\u0E31\u0E49\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E25\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u270A",12),Ht(0,"timeplat","Time Dilation","\u0E25\u0E32\u0E19\u0E0A\u0E30\u0E25\u0E2D\u0E40\u0E27\u0E25\u0E32\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u29D7",16),Ht(0,"prison","Light Prison","\u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07 8 \u0E15\u0E49\u0E19\u0E25\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u25A5",10),Ht(0,"mines","Proximity Mines","\u0E1D\u0E31\u0E07\u0E17\u0E38\u0E48\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 8 \u0E25\u0E39\u0E01 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2731",9),Ht(0,"cannon","Plasma Sphere","\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E0A\u0E49\u0E32\u0E46 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E0A\u0E19","\u25C9",13),Ht(0,"hellfire","Hellfire Rings","\u0E40\u0E2A\u0E32\u0E44\u0E1F\u0E19\u0E23\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19 3 \u0E0A\u0E31\u0E49\u0E19","\u2668",12),Ie(0,"Meteor Storm"),Ie(0,"Cataclysm Rune")],[Ie(1,"Sigil Barrage"),Ie(1,"Gate Strike"),Ie(1,"Mirror Fold"),Ht(1,"rewind","Hourglass Rewind","\u0E27\u0E07\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49 \u0E27\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E15\u0E36\u0E01\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07","\u29D6",6),Ie(1,"Aegis Mandala"),Ht(1,"bands","Crimson Bands","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E19\u0E32\u0E01\u0E32\u0E23 5 \u0E0A\u0E31\u0E49\u0E19\u0E23\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u25CC",11),Ht(1,"astral","Astral Projection","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E48\u0E32\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u262F",9),Ht(1,"cloak","Cloak Crescents","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E2A\u0E35\u0E49\u0E22\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E42\u0E04\u0E08\u0E23\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u263D",13),Ht(1,"gale","Gale Chant","\u0E21\u0E19\u0E15\u0E23\u0E4C\u0E1E\u0E32\u0E22\u0E38\u0E1E\u0E31\u0E14\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u224B",8),Ht(1,"clones","Multiplicity","\u0E23\u0E48\u0E32\u0E07\u0E41\u0E22\u0E01\u0E17\u0E2D\u0E07 4 \u0E23\u0E48\u0E32\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E23\u0E48\u0E32\u0E22\u0E40\u0E27\u0E17","\u264A",16)],[Ie(2,"Bolt Volley"),Ie(2,"Hammer Throw"),Ie(2,"Tempest"),Ie(2,"Thunderclap"),Ht(2,"bifrost","Rainbow Bridge","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E23\u0E38\u0E49\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F308}",12),Ht(2,"web","Lightning Web","\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E41\u0E15\u0E01\u0E41\u0E02\u0E19\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E43\u0E22\u0E41\u0E21\u0E07\u0E21\u0E38\u0E21","\u{1F578}",8),Ht(2,"twister","Thunder Twister","\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E2D\u0E23\u0E4C\u0E19\u0E32\u0E42\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F32A}",11),Ht(2,"flight","Storm Flight","\u0E1A\u0E34\u0E19\u0E14\u0E49\u0E27\u0E22\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E2D\u0E21\u0E15\u0E30 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F54A}",14),Ht(2,"field","Static Field","\u0E2A\u0E19\u0E32\u0E21\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E2A\u0E16\u0E34\u0E15\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E2A\u0E38\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u269B",13),Ht(2,"curtain","Lightning Curtain","\u0E21\u0E48\u0E32\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25A4",12)],[Ie(3,"Hex Wisps"),Ie(3,"Scarlet Orbs"),Ie(3,"Telekinetic Slam"),Ht(3,"flip","Gravity Flip","\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E15\u0E36\u0E01\u0E25\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u21E7",12),Ht(3,"roulette","Probability Roulette","\u0E17\u0E2D\u0E22\u0E25\u0E39\u0E01\u0E40\u0E15\u0E4B\u0E32\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 \u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E38\u0E48\u0E21 6 \u0E41\u0E1A\u0E1A","\u{1F3B2}",10),Ht(3,"mist","Crimson Mist","\u0E2B\u0E21\u0E2D\u0E01\u0E41\u0E14\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E31\u0E14\u0E01\u0E23\u0E48\u0E2D\u0E19\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2601",11),Ht(3,"shatter","Mirror Shards","\u0E40\u0E28\u0E29\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E14\u0E07 26 \u0E0A\u0E34\u0E49\u0E19\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E17\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C7",9),Ht(3,"phoenix","Phoenix Dive","\u0E19\u0E01\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E41\u0E25\u0E49\u0E27\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07","\u{1F525}",15),Ht(3,"sentinels","Hex Sentinels","\u0E14\u0E27\u0E07\u0E15\u0E32\u0E40\u0E27\u0E17 4 \u0E14\u0E27\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1F441}",14),Ht(3,"scatter","Reality Scatter","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E23\u0E31\u0E28\u0E21\u0E35\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E1A\u0E1A\u0E2A\u0E38\u0E48\u0E21","\u2734",20)],[Ie(4,"Crystal Shards"),Ie(4,"The Snap"),Ie(4,"Stone Barrage"),Ht(4,"fissure","Titan Fissure","\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E27\u0E34\u0E48\u0E07\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u2307",8),Ht(4,"harvest","Soul Harvest","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E15\u0E36\u0E01\u0E44\u0E2B\u0E25\u0E40\u0E02\u0E49\u0E32\u0E15\u0E31\u0E27 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E07","\u2625",12),Ht(4,"swarm","Void Swarm","\u0E1D\u0E39\u0E07\u0E22\u0E32\u0E19\u0E23\u0E1A 34 \u0E25\u0E33\u0E42\u0E08\u0E21\u0E15\u0E35\u0E40\u0E1B\u0E49\u0E32","\u26F4",13),Ht(4,"gems","Six Stones","\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35 6 \u0E2A\u0E35\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u25C8",17),Ht(4,"spears","Titan Spears","\u0E2B\u0E2D\u0E01\u0E44\u0E17\u0E17\u0E31\u0E19\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2B\u0E25\u0E31\u0E07","\u21D3",10),Ht(4,"lava","Molten Field","\u0E2A\u0E19\u0E32\u0E21\u0E25\u0E32\u0E27\u0E32\u0E2B\u0E25\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2668",14),Ht(4,"stasis","Time Stasis","\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u23F8",16)],[Ie(5,"Gatling Rounds"),Ie(5,"Micro-Missiles"),Ie(5,"Orbital Lance"),Ie(5,"Drone Squad"),Ie(5,"Carpet Bombs"),Ie(5,"Proton Cannon"),Ht(5,"hulk","Heavy Armor","\u0E0A\u0E38\u0E14\u0E40\u0E01\u0E23\u0E32\u0E30\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E40\u0E2B\u0E22\u0E35\u0E22\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E38\u0E01\u0E01\u0E49\u0E32\u0E27","\u26E8",20),Ht(5,"plunge","Rocket Plunge","\u0E1E\u0E38\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E14\u0E34\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32","\u21E9",11),Ht(5,"flame","Flame Jet","\u0E44\u0E1F\u0E1E\u0E48\u0E19\u0E08\u0E32\u0E01\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F525}",9),Ht(5,"nuke","Tactical Nuke","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E19\u0E34\u0E27\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E22\u0E38\u0E17\u0E18\u0E27\u0E34\u0E18\u0E35 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E06\u0E40\u0E2B\u0E47\u0E14","\u2622",24)],[Ie(6,"Void Ripples"),Ie(6,"Reality Cut"),Ie(6,"Entropy"),Ie(6,"Phase Shift"),Ie(6,"Black Sun"),Ie(6,"Oblivion"),Ht(6,"tentacles","Shadow Tendrils","\u0E2B\u0E19\u0E27\u0E14\u0E40\u0E07\u0E32 7 \u0E40\u0E2A\u0E49\u0E19\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1F\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2941",12),Ht(6,"rebirth","Dark Rebirth","\u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21 \u0E2D\u0E21\u0E15\u0E30 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E25\u0E31\u0E01","\u267B",22),Ht(6,"hounds","Shadow Hounds","\u0E2A\u0E38\u0E19\u0E31\u0E02\u0E40\u0E07\u0E32 5 \u0E15\u0E31\u0E27\u0E27\u0E34\u0E48\u0E07\u0E01\u0E31\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F43A}",10),Ht(6,"collapse","Sky Collapse","\u0E08\u0E32\u0E19\u0E14\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E21\u0E32\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2B1B",20)]];_h.push([Ht(7,"g1","Magma Geyser","\u0E19\u0E49\u0E33\u0E1E\u0E38\u0E41\u0E21\u0E01\u0E21\u0E32\u0E1B\u0E30\u0E17\u0E38\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2668",0),Ht(7,"volcano","Volcano Birth","\u0E20\u0E39\u0E40\u0E02\u0E32\u0E44\u0E1F\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1E\u0E48\u0E19\u0E25\u0E32\u0E27\u0E32\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F30B}",16),Ht(7,"pyro","Pyroclastic Surge","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E40\u0E16\u0E49\u0E32\u0E44\u0E1F\u0E01\u0E27\u0E32\u0E14\u0E23\u0E32\u0E1A\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E44\u0E01\u0E25\u0E2A\u0E38\u0E14 300 \u0E21.","\u2601",12),Ht(7,"dome","Firestorm Dome","\u0E42\u0E14\u0E21\u0E44\u0E1F\u0E04\u0E23\u0E2D\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48 \u0E1D\u0E19\u0E44\u0E1F\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u25D3",14),Ht(7,"dragon","Fire Dragon","\u0E21\u0E31\u0E07\u0E01\u0E23\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1A\u0E34\u0E19\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E15\u0E32\u0E21\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u{1F409}",15),Ht(7,"fists","Crater Fists","\u0E2B\u0E21\u0E31\u0E14\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E1E\u0E37\u0E49\u0E19 8 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27","\u{1F44A}",11),Ht(7,"napalm","Napalm Pools","\u0E01\u0E23\u0E30\u0E1B\u0E4B\u0E2D\u0E07\u0E40\u0E19\u0E1B\u0E32\u0E25\u0E4C\u0E21\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2D\u0E48\u0E07\u0E44\u0E1F\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E0B\u0E49\u0E33","\u2604",12),Ht(7,"star","Magma Star","\u0E25\u0E33\u0E41\u0E21\u0E01\u0E21\u0E32 8 \u0E41\u0E09\u0E01\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E39\u0E1B\u0E14\u0E32\u0E27","\u2736",13),Ht(7,"golem","Lava Golem","\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E32\u0E27\u0E32\u0E40\u0E14\u0E34\u0E19\u0E15\u0E48\u0E2D\u0E22\u0E15\u0E36\u0E01 8 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F5FF}",18),Ht(7,"sun","Solar Descent","\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E08\u0E34\u0E4B\u0E27\u0E25\u0E07\u0E21\u0E32\u0E0A\u0E49\u0E32\u0E46 \u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E25\u0E49\u0E32\u0E07\u0E22\u0E48\u0E32\u0E19","\u2600",26)]);_h.push([Ht(8,"g2","Vine Lash","\u0E41\u0E2A\u0E49\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E1F\u0E32\u0E14\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2766",0),Ht(8,"roots","Colossal Roots","\u0E23\u0E32\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E09\u0E35\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u{1F33F}",12),Ht(8,"worldtree","World Tree","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E07\u0E2D\u0E01\u0E14\u0E31\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E21\u0E25\u0E47\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F333}",18),Ht(8,"sink","Gaia Sinkhole","\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E38\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E25\u0E37\u0E19\u0E15\u0E36\u0E01","\u2B58",13),Ht(8,"stampede","Mammoth Stampede","\u0E1D\u0E39\u0E07\u0E41\u0E21\u0E21\u0E21\u0E2D\u0E18\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13 3 \u0E15\u0E31\u0E27\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F418}",15),Ht(8,"thorns","Thorn Eruption","\u0E2B\u0E19\u0E32\u0E21\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E27\u0E41\u0E17\u0E07\u0E15\u0E36\u0E01","\u25B2",10),Ht(8,"earthwave","Earthwave","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E21\u0E49\u0E27\u0E19\u0E15\u0E31\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u3030",11),Ht(8,"lens","Solar Lens","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E1F\u0E49\u0E32\u0E42\u0E1F\u0E01\u0E31\u0E2A\u0E41\u0E2A\u0E07\u0E40\u0E1C\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E22\u0E32\u0E27","\u25CE",14),Ht(8,"bloom","Bloom Nova","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1A\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E35\u0E1A\u0E21\u0E35\u0E14\u0E1E\u0E38\u0E48\u0E07\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28","\u273F",16),Ht(8,"overgrowth","Overgrowth","\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19\u0E23\u0E31\u0E14\u0E1A\u0E35\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E41\u0E16\u0E1A","\u{1F578}",24)]);_h.push([Ht(9,"g3","Emerald Ribbons","\u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E40\u0E27\u0E17\u0E21\u0E23\u0E01\u0E15 5 \u0E40\u0E2A\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E21\u0E37\u0E2D\u0E44\u0E1B\u0E17\u0E31\u0E48\u0E27\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u3030",0),Ht(9,"blink","Blink Barrage","\u0E27\u0E32\u0E23\u0E4C\u0E1B 6 \u0E08\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E22\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u2727",12),Ht(9,"daggers","Phantom Daggers","\u0E01\u0E23\u0E34\u0E0A\u0E1C\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27 44 \u0E40\u0E25\u0E48\u0E21\u0E25\u0E2D\u0E22\u0E27\u0E19\u0E41\u0E25\u0E49\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32","\u{1F5E1}",11),Ht(9,"spear","Scepter Spear","\u0E2B\u0E2D\u0E01\u0E40\u0E27\u0E17\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E01\u0E25\u0E17\u0E30\u0E25\u0E27\u0E07\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u27B3",10),Ht(9,"throne","Throne of Mischief","\u0E19\u0E31\u0E48\u0E07\u0E1A\u0E31\u0E25\u0E25\u0E31\u0E07\u0E01\u0E4C \u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u265B",18),Ht(9,"echo","Echo Strike","\u0E17\u0E38\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E19 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E08\u0E30\u0E01\u0E49\u0E2D\u0E07\u0E0B\u0E49\u0E33\u0E43\u0E2B\u0E0D\u0E48\u0E02\u0E36\u0E49\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u21BB",16),Ht(9,"serpents","Serpent Swarm","\u0E07\u0E39\u0E40\u0E27\u0E17 16 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E49\u0E2D\u0E22\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E15\u0E36\u0E01","\u{1F40D}",10),Ht(9,"shell","Shell Game","\u0E42\u0E14\u0E21 3 \u0E2D\u0E31\u0E19\u0E2A\u0E25\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E31\u0E19 \u0E21\u0E35\u0E41\u0E04\u0E48 1 \u0E2D\u0E31\u0E19\u0E17\u0E35\u0E48\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E08\u0E23\u0E34\u0E07","\u25D4",13),Ht(9,"timedoor","Time Door","\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E27\u0E25\u0E32\u0E1E\u0E48\u0E19\u0E2B\u0E48\u0E27\u0E07\u0E1E\u0E25\u0E31\u0E07 16 \u0E2B\u0E48\u0E27\u0E07\u0E16\u0E25\u0E48\u0E21\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u26E9",14),Ht(9,"apocalypse","False Apocalypse","\u0E20\u0E32\u0E1E\u0E25\u0E27\u0E07\u0E27\u0E31\u0E19\u0E2A\u0E34\u0E49\u0E19\u0E42\u0E25\u0E01 \u0E41\u0E25\u0E49\u0E27\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2604",28)]);_h.forEach((s,t)=>{Jn[t].powers=s.map(e=>e.p),mu[t]=[null,...s.slice(1).map(e=>e.c)]});Jn[7].powers[0].hold=!0;Jn[8].powers[0].hold=!0;Jn[9].powers[0].hold=!0;Jn[7].powers[0].icon="\u2668";var Jp={7:dh.g1,8:dh.g2,9:dh.g3};si=Jn[Un].powers;uu();Ji(0);addEventListener("keydown",s=>{Qe[s.code]=!0,s.code>="Digit1"&&s.code<="Digit9"&&Ji(+s.code.slice(5)-1),s.code==="Digit0"&&Ji(9),s.code==="KeyF"&&(Gs=Gs<1?1:.25,fe("slowmo").style.opacity=Gs<1?1:0),s.code==="KeyR"&&location.reload(),s.code==="KeyN"&&xh((fu+1)%3),s.code==="KeyB"&&pu(),s.code==="KeyG"&&Ce&&Mh(6),s.code==="KeyH"&&Ce&&gh((Un+1)%Jn.length),s.code==="KeyQ"&&Ji((Yn+si.length-1)%si.length),s.code==="KeyE"&&Ji((Yn+1)%si.length),["Space","ControlLeft"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{Qe[s.code]=!1});addEventListener("wheel",s=>{mt.dist=mn.clamp(mt.dist+s.deltaY*.02,8,60)});yn.domElement.addEventListener("mousedown",s=>{Ce&&(Vs||yn.domElement.requestPointerLock?.(),s.button===0&&(ys=!0,Yn!==0&&mh(Yn)),s.button===2&&mh((Yn+1)%6===0?0:Yn))});addEventListener("mouseup",s=>{s.button===0&&(ys=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("mousemove",s=>{!Ce||!Vs||(mt.yaw-=s.movementX*.0022,mt.pitch=mn.clamp(mt.pitch-s.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Vs=document.pointerLockElement===yn.domElement,Ce&&(fe("pause").style.display=Vs?"none":"flex")});function d0(){if(Wp(),gh($p),Ce=!0,jo){Vs=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}fe("intro").style.display="none",fe("hud").style.display="block",jo||yn.domElement.requestPointerLock?.()}fe("startBtn").onclick=d0;fe("resume").onclick=()=>yn.domElement.requestPointerLock?.();var Mn={x:0,y:0,id:null,cx:0,cy:0},gi={id:null,x:0,y:0};{let s=fe("joy"),t=fe("knob"),e={passive:!1},n=l=>{let c=l.clientX-Mn.cx,h=l.clientY-Mn.cy,d=52,u=Math.hypot(c,h);u>d&&(c*=d/u,h*=d/u),Mn.x=c/d,Mn.y=h/d,t.style.transform=`translate(${c}px,${h}px)`,Qe.ShiftLeft=Qe.ShiftLeft&&!1,u>d*1.25&&(Qe.ShiftLeft=!0)};s.addEventListener("touchstart",l=>{l.preventDefault();let c=l.changedTouches[0];Mn.id=c.identifier;let h=s.getBoundingClientRect();Mn.cx=h.left+h.width/2,Mn.cy=h.top+h.height/2,n(c)},e),yn.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!Ce)return;let c=l.changedTouches[0];gi.id===null&&(gi.id=c.identifier,gi.x=c.clientX,gi.y=c.clientY)},e),addEventListener("touchmove",l=>{for(let c of l.changedTouches)c.identifier===Mn.id?(l.preventDefault(),n(c)):c.identifier===gi.id&&(l.preventDefault(),mt.yaw-=(c.clientX-gi.x)*.0055,mt.pitch=mn.clamp(mt.pitch-(c.clientY-gi.y)*.0055,-1.3,1.3),gi.x=c.clientX,gi.y=c.clientY)},e);let r=l=>{for(let c of l.changedTouches)c.identifier===Mn.id&&(Mn.id=null,Mn.x=Mn.y=0,t.style.transform="",Qe.ShiftLeft=!1),c.identifier===gi.id&&(gi.id=null)};addEventListener("touchend",r),addEventListener("touchcancel",r);let o=(l,c,h)=>{let d=fe(l);d.addEventListener("touchstart",f=>{f.preventDefault(),d.classList.add("down"),c()},e);let u=f=>{f.preventDefault(),d.classList.remove("down"),h()};d.addEventListener("touchend",u,e),d.addEventListener("touchcancel",u,e)};o("bFire",()=>{ys=!0,Yn!==0&&mh(Yn)},()=>{ys=!1}),o("bUp",()=>{Qe.Space=!0},()=>{Qe.Space=!1}),o("bDown",()=>{Qe.KeyC=!0},()=>{Qe.KeyC=!1}),o("bHero",()=>{Ce&&gh((Un+1)%Jn.length)},()=>{}),o("bBoss",()=>pu(),()=>{}),o("bDum",()=>{Ce&&Mh(6)},()=>{}),o("bTime",()=>xh((fu+1)%3),()=>{});let a=!1;o("bSlow",()=>{a=!a,Gs=a?.25:1,fe("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Fe=fe("mini").getContext("2d");function uv(){Fe.fillStyle="#0d2a40",Fe.fillRect(0,0,180,180);let t=180/1800,e=900,n=i=>(i+e)*t;Fe.fillStyle="#3a3b40";for(let[i,r]of Et.cells)Fe.fillRect(n(i-32),n(r-32),64*t+.6,64*t+.6);Fe.fillStyle="#2d5a28",Fe.fillRect(n(-96),n(-416),192*t,384*t),Fe.fillStyle="#1b4a66";for(let i of Et.ponds)Fe.beginPath(),Fe.ellipse(n(i.x),n(i.z),i.rx*t,i.rz*t,0,0,7),Fe.fill();for(let i of Et.buildings){let r=i.alive/i.count;Fe.fillStyle=r>.95?"#7c8492":r>.5?"#c0603a":r>.05?"#e03a2a":"#2a1c1a",Fe.fillRect(n(i.x0),n(i.z0),Math.max(1.3,i.w*t),Math.max(1.3,i.d*t))}W&&W.alive&&(Fe.fillStyle="#f0f",Fe.beginPath(),Fe.arc(n(W.pos.x),n(W.pos.z),5,0,7),Fe.fill()),Fe.save(),Fe.translate(n(mt.pos.x),n(mt.pos.z)),Fe.rotate(-mt.yaw),Fe.fillStyle="#6ff",Fe.beginPath(),Fe.moveTo(0,-6),Fe.lineTo(4,4),Fe.lineTo(-4,4),Fe.fill(),Fe.restore()}var fv=new So,ou=0,au=60,lu=0;function u0(){requestAnimationFrame(u0);let s=fv.getDelta(),t=Math.min(s,.05),e=t*(Ce||window.__demo?Gs:.3);if(t0=14,Ce){let l=new A(-Math.sin(mt.yaw),0,-Math.cos(mt.yaw)),c=new A(Math.cos(mt.yaw),0,-Math.sin(mt.yaw)),h=new A;if(Qe.KeyW&&h.add(l),Qe.KeyS&&h.sub(l),Qe.KeyD&&h.add(c),Qe.KeyA&&h.sub(c),h.lengthSq()>0&&h.normalize(),Mn.id!==null){let p=Math.min(1,Math.hypot(Mn.x,Mn.y)),M=l.clone().multiplyScalar(-Mn.y).addScaledVector(c,Mn.x);M.lengthSq()>0&&h.copy(M.normalize().multiplyScalar(p))}let d=Qe.ShiftLeft||Qe.ShiftRight;Zd=d?Zd+t:0,Dr=1+Math.pow(Math.min(1,Math.max(0,Zd-1.5)/5),2)*79;let u=d?120*Dr:42;h.multiplyScalar(u),Qe.Space&&(h.y+=46),(Qe.ControlLeft||Qe.KeyC)&&(h.y-=46),mt.vel.lerp(h,Math.min(1,t*5));let f=mt.pos.clone();for(let p of["x","y","z"]){let M=mt.pos.clone();M[p]+=mt.vel[p]*t,Nr>0||Dr>4||Et.solidAt(M.x,M.y+2,M.z)===null&&Et.solidAt(M.x,M.y+6,M.z)===null?f[p]=M[p]:mt.vel[p]=0}f.y=Math.max(3,Math.min(Dr>4?1500:600,f.y)),f.x=Math.max(-Yi,Math.min(Yi,f.x)),f.z=Math.max(-Yi,Math.min(Yi,f.z)),mt.pos.copy(f)}if(Zi.update(mt.pos,t),Ce){let l=fe("coord");if(l){let c=Math.hypot(mt.pos.x,mt.pos.z)/1e3;l.textContent=`X ${(mt.pos.x/1e3).toFixed(2)} km \xB7 Z ${(mt.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${c.toFixed(1)} km`+(Dr>1.5?` \xB7 WARP ${Math.round(120*Dr)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(mt.pos.x)>Yi-50||Math.abs(mt.pos.z)>Yi-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(mt.pitch);An.set(-Math.sin(mt.yaw)*n,Math.sin(mt.pitch),-Math.cos(mt.yaw)*n);let i=new A(Math.cos(mt.yaw),0,-Math.sin(mt.yaw));zc.copy(mt.pos).add(new A(0,5.2,0)).addScaledVector(i,2.2);let r=Ce?mt.dist:60,o=zc.clone().addScaledVector(An,-r);if(Ce){let l=An.clone().multiplyScalar(-1),c=Et.raycast(zc,l,r,1.5);c&&!c.ground&&o.copy(zc).addScaledVector(l,Math.max(3,c.dist-1.5)),o.y=Math.max(1.5,o.y),sn.position.copy(o);let h=G.shake;sn.position.x+=(Math.random()-.5)*h,sn.position.y+=(Math.random()-.5)*h,sn.position.z+=(Math.random()-.5)*h,sn.lookAt(sn.position.clone().add(An))}else{let l=performance.now()*6e-5;o.set(Math.sin(l)*130,70,120+Math.cos(l)*40),sn.position.copy(o),sn.lookAt(0,30,-20)}if(lu-=t,Ce&&lu<=0){lu=0;let l=Et.raycast(sn.position.clone().addScaledVector(An,r*.8),An,1800,3),c=sn.position.clone().addScaledVector(An,r*.8),h=W&&W.alive?W.rayHit(c,An):null;gn=!1,h!==null&&(!l||h<l.dist)?(xe=c.clone().addScaledVector(An,h),hu=!0,gn=!0):(hu=!!l,xe=l?l.point:sn.position.clone().addScaledVector(An,500))}if(fh>0&&(fh-=t),Ce){Ur.forEach((c,h)=>{c>0&&(Ur[h]=Math.max(0,c-e))});let l=ys&&si[Yn].hold&&Vs!==!1;rn.on=l&&Un===0,n0=l&&Un===1,i0=l&&Un===2,s0=l&&Un===3,r0=l&&Un===4,l0=l&&Un===5,c0=l&&Un===6,window.__demo&&window.__demo.beam&&(rn.on=!0),l&&Jp[Un]&&Jp[Un](e),Ko>0&&(Ko-=t),Pe.castTarget=Ko>0||l?1:0,!l&&Ko<=0&&Pe.setCasting(!1),l&&Pe.setCasting(!0,si[Yn].col)}if(Pe.root.position.copy(mt.pos).add(new A(0,-3.2,0)),Pe.update(e||1e-4,mt.yaw+Math.PI,mt.vel,xe),Pe.root.updateMatrixWorld(!0),Ce||window.__demo){Hy(e),Qy(e),c_(e),d_(e),f_(e),m_(e),x_(e),y_(e),__(e),E_(e),w_(e),C_(e),P_(e),L_(e),z_(e),W_(e),ev(e),q_(e),Z_(e),$_(e),j_(e),tv(e),sv(e),ov(e),lv(e),hv(e),G_(e),t_(e),n_(e),s_(e),o_(e),l_(e),Wy(e),qy(e),Jy(e),Ky(e);for(let l=hh.length-1;l>=0;l--)hh[l](e)&&hh.splice(l,1);for(let l=$o.length-1;l>=0;l--)if($o[l].t-=e,$o[l].t<=0){let c=$o.splice(l,1)[0].fn;c()}}for(let l of Et.fountains)if(Math.hypot(l.x-sn.position.x,l.z-sn.position.z)<350)for(let c=0;c<5;c++)G.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(Ce){for(let l=Ms.length-1;l>=0;l--){let c=Ms[l];c.alive?c.update(e):(c.dispose(),Ms.splice(l,1))}jp(),W||(fe("bossbar").style.display="none")}Ce&&!du&&Zn<Br&&(Zn=Math.min(Br,Zn+6*t)),Et.update(e),G.update(e),si.forEach((l,c)=>{let h=fe("slot"+c).firstChild;h.style.height=(l.cd?Ur[c]/l.cd*100:0)+"%"}),au+=(1/Math.max(s,1e-4)-au)*.05;let a=Et.stats();fe("pct").textContent=(a.pct*100).toFixed(1)+"%",fe("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",fe("dest").textContent=a.destroyed.toLocaleString(),fe("fps").textContent=au.toFixed(0),fe("hpbar").style.width=Zn/Br*100+"%";{let l=fe("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}W&&W.alive&&(fe("bhp").style.width=W.hp/W.maxHp*100+"%",fe("bwarn").textContent=W.warn),ou-=t,ou<=0&&(ou=.4,uv()),cu.position.copy(sn.position),cu.frustumCulled=!1,na.render()}u0();window.__g={far:Zi,hold(s){ys=s},bosses:Ms,spawnDummies:Mh,dummies:$i,setHero:gh,get hero(){return Pe},get shield(){return xi},summonBoss:pu,get boss(){return W},hurtPlayer:Qp,applyTime:xh,P:mt,city:Et,fx:G,cast:mh,select:Ji,explode:Je,setView(s,t,e){mt.yaw=s,mt.pitch=t,e&&(mt.dist=e)},start:d0,get aim(){return xe},demo(s){window.__demo=s||{},Ce=!0,fe("intro").style.display="none",fe("hud").style.display="block",Vs=!0}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
