(()=>{var pf=0,cd=1,mf=2;var Rr=1,gf=2,So=3,ls=0,Ke=1,se=2,ki=0,bi=1,re=2,hd=3,dd=4,xf=5;var Cs=100,Mf=101,yf=102,_f=103,Ef=104,vf=200,Sf=201,bf=202,wf=203,ud=204,fd=205,Tf=206,Rf=207,Af=208,Cf=209,Pf=210,If=211,Lf=212,zf=213,Df=214,Va=0,Wa=1,Xa=2,oo=3,qa=4,Ya=5,Za=6,Ja=7,Ar=0,Nf=1,Bf=2,wi=0,Cr=1,Pr=2,Ir=3,Ps=4,Lr=5,zr=6,Dr=7;var pd=300,Oi=301,cs=302,Nr=303,Br=304,$a=1e3,Jn=1001,Ka=1002,Ye=1003,Tl=1004;var md=1005;var Ln=1006,Hf=1007;var Is=1008;var Un=1009,gd=1010,xd=1011,bo=1012,Rl=1013,ci=1014,Nn=1015,_n=1016,Al=1017,Cl=1018,Ls=1020,Md=35902,yd=35899,_d=1021,Ed=1022,hi=1023,yi=1026,Ti=1027,Pl=1028,Il=1029,hs=1030,Ll=1031;var zl=1033,Hr=33776,Ur=33777,Fr=33778,kr=33779,Dl=35840,Nl=35841,Bl=35842,Hl=35843,Ul=36196,Fl=37492,kl=37496,Ol=37488,Gl=37489,Or=37490,Vl=37491,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Jl=37813,$l=37814,Kl=37815,Ql=37816,jl=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,oc=36494,rc=36495,ac=36283,lc=36284,Gr=36285,cc=36286;var sr=2300,Qa=2301,Oa=2302,td=2303,ed=2400,nd=2401,id=2402;var Uf=3200;var wo=0,Ff=1,Gi="",en="srgb",or="srgb-linear",rr="linear",be="srgb";var Ga=7680;var kf=519,Of=512,Gf=513,Vf=514,vd=515,Wf=516,Xf=517,Sd=518,bd=519,qf=35044,Vr=35048;var wd="300 es",$n=2e3,ro=2001;function yp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function Ep(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yf(){let s=ar("canvas");return s.style.display="block",s}var Cu={},ao=null;function Td(...s){let t="THREE."+s.shift();ao?ao("log",t,...s):console.log(t,...s)}function Zf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=Zf(s);let t="THREE."+s.shift();if(ao)ao("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function te(...s){s=Zf(s);let t="THREE."+s.shift();if(ao)ao("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mi(...s){let t=s.join(" ");t in Cu||(Cu[t]=!0,$t(...s))}function Jf(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}var $f={[Va]:Va,[Xa]:Za,[qa]:qa,[oo]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:oo},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,io=Math.PI/180,lo=180/Math.PI;function To(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function fe(s,t,e){return Math.max(t,Math.min(e,s))}function Rd(s,t){return(s%t+t)%t}function vp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Sp(s,t,e){return s!==t?(e-s)/(t-s):0}function er(s,t,e){return(1-e)*s+e*t}function bp(s,t,e,n){return er(s,t,1-Math.exp(-e*n))}function wp(s,t=1){return t-Math.abs(Rd(s,t*2)-t)}function Tp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ap(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Cp(s,t){return s+Math.random()*(t-s)}function Pp(s){return s*(.5-Math.random())}function Ip(s){s!==void 0&&(Pu=s);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(s){return s*io}function zp(s){return s*lo}function Dp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Np(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Wr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Bp(s,t,e,n,i){let o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),f=o((t-n)/2),x=r((t-n)/2),y=o((n-t)/2),_=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*f,l*x,a*c);break;case"YZY":s.set(l*x,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*x,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*y,a*c);break;case"YXY":s.set(l*y,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*y,a*h,a*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ad(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ad(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ad(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var gn={DEG2RAD:io,RAD2DEG:lo,generateUUID:To,clamp:fe,euclideanModulo:Rd,mapLinear:vp,inverseLerp:Sp,lerp:er,damp:bp,pingpong:wp,smoothstep:Tp,smootherstep:Rp,randInt:Ap,randFloat:Cp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:zp,isPowerOfTwo:Dp,ceilPowerOfTwo:Np,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:Bp,normalize:Qf,denormalize:Kf},Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],x=o[r+0],y=o[r+1],_=o[r+2],w=o[r+3];if(f!==w||l!==x||c!==y||h!==_){let S=l*x+c*y+h*_+f*w;S<0&&(x=-x,y=-y,_=-_,w=-w,S=-S);let b=1-a;if(S<.9995){let I=Math.acos(S),N=Math.sin(I);b=Math.sin(b*I)/N,a=Math.sin(a*I)/N,l=l*b+x*a,c=c*b+y*a,h=h*b+_*a,f=f*b+w*a}else{l=l*b+x*a,c=c*b+y*a,h=h*b+_*a,f=f*b+w*a;let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,o,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=o[r],x=o[r+1],y=o[r+2],_=o[r+3];return t[e]=a*_+h*f+l*y-c*x,t[e+1]=l*_+h*x+c*f-a*y,t[e+2]=c*_+h*y+a*x-l*f,t[e+3]=h*_-a*f-l*x-c*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(o/2),x=l(n/2),y=l(i/2),_=l(o/2);switch(r){case"XYZ":this._x=x*h*f+c*y*_,this._y=c*y*f-x*h*_,this._z=c*h*_+x*y*f,this._w=c*h*f-x*y*_;break;case"YXZ":this._x=x*h*f+c*y*_,this._y=c*y*f-x*h*_,this._z=c*h*_-x*y*f,this._w=c*h*f+x*y*_;break;case"ZXY":this._x=x*h*f-c*y*_,this._y=c*y*f+x*h*_,this._z=c*h*_+x*y*f,this._w=c*h*f-x*y*_;break;case"ZYX":this._x=x*h*f-c*y*_,this._y=c*y*f+x*h*_,this._z=c*h*_-x*y*f,this._w=c*h*f+x*y*_;break;case"YZX":this._x=x*h*f+c*y*_,this._y=c*y*f+x*h*_,this._z=c*h*_-x*y*f,this._w=c*h*f-x*y*_;break;case"XZY":this._x=x*h*f-c*y*_,this._y=c*y*f-x*h*_,this._z=c*h*_+x*y*f,this._w=c*h*f+x*y*_;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],x=n+a+f;if(x>0){let y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(h-l)*y,this._y=(o-c)*y,this._z=(r-i)*y}else if(n>a&&n>f){let y=2*Math.sqrt(1+n-a-f);this._w=(h-l)/y,this._x=.25*y,this._y=(i+r)/y,this._z=(o+c)/y}else if(a>f){let y=2*Math.sqrt(1+a-n-f);this._w=(o-c)/y,this._x=(i+r)/y,this._y=.25*y,this._z=(l+h)/y}else{let y=2*Math.sqrt(1+f-n-a);this._w=(r-i)/y,this._x=(o+c)/y,this._y=(l+h)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),f=2*(o*n-r*e);return this.x=e+l*c+r*f-a*h,this.y=n+l*h+a*c-o*f,this.z=i+l*f+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new z,Iu=new ln,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],x=n[2],y=n[5],_=n[8],w=i[0],S=i[3],b=i[6],I=i[1],N=i[4],D=i[7],F=i[2],L=i[5],R=i[8];return o[0]=r*w+a*I+l*F,o[3]=r*S+a*N+l*L,o[6]=r*b+a*D+l*R,o[1]=c*w+h*I+f*F,o[4]=c*S+h*N+f*L,o[7]=c*b+h*D+f*R,o[2]=x*w+y*I+_*F,o[5]=x*S+y*N+_*L,o[8]=x*b+y*D+_*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,x=a*l-h*o,y=c*o-r*l,_=e*f+n*x+i*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=f*w,t[1]=(i*c-h*n)*w,t[2]=(a*n-i*r)*w,t[3]=x*w,t[4]=(h*e-i*l)*w,t[5]=(i*o-a*e)*w,t[6]=y*w,t[7]=(n*l-c*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new ae,Lu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let s={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===be&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(i.r=so(i.r),i.g=so(i.g),i.b=so(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?rr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[or]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:Lu,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Lu,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),s}var xe=Hp();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function so(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=ar("canvas")),Vs.width=t.width,Vs.height=t.height;let i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Bi(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=To(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Ch(i[r].image)):o.push(Ch(i[r]))}else o=Ch(i);n.url=o}return e||(t.images[this.uuid]=n),n}};function Ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Fp=0,Ph=new z,zn=class s extends _i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,o=Ln,r=Is,a=hi,l=Un,c=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=To(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=pd;zn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o,l=t.elements,c=l[0],h=l[4],f=l[8],x=l[1],y=l[5],_=l[9],w=l[2],S=l[6],b=l[10];if(Math.abs(h-x)<.01&&Math.abs(f-w)<.01&&Math.abs(_-S)<.01){if(Math.abs(h+x)<.1&&Math.abs(f+w)<.1&&Math.abs(_+S)<.1&&Math.abs(c+y+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,D=(y+1)/2,F=(b+1)/2,L=(h+x)/4,R=(f+w)/4,M=(_+S)/4;return N>D&&N>F?N<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(N),i=L/n,o=R/n):D>F?D<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(D),n=L/i,o=M/i):F<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(F),n=R/o,i=M/o),this.set(n,i,o,e),this}let I=Math.sqrt((S-_)*(S-_)+(f-w)*(f-w)+(x-h)*(x-h));return Math.abs(I)<.001&&(I=1),this.x=(S-_)/I,this.y=(f-w)/I,this.z=(x-h)/I,this.w=Math.acos((c+y+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let i=n.count;for(let o=0;o<i;o++)this.textures[o]=new zn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,r=this.textures.length;o<r;o++){let a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new co(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,o,r,a,l,c,h,f,x,y,_,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,f,x,y,_,w,S)}set(t,e,n,i,o,r,a,l,c,h,f,x,y,_,w,S){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=o,b[5]=r,b[9]=a,b[13]=l,b[2]=c,b[6]=h,b[10]=f,b[14]=x,b[3]=y,b[7]=_,b[11]=w,b[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),o=1/Ws.setFromMatrixColumn(t,1).length(),r=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){let x=r*h,y=r*f,_=a*h,w=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=y+_*c,e[5]=x-w*c,e[9]=-a*l,e[2]=w-x*c,e[6]=_+y*c,e[10]=r*l}else if(t.order==="YXZ"){let x=l*h,y=l*f,_=c*h,w=c*f;e[0]=x+w*a,e[4]=_*a-y,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=y*a-_,e[6]=w+x*a,e[10]=r*l}else if(t.order==="ZXY"){let x=l*h,y=l*f,_=c*h,w=c*f;e[0]=x-w*a,e[4]=-r*f,e[8]=_+y*a,e[1]=y+_*a,e[5]=r*h,e[9]=w-x*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let x=r*h,y=r*f,_=a*h,w=a*f;e[0]=l*h,e[4]=_*c-y,e[8]=x*c+w,e[1]=l*f,e[5]=w*c+x,e[9]=y*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let x=r*l,y=r*c,_=a*l,w=a*c;e[0]=l*h,e[4]=w-x*f,e[8]=_*f+y,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=y*f+_,e[10]=x-w*f}else if(t.order==="XZY"){let x=r*l,y=r*c,_=a*l,w=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=x*f+w,e[5]=r*h,e[9]=y*f-_,e[2]=_*f-y,e[6]=a*h,e[10]=w*f+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Op)}lookAt(t,e,n){let i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ki.crossVectors(n,kn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ki.crossVectors(n,kn)),Ki.normalize(),la.crossVectors(kn,Ki),i[0]=Ki.x,i[4]=la.x,i[8]=kn.x,i[1]=Ki.y,i[5]=la.y,i[9]=kn.y,i[2]=Ki.z,i[6]=la.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],x=n[9],y=n[13],_=n[2],w=n[6],S=n[10],b=n[14],I=n[3],N=n[7],D=n[11],F=n[15],L=i[0],R=i[4],M=i[8],H=i[12],k=i[1],V=i[5],j=i[9],tt=i[13],W=i[2],X=i[6],$=i[10],O=i[14],it=i[3],st=i[7],ot=i[11],K=i[15];return o[0]=r*L+a*k+l*W+c*it,o[4]=r*R+a*V+l*X+c*st,o[8]=r*M+a*j+l*$+c*ot,o[12]=r*H+a*tt+l*O+c*K,o[1]=h*L+f*k+x*W+y*it,o[5]=h*R+f*V+x*X+y*st,o[9]=h*M+f*j+x*$+y*ot,o[13]=h*H+f*tt+x*O+y*K,o[2]=_*L+w*k+S*W+b*it,o[6]=_*R+w*V+S*X+b*st,o[10]=_*M+w*j+S*$+b*ot,o[14]=_*H+w*tt+S*O+b*K,o[3]=I*L+N*k+D*W+F*it,o[7]=I*R+N*V+D*X+F*st,o[11]=I*M+N*j+D*$+F*ot,o[15]=I*H+N*tt+D*O+F*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],x=t[10],y=t[14],_=t[3],w=t[7],S=t[11],b=t[15],I=l*y-c*x,N=a*y-c*f,D=a*x-l*f,F=r*y-c*h,L=r*x-l*h,R=r*f-a*h;return e*(w*I-S*N+b*D)-n*(_*I-S*F+b*L)+i*(_*N-w*F+b*R)-o*(_*D-w*L+S*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-n*(o*h-a*l)+i*(o*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],x=t[10],y=t[11],_=t[12],w=t[13],S=t[14],b=t[15],I=e*a-n*r,N=e*l-i*r,D=e*c-o*r,F=n*l-i*a,L=n*c-o*a,R=i*c-o*l,M=h*w-f*_,H=h*S-x*_,k=h*b-y*_,V=f*S-x*w,j=f*b-y*w,tt=x*b-y*S,W=I*tt-N*j+D*V+F*k-L*H+R*M;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/W;return t[0]=(a*tt-l*j+c*V)*X,t[1]=(i*j-n*tt-o*V)*X,t[2]=(w*R-S*L+b*F)*X,t[3]=(x*L-f*R-y*F)*X,t[4]=(l*k-r*tt-c*H)*X,t[5]=(e*tt-i*k+o*H)*X,t[6]=(S*D-_*R-b*N)*X,t[7]=(h*R-x*D+y*N)*X,t[8]=(r*j-a*k+c*M)*X,t[9]=(n*k-e*j-o*M)*X,t[10]=(_*L-w*D+b*I)*X,t[11]=(f*D-h*L-y*I)*X,t[12]=(a*H-r*V-l*M)*X,t[13]=(e*V-n*H+i*M)*X,t[14]=(w*N-_*F-S*I)*X,t[15]=(h*F-f*N+x*I)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,f=a+a,x=o*c,y=o*h,_=o*f,w=r*h,S=r*f,b=a*f,I=l*c,N=l*h,D=l*f,F=n.x,L=n.y,R=n.z;return i[0]=(1-(w+b))*F,i[1]=(y+D)*F,i[2]=(_-N)*F,i[3]=0,i[4]=(y-D)*L,i[5]=(1-(x+b))*L,i[6]=(S+I)*L,i[7]=0,i[8]=(_+N)*R,i[9]=(S-I)*R,i[10]=(1-(x+w))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),l=Ws.set(i[8],i[9],i[10]).length();o<0&&(r=-r),si.copy(this);let c=1/r,h=1/a,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,i,o,r,a=$n,l=!1){let c=this.elements,h=2*o/(e-t),f=2*o/(n-i),x=(e+t)/(e-t),y=(n+i)/(n-i),_,w;if(l)_=o/(r-o),w=r*o/(r-o);else if(a===$n)_=-(r+o)/(r-o),w=-2*r*o/(r-o);else if(a===ro)_=-r/(r-o),w=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=x,c[12]=0,c[1]=0,c[5]=f,c[9]=y,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=$n,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),x=-(e+t)/(e-t),y=-(n+i)/(n-i),_,w;if(l)_=1/(r-o),w=r/(r-o);else if(a===$n)_=-2/(r-o),w=-(r+o)/(r-o);else if(a===ro)_=-1/(r-o),w=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=x,c[1]=0,c[5]=f,c[9]=0,c[13]=y,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new z,si=new ye,kp=new z(0,0,0),Op=new z(1,1,1),Ki=new z,la=new z,kn=new z,Du=new ye,Nu=new ln,Dn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],x=i[6],y=i[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,y),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(x,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,y),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-f,y),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,y));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(x,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,y),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Bu=new z,Xs=new ln,Ii=new ye,ca=new z,Zo=new z,Vp=new z,Wp=new ln,Hu=new z(1,0,0),Uu=new z(0,1,0),Fu=new z(0,0,1),ku={type:"added"},Xp={type:"removed"},qs={type:"childadded",child:null},Ih={type:"childremoved",child:null},Lh=!0,zh=!0,pn=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Dn,n=new ln,i=new z(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ye},normalMatrix:{value:new ae}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Lh,this.matrixWorldAutoUpdate=zh,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Zo,ca,this.up):Ii.lookAt(ca,Zo,this.up),this.quaternion.setFromRotationMatrix(Ii),i&&(Ii.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),qs.child=t,this.dispatchEvent(qs),qs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*i,o[13]+=n-o[1]*e-o[5]*n-o[9]*i,o[14]+=i-o[2]*e-o[6]*n-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),x=r(t.skeletons),y=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),x.length>0&&(n.skeletons=x),y.length>0&&(n.animations=y),_.length>0&&(n.nodes=_)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh=t}};pn.DEFAULT_UP=new z(0,1,0);var Wt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let w of t.hand.values()){let S=e.getJointPose(w,n),b=this._getHandJoint(c,w);S!==null&&(b.matrix.fromArray(S.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=S.radius),b.visible=S!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],x=h.position.distanceTo(f.position),y=.02,_=.005;c.inputState.pinching&&x>y+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&x<=y-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Dh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Rd(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Dh(r,o,t+1/3),this.g=Dh(r,o,t),this.b=Dh(r,o,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=en){function n(o){o!==void 0&&parseFloat(o)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return xe.workingToColorSpace(wn.copy(this),t),Math.round(fe(wn.r*255,0,255))*65536+Math.round(fe(wn.g*255,0,255))*256+Math.round(fe(wn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,o=wn.b,r=Math.max(n,i,o),a=Math.min(n,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case n:l=(i-o)/f+(i<o?6:0);break;case i:l=(o-n)/f+2;break;case o:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=en){xe.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,i=wn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Es),oi.s===0&&(oi.h=Es.h),Es.s===0&&(Es.h=oi.h);let n=er(oi.h,Es.h,e),i=er(oi.s,Es.s,e),o=er(oi.l,Es.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new pt;pt.NAMES=jf;var hr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new z,Li=new z,Nh=new z,zi=new z,Ys=new z,Zs=new z,Ou=new z,Bh=new z,Hh=new z,Uh=new z,Fh=new Ne,kh=new Ne,Oh=new Ne,uo=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){ri.subVectors(i,e),Li.subVectors(n,e),Nh.subVectors(t,e);let r=ri.dot(ri),a=ri.dot(Li),l=ri.dot(Nh),c=Li.dot(Li),h=Li.dot(Nh),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;let x=1/f,y=(c*l-a*h)*x,_=(r*h-a*l)*x;return o.set(1-y-_,_,y)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zi.x),l.addScaledVector(r,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Fh.setScalar(0),kh.setScalar(0),Oh.setScalar(0),Fh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fh,o.x),r.addScaledVector(kh,o.y),r.addScaledVector(Oh,o.z),r}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),Li.subVectors(t,e),ri.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,o=this.c,r,a;Ys.subVectors(i,n),Zs.subVectors(o,n),Bh.subVectors(t,n);let l=Ys.dot(Bh),c=Zs.dot(Bh);if(l<=0&&c<=0)return e.copy(n);Hh.subVectors(t,i);let h=Ys.dot(Hh),f=Zs.dot(Hh);if(h>=0&&f<=h)return e.copy(i);let x=l*f-h*c;if(x<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Ys,r);Uh.subVectors(t,o);let y=Ys.dot(Uh),_=Zs.dot(Uh);if(_>=0&&y<=_)return e.copy(o);let w=y*c-l*_;if(w<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Zs,a);let S=h*_-y*f;if(S<=0&&f-h>=0&&y-_>=0)return Ou.subVectors(o,i),a=(f-h)/(f-h+(y-_)),e.copy(i).addScaledVector(Ou,a);let b=1/(S+w+x);return r=w*b,a=x*b,e.copy(n).addScaledVector(Ys,r).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ai):ai.fromBufferAttribute(o,r),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Jo),da.subVectors(this.max,Jo),Js.subVectors(t.a,Jo),$s.subVectors(t.b,Jo),Ks.subVectors(t.c,Jo),!Gh(Yp,Js,$s,Ks,da)))return!1;Qi.subVectors($s,Js),ji.subVectors(Ks,$s),vs.subVectors(Js,Ks);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return Gh(e,Js,$s,Ks,da)?(ua.crossVectors(Qi,ji),e=[ua.x,ua.y,ua.z],Gh(e,Js,$s,Ks,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new z,new z,new z,new z,new z,new z,new z,new z],ai=new z,ha=new Ei,Js=new z,$s=new z,Ks=new z,Qi=new z,ji=new z,vs=new z,Jo=new z,da=new z,ua=new z,Ss=new z,Yp=[1,0,0,0,1,0,0,0,1];function Gh(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Ss.fromArray(s,o);let a=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new z,fa=new Rt,Zp=0,qe=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Ad(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.array)}};var fo=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new Ei,$o=new z,Vh=new z,vi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($o,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(Vh)),this.expandByPoint($o.copy(t.center).sub(Vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$p=0,Zn=new ye,Wh=new pn,Qs=new z,On=new Ei,Ko=new Ei,gi=new z,pa=new z,ma=new z,ve=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ae().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,o=t.length;i<o;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let o=e[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,On.min),ma.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(pa.addVectors(On.min,Ko.min),ma.addVectors(On.max,Ko.max),On.expandByPoint(pa),On.expandByPoint(ma)):(On.expandByPoint(Ko.min),On.expandByPoint(Ko.max))}On.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)gi.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(gi));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gi.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),gi.add(Qs)),i=Math.max(i,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new z,l[H]=new z;let h=new z,f=new z,x=new z,y=new Rt,_=new Rt,w=new Rt,S=new z,b=new z;function I(H,k,V){c[H]=c[k]=c[V]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,k),x.fromBufferAttribute(n,V),y.fromBufferAttribute(o,H),_.fromBufferAttribute(o,k),w.fromBufferAttribute(o,V),f.sub(h),x.sub(h),_.sub(y),w.sub(y);let j=1/(_.x*w.y-w.x*_.y);isFinite(j)&&(S.copy(f).multiplyScalar(w.y).addScaledVector(x,-_.y).multiplyScalar(j),b.copy(x).multiplyScalar(_.x).addScaledVector(f,-w.x).multiplyScalar(j),a[H].add(S),a[k].add(S),a[V].add(S),l[H].add(b),l[k].add(b),l[V].add(b))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let H=0,k=N.length;H<k;++H){let V=N[H],j=V.start,tt=V.count;for(let W=j,X=Math.min(t.count,j+tt);W<X;W+=3)I(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let D=new z,F=new z,L=new z,R=new z;function M(H){L.fromBufferAttribute(i,H),R.copy(L);let k=a[H];D.copy(k),D.sub(L.multiplyScalar(L.dot(k))).normalize(),D.lengthSq()===0&&(Math.abs(R.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(R,D).normalize()),F.crossVectors(R,k);let j=F.dot(l[H])<0?-1:1;r.setXYZW(H,D.x,D.y,D.z,j)}for(let H=0,k=n.count;H<k;++H)c[H]&&M(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,y=n.count;x<y;x++)n.setXYZ(x,0,0,0);let i=new z,o=new z,r=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let x=0,y=t.count;x<y;x+=3){let _=t.getX(x+0),w=t.getX(x+1),S=t.getX(x+2);i.fromBufferAttribute(e,_),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,S),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,S),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let x=0,y=e.count;x<y;x+=3)i.fromBufferAttribute(e,x+0),o.fromBufferAttribute(e,x+1),r.fromBufferAttribute(e,x+2),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),n.setXYZ(x+0,h.x,h.y,h.z),n.setXYZ(x+1,h.x,h.y,h.z),n.setXYZ(x+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,x=new c.constructor(l.length*h),y=0,_=0;for(let w=0,S=l.length;w<S;w++){a.isInterleavedBufferAttribute?y=l[w]*a.data.stride+a.offset:y=l[w]*h;for(let b=0;b<h;b++)x[_++]=c[y++]}return new qe(x,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){let x=c[h],y=t(x,n);l.push(y)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,x=c.length;f<x;f++){let y=c[f];h.push(y.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],f=o[c];for(let x=0,y=f.length;x<y;x++)h.push(f[x].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new z,Kp=new z,Qp=new ae,li=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Xh.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Xh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),i=this.coplanarPoint(Xh).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,Kn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=To(),this.name="",this.type="Material",this.blending=bi,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=fd,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new z,qh=new z,ga=new z,xa=new z,mo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qh.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(qh);let o=t.distanceTo(e)*.5,r=-this.direction.dot(ga),a=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-r*r),f,x,y,_;if(h>0)if(f=r*l-a,x=r*a-l,_=o*h,f>=0)if(x>=-_)if(x<=_){let w=1/h;f*=w,x*=w,y=f*(f+r*x+2*a)+x*(r*f+x+2*l)+c}else x=o,f=Math.max(0,-(r*x+a)),y=-f*f+x*(x+2*l)+c;else x=-o,f=Math.max(0,-(r*x+a)),y=-f*f+x*(x+2*l)+c;else x<=-_?(f=Math.max(0,-(-r*o+a)),x=f>0?-o:Math.min(Math.max(-o,-l),o),y=-f*f+x*(x+2*l)+c):x<=_?(f=0,x=Math.min(Math.max(-o,-l),o),y=x*(x+2*l)+c):(f=Math.max(0,-(r*o+a)),x=f>0?o:Math.min(Math.max(-o,-l),o),y=-f*f+x*(x+2*l)+c);else x=r>0?-o:o,f=Math.max(0,-(r*x+a)),y=-f*f+x*(x+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(qh).addScaledVector(ga,x),y}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,o=t.radius*t.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,x=this.origin;return c>=0?(n=(t.min.x-x.x)*c,i=(t.max.x-x.x)*c):(n=(t.max.x-x.x)*c,i=(t.min.x-x.x)*c),h>=0?(o=(t.min.y-x.y)*h,r=(t.max.y-x.y)*h):(o=(t.max.y-x.y)*h,r=(t.min.y-x.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),f>=0?(a=(t.min.z-x.z)*f,l=(t.max.z-x.z)*f):(a=(t.max.z-x.z)*f,l=(t.min.z-x.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,x=t.y-r.y,y=t.z-r.z,_=e.x-r.x,w=e.y-r.y,S=e.z-r.z,b=n.x-r.x,I=n.y-r.y,N=n.z-r.z,D=Math.abs(l),F=Math.abs(c),L=Math.abs(h),R,M,H,k,V,j,tt,W,X,$,O,it;if(D>=F&&D>=L?(H=l,j=f,X=_,it=b,l>=0?(R=c,M=h,k=x,V=y,tt=w,W=S,$=I,O=N):(R=h,M=c,k=y,V=x,tt=S,W=w,$=N,O=I)):F>=L?(H=c,j=x,X=w,it=I,c>=0?(R=h,M=l,k=y,V=f,tt=S,W=_,$=N,O=b):(R=l,M=h,k=f,V=y,tt=_,W=S,$=b,O=N)):(H=h,j=y,X=S,it=N,h>=0?(R=l,M=c,k=f,V=x,tt=_,W=w,$=b,O=I):(R=c,M=l,k=x,V=f,tt=w,W=_,$=I,O=b)),H===0)return null;let st=R/H,ot=M/H,K=1/H,Ft=k-st*j,ce=V-ot*j,dt=tt-st*X,Tt=W-ot*X,kt=$-st*it,Mt=O-ot*it,xt=kt*Tt-Mt*dt,oe=Ft*Mt-ce*kt,Xe=dt*ce-Tt*Ft;if(i){if(xt<0||oe<0||Xe<0)return null}else if((xt<0||oe<0||Xe<0)&&(xt>0||oe>0||Xe>0))return null;let Zt=xt+oe+Xe;if(Zt===0)return null;let _e=K*(xt*j+oe*X+Xe*it);return(Zt>0?_e<0:_e>0)?null:this.at(_e/Zt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ar,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new ye,bs=new mo,Ma=new vi,Vu=new z,ya=new z,_a=new z,Ea=new z,Wu=new z,Xu=new z,qu=new z,va=new Rt,Sa=new Rt,ba=new Rt,Yh=new Ne,wa=new Ne,Yu=new z,Ta=new z,G=class extends pn{constructor(t=new ve,e=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,o=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(o,e);let l=this.morphTargetInfluences;if(r&&l){wa.setScalar(0);for(let c=0,h=r.length;c<h;c++){let f=l[c];f!==0&&(Yh.fromBufferAttribute(r[c],e),a?wa.addScaledVector(Yh,f):wa.addScaledVector(Yh.sub(n),f))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(o),bs.copy(t.ray).recast(t.near),!(Ma.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ma,Vu)===null||bs.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Gu.copy(o).invert(),bs.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,x=o.groups,y=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,w=x.length;_<w;_++){let S=x[_],b=r[S.materialIndex],I=Math.max(S.start,y.start),N=Math.min(a.count,Math.min(S.start+S.count,y.start+y.count));for(let D=I,F=N;D<F;D+=3){let L=a.getX(D),R=a.getX(D+1),M=a.getX(D+2);i=Ra(this,b,t,n,c,h,f,L,R,M),i&&(i.faceIndex=Math.floor(D/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let _=Math.max(0,y.start),w=Math.min(a.count,y.start+y.count);for(let S=_,b=w;S<b;S+=3){let I=a.getX(S),N=a.getX(S+1),D=a.getX(S+2);i=Ra(this,r,t,n,c,h,f,I,N,D),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,w=x.length;_<w;_++){let S=x[_],b=r[S.materialIndex],I=Math.max(S.start,y.start),N=Math.min(l.count,Math.min(S.start+S.count,y.start+y.count));for(let D=I,F=N;D<F;D+=3){let L=D,R=D+1,M=D+2;i=Ra(this,b,t,n,c,h,f,L,R,M),i&&(i.faceIndex=Math.floor(D/3),i.face.materialIndex=S.materialIndex,e.push(i))}}else{let _=Math.max(0,y.start),w=Math.min(l.count,y.start+y.count);for(let S=_,b=w;S<b;S+=3){let I=S,N=S+1,D=S+2;i=Ra(this,r,t,n,c,h,f,I,N,D),i&&(i.faceIndex=Math.floor(S/3),e.push(i))}}}};function tm(s,t,e,n,i,o,r,a){let l;if(t.side===Ke?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===ls,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:s}}function Ra(s,t,e,n,i,o,r,a,l,c){s.getVertexAttribute("position",a,ya),s.getVertexAttribute("position",l,_a),s.getVertexAttribute("position",c,Ea);let h=tm(s,t,e,n,ya,_a,Ea,Yu);if(h){let f=new z;uo.getBarycoord(Yu,ya,_a,Ea,f),i&&(s.getVertexAttribute("uv",a,va),s.getVertexAttribute("uv",l,Sa),s.getVertexAttribute("uv",c,ba),h.uv=new Rt().addScaledVector(va,f.x).addScaledVector(Sa,f.y).addScaledVector(ba,f.z)),o&&(s.getVertexAttribute("uv1",a,va),s.getVertexAttribute("uv1",l,Sa),s.getVertexAttribute("uv1",c,ba),h.uv1=new Rt().addScaledVector(va,f.x).addScaledVector(Sa,f.y).addScaledVector(ba,f.z)),r&&(s.getVertexAttribute("normal",a,Wu),s.getVertexAttribute("normal",l,Xu),s.getVertexAttribute("normal",c,qu),h.normal=new z().addScaledVector(Wu,f.x).addScaledVector(Xu,f.y).addScaledVector(qu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let x={a,b:l,c,normal:new z,materialIndex:0};uo.getNormal(ya,_a,Ea,x.normal),h.face=x,h.barycoord=f}return h}var dr=class extends zn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=Ye,h=Ye,f,x){super(null,r,a,l,c,h,i,o,f,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var go=class extends qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new ye,Zu=new ye,Aa=[],Ju=new Ei,em=new ye,Qo=new G,jo=new vi,Qn=class extends G{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Ju.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),jo.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),t.ray.intersectsSphere(jo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,js),Zu.multiplyMatrices(n,js),Qo.matrixWorld=Zu,Qo.raycast(t,Aa);for(let r=0,a=Aa.length;r<a;r++){let l=Aa[r];l.instanceId=o,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(i*this.count),i,this.count,Pl,Nn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new vi,nm=new Rt(.5,.5),Ca=new z,es=class{constructor(t=new li,e=new li,n=new li,i=new li,o=new li,r=new li){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],x=o[6],y=o[7],_=o[8],w=o[9],S=o[10],b=o[11],I=o[12],N=o[13],D=o[14],F=o[15];if(i[0].setComponents(c-r,y-h,b-_,F-I).normalize(),i[1].setComponents(c+r,y+h,b+_,F+I).normalize(),i[2].setComponents(c+a,y+f,b+w,F+N).normalize(),i[3].setComponents(c-a,y-f,b-w,F-N).normalize(),n)i[4].setComponents(l,x,S,D).normalize(),i[5].setComponents(c-l,y-x,b-S,F-D).normalize();else if(i[4].setComponents(c-l,y-x,b-S,F-D).normalize(),e===$n)i[5].setComponents(c+l,y+x,b+S,F+D).normalize();else if(e===ro)i[5].setComponents(l,x,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=nm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ca.x=i.normal.x>0?t.max.x:t.min.x,Ca.y=i.normal.y>0?t.max.y:t.min.y,Ca.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new ye,nl=class s{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let o=e[i];$u.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix($u,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Gn=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},il=new z,sl=new z,Ku=new ye,tr=new mo,Pa=new vi,Zh=new z,Qu=new z,ns=class extends pn{constructor(t=new ve,e=new Gn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)il.fromBufferAttribute(e,i-1),sl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);t.setAttribute("lineDistance",new Kt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=o,t.ray.intersectsSphere(Pa)===!1)return;Ku.copy(i).invert(),tr.copy(t.ray).applyMatrix4(Ku);let a=o/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,x=n.attributes.position;if(h!==null){let y=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let w=y,S=_-1;w<S;w+=c){let b=h.getX(w),I=h.getX(w+1),N=Ia(this,t,tr,l,b,I,w);N&&e.push(N)}if(this.isLineLoop){let w=h.getX(_-1),S=h.getX(y),b=Ia(this,t,tr,l,w,S,_-1);b&&e.push(b)}}else{let y=Math.max(0,r.start),_=Math.min(x.count,r.start+r.count);for(let w=y,S=_-1;w<S;w+=c){let b=Ia(this,t,tr,l,w,w+1,w);b&&e.push(b)}if(this.isLineLoop){let w=Ia(this,t,tr,l,_-1,y,_-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Ia(s,t,e,n,i,o,r){let a=s.geometry.attributes.position;if(il.fromBufferAttribute(a,i),sl.fromBufferAttribute(a,o),e.distanceSqToSegment(il,sl,Zh,Qu)>n)return;Zh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zh);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}var ju=new z,tf=new z,is=class extends ns{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)ju.fromBufferAttribute(e,i),tf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ju.distanceTo(tf);t.setAttribute("lineDistance",new Kt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ol=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new ye,sd=new mo,La=new vi,za=new z,xo=class extends pn{constructor(t=new ve,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=o,t.ray.intersectsSphere(La)===!1)return;ef.copy(i).invert(),sd.copy(t.ray).applyMatrix4(ef);let a=o/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let x=Math.max(0,r.start),y=Math.min(c.count,r.start+r.count);for(let _=x,w=y;_<w;_++){let S=c.getX(_);za.fromBufferAttribute(f,S),nf(za,S,l,i,t,e,this)}}else{let x=Math.max(0,r.start),y=Math.min(f.count,r.start+r.count);for(let _=x,w=y;_<w;_++)za.fromBufferAttribute(f,_),nf(za,_,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function nf(s,t,e,n,i,o,r){let a=sd.distanceSqToPoint(s);if(a<e){let l=new z;sd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var ur=class extends zn{constructor(t=[],e=Oi,n,i,o,r,a,l,c,h){super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends zn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends zn{constructor(t,e,n=ci,i,o,r,a=Ye,l=Ye,c,h=yi,f=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:f};super(x,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fr=class extends Hi{constructor(t,e=ci,n=Oi,i,o,r=Ye,a=Ye,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pr=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mt=class s extends ve{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],f=[],x=0,y=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,i,r,2),_("x","z","y",1,-1,t,n,-e,i,r,3),_("x","y","z",1,-1,t,e,n,i,o,4),_("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function _(w,S,b,I,N,D,F,L,R,M,H){let k=D/R,V=F/M,j=D/2,tt=F/2,W=L/2,X=R+1,$=M+1,O=0,it=0,st=new z;for(let ot=0;ot<$;ot++){let K=ot*V-tt;for(let Ft=0;Ft<X;Ft++){let ce=Ft*k-j;st[w]=ce*I,st[S]=K*N,st[b]=W,c.push(st.x,st.y,st.z),st[w]=0,st[S]=0,st[b]=L>0?1:-1,h.push(st.x,st.y,st.z),f.push(Ft/R),f.push(1-ot/M),O+=1}}for(let ot=0;ot<M;ot++)for(let K=0;K<R;K++){let Ft=x+K+X*ot,ce=x+K+X*(ot+1),dt=x+(K+1)+X*(ot+1),Tt=x+(K+1)+X*ot;l.push(Ft,ce,Tt),l.push(ce,dt,Tt),it+=6}a.addGroup(y,it,H),y+=it,x+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ui=class s extends ve{constructor(t=1,e=1,n=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));let r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,x=e,y=2*f+x,_=n*2+o,w=i+1,S=new z,b=new z;for(let I=0;I<=_;I++){let N=0,D=0,F=0,L=0;if(I<=n){let H=I/n,k=H*Math.PI/2;D=-h-t*Math.cos(k),F=t*Math.sin(k),L=-t*Math.cos(k),N=H*f}else if(I<=n+o){let H=(I-n)/o;D=-h+H*e,F=t,L=0,N=f+H*x}else{let H=(I-n-o)/n,k=H*Math.PI/2;D=h+t*Math.sin(k),F=t*Math.cos(k),L=t*Math.sin(k),N=f+x+H*f}let R=Math.max(0,Math.min(1,N/y)),M=0;I===0?M=-.5/i:I===_&&(M=.5/i);for(let H=0;H<=i;H++){let k=H/i,V=k*Math.PI*2,j=Math.sin(V),tt=Math.cos(V);b.x=-F*tt,b.y=D,b.z=F*j,a.push(b.x,b.y,b.z),S.set(-F*tt,L,F*j),S.normalize(),l.push(S.x,S.y,S.z),c.push(k+M,R)}if(I>0){let H=(I-1)*w;for(let k=0;k<i;k++){let V=H+k,j=H+k+1,tt=I*w+k,W=I*w+k+1;r.push(V,j,tt),r.push(j,W,tt)}}}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Be=class s extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new z,h=new Rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,x=3;f<=e;f++,x+=3){let y=n+f/e*i;c.x=t*Math.cos(y),c.y=t*Math.sin(y),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[x]/t+1)/2,h.y=(r[x+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class s extends ve{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],f=[],x=[],y=[],_=0,w=[],S=n/2,b=0;I(),r===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function I(){let D=new z,F=new z,L=0,R=(e-t)/n;for(let M=0;M<=o;M++){let H=[],k=M/o,V=k*(e-t)+t;for(let j=0;j<=i;j++){let tt=j/i,W=tt*l+a,X=Math.sin(W),$=Math.cos(W);F.x=V*X,F.y=-k*n+S,F.z=V*$,f.push(F.x,F.y,F.z),D.set(X,R,$).normalize(),x.push(D.x,D.y,D.z),y.push(tt,1-k),H.push(_++)}w.push(H)}for(let M=0;M<i;M++)for(let H=0;H<o;H++){let k=w[H][M],V=w[H+1][M],j=w[H+1][M+1],tt=w[H][M+1];(t>0||H!==0)&&(h.push(k,V,tt),L+=3),(e>0||H!==o-1)&&(h.push(V,j,tt),L+=3)}c.addGroup(b,L,0),b+=L}function N(D){let F=_,L=new Rt,R=new z,M=0,H=D===!0?t:e,k=D===!0?1:-1;for(let j=1;j<=i;j++)f.push(0,S*k,0),x.push(0,k,0),y.push(.5,.5),_++;let V=_;for(let j=0;j<=i;j++){let W=j/i*l+a,X=Math.cos(W),$=Math.sin(W);R.x=H*$,R.y=S*k,R.z=H*X,f.push(R.x,R.y,R.z),x.push(0,k,0),L.x=X*.5+.5,L.y=$*.5*k+.5,y.push(L.x,L.y),_++}for(let j=0;j<i;j++){let tt=F+j,W=V+j;D===!0?h.push(W,W+1,tt):h.push(W+1,W,tt),M+=3}c.addGroup(b,M,D===!0?1:2),b+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qt=class s extends ee{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class s extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(o.slice(),3)),this.setAttribute("uv",new Kt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let N=new z,D=new z,F=new z;for(let L=0;L<e.length;L+=3)y(e[L+0],N),y(e[L+1],D),y(e[L+2],F),l(N,D,F,I)}function l(I,N,D,F){let L=F+1,R=[];for(let M=0;M<=L;M++){R[M]=[];let H=I.clone().lerp(D,M/L),k=N.clone().lerp(D,M/L),V=L-M;for(let j=0;j<=V;j++)j===0&&M===L?R[M][j]=H:R[M][j]=H.clone().lerp(k,j/V)}for(let M=0;M<L;M++)for(let H=0;H<2*(L-M)-1;H++){let k=Math.floor(H/2);H%2===0?(x(R[M][k+1]),x(R[M+1][k]),x(R[M][k])):(x(R[M][k+1]),x(R[M+1][k+1]),x(R[M+1][k]))}}function c(I){let N=new z;for(let D=0;D<o.length;D+=3)N.x=o[D+0],N.y=o[D+1],N.z=o[D+2],N.normalize().multiplyScalar(I),o[D+0]=N.x,o[D+1]=N.y,o[D+2]=N.z}function h(){let I=new z;for(let N=0;N<o.length;N+=3){I.x=o[N+0],I.y=o[N+1],I.z=o[N+2];let D=S(I)/2/Math.PI+.5,F=b(I)/Math.PI+.5;r.push(D,1-F)}_(),f()}function f(){for(let I=0;I<r.length;I+=6){let N=r[I+0],D=r[I+2],F=r[I+4],L=Math.max(N,D,F),R=Math.min(N,D,F);L>.9&&R<.1&&(N<.2&&(r[I+0]+=1),D<.2&&(r[I+2]+=1),F<.2&&(r[I+4]+=1))}}function x(I){o.push(I.x,I.y,I.z)}function y(I,N){let D=I*3;N.x=t[D+0],N.y=t[D+1],N.z=t[D+2]}function _(){let I=new z,N=new z,D=new z,F=new z,L=new Rt,R=new Rt,M=new Rt;for(let H=0,k=0;H<o.length;H+=9,k+=6){I.set(o[H+0],o[H+1],o[H+2]),N.set(o[H+3],o[H+4],o[H+5]),D.set(o[H+6],o[H+7],o[H+8]),L.set(r[k+0],r[k+1]),R.set(r[k+2],r[k+3]),M.set(r[k+4],r[k+5]),F.copy(I).add(N).add(D).divideScalar(3);let V=S(F);w(L,k+0,I,V),w(R,k+2,N,V),w(M,k+4,D,V)}}function w(I,N,D,F){F<0&&I.x===1&&(r[N]=I.x-1),D.x===0&&D.z===0&&(r[N]=F/2/Math.PI+.5)}function S(I){return Math.atan2(I.z,-I.x)}function b(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Da=new z,Na=new z,Jh=new z,Ba=new uo,Mo=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),o=Math.cos(io*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),x=new Map,y=[];for(let _=0;_<l;_+=3){r?(c[0]=r.getX(_),c[1]=r.getX(_+1),c[2]=r.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:w,b:S,c:b}=Ba;if(w.fromBufferAttribute(a,c[0]),S.fromBufferAttribute(a,c[1]),b.fromBufferAttribute(a,c[2]),Ba.getNormal(Jh),f[0]=`${Math.round(w.x*i)},${Math.round(w.y*i)},${Math.round(w.z*i)}`,f[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,f[2]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let I=0;I<3;I++){let N=(I+1)%3,D=f[I],F=f[N],L=Ba[h[I]],R=Ba[h[N]],M=`${D}_${F}`,H=`${F}_${D}`,k=x.get(H);k?(Jh.dot(k.normal)<=o&&(y.push(L.x,L.y,L.z),y.push(R.x,R.y,R.z)),x.set(H,null)):x.has(M)||x.set(M,{index0:c[I],index1:c[N],normal:Jh.clone()})}}for(let _ of x.values())if(_){let{index0:w,index1:S}=_;Da.fromBufferAttribute(a,w),Na.fromBufferAttribute(a,S),y.push(Da.x,Da.y,Da.z),y.push(Na.x,Na.y,Na.z)}this.setAttribute("position",new Kt(y,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,o=n.length,r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);let h=n[i],x=n[i+1]-h,y=(r-h)/x;return(i+y)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new Rt:new z);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],o=[],r=[],a=new z,l=new ye;for(let y=0;y<=t;y++){let _=y/t;i[y]=this.getTangentAt(_,new z)}o[0]=new z,r[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),x=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),x<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let y=1;y<=t;y++){if(o[y]=o[y-1].clone(),r[y]=r[y-1].clone(),a.crossVectors(i[y-1],i[y]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(fe(i[y-1].dot(i[y]),-1,1));o[y].applyMatrix4(l.makeRotationAxis(a,_))}r[y].crossVectors(i[y],o[y])}if(e===!0){let y=Math.acos(fe(o[0].dot(o[t]),-1,1));y/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(y=-y);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(i[_],y*_)),r[_].crossVectors(i[_],o[_])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends jn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),x=l-this.aX,y=c-this.aY;l=x*h-y*f+this.aX,c=x*f+y*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends gr{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let x=(r-o)/c-(a-o)/(c+h)+(a-r)/h,y=(a-r)/h-(l-r)/(h+f)+(l-a)/f;x*=h,y*=h,i(r,a,x,y)},calc:function(o){let r=o*o,a=r*o;return s+t*o+e*r+n*a}}}var sf=new z,of=new z,$h=new Cd,Kh=new Cd,Qh=new Cd,Fi=class extends jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(of.subVectors(i[0],i[1]).add(i[0]),c=of);let f=i[a%o],x=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(sf.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=sf),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),y),w=Math.pow(f.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(h),y);w<1e-4&&(w=1),_<1e-4&&(_=w),S<1e-4&&(S=w),$h.initNonuniformCatmullRom(c.x,f.x,x.x,h.x,_,w,S),Kh.initNonuniformCatmullRom(c.y,f.y,x.y,h.y,_,w,S),Qh.initNonuniformCatmullRom(c.z,f.z,x.z,h.z,_,w,S)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,f.x,x.x,h.x,this.tension),Kh.initCatmullRom(c.y,f.y,x.y,h.y,this.tension),Qh.initCatmullRom(c.z,f.z,x.z,h.z,this.tension));return n.set($h.calc(l),Kh.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rf(s,t,e,n,i){let o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function im(s,t){let e=1-s;return e*e*t}function sm(s,t){return 2*(1-s)*s*t}function om(s,t){return s*s*t}function nr(s,t,e,n){return im(s,t)+sm(s,e)+om(s,n)}function rm(s,t){let e=1-s;return e*e*e*t}function am(s,t){let e=1-s;return 3*e*e*s*t}function lm(s,t){return 3*(1-s)*s*s*t}function cm(s,t){return s*s*s*t}function ir(s,t,e,n,i){return rm(s,t)+am(s,e)+lm(s,n)+cm(s,i)}var al=class extends jn{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ir(t,i.x,o.x,r.x,a.x),ir(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends jn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ir(t,i.x,o.x,r.x,a.x),ir(t,i.y,o.y,r.y,a.y),ir(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends jn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends jn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends jn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(nr(t,i.x,o.x,r.x),nr(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends jn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(nr(t,i.x,o.x,r.x),nr(t,i.y,o.y,r.y),nr(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(rf(a,l.x,c.x,h.x,f.x),rf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},hm=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:Fi,CubicBezierCurve:al,CubicBezierCurve3:ll,EllipseCurve:gr,LineCurve:cl,LineCurve3:hl,QuadraticBezierCurve:dl,QuadraticBezierCurve3:xr,SplineCurve:ul});var mn=class s extends mr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Mr=class s extends ve{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=fe(i,0,Math.PI*2);let o=[],r=[],a=[],l=[],c=[],h=1/e,f=new z,x=new Rt,y=new z,_=new z,w=new z,S=0,b=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:S=t[I+1].x-t[I].x,b=t[I+1].y-t[I].y,y.x=b*1,y.y=-S,y.z=b*0,w.copy(y),y.normalize(),l.push(y.x,y.y,y.z);break;case t.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:S=t[I+1].x-t[I].x,b=t[I+1].y-t[I].y,y.x=b*1,y.y=-S,y.z=b*0,_.copy(y),y.x+=w.x,y.y+=w.y,y.z+=w.z,y.normalize(),l.push(y.x,y.y,y.z),w.copy(_)}for(let I=0;I<=e;I++){let N=n+I*h*i,D=Math.sin(N),F=Math.cos(N);for(let L=0;L<=t.length-1;L++){f.x=t[L].x*D,f.y=t[L].y,f.z=t[L].x*F,r.push(f.x,f.y,f.z),x.x=I/e,x.y=L/(t.length-1),a.push(x.x,x.y);let R=l[3*L+0]*D,M=l[3*L+1],H=l[3*L+0]*F;c.push(R,M,H)}}for(let I=0;I<e;I++)for(let N=0;N<t.length-1;N++){let D=N+I*t.length,F=D,L=D+t.length,R=D+t.length+1,M=D+1;o.push(F,L,M),o.push(R,M,L)}this.setIndex(o),this.setAttribute("position",new Kt(r,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class s extends mr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ae=class s extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,x=e/l,y=[],_=[],w=[],S=[];for(let b=0;b<h;b++){let I=b*x-r;for(let N=0;N<c;N++){let D=N*f-o;_.push(D,-I,0),w.push(0,0,1),S.push(N/a),S.push(1-b/l)}}for(let b=0;b<l;b++)for(let I=0;I<a;I++){let N=I+c*b,D=I+c*(b+1),F=I+1+c*(b+1),L=I+1+c*b;y.push(N,D,L),y.push(D,F,L)}this.setIndex(y),this.setAttribute("position",new Kt(_,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ue=class s extends ve{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],f=t,x=(e-t)/i,y=new z,_=new Rt;for(let w=0;w<=i;w++){for(let S=0;S<=n;S++){let b=o+S/n*r;y.x=f*Math.cos(b),y.y=f*Math.sin(b),l.push(y.x,y.y,y.z),c.push(0,0,1),_.x=(y.x/e+1)/2,_.y=(y.y/e+1)/2,h.push(_.x,_.y)}f+=x}for(let w=0;w<i;w++){let S=w*(n+1);for(let b=0;b<n;b++){let I=b+S,N=I,D=I+n+1,F=I+n+2,L=I+1;a.push(N,D,L),a.push(D,F,L)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ht=class s extends ve{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new z,x=new z,y=[],_=[],w=[],S=[];for(let b=0;b<=n;b++){let I=[],N=b/n,D=r+N*a,F=t*Math.cos(D),L=Math.sqrt(t*t-F*F),R=0;b===0&&r===0?R=.5/e:b===n&&l===Math.PI&&(R=-.5/e);for(let M=0;M<=e;M++){let H=M/e,k=i+H*o;f.x=-L*Math.cos(k),f.y=F,f.z=L*Math.sin(k),_.push(f.x,f.y,f.z),x.copy(f).normalize(),w.push(x.x,x.y,x.z),S.push(H+R,1-N),I.push(c++)}h.push(I)}for(let b=0;b<n;b++)for(let I=0;I<e;I++){let N=h[b][I+1],D=h[b][I],F=h[b+1][I],L=h[b+1][I+1];(b!==0||r>0)&&y.push(N,D,L),(b!==n-1||l<Math.PI)&&y.push(D,F,L)}this.setIndex(y),this.setAttribute("position",new Kt(_,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ne=class s extends ve{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],x=new z,y=new z,_=new z;for(let w=0;w<=n;w++){let S=r+w/n*a;for(let b=0;b<=i;b++){let I=b/i*o;y.x=(t+e*Math.cos(S))*Math.cos(I),y.y=(t+e*Math.cos(S))*Math.sin(I),y.z=e*Math.sin(S),c.push(y.x,y.y,y.z),x.x=t*Math.cos(I),x.y=t*Math.sin(I),_.subVectors(y,x).normalize(),h.push(_.x,_.y,_.z),f.push(b/i),f.push(w/n)}}for(let w=1;w<=n;w++)for(let S=1;S<=i;S++){let b=(i+1)*w+S-1,I=(i+1)*(w-1)+S-1,N=(i+1)*(w-1)+S,D=(i+1)*w+S;l.push(b,I,D),l.push(I,N,D)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ss=class s extends ve{constructor(t=new xr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new z,l=new z,c=new Rt,h=new z,f=[],x=[],y=[],_=[];w(),this.setIndex(_),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function w(){for(let N=0;N<e;N++)S(N);S(o===!1?e:0),I(),b()}function S(N){h=t.getPointAt(N/e,h);let D=r.normals[N],F=r.binormals[N];for(let L=0;L<=i;L++){let R=L/i*Math.PI*2,M=Math.sin(R),H=-Math.cos(R);l.x=H*D.x+M*F.x,l.y=H*D.y+M*F.y,l.z=H*D.z+M*F.z,l.normalize(),x.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function b(){for(let N=1;N<=e;N++)for(let D=1;D<=i;D++){let F=(i+1)*(N-1)+(D-1),L=(i+1)*N+(D-1),R=(i+1)*N+D,M=(i+1)*(N-1)+D;_.push(F,L,M),_.push(L,R,M)}}function I(){for(let N=0;N<=e;N++)for(let D=0;D<=i;D++)c.x=N/e,c.y=D/i,y.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new hm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(af(i))i.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(af(i[0])){let o=[];for(let r=0,a=i.length;r<a;r++)o[r]=i[r].clone();t[e][n]=o}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Rn(s){let t={};for(let e=0;e<s.length;e++){let n=zs(s[e]);for(let i in n)t[i]=n[i]}return t}function af(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Pd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Vi={clone:zs,merge:Rn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_o=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rs=class extends Kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ar,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yr=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ar,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(t,e,n){let i=this.parameterPositions,o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case nd:o=t,a=2*e-n;break;case id:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nd:r=t,l=2*n-e;break;case id:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,x=this._weightPrev,y=this._weightNext,_=(n-e)/(i-e),w=_*_,S=w*_,b=-x*S+2*x*w-x*_,I=(1+x)*S+(-1.5-2*x)*w+(-.5+x)*_+1,N=(-1-y)*S+(1.5+y)*w+.5*_,D=y*S-y*w;for(let F=0;F!==a;++F)o[F]=b*r[h+F]+I*r[c+F]+N*r[l+F]+D*r[f+F];return o}},gl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let x=0;x!==a;++x)o[x]=r[c+x]*f+r[l+x]*h;return o}},xl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ml=class extends os{interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(i-e),w=1-_;for(let S=0;S!==a;++S)o[S]=r[c+S]*w+r[l+S]*_;return o}let x=a*2,y=t-1;for(let _=0;_!==a;++_){let w=r[c+_],S=r[l+_],b=y*x+_*2,I=f[b],N=f[b+1],D=t*x+_*2,F=h[D],L=h[D+1],R=mm(n,e,I,F,i);o[_]=t0(R,w,N,L,S)}return o}};function t0(s,t,e,n,i){let o=1-s;return o*o*o*t+3*o*o*s*e+3*o*s*s*n+s*s*s*i}function pm(s,t,e,n,i){let o=1-s;return 3*o*o*(e-t)+6*o*s*(n-e)+3*s*s*(i-n)}function mm(s,t,e,n,i){let o=(s-t)/(i-t);for(let r=0;r<8;r++){let a=t0(o,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=pm(o,t,e,n,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ha(t.settings)&&(n.settings={inTangents:to(t.settings.inTangents,Array),outTangents:to(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case td:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ha(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ha(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,o=n.length;o===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){te("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&Ep(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,x=f-n,y=f+n;for(let _=0;_!==n;++_){let w=e[f+_];if(w!==e[x+_]||w!==e[y+_]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let f=a*n,x=r*n;for(let y=0;y!==n;++y)e[x+y]=e[f+y]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ha(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function lf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function cf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Qa;var rs=class extends Vn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=sr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="color";var _l=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};_l.prototype.ValueTypeName="number";var El=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(o,0,r,c-a,r,c,l);return o}},_r=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Vn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=sr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};vl.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,x=c.length;f<x;f+=2){let y=c[f],_=c[f+1];if(y.global&&(y.lastIndex=0),y.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Er=class extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new ye,hf=new z,df=new z,vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,r=i?i.z/o.x:1,a=i?i.w/o.y:1,l=i?i.x/o.x:0,c=i?i.y/o.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ua=new z,Fa=new ln,xi=new z,Sr=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,Fa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ua,Fa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,xi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new z,uf=new Rt,ff=new Rt,Tn=class extends Sr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var od=class extends vr{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Wn=class extends Eo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends Sr{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rd=class extends vr{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var eo=-90,no=1,vo=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tn(eo,no,t,e);i.layers=this.layers,this.add(i);let o=new Tn(eo,no,t,e);o.layers=this.layers,this.add(o);let r=new Tn(eo,no,t,e);r.layers=this.layers,this.add(r);let a=new Tn(eo,no,t,e);a.layers=this.layers,this.add(a);let l=new Tn(eo,no,t,e);l.layers=this.layers,this.add(l);let c=new Tn(eo,no,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,f=t.getRenderTarget(),x=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,i),S&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,x,y),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=gm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gm(){this._document.hidden===!1&&this.reset()}var Id="\\[\\]\\.:\\/",xm=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",Mm="[^"+Id.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Ld),_m=/(WCOD+)?/.source.replace("WCOD",Mm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),Sm=new RegExp("^"+ym+_m+Em+vm+"$"),bm=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],ad=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=n.nodeName.substring(i+1);bm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,o=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(i)||ka.includes(o)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(r[o]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=ad;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fE=new Float32Array(1);var Tr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,$t("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var ld=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=i,this}};function zd(s,t,e,n){let i=wm(n);switch(e){case _d:return s*t;case Pl:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case Ll:return s*t*2/i.components*i.byteLength;case Ed:return s*t*3/i.components*i.byteLength;case hi:return s*t*4/i.components*i.byteLength;case zl:return s*t*4/i.components*i.byteLength;case Hr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fr:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Hl:return Math.max(s,16)*Math.max(t,8)/4;case Dl:case Bl:return Math.max(s,8)*Math.max(t,8)/2;case Ul:case Fl:case Ol:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kl:case Or:case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sc:case oc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ac:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Gr:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(s){switch(s){case Un:case gd:return{byteLength:1,components:1};case bo:case xd:case _n:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case ci:case Rl:case Nn:return{byteLength:4,components:1};case Md:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function S0(){let s=null,t=!1,e=null,n=null;function i(o,r){n=s.requestAnimationFrame(i),e(o,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Lm(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,x=h.byteLength,y=s.createBuffer();s.bindBuffer(c,y),s.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:y,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:x}}function n(l,c,h){let f=c.array,x=c.updateRanges;if(s.bindBuffer(h,l),x.length===0)s.bufferSubData(h,0,f);else{x.sort(i);let y=0;for(let _=1;_<x.length;_++){let w=x[y],S=x[_];S.start<=w.start+w.count+1?w.count=Math.max(w.count,S.start+S.count-w.start):(++y,x[y]=S)}x.length=y+1;for(let _=0,w=x.length;_<w;_++){let S=x[_];s.bufferSubData(h,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:o,remove:r,update:a}}var zm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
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
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`uniform sampler2D dfgLUT;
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Nx=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,t1=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,o1=`#define TOON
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:zm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Bm,alphatest_fragment:Hm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:km,batching_pars_vertex:Om,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Km,color_fragment:Qm,color_pars_fragment:jm,color_pars_vertex:tg,color_vertex:eg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:og,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:dg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:bg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:Mg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:_g,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:vg,lights_pars_begin:Sg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:zg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:kg,map_particle_fragment:Og,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:$g,normal_fragment_maps:Kg,normal_pars_fragment:Qg,normal_pars_vertex:jg,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:ox,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:dx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:Mx,skinning_pars_vertex:yx,skinning_vertex:_x,skinnormal_vertex:Ex,specularmap_fragment:vx,specularmap_pars_fragment:Sx,tonemapping_fragment:bx,tonemapping_pars_fragment:wx,transmission_fragment:Tx,transmission_pars_fragment:Rx,uv_pars_fragment:Ax,uv_pars_vertex:Cx,uv_vertex:Px,worldpos_vertex:Ix,background_vert:Lx,background_frag:zx,backgroundCube_vert:Dx,backgroundCube_frag:Nx,cube_vert:Bx,cube_frag:Hx,depth_vert:Ux,depth_frag:Fx,distance_vert:kx,distance_frag:Ox,equirect_vert:Gx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:$x,meshmatcap_frag:Kx,meshnormal_vert:Qx,meshnormal_frag:jx,meshphong_vert:t1,meshphong_frag:e1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:r1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:d1},Yr=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ur(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mt(5,5,5),o=new Ve({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ki});o.uniforms.tEquirect.value=e;let r=new G(i,o),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=Ln),new vo(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vo(1,10,null),this._boxMesh=new G(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,o=this._cubeCamera;i.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fc(s,t,e){return new Yr(s,{minFilter:Is,generateMipmaps:t,type:_n,colorSpace:or,depthBuffer:e})}function Co(s,t,e){return new Ve({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Ke,blending:ki,depthTest:!1,depthWrite:!1})}function n0(s){return Co(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i0(s){return Co(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u1=256,s0=256,f1=512,Bd=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,o=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Wr(6/o),16),u1),a=Math.min(2*r,s0),l=2/a,c=2/r,h=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=fc(r,!1,!1),n.texture.minFilter=Ln);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p1());let x=this._blurMaterial.uniforms;return x.envMap.value=f.texture,x.falloff.value=-.5/(h*h),x.level.value=Math.log2(f.width/a),x.sourceSize.value=a,x.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Oi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(Wr(i),s0),f1);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fc(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p1(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ai={basic:{uniforms:Rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Rn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Rn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new pt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Rn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Rn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Rn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Rn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Rn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Rn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Rn([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Rn([Nt.lights,Nt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ai.physical={uniforms:Rn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var hc={r:0,b:0,g:0},m1=new ye,b0=new ae;b0.set(-1,0,0,0,1,0,0,0,1);function g1(s,t,e,n,i,o){let r=new pt(0),a=i===!0?0:1,l,c,h=null,f=0,x=null,y=new WeakMap,_=null;function w(F){let L=F.isScene===!0?F.background:null;if(L&&L.isTexture){let R=L.mapping;(R===Oi||R===cs||R===Nr||R===Br)&&F.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=S(F):L=t.get(L)}return L}function S(F){let L=F.background,R=y.get(F);R===void 0&&(R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},y.set(F,R));let M=F.backgroundBlurriness;if(R.texture!==L||R.version!==L.pmremVersion||R.blurriness!==M){let H=L.image;if(!(H&&(L.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;_===null&&(_=new Bd(s)),R.renderTarget=_.fromTexture(L,M,R.renderTarget),R.texture!==L&&(R.texture!==null&&R.texture.removeEventListener("dispose",R.onTextureDispose),L.addEventListener("dispose",R.onTextureDispose),R.texture=L),R.version=L.pmremVersion,R.blurriness=M}return R.renderTarget.texture}function b(F){let L=!1,R=w(F);R===null?N(r,a):R&&R.isColor&&(N(R,1),L=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(s.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function I(F,L){let R=w(L);R&&R.isCubeTexture?(c===void 0&&(c=new G(new mt(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:zs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,H,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(L.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(b0),c.material.toneMapped=xe.getTransfer(R.colorSpace)!==be,(h!==R||f!==R.version||x!==s.toneMapping)&&(c.material.needsUpdate=!0,h=R,f=R.version,x=s.toneMapping),c.layers.enableAll(),F.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new G(new Ae(2,2),new Ve({name:"BackgroundMaterial",uniforms:zs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=xe.getTransfer(R.colorSpace)!==be,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||x!==s.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,x=s.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null))}function N(F,L){F.getRGB(hc,Pd(s)),e.buffers.color.setClear(hc.r,hc.g,hc.b,L,o)}function D(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),y=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(F,L=1){r.set(F),a=L,N(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(F){a=F,N(r,a)},render:b,addToRenderList:I,dispose:D}}function x1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=x(null),o=i,r=!1;function a(V,j,tt,W,X){let $=!1,O=f(V,W,tt,j);o!==O&&(o=O,c(o.object)),$=y(V,W,tt,X),$&&_(V,W,tt,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,D(V,j,tt,W),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(V){return s.bindVertexArray(V)}function h(V){return s.deleteVertexArray(V)}function f(V,j,tt,W){let X=W.wireframe===!0,$=n[j.id];$===void 0&&($={},n[j.id]=$);let O=V.isInstancedMesh===!0?V.id:0,it=$[O];it===void 0&&(it={},$[O]=it);let st=it[tt.id];st===void 0&&(st={},it[tt.id]=st);let ot=st[X];return ot===void 0&&(ot=x(l()),st[X]=ot),ot}function x(V){let j=[],tt=[],W=[];for(let X=0;X<e;X++)j[X]=0,tt[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:tt,attributeDivisors:W,object:V,attributes:{},index:null}}function y(V,j,tt,W){let X=o.attributes,$=j.attributes,O=0,it=tt.getAttributes();for(let st in it)if(it[st].location>=0){let K=X[st],Ft=$[st];if(Ft===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(Ft=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(Ft=V.instanceColor)),K===void 0||K.attribute!==Ft||Ft&&K.data!==Ft.data)return!0;O++}return o.attributesNum!==O||o.index!==W}function _(V,j,tt,W){let X={},$=j.attributes,O=0,it=tt.getAttributes();for(let st in it)if(it[st].location>=0){let K=$[st];K===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(K=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(K=V.instanceColor));let Ft={};Ft.attribute=K,K&&K.data&&(Ft.data=K.data),X[st]=Ft,O++}o.attributes=X,o.attributesNum=O,o.index=W}function w(){let V=o.newAttributes;for(let j=0,tt=V.length;j<tt;j++)V[j]=0}function S(V){b(V,0)}function b(V,j){let tt=o.newAttributes,W=o.enabledAttributes,X=o.attributeDivisors;tt[V]=1,W[V]===0&&(s.enableVertexAttribArray(V),W[V]=1),X[V]!==j&&(s.vertexAttribDivisor(V,j),X[V]=j)}function I(){let V=o.newAttributes,j=o.enabledAttributes;for(let tt=0,W=j.length;tt<W;tt++)j[tt]!==V[tt]&&(s.disableVertexAttribArray(tt),j[tt]=0)}function N(V,j,tt,W,X,$,O){O===!0?s.vertexAttribIPointer(V,j,tt,X,$):s.vertexAttribPointer(V,j,tt,W,X,$)}function D(V,j,tt,W){w();let X=W.attributes,$=tt.getAttributes(),O=j.defaultAttributeValues;for(let it in $){let st=$[it];if(st.location>=0){let ot=X[it];if(ot===void 0&&(it==="instanceMatrix"&&V.instanceMatrix&&(ot=V.instanceMatrix),it==="instanceColor"&&V.instanceColor&&(ot=V.instanceColor)),ot!==void 0){let K=ot.normalized,Ft=ot.itemSize,ce=t.get(ot);if(ce===void 0)continue;let dt=ce.buffer,Tt=ce.type,kt=ce.bytesPerElement,Mt=Tt===s.INT||Tt===s.UNSIGNED_INT||ot.gpuType===Rl;if(ot.isInterleavedBufferAttribute){let xt=ot.data,oe=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Xe=ot.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Zt=0;Zt<st.locationSize;Zt++)b(st.location+Zt,xt.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Zt=0;Zt<st.locationSize;Zt++)S(st.location+Zt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let Zt=0;Zt<st.locationSize;Zt++)N(st.location+Zt,Ft/st.locationSize,Tt,K,oe*kt,(Xe+Ft/st.locationSize*Zt)*kt,Mt)}else{if(ot.isInstancedBufferAttribute){for(let xt=0;xt<st.locationSize;xt++)b(st.location+xt,ot.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<st.locationSize;xt++)S(st.location+xt);s.bindBuffer(s.ARRAY_BUFFER,dt);for(let xt=0;xt<st.locationSize;xt++)N(st.location+xt,Ft/st.locationSize,Tt,K,Ft*kt,Ft/st.locationSize*xt*kt,Mt)}}else if(O!==void 0){let K=O[it];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(st.location,K);break;case 3:s.vertexAttrib3fv(st.location,K);break;case 4:s.vertexAttrib4fv(st.location,K);break;default:s.vertexAttrib1fv(st.location,K)}}}}I()}function F(){H();for(let V in n){let j=n[V];for(let tt in j){let W=j[tt];for(let X in W){let $=W[X];for(let O in $)h($[O].object),delete $[O];delete W[X]}}delete n[V]}}function L(V){if(n[V.id]===void 0)return;let j=n[V.id];for(let tt in j){let W=j[tt];for(let X in W){let $=W[X];for(let O in $)h($[O].object),delete $[O];delete W[X]}}delete n[V.id]}function R(V){for(let j in n){let tt=n[j];for(let W in tt){let X=tt[W];if(X[V.id]===void 0)continue;let $=X[V.id];for(let O in $)h($[O].object),delete $[O];delete X[V.id]}}}function M(V){for(let j in n){let tt=n[j],W=V.isInstancedMesh===!0?V.id:0,X=tt[W];if(X!==void 0){for(let $ in X){let O=X[$];for(let it in O)h(O[it].object),delete O[it];delete X[$]}delete tt[W],Object.keys(tt).length===0&&delete n[j]}}}function H(){k(),r=!0,o!==i&&(o=i,c(o.object))}function k(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:H,resetDefaultState:k,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:w,enableAttribute:S,disableUnusedAttributes:I}}function M1(s,t,e){let n;function i(l){n=l}function o(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let x=0;for(let y=0;y<h;y++)x+=c[y];e.update(x,n,1)}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function y1(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==hi&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let M=R===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Un&&R!==Nn&&!M&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),b=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:x,reversedDepthBuffer:f,maxTextures:y,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:S,maxAttributes:b,maxVertexUniforms:I,maxVaryings:N,maxFragmentUniforms:D,maxSamples:F,samples:L}}function _1(s){let t=this,e=null,n=0,i=!1,o=!1,r=new li,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,x){let y=f.length!==0||x||n!==0||i;return i=x,n=f.length,y},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,x){e=h(f,x,0)},this.setState=function(f,x,y){let _=f.clippingPlanes,w=f.clipIntersection,S=f.clipShadows,b=s.get(f);if(!i||_===null||_.length===0||o&&!S)o?h(null):c();else{let I=o?0:n,N=I*4,D=b.clippingState||null;l.value=D,D=h(_,x,N,y);for(let F=0;F!==N;++F)D[F]=e[F];b.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,x,y,_){let w=f!==null?f.length:0,S=null;if(w!==0){if(S=l.value,_!==!0||S===null){let b=y+w*4,I=x.matrixWorldInverse;a.getNormalMatrix(I),(S===null||S.length<b)&&(S=new Float32Array(b));for(let N=0,D=y;N!==w;++N,D+=4)r.copy(f[N]).applyMatrix4(I,a),r.normal.toArray(S,D),S[D+3]=r.constant}l.value=S,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,S}}var o0=256,E1=3,v1=20,w0=256,T0=16,S1=3,b1=new z,w1=new pt,Ao=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,o={}){let{size:r=256,position:a=b1}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,x=l.autoClearColor,y=l.autoClearDepth,_=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(w1));let S=new vo(n,i,h);return S.position.copy(a),S.update(l,t),l.autoClear=f,l.autoClearColor=x,l.autoClearDepth=y,l.autoClearStencil=_,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(o0,Wr(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===cs?this._setSize(t.image.length===0?o0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fc(t,!1,!1),n=Math.log2(t)-E1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T1(),this._integrationMaterial=R1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/T0);for(let r=0;r<=n;r++){let a=s.lodToRoughness(r,n);if(r>n-S1)o.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(w0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A1());let n=this._blurMaterial,i=n.uniforms,o=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};function T1(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w0}u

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
	`)}function R1(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function A1(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function C1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(x,y=!1){return x==null?null:y?r(x):o(x)}function o(x){if(x&&x.isTexture){let y=x.mapping;if(y===Nr||y===Br)if(t.has(x)){let _=t.get(x).texture;return a(_,x.mapping)}else{let _=x.image;if(_&&_.height>0){let w=new Yr(_.height);return w.fromEquirectangularTexture(s,x),t.set(x,w),x.addEventListener("dispose",c),a(w.texture,x.mapping)}else return null}}return x}function r(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let y=x.mapping,_=y===Nr||y===Br,w=y===Oi||y===cs;if(_||w){let S=e.get(x),b=S!==void 0?S.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==b)return n===null&&(n=new Ao(s)),S=_?n.fromEquirectangular(x,S):n.fromCubemap(x,S),S.texture.pmremVersion=x.pmremVersion,e.set(x,S),S.texture;if(S!==void 0)return S.texture;{let I=x.image;return _&&I&&I.height>0||w&&I&&l(I)?(n===null&&(n=new Ao(s)),S=_?n.fromEquirectangular(x):n.fromCubemap(x),S.texture.pmremVersion=x.pmremVersion,e.set(x,S),x.addEventListener("dispose",h),S.texture):null}}}return x}function a(x,y){return y===Nr?x.mapping=Oi:y===Br&&(x.mapping=cs),x}function l(x){let y=0,_=6;for(let w=0;w<_;w++)x[w]!==void 0&&y++;return y===_}function c(x){let y=x.target;y.removeEventListener("dispose",c);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function h(x){let y=x.target;y.removeEventListener("dispose",h);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function P1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mi("WebGLRenderer: "+n+" extension not supported."),i}}}function I1(s,t,e,n){let i={},o=new WeakMap,r=new FinalizationRegistry(_=>delete i[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let S in _.attributes)t.remove(_.attributes[S]);_.removeEventListener("dispose",a),delete i[_.id],r.unregister(_);let w=o.get(_);w&&(t.remove(w),o.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,w){return i[w.id]!==void 0||(w.addEventListener("dispose",a),i[w.id]=new WeakRef(w),r.register(w,w.id,w),e.memory.geometries++),w}function h(_){let w=_.attributes;for(let S in w)t.update(w[S],s.ARRAY_BUFFER)}function f(_){let w=_.index,S=_.attributes.position,b=0;if(S===void 0)return;let I=w!==null?w.count:S.count-1,N=S.count>=65535?po:fo,D=new N(Math.ceil(I/3)*6,1),F=D.array;if(w!==null){let R=w.array;b=w.version;for(let M=0,H=0;M<I;M+=3){let k=R[M+0],V=R[M+1],j=R[M+2];F[H++]=k,F[H++]=V,F[H++]=V,F[H++]=j,F[H++]=j,F[H++]=k}}else{b=S.version;for(let R=0,M=0;R<I;R+=3){let H=R+0,k=R+1,V=R+2;F[M++]=H,F[M++]=k,F[M++]=k,F[M++]=V,F[M++]=V,F[M++]=H}}D.version=b;let L=o.get(_);L&&t.remove(L),o.set(_,D)}function x(_){let w=o.get(_);if(w){let S=_.index;S!==null&&w.version<S.version&&f(_)}else f(_);return o.get(_)}function y(){for(let _ in i){let w=i[_].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:x,dispose:y}}function L1(s,t,e){let n;function i(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,x){s.drawElements(n,x,o,f*r),e.update(x,n,1)}function c(f,x,y){y!==0&&(s.drawElementsInstanced(n,x,o,f*r,y),e.update(x,n,y))}function h(f,x,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,f,0,y);let w=0;for(let S=0;S<y;S++)w+=x[S];e.update(w,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:te("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function D1(s,t,e){let n=new WeakMap,i=new Ne;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,x=n.get(a);if(x===void 0||x.count!==f){let H=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",H)};x!==void 0&&x.texture.dispose();let y=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,S=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],N=0;y===!0&&(N=1),_===!0&&(N=2),w===!0&&(N=3);let D=a.attributes.position.count*N,F=1;D>t.maxTextureSize&&(F=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let L=new Float32Array(D*F*4*f),R=new lr(L,D,F,f);R.type=Nn,R.needsUpdate=!0;let M=N*4;for(let k=0;k<f;k++){let V=S[k],j=b[k],tt=I[k],W=D*F*4*k;for(let X=0;X<V.count;X++){let $=X*M;y===!0&&(i.fromBufferAttribute(V,X),L[W+$+0]=i.x,L[W+$+1]=i.y,L[W+$+2]=i.z,L[W+$+3]=0),_===!0&&(i.fromBufferAttribute(j,X),L[W+$+4]=i.x,L[W+$+5]=i.y,L[W+$+6]=i.z,L[W+$+7]=0),w===!0&&(i.fromBufferAttribute(tt,X),L[W+$+8]=i.x,L[W+$+9]=i.y,L[W+$+10]=i.z,L[W+$+11]=tt.itemSize===4?i.w:1)}}x={count:f,texture:R,size:new Rt(D,F)},n.set(a,x),a.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let y=0;for(let w=0;w<c.length;w++)y+=c[w];let _=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:o}}function N1(s,t,e,n,i){let o=new WeakMap;function r(c){let h=i.render.frame,f=c.geometry,x=t.get(c,f);if(o.get(x)!==h&&(t.update(x),o.set(x,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let y=c.skeleton;o.get(y)!==h&&(y.update(),o.set(y,h))}return x}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var B1={[Cr]:"LINEAR_TONE_MAPPING",[Pr]:"REINHARD_TONE_MAPPING",[Ir]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[zr]:"AGX_TONE_MAPPING",[Dr]:"NEUTRAL_TONE_MAPPING",[Lr]:"CUSTOM_TONE_MAPPING"};function H1(s,t,e,n,i,o){let r=new cn(t,e,{type:s,depthBuffer:i,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let f=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new G(h,f),y=new As(-1,1,1,-1,0,1),_=null,w=null,S=!1,b,I=null,N=[],D=!1,F=performance.now();this.setSize=function(L,R){r.setSize(L,R),a!==null&&a.setSize(L,R),l!==null&&l.setSize(L,R);for(let M=0;M<N.length;M++){let H=N[M];H.setSize&&H.setSize(L,R)}},this.setEffects=function(L){N=L,D=N.length>0&&N[0].isRenderPass===!0;let R=r.width,M=r.height;N.length>0&&a===null&&(a=new cn(R,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new cn(R,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let H=i===!0&&N.some(k=>k.needsDepthTexture===!0);H!==(r.depthTexture!==null)&&(H===!0&&c===null&&(c=new Hi(R,M),o===!0&&(c.format=Ti,c.type=Ls)),r.dispose(),r.depthTexture=H?c:null,r.resolveDepthBuffer=H,r.storeMultisampledDepthBuffer=H);for(let k=0;k<N.length;k++){let V=N[k];V.setSize&&V.setSize(R,M),H&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(L,R){if(S||L.toneMapping===wi&&N.length===0)return!1;if(I=R,R!==null){let M=R.width,H=R.height;(r.width!==M||r.height!==H)&&this.setSize(M,H)}return D===!1&&L.setRenderTarget(r),b=L.toneMapping,L.toneMapping=wi,!0},this.hasRenderPass=function(){return D},this.end=function(L){L.toneMapping=b,S=!0;let R=performance.now(),M=(R-F)/1e3;F=R;let H=r,k=a;for(let V=0;V<N.length;V++){let j=N[V];j.enabled!==!1&&(j.render(L,k,H,M),j.needsSwap!==!1&&(H=k,k=k===a?l:a))}if(_!==L.outputColorSpace||w!==L.toneMapping){_=L.outputColorSpace,w=L.toneMapping,f.defines={},xe.getTransfer(_)===be&&(f.defines.SRGB_TRANSFER="");let V=B1[w];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=H.texture,L.setRenderTarget(I),L.render(x,y),I=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var R0=new zn,A0=new Hi(1,1),C0=new fr(1),P0=new lr,I0=new el,L0=new ur,r0=[],a0=[],l0=new Float32Array(16),c0=new Float32Array(9),h0=new Float32Array(4);function Po(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,o=r0[i];if(o===void 0&&(o=new Float32Array(i),r0[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function hn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mc(s,t){let e=a0[t];e===void 0&&(e=new Int32Array(t),a0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function U1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2fv(this.addr,t),dn(e,t)}}function k1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;s.uniform3fv(this.addr,t),dn(e,t)}}function O1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4fv(this.addr,t),dn(e,t)}}function G1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;h0.set(n),s.uniformMatrix2fv(this.addr,!1,h0),dn(e,n)}}function V1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;c0.set(n),s.uniformMatrix3fv(this.addr,!1,c0),dn(e,n)}}function W1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;l0.set(n),s.uniformMatrix4fv(this.addr,!1,l0),dn(e,n)}}function X1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2iv(this.addr,t),dn(e,t)}}function Y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3iv(this.addr,t),dn(e,t)}}function Z1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4iv(this.addr,t),dn(e,t)}}function J1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;s.uniform2uiv(this.addr,t),dn(e,t)}}function K1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;s.uniform3uiv(this.addr,t),dn(e,t)}}function Q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;s.uniform4uiv(this.addr,t),dn(e,t)}}function gc(s){return s.version===0&&(s.compareFunction=bd,s.needsUpdate=!0),s}function j1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?o=gc(A0):o=R0,e.setTexture2D(t||o,i)}function tM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||I0,i)}function eM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=gc(C0):o=L0,e.setTextureCube(t||o,i)}function nM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||P0,i)}function iM(s){switch(s){case 5126:return U1;case 35664:return F1;case 35665:return k1;case 35666:return O1;case 35674:return G1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(s,t){s.uniform1fv(this.addr,t)}function oM(s,t){let e=Po(t,this.size,2);s.uniform2fv(this.addr,e)}function rM(s,t){let e=Po(t,this.size,3);s.uniform3fv(this.addr,e)}function aM(s,t){let e=Po(t,this.size,4);s.uniform4fv(this.addr,e)}function lM(s,t){let e=Po(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cM(s,t){let e=Po(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function hM(s,t){let e=Po(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dM(s,t){s.uniform1iv(this.addr,t)}function uM(s,t){s.uniform2iv(this.addr,t)}function fM(s,t){s.uniform3iv(this.addr,t)}function pM(s,t){s.uniform4iv(this.addr,t)}function mM(s,t){s.uniform1uiv(this.addr,t)}function gM(s,t){s.uniform2uiv(this.addr,t)}function xM(s,t){s.uniform3uiv(this.addr,t)}function MM(s,t){s.uniform4uiv(this.addr,t)}function yM(s,t,e){let n=this.cache,i=t.length,o=mc(e,i);hn(n,o)||(s.uniform1iv(this.addr,o),dn(n,o));let r;this.type===s.SAMPLER_2D_SHADOW?r=gc(A0):r=R0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||r,o[a])}function _M(s,t,e){let n=this.cache,i=t.length,o=mc(e,i);hn(n,o)||(s.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||I0,o[r])}function EM(s,t,e){let n=this.cache,i=t.length,o=mc(e,i);hn(n,o)||(s.uniform1iv(this.addr,o),dn(n,o));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=gc(C0):r=L0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||r,o[a])}function vM(s,t,e){let n=this.cache,i=t.length,o=mc(e,i);hn(n,o)||(s.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||P0,o[r])}function SM(s){switch(s){case 5126:return sM;case 35664:return oM;case 35665:return rM;case 35666:return aM;case 35674:return lM;case 35675:return cM;case 35676:return hM;case 5124:case 35670:return dM;case 35667:case 35671:return uM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return vM}}var Hd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iM(e.type)}},Ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=SM(e.type)}},Fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(t,e[a.id],n)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function d0(s,t){s.seq.push(t),s.map[t.id]=t}function bM(s,t,e){let n=s.name,i=n.length;for(Dd.lastIndex=0;;){let o=Dd.exec(n),r=Dd.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){d0(e,c===void 0?new Hd(a,s,t):new Ud(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Fd(a),d0(e,f)),e=f}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);bM(a,l,this)}let i=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):o.push(r);i.length>0&&(this.seq=i.concat(o))}setValue(t,e,n,i){let o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,o=t.length;i!==o;++i){let r=t[i];r.id in e&&n.push(r)}return n}};function u0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var wM=37297,TM=0;function RM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var f0=new ae;function AM(s){xe._getMatrix(f0,xe.workingColorSpace,s);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case rr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function p0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+RM(s.getShaderSource(t),a)}else return o}function CM(s,t){let e=AM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PM={[Cr]:"Linear",[Pr]:"Reinhard",[Ir]:"Cineon",[Ps]:"ACESFilmic",[zr]:"AgX",[Dr]:"Neutral",[Lr]:"Custom"};function IM(s,t){let e=PM[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new z;function LM(){xe.getLuminanceCoefficients(dc);let s=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function DM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function NM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let o=s.getActiveAttrib(t,i),r=o.name,a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function qr(s){return s!==""}function m0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(s){return s.replace(BM,HM)}function HM(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kd(e)}var UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(s){return s.replace(UM,FM)}function FM(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function M0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var kM={[Rr]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function OM(s){return kM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GM={[cs]:"ENVMAP_MODE_REFRACTION"};function VM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[Ar]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function XM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":WM[s.combine]||"ENVMAP_BLENDING_NONE"}function qM(s,t,e,n){let i=s.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=OM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=VM(e),f=XM(e),x=zM(e),y=DM(o),_=i.createProgram(),w,S,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(qr).join(`
`),w.length>0&&(w+=`
`),S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(qr).join(`
`),S.length>0&&(S+=`
`)):(w=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),S=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?pe.tonemapping_pars_fragment:"",e.toneMapping!==wi?IM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,CM("linearToOutputTexel",e.outputColorSpace),LM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),r=kd(r),r=m0(r,e),r=g0(r,e),a=kd(a),a=m0(a,e),a=g0(a,e),r=x0(r),a=x0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,w=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,S=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let I=b+w+r,N=b+S+a,D=u0(i,i.VERTEX_SHADER,I),F=u0(i,i.FRAGMENT_SHADER,N);i.attachShader(_,D),i.attachShader(_,F),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function L(k){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(_)||"",j=i.getShaderInfoLog(D)||"",tt=i.getShaderInfoLog(F)||"",W=V.trim(),X=j.trim(),$=tt.trim(),O=!0,it=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,D,F);else{let st=p0(i,D,"vertex"),ot=p0(i,F,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+W+`
`+st+`
`+ot)}else W!==""?$t("WebGLProgram: Program Info Log:",W):(X===""||$==="")&&(it=!1);it&&(k.diagnostics={runnable:O,programLog:W,vertexShader:{log:X,prefix:w},fragmentShader:{log:$,prefix:S}})}i.deleteShader(D),i.deleteShader(F),R=new Ro(i,_),M=NM(i,_)}let R;this.getUniforms=function(){return R===void 0&&L(this),R};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(_,wM)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=TM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=F,this}var YM=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gd(t),e.set(t,n)),n}},Gd=class{constructor(t){this.id=YM++,this.code=t,this.usedTimes=0}};function ZM(s){return s===hs||s===Or||s===Gr}function JM(s,t,e,n,i,o){let r=new cr,a=new Od,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return l.add(R),R===0?"uv":`uv${R}`}function _(R,M,H,k,V,j){let tt=k.fog,W=V.geometry,X=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,$=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,O=t.get(R.envMap||X,$),it=x[R.type],st=n.precision;R.precision!==null&&(st=n.getMaxPrecision(R.precision),st!==R.precision&&$t("WebGLProgram.getParameters:",R.precision,"not supported, using",st,"instead."));let ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,K=ot!==void 0?ot.length:0,Ft=0;W.morphAttributes.position!==void 0&&(Ft=1),W.morphAttributes.normal!==void 0&&(Ft=2),W.morphAttributes.color!==void 0&&(Ft=3);let ce,dt,Tt,kt;if(it){let Dt=Ai[it];ce=Dt.vertexShader,dt=Dt.fragmentShader}else{ce=R.vertexShader,dt=R.fragmentShader;let Dt=a.getVertexShaderStage(R),ue=a.getFragmentShaderStage(R);a.update(R,Dt,ue),Tt=Dt.id,kt=ue.id}let Mt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),oe=V.isInstancedMesh===!0,Xe=V.isBatchedMesh===!0,Zt=!!R.map,_e=!!R.matcap,Re=!!O,le=Re&&O.isPMREMTexture===!0,ze=!!R.aoMap,ke=!!R.lightMap,Se=!!R.bumpMap&&R.wireframe===!1,Ie=!!R.normalMap,Pn=!!R.displacementMap,$e=!!R.emissiveMap,yn=!!R.metalnessMap,d=!!R.roughnessMap,v=R.anisotropy>0,u=R.clearcoat>0,E=R.diffuseRoughness>0,g=R.dispersion>0,p=R.retroreflectivity>0,m=R.iridescence>0,T=R.sheen>0,C=R.transmission>0,B=v&&!!R.anisotropyMap,P=u&&!!R.clearcoatMap,A=u&&!!R.clearcoatNormalMap,q=u&&!!R.clearcoatRoughnessMap,at=E&&!!R.diffuseRoughnessMap,lt=m&&!!R.iridescenceMap,yt=m&&!!R.iridescenceThicknessMap,vt=T&&!!R.sheenColorMap,ct=T&&!!R.sheenRoughnessMap,ut=!!R.specularMap,Ct=!!R.specularColorMap,Ot=!!R.specularIntensityMap,J=C&&!!R.transmissionMap,ht=C&&!!R.thicknessMap,_t=!!R.gradientMap,wt=!!R.alphaMap,Lt=R.alphaTest>0,zt=!!R.alphaHash,jt=!!R.extensions,Et=wi;R.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Et=s.toneMapping);let he=le?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:it,shaderType:R.type,shaderName:R.name,vertexShader:ce,fragmentShader:dt,defines:R.defines,customVertexShaderID:Tt,customFragmentShaderID:kt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:st,batching:Xe,batchingColor:Xe&&V._colorsTexture!==null,instancing:oe,instancingColor:oe&&V.instanceColor!==null,instancingMorph:oe&&V.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:Zt,matcap:_e,envMap:Re,envMapMode:Re&&O.mapping,envMapPMREM:le,envMapMaxLod:le?he.length-1:null,envMapSize:le?he[0].width:null,aoMap:ze,lightMap:ke,bumpMap:Se,normalMap:Ie,displacementMap:Pn,emissiveMap:$e,normalMapObjectSpace:Ie&&R.normalMapType===Ff,normalMapTangentSpace:Ie&&R.normalMapType===wo,packedNormalMap:Ie&&R.normalMapType===wo&&ZM(R.normalMap.format),metalnessMap:yn,roughnessMap:d,anisotropy:v,anisotropyMap:B,clearcoat:u,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:E,diffuseRoughnessMap:at,dispersion:g,retroreflection:p,iridescence:m,iridescenceMap:lt,iridescenceThicknessMap:yt,sheen:T,sheenColorMap:vt,sheenRoughnessMap:ct,specularMap:ut,specularColorMap:Ct,specularIntensityMap:Ot,transmission:C,transmissionMap:J,thicknessMap:ht,gradientMap:_t,opaque:R.transparent===!1&&R.blending===bi&&R.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:zt,combine:R.combine,mapUv:Zt&&y(R.map.channel),aoMapUv:ze&&y(R.aoMap.channel),lightMapUv:ke&&y(R.lightMap.channel),bumpMapUv:Se&&y(R.bumpMap.channel),normalMapUv:Ie&&y(R.normalMap.channel),displacementMapUv:Pn&&y(R.displacementMap.channel),emissiveMapUv:$e&&y(R.emissiveMap.channel),metalnessMapUv:yn&&y(R.metalnessMap.channel),roughnessMapUv:d&&y(R.roughnessMap.channel),anisotropyMapUv:B&&y(R.anisotropyMap.channel),clearcoatMapUv:P&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:A&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&y(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&y(R.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:ct&&y(R.sheenRoughnessMap.channel),specularMapUv:ut&&y(R.specularMap.channel),specularColorMapUv:Ct&&y(R.specularColorMap.channel),specularIntensityMapUv:Ot&&y(R.specularIntensityMap.channel),transmissionMapUv:J&&y(R.transmissionMap.channel),thicknessMapUv:ht&&y(R.thicknessMap.channel),alphaMapUv:wt&&y(R.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ie||v),vertexNormals:!!W.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Zt||wt),fog:!!tt,useFog:R.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||W.attributes.normal===void 0&&Ie===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ft,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:Zt&&R.map.isVideoTexture===!0&&xe.getTransfer(R.map.colorSpace)===be,decodeVideoTextureEmissive:$e&&R.emissiveMap.isVideoTexture===!0&&xe.getTransfer(R.emissiveMap.colorSpace)===be,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===se,flipSided:R.side===Ke,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:jt&&R.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&R.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function w(R){let M=[];if(R.shaderID?M.push(R.shaderID):(M.push(R.customVertexShaderID),M.push(R.customFragmentShaderID)),R.defines!==void 0)for(let H in R.defines)M.push(H),M.push(R.defines[H]);return R.isRawShaderMaterial===!1&&(S(M,R),b(M,R)),M.push(R.customProgramCacheKey),M.join()}function S(R,M){R.push(M.precision),R.push(M.outputColorSpace),R.push(M.envMapMode),R.push(M.envMapPMREM),R.push(M.envMapMaxLod),R.push(M.envMapSize),R.push(M.mapUv),R.push(M.alphaMapUv),R.push(M.lightMapUv),R.push(M.aoMapUv),R.push(M.bumpMapUv),R.push(M.normalMapUv),R.push(M.displacementMapUv),R.push(M.emissiveMapUv),R.push(M.metalnessMapUv),R.push(M.roughnessMapUv),R.push(M.anisotropyMapUv),R.push(M.clearcoatMapUv),R.push(M.clearcoatNormalMapUv),R.push(M.clearcoatRoughnessMapUv),R.push(M.diffuseRoughnessMapUv),R.push(M.iridescenceMapUv),R.push(M.iridescenceThicknessMapUv),R.push(M.sheenColorMapUv),R.push(M.sheenRoughnessMapUv),R.push(M.specularMapUv),R.push(M.specularColorMapUv),R.push(M.specularIntensityMapUv),R.push(M.transmissionMapUv),R.push(M.thicknessMapUv),R.push(M.combine),R.push(M.fogExp2),R.push(M.sizeAttenuation),R.push(M.morphTargetsCount),R.push(M.numSunLights),R.push(M.numDirLights),R.push(M.numPointLights),R.push(M.numSpotLights),R.push(M.numSpotLightMaps),R.push(M.numHemiLights),R.push(M.numRectAreaLights),R.push(M.numSunLightShadows),R.push(M.numDirLightShadows),R.push(M.numPointLightShadows),R.push(M.numSpotLightShadows),R.push(M.numSpotLightShadowsWithMaps),R.push(M.numLightProbeGrids),R.push(M.shadowMapType),R.push(M.toneMapping),R.push(M.numClippingPlanes),R.push(M.numClipIntersection),R.push(M.depthPacking)}function b(R,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),R.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),R.push(r.mask)}function I(R){let M=x[R.type],H;if(M){let k=Ai[M];H=Vi.clone(k.uniforms)}else H=R.uniforms;return H}function N(R,M){let H=h.get(M);return H!==void 0?++H.usedTimes:(H=new qM(s,M,R,i),c.push(H),h.set(M,H)),H}function D(R){if(--R.usedTimes===0){let M=c.indexOf(R);c[M]=c[c.length-1],c.pop(),h.delete(R.cacheKey),R.destroy()}}function F(R){a.remove(R)}function L(){a.dispose()}return{getParameters:_,getProgramCacheKey:w,getUniforms:I,acquireProgram:N,releaseProgram:D,releaseShaderCache:F,programs:c,dispose:L}}function $M(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function KM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _0(){let s=[],t=0,e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(x){let y=0;return x.isInstancedMesh&&(y+=2),x.isSkinnedMesh&&(y+=1),y}function a(x,y,_,w,S,b){let I=s[t];return I===void 0?(I={id:x.id,object:x,geometry:y,material:_,materialVariant:r(x),groupOrder:w,renderOrder:x.renderOrder,z:S,group:b},s[t]=I):(I.id=x.id,I.object=x,I.geometry=y,I.material=_,I.materialVariant=r(x),I.groupOrder=w,I.renderOrder=x.renderOrder,I.z=S,I.group=b),t++,I}function l(x,y,_,w,S,b,I){I.reversedDepth===!0&&(S=-S);let N=a(x,y,_,w,S,b);_.transmission>0?n.push(N):_.transparent===!0?i.push(N):e.push(N)}function c(x,y,_,w,S,b){let I=a(x,y,_,w,S,b);_.transmission>0?n.unshift(I):_.transparent===!0?i.unshift(I):e.unshift(I)}function h(x,y){e.length>1&&e.sort(x||KM),n.length>1&&n.sort(y||y0),i.length>1&&i.sort(y||y0)}function f(){for(let x=t,y=s.length;x<y;x++){let _=s[x];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:l,unshift:c,finish:f,sort:h}}function QM(){let s=new WeakMap;function t(n,i){let o=s.get(n),r;return o===void 0?(r=new _0,s.set(n,[r])):i>=o.length?(r=new _0,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function jM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new pt};break;case"SpotLight":e={position:new z,direction:new z,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ey=0;function ny(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function iy(s){let t=new jM,e=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,o=new ye,r=new ye;function a(c){let h=0,f=0,x=0,y=0,_=0,w=0,S=0,b=0,I=0,N=0,D=0,F=0,L=0,R=0,M=0,H=0;c.sort(ny);for(let V=0,j=c.length;V<j;V++){let tt=c[V],W=tt.color,X=tt.intensity,$=tt.distance,O=null;if(tt.shadow&&tt.shadow.map&&(tt.shadow.map.texture.format===hs?O=tt.shadow.map.texture:O=tt.shadow.map.depthTexture||tt.shadow.map.texture),tt.isAmbientLight)h+=W.r*X,f+=W.g*X,x+=W.b*X;else if(tt.isSunLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=O;let K=st.getViewportCount();for(let Ft=0;Ft<K;Ft++)n.sunShadowMatrix[w+Ft]=st.getMatrix(Ft),n.sunShadowCascade[w+Ft]=st._cascadeData[Ft];w+=K,_++}n.sun[y]=it,y++}else if(tt.isDirectionalLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.directionalShadow[S]=ot,n.directionalShadowMap[S]=O,n.directionalShadowMatrix[S]=tt.shadow.matrix,F++}n.directional[S]=it,S++}else if(tt.isSpotLight){let it=t.get(tt);it.position.setFromMatrixPosition(tt.matrixWorld),it.color.copy(W).multiplyScalar(X),it.distance=$,it.coneCos=Math.cos(tt.angle),it.penumbraCos=Math.cos(tt.angle*(1-tt.penumbra)),it.decay=tt.decay,n.spot[I]=it;let st=tt.shadow;if(tt.map&&(n.spotLightMap[M]=tt.map,M++,st.updateMatrices(tt),tt.castShadow&&H++),n.spotLightMatrix[I]=st.matrix,tt.castShadow){let ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.spotShadow[I]=ot,n.spotShadowMap[I]=O,R++}I++}else if(tt.isRectAreaLight){let it=t.get(tt);it.color.copy(W).multiplyScalar(X),it.halfWidth.set(tt.width*.5,0,0),it.halfHeight.set(0,tt.height*.5,0),n.rectArea[N]=it,N++}else if(tt.isPointLight){let it=t.get(tt);if(it.color.copy(tt.color).multiplyScalar(tt.intensity),it.distance=tt.distance,it.decay=tt.decay,tt.castShadow){let st=tt.shadow,ot=e.get(tt);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,ot.shadowCameraNear=st.camera.near,ot.shadowCameraFar=st.camera.far,n.pointShadow[b]=ot,n.pointShadowMap[b]=O,n.pointShadowMatrix[b]=tt.shadow.matrix,L++}n.point[b]=it,b++}else if(tt.isHemisphereLight){let it=t.get(tt);it.skyColor.copy(tt.color).multiplyScalar(X),it.groundColor.copy(tt.groundColor).multiplyScalar(X),n.hemi[D]=it,D++}}N>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=x;let k=n.hash;(k.sunLength!==y||k.directionalLength!==S||k.pointLength!==b||k.spotLength!==I||k.rectAreaLength!==N||k.hemiLength!==D||k.numSunShadows!==_||k.numDirectionalShadows!==F||k.numPointShadows!==L||k.numSpotShadows!==R||k.numSpotMaps!==M)&&(n.sun.length=y,n.directional.length=S,n.spot.length=I,n.rectArea.length=N,n.point.length=b,n.hemi.length=D,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=R,n.spotShadowMap.length=R,n.spotLightMatrix.length=R+M-H,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=H,k.sunLength=y,k.directionalLength=S,k.pointLength=b,k.spotLength=I,k.rectAreaLength=N,k.hemiLength=D,k.numSunShadows=_,k.numDirectionalShadows=F,k.numPointShadows=L,k.numSpotShadows=R,k.numSpotMaps=M,n.version=ey++)}function l(c,h){let f=0,x=0,y=0,_=0,w=0,S=0,b=h.matrixWorldInverse;for(let I=0,N=c.length;I<N;I++){let D=c[I];if(D.isSunLight){let F=n.sun[f];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(b),f++}else if(D.isDirectionalLight){let F=n.directional[x];F.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(i),F.direction.transformDirection(b),x++}else if(D.isSpotLight){let F=n.spot[_];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),F.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(i),F.direction.transformDirection(b),_++}else if(D.isRectAreaLight){let F=n.rectArea[w];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),r.identity(),o.copy(D.matrixWorld),o.premultiply(b),r.extractRotation(o),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),F.halfWidth.applyMatrix4(r),F.halfHeight.applyMatrix4(r),w++}else if(D.isPointLight){let F=n.point[y];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(b),y++}else if(D.isHemisphereLight){let F=n.hemi[S];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(b),S++}}}return{setup:a,setupView:l,state:n}}function E0(s){let t=new iy(s),e=[],n=[],i=[];function o(f){h.camera=f,e.length=0,n.length=0,i.length=0}function r(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,x)=>f.priority-x.priority||f.id-x.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function sy(s){let t=new WeakMap;function e(i,o=0){let r=t.get(i),a;return r===void 0?(a=new E0(s),t.set(i,[a])):o>=r.length?(a=new E0(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var oy=`void main() {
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
}`,ay=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ly=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],v0=new ye,Xr=new z,Nd=new z;function cy(s,t,e){let n=new es,i=new Rt,o=new Rt,r=new Ne,a=new fl,l=new pl,c={},h=e.maxTextureSize,f={[ls]:Ke,[Ke]:ls,[se]:se},x=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:oy,fragmentShader:ry}),y=x.clone();y.defines.HORIZONTAL_PASS=1;let _=new ve;_.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new G(_,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let b=this.type;this.render=function(L,R,M){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===gf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let H=s.getRenderTarget(),k=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),j=s.state;j.setBlending(ki),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let tt=b!==this.type;tt&&R.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(X=>X.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,X=L.length;W<X;W++){let $=L[W],O=$.shadow;if(O===void 0){$t("WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let it=O.getFrameExtents();i.multiply(it),o.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/it.x),i.x=o.x*it.x,O.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/it.y),i.y=o.y*it.y,O.mapSize.y=o.y));let st=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=st,O.map===null||tt===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===So){if($.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(i.x,i.y,{format:hs,type:_n,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),O.map.texture.name=$.name+".shadowMap",O.map.depthTexture=new Hi(i.x,i.y,Nn),O.map.depthTexture.name=$.name+".shadowMapDepth",O.map.depthTexture.format=yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye}else $.isPointLight?(O.map=new Yr(i.x),O.map.depthTexture=new fr(i.x,ci)):(O.map=new cn(i.x,i.y),O.map.depthTexture=new Hi(i.x,i.y,ci)),O.map.depthTexture.name=$.name+".shadowMap",O.map.depthTexture.format=yi,this.type===Rr?(O.map.depthTexture.compareFunction=st?Sd:vd,O.map.depthTexture.minFilter=Ln,O.map.depthTexture.magFilter=Ln):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ye,O.map.depthTexture.magFilter=Ye);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let ot=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();$.isPointLight!==!0&&O.updateMatrices($,M);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Ft=0;Ft<ot;Ft++){let ce=O.getCamera(Ft);if($.isPointLight){let dt=O.camera,Tt=O.matrix,kt=$.distance||dt.far;kt!==dt.far&&(dt.far=kt,dt.updateProjectionMatrix()),Xr.setFromMatrixPosition($.matrixWorld),dt.position.copy(Xr),Nd.copy(dt.position),Nd.add(ay[Ft]),dt.up.copy(ly[Ft]),dt.lookAt(Nd),dt.updateMatrixWorld(),Tt.makeTranslation(-Xr.x,-Xr.y,-Xr.z),v0.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(v0,dt.coordinateSystem,dt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Ft),s.clear();else{Ft===0&&(s.setRenderTarget(O.map),s.clear());let dt=O.getViewport(Ft);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),j.viewport(r)}n=O.getFrustum(Ft),D(R,M,ce,$,K,this.type)}O.isPointLightShadow!==!0&&this.type===So&&I(O,M),O.needsUpdate=!1}b=this.type,S.needsUpdate=!1,s.setRenderTarget(H,k,V)};function I(L,R){let M=t.update(w);x.defines.VSM_SAMPLES!==L.blurSamples&&(x.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null?L.mapPass=new cn(i.x,i.y,{format:hs,type:_n}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),x.uniforms.shadow_pass.value=L.map.depthTexture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(R,null,M,x,w,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value.set(L.map.width,L.map.height),y.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(R,null,M,y,w,null)}function N(L,R,M,H){let k=null,V=M.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)k=V;else if(k=M.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let j=k.uuid,tt=R.uuid,W=c[j];W===void 0&&(W={},c[j]=W);let X=W[tt];X===void 0&&(X=k.clone(),W[tt]=X,R.addEventListener("dispose",F)),k=X}if(k.visible=R.visible,k.wireframe=R.wireframe,H===So?k.side=R.shadowSide!==null?R.shadowSide:R.side:k.side=R.shadowSide!==null?R.shadowSide:f[R.side],k.alphaMap=R.alphaMap,k.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,k.map=R.map,k.clipShadows=R.clipShadows,k.clippingPlanes=R.clippingPlanes,k.clipIntersection=R.clipIntersection,k.displacementMap=R.displacementMap,k.displacementScale=R.displacementScale,k.displacementBias=R.displacementBias,k.wireframeLinewidth=R.wireframeLinewidth,k.linewidth=R.linewidth,M.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let j=s.properties.get(k);j.light=M}return k}function D(L,R,M,H,k,V){if(L.visible===!1)return;if(L.layers.test(k)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&V===So)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,L.matrixWorld);let W=t.update(L),X=L.material;if(Array.isArray(X)){let $=W.groups;for(let O=0,it=$.length;O<it;O++){let st=$[O],ot=X[st.materialIndex];if(ot&&ot.visible){let K=N(L,ot,H,V);L.onBeforeShadow(s,L,R,M,W,K,st),s.renderBufferDirect(M,null,W,K,L,st),L.onAfterShadow(s,L,R,M,W,K,st)}}}else if(X.visible){let $=N(L,X,H,V);L.onBeforeShadow(s,L,R,M,W,$,null),s.renderBufferDirect(M,null,W,$,L,null),L.onAfterShadow(s,L,R,M,W,$,null)}}let tt=L.children;for(let W=0,X=tt.length;W<X;W++)D(tt[W],R,M,H,k,V)}function F(L){L.target.removeEventListener("dispose",F);for(let M in c){let H=c[M],k=L.target.uuid;k in H&&(H[k].dispose(),delete H[k])}}}function hy(s,t){function e(){let J=!1,ht=new Ne,_t=null,wt=new Ne(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!J&&(s.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){J=Lt},setClear:function(Lt,zt,jt,Et,he){he===!0&&(Lt*=Et,zt*=Et,jt*=Et),ht.set(Lt,zt,jt,Et),wt.equals(ht)===!1&&(s.clearColor(Lt,zt,jt,Et),wt.copy(ht))},reset:function(){J=!1,_t=null,wt.set(-1,0,0,0)}}}function n(){let J=!1,ht=!1,_t=null,wt=null,Lt=null;return{setReversed:function(zt){if(ht!==zt){let jt=t.get("EXT_clip_control");zt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),ht=zt;let Et=Lt;Lt=null,this.setClear(Et)}},getReversed:function(){return ht},setTest:function(zt){zt?xt(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(zt){_t!==zt&&!J&&(s.depthMask(zt),_t=zt)},setFunc:function(zt){if(ht&&(zt=$f[zt]),wt!==zt){switch(zt){case Va:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case oo:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=zt}},setLocked:function(zt){J=zt},setClear:function(zt){Lt!==zt&&(Lt=zt,ht&&(zt=1-zt),s.clearDepth(zt))},reset:function(){J=!1,_t=null,wt=null,Lt=null,ht=!1}}}function i(){let J=!1,ht=null,_t=null,wt=null,Lt=null,zt=null,jt=null,Et=null,he=null;return{setTest:function(Yt){J||(Yt?xt(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(Yt){ht!==Yt&&!J&&(s.stencilMask(Yt),ht=Yt)},setFunc:function(Yt,Dt,ue){(_t!==Yt||wt!==Dt||Lt!==ue)&&(s.stencilFunc(Yt,Dt,ue),_t=Yt,wt=Dt,Lt=ue)},setOp:function(Yt,Dt,ue){(zt!==Yt||jt!==Dt||Et!==ue)&&(s.stencilOp(Yt,Dt,ue),zt=Yt,jt=Dt,Et=ue)},setLocked:function(Yt){J=Yt},setClear:function(Yt){he!==Yt&&(s.clearStencil(Yt),he=Yt)},reset:function(){J=!1,ht=null,_t=null,wt=null,Lt=null,zt=null,jt=null,Et=null,he=null}}}let o=new e,r=new n,a=new i,l={},c=new WeakMap,h={},f={},x={},y=new WeakMap,_=[],w=null,S=!1,b=null,I=null,N=null,D=null,F=null,L=null,R=null,M=new pt(0,0,0),H=0,k=!1,V=null,j=null,tt=null,W=null,X=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,it=0,st=s.getParameter(s.VERSION);st.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(st)[1]),O=it>=1):st.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),O=it>=2);let ot=null,K={},Ft=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),dt=new Ne().fromArray(Ft),Tt=new Ne().fromArray(ce);function kt(J,ht,_t,wt){let Lt=new Uint8Array(4),zt=s.createTexture();s.bindTexture(J,zt),s.texParameteri(J,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(J,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<_t;jt++)J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(ht+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return zt}let Mt={};Mt[s.TEXTURE_2D]=kt(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),r.setFunc(oo),Ie(!1),Pn(cd),xt(s.CULL_FACE),ke(ki);function xt(J){h[J]!==!0&&(s.enable(J),h[J]=!0)}function oe(J){h[J]!==!1&&(s.disable(J),h[J]=!1)}function Xe(J,ht){return J===s.FRAMEBUFFER?x[s.DRAW_FRAMEBUFFER]===ht&&x[s.READ_FRAMEBUFFER]===ht?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ht),x[s.DRAW_FRAMEBUFFER]=ht,x[s.READ_FRAMEBUFFER]=ht,!0):x[J]===ht?!1:(s.bindFramebuffer(J,ht),x[J]=ht,!0)}function Zt(J){return J===s.FRAMEBUFFER&&(J=s.DRAW_FRAMEBUFFER),x[J]||null}function _e(J,ht){let _t=_,wt=!1;if(J){_t=y.get(ht),_t===void 0&&(_t=[],y.set(ht,_t));let Lt=J.textures;if(_t.length!==Lt.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let zt=0,jt=Lt.length;zt<jt;zt++)_t[zt]=s.COLOR_ATTACHMENT0+zt;_t.length=Lt.length,wt=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,wt=!0);wt&&s.drawBuffers(_t)}function Re(J){return w!==J?(s.useProgram(J),w=J,!0):!1}let le={[Cs]:s.FUNC_ADD,[Mf]:s.FUNC_SUBTRACT,[yf]:s.FUNC_REVERSE_SUBTRACT};le[_f]=s.MIN,le[Ef]=s.MAX;let ze={[vf]:s.ZERO,[Sf]:s.ONE,[bf]:s.SRC_COLOR,[ud]:s.SRC_ALPHA,[Pf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[Tf]:s.DST_ALPHA,[wf]:s.ONE_MINUS_SRC_COLOR,[fd]:s.ONE_MINUS_SRC_ALPHA,[Cf]:s.ONE_MINUS_DST_COLOR,[Rf]:s.ONE_MINUS_DST_ALPHA,[If]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[zf]:s.CONSTANT_ALPHA,[Df]:s.ONE_MINUS_CONSTANT_ALPHA};function ke(J,ht,_t,wt,Lt,zt,jt,Et,he,Yt){if(J===ki){S===!0&&(oe(s.BLEND),S=!1);return}if(S===!1&&(xt(s.BLEND),S=!0),J!==xf){if(J!==b||Yt!==k){if((I!==Cs||F!==Cs)&&(s.blendEquation(s.FUNC_ADD),I=Cs,F=Cs),Yt)switch(J){case bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case re:s.blendFunc(s.ONE,s.ONE);break;case hd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:te("WebGLState: Invalid blending: ",J);break}else switch(J){case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case re:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hd:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",J);break}N=null,D=null,L=null,R=null,M.set(0,0,0),H=0,b=J,k=Yt}return}Lt=Lt||ht,zt=zt||_t,jt=jt||wt,(ht!==I||Lt!==F)&&(s.blendEquationSeparate(le[ht],le[Lt]),I=ht,F=Lt),(_t!==N||wt!==D||zt!==L||jt!==R)&&(s.blendFuncSeparate(ze[_t],ze[wt],ze[zt],ze[jt]),N=_t,D=wt,L=zt,R=jt),(Et.equals(M)===!1||he!==H)&&(s.blendColor(Et.r,Et.g,Et.b,he),M.copy(Et),H=he),b=J,k=!1}function Se(J,ht){J.side===se?oe(s.CULL_FACE):xt(s.CULL_FACE);let _t=J.side===Ke;ht&&(_t=!_t),Ie(_t),J.blending===bi&&J.transparent===!1?ke(ki):ke(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),o.setMask(J.colorWrite);let wt=J.stencilWrite;a.setTest(wt),wt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),yn(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(J){V!==J&&(J?s.frontFace(s.CW):s.frontFace(s.CCW),V=J)}function Pn(J){J!==pf?(xt(s.CULL_FACE),J!==j&&(J===cd?s.cullFace(s.BACK):J===mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),j=J}function $e(J){J!==tt&&(O&&s.lineWidth(J),tt=J)}function yn(J,ht,_t){J?(xt(s.POLYGON_OFFSET_FILL),(W!==ht||X!==_t)&&(W=ht,X=_t,r.getReversed()&&(ht=-ht,_t=-_t),s.polygonOffset(ht,_t))):oe(s.POLYGON_OFFSET_FILL)}function d(J){J?xt(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function v(J){J===void 0&&(J=s.TEXTURE0+$-1),ot!==J&&(s.activeTexture(J),ot=J)}function u(J,ht,_t){_t===void 0&&(ot===null?_t=s.TEXTURE0+$-1:_t=ot);let wt=K[_t];wt===void 0&&(wt={type:void 0,texture:void 0},K[_t]=wt),(wt.type!==J||wt.texture!==ht)&&(ot!==_t&&(s.activeTexture(_t),ot=_t),s.bindTexture(J,ht||Mt[J]),wt.type=J,wt.texture=ht)}function E(){let J=K[ot];J!==void 0&&J.type!==void 0&&(s.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function g(){try{s.compressedTexImage2D(...arguments)}catch(J){te("WebGLState:",J)}}function p(){try{s.compressedTexImage3D(...arguments)}catch(J){te("WebGLState:",J)}}function m(){try{s.texSubImage2D(...arguments)}catch(J){te("WebGLState:",J)}}function T(){try{s.texSubImage3D(...arguments)}catch(J){te("WebGLState:",J)}}function C(){try{s.compressedTexSubImage2D(...arguments)}catch(J){te("WebGLState:",J)}}function B(){try{s.compressedTexSubImage3D(...arguments)}catch(J){te("WebGLState:",J)}}function P(){try{s.texStorage2D(...arguments)}catch(J){te("WebGLState:",J)}}function A(){try{s.texStorage3D(...arguments)}catch(J){te("WebGLState:",J)}}function q(){try{s.texImage2D(...arguments)}catch(J){te("WebGLState:",J)}}function at(){try{s.texImage3D(...arguments)}catch(J){te("WebGLState:",J)}}function lt(J){return f[J]!==void 0?f[J]:s.getParameter(J)}function yt(J,ht){f[J]!==ht&&(s.pixelStorei(J,ht),f[J]=ht)}function vt(J){dt.equals(J)===!1&&(s.scissor(J.x,J.y,J.z,J.w),dt.copy(J))}function ct(J){Tt.equals(J)===!1&&(s.viewport(J.x,J.y,J.z,J.w),Tt.copy(J))}function ut(J,ht){let _t=c.get(ht);_t===void 0&&(_t=new WeakMap,c.set(ht,_t));let wt=_t.get(J);wt===void 0&&(wt=s.getUniformBlockIndex(ht,J.name),s.uniformBlockBinding(ht,wt,wt),_t.set(J,wt))}function Ct(J,ht,_t){let Lt=c.get(ht).get(J);l[Lt]!==_t&&(s.bindBufferBase(s.UNIFORM_BUFFER,Lt,_t),l[Lt]=_t)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},ot=null,K={},x={},l={},y=new WeakMap,_=[],w=null,S=!1,b=null,I=null,N=null,D=null,F=null,L=null,R=null,M=new pt(0,0,0),H=0,k=!1,V=null,j=null,tt=null,W=null,X=null,dt.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:oe,bindFramebuffer:Xe,getBoundFramebuffer:Zt,drawBuffers:_e,useProgram:Re,setBlending:ke,setMaterial:Se,setFlipSided:Ie,setCullFace:Pn,setLineWidth:$e,setPolygonOffset:yn,setScissorTest:d,activeTexture:v,bindTexture:u,unbindTexture:E,compressedTexImage2D:g,compressedTexImage3D:p,texImage2D:q,texImage3D:at,pixelStorei:yt,getParameter:lt,updateUBOMapping:ut,uniformBlockBinding:Ct,texStorage2D:P,texStorage3D:A,texSubImage2D:m,texSubImage3D:T,compressedTexSubImage2D:C,compressedTexSubImage3D:B,scissor:vt,viewport:ct,reset:Ot}}function dy(s,t,e,n,i,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f=new Set,x,y=new WeakMap,_=new Set,w=new FinalizationRegistry(P=>_.delete(P)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,A){return S?new OffscreenCanvas(P,A):ar("canvas")}function I(P,A,q){let at=1,lt=B(P);if((lt.width>q||lt.height>q)&&(at=q/Math.max(lt.width,lt.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(at*lt.width),vt=Math.floor(at*lt.height);x===void 0&&(x=b(yt,vt));let ct=A?b(yt,vt):x;return ct.width=yt,ct.height=vt,ct.getContext("2d").drawImage(P,0,0,yt,vt),$t("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+yt+"x"+vt+")."),ct}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function N(P){return P.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function D(P){s.generateMipmap(P)}function F(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(P,A,q,at,lt,yt=!1){if(P!==null){if(s[P]!==void 0)return s[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=A;if(A===s.RED&&(q===s.FLOAT&&(ct=s.R32F),q===s.HALF_FLOAT&&(ct=s.R16F),q===s.UNSIGNED_BYTE&&(ct=s.R8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.R16_EXT),q===s.SHORT&&vt&&(ct=vt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.R8UI),q===s.UNSIGNED_SHORT&&(ct=s.R16UI),q===s.UNSIGNED_INT&&(ct=s.R32UI),q===s.BYTE&&(ct=s.R8I),q===s.SHORT&&(ct=s.R16I),q===s.INT&&(ct=s.R32I)),A===s.RG&&(q===s.FLOAT&&(ct=s.RG32F),q===s.HALF_FLOAT&&(ct=s.RG16F),q===s.UNSIGNED_BYTE&&(ct=s.RG8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RG16_EXT),q===s.SHORT&&vt&&(ct=vt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RG8UI),q===s.UNSIGNED_SHORT&&(ct=s.RG16UI),q===s.UNSIGNED_INT&&(ct=s.RG32UI),q===s.BYTE&&(ct=s.RG8I),q===s.SHORT&&(ct=s.RG16I),q===s.INT&&(ct=s.RG32I)),A===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),q===s.UNSIGNED_INT&&(ct=s.RGB32UI),q===s.BYTE&&(ct=s.RGB8I),q===s.SHORT&&(ct=s.RGB16I),q===s.INT&&(ct=s.RGB32I)),A===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),q===s.UNSIGNED_INT&&(ct=s.RGBA32UI),q===s.BYTE&&(ct=s.RGBA8I),q===s.SHORT&&(ct=s.RGBA16I),q===s.INT&&(ct=s.RGBA32I)),A===s.RGB&&(q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RGB16_EXT),q===s.SHORT&&vt&&(ct=vt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),A===s.RGBA){let ut=yt?rr:xe.getTransfer(lt);q===s.FLOAT&&(ct=s.RGBA32F),q===s.HALF_FLOAT&&(ct=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ct=ut===be?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&vt&&(ct=vt.RGBA16_EXT),q===s.SHORT&&vt&&(ct=vt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function R(P,A){let q;return P?A===null||A===ci||A===Ls?q=s.DEPTH24_STENCIL8:A===Nn?q=s.DEPTH32F_STENCIL8:A===bo&&(q=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ci||A===Ls?q=s.DEPTH_COMPONENT24:A===Nn?q=s.DEPTH_COMPONENT32F:A===bo&&(q=s.DEPTH_COMPONENT16),q}function M(P,A){return N(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function H(P){let A=new WeakRef(P);n.get(P).__ref=A,_.add(A),w.register(P,A,A)}function k(P){let A=n.get(P).__ref;A!==void 0&&(_.delete(A),w.unregister(A))}function V(P){tt(P.target)}function j(P){W(P.target)}function tt(P){P.removeEventListener("dispose",V),k(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function W(P){P.removeEventListener("dispose",j),k(P),it(P)}function X(){for(let P of _){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):tt(A))}_.clear(),f.clear()}function $(P){let A=n.get(P);if(A.__webglInit===void 0)return;let q=P.source,at=y.get(q);if(at){let lt=at[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&O(P),Object.keys(at).length===0&&y.delete(q)}n.remove(P)}function O(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let q=P.source,at=y.get(q);delete at[A.__cacheKey],r.memory.textures--}function it(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&tt(q),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let yt=0;yt<A.__webglFramebuffer[lt].length;yt++)s.deleteFramebuffer(A.__webglFramebuffer[lt][yt]);else s.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)s.deleteFramebuffer(A.__webglFramebuffer[lt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let at=P.textures;for(let lt=0,yt=at.length;lt<yt;lt++){let vt=n.get(at[lt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(at[lt])}n.remove(P)}let st=0;function ot(){st=0}function K(){return st}function Ft(P){st=P}function ce(){let P=st;return P>=i.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),st+=1,P}function dt(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Tt(P,A){let q=n.get(P);if(P.isVideoTexture&&T(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let at=P.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(q,P,A);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+A)}function kt(P,A){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ke(q,P,A);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+A)}function Mt(P,A){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ke(q,P,A);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+A)}function xt(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Se(q,P,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+A)}let oe={[$a]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Ka]:s.MIRRORED_REPEAT},Xe={[Ye]:s.NEAREST,[Tl]:s.NEAREST_MIPMAP_NEAREST,[md]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[Hf]:s.LINEAR_MIPMAP_NEAREST,[Is]:s.LINEAR_MIPMAP_LINEAR},Zt={[Of]:s.NEVER,[bd]:s.ALWAYS,[Gf]:s.LESS,[vd]:s.LEQUAL,[Vf]:s.EQUAL,[Sd]:s.GEQUAL,[Wf]:s.GREATER,[Xf]:s.NOTEQUAL};function _e(P,A){let q=A.magFilter,at=A.minFilter;if(A.type===Nn&&A.format!==yi&&A.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((q!==Ye||at!==Ye&&at!==Tl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ye,at=at!==Ye&&at!==Ln&&A.mipmaps.length>0?Tl:Ye),s.texParameteri(P,s.TEXTURE_WRAP_S,oe[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,oe[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,oe[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Xe[q]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Xe[at]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==md&&A.minFilter!==Is||A.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Re(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",V),H(A));let at=A.source,lt=y.get(at);lt===void 0&&(lt={},y.set(at,lt));let yt=dt(A);if(yt!==P.__cacheKey){lt[yt]===void 0&&(lt[yt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,q=!0),lt[yt].usedTimes++;let vt=lt[P.__cacheKey];vt!==void 0&&(lt[P.__cacheKey].usedTimes--,vt.usedTimes===0&&O(A)),P.__cacheKey=yt,P.__webglTexture=lt[yt].texture}return q}function le(P,A,q){return Math.floor(Math.floor(P/q)/A)}function ze(P,A,q,at){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,q,at,A.data);else{yt.sort((Ot,J)=>Ot.start-J.start);let vt=0;for(let Ot=1;Ot<yt.length;Ot++){let J=yt[vt],ht=yt[Ot],_t=J.start+J.count,wt=le(ht.start,A.width,4),Lt=le(J.start,A.width,4);ht.start<=_t+1&&wt===Lt&&le(ht.start+ht.count-1,A.width,4)===wt?J.count=Math.max(J.count,ht.start+ht.count-J.start):(++vt,yt[vt]=ht)}yt.length=vt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ot=0,J=yt.length;Ot<J;Ot++){let ht=yt[Ot],_t=Math.floor(ht.start/4),wt=Math.ceil(ht.count/4),Lt=_t%A.width,zt=Math.floor(_t/A.width),jt=wt,Et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,zt,jt,Et,q,at,A.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function ke(P,A,q){let at=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=s.TEXTURE_3D);let lt=Re(P,A),yt=A.source;e.bindTexture(at,P.__webglTexture,s.TEXTURE0+q);let vt=n.get(yt);if(yt.version!==vt.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Et=xe.getPrimaries(xe.workingColorSpace),he=A.colorSpace===Gi?null:xe.getPrimaries(A.colorSpace),Yt=A.colorSpace===Gi||Et===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ut=I(A.image,!1,i.maxTextureSize);ut=C(A,ut);let Ct=o.convert(A.format,A.colorSpace),Ot=o.convert(A.type),J=L(A.internalFormat,Ct,Ot,A.normalized,A.colorSpace,A.isVideoTexture);_e(at,A);let ht,_t=A.mipmaps,wt=A.isVideoTexture!==!0,Lt=vt.__version===void 0||lt===!0,zt=yt.dataReady,jt=M(A,ut);if(A.isDepthTexture)J=R(A.format===Ti,A.type),Lt&&(wt?e.texStorage2D(s.TEXTURE_2D,1,J,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,J,ut.width,ut.height,0,Ct,Ot,null));else if(A.isDataTexture)if(_t.length>0){wt&&Lt&&e.texStorage2D(s.TEXTURE_2D,jt,J,_t[0].width,_t[0].height);for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],wt?zt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,Ot,ht.data):e.texImage2D(s.TEXTURE_2D,Et,J,ht.width,ht.height,0,Ct,Ot,ht.data);A.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(s.TEXTURE_2D,jt,J,ut.width,ut.height),zt&&ze(A,ut,Ct,Ot)):e.texImage2D(s.TEXTURE_2D,0,J,ut.width,ut.height,0,Ct,Ot,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,J,_t[0].width,_t[0].height,ut.depth);for(let Et=0,he=_t.length;Et<he;Et++)if(ht=_t[Et],A.format!==hi)if(Ct!==null)if(wt){if(zt)if(A.layerUpdates.size>0){let Yt=zd(ht.width,ht.height,A.format,A.type);for(let Dt of A.layerUpdates){let ue=ht.data.subarray(Dt*Yt/ht.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,Dt,ht.width,ht.height,1,Ct,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,ut.depth,Ct,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,J,ht.width,ht.height,ut.depth,0,ht.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,ut.depth,Ct,Ot,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,J,ht.width,ht.height,ut.depth,0,Ct,Ot,ht.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(s.TEXTURE_2D,jt,J,_t[0].width,_t[0].height);for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],A.format!==hi?Ct!==null?wt?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,J,ht.width,ht.height,0,ht.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?zt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ht.width,ht.height,Ct,Ot,ht.data):e.texImage2D(s.TEXTURE_2D,Et,J,ht.width,ht.height,0,Ct,Ot,ht.data)}else if(A.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,J,ut.width,ut.height,ut.depth),zt)if(A.layerUpdates.size>0){let Et=zd(ut.width,ut.height,A.format,A.type);for(let he of A.layerUpdates){let Yt=ut.data.subarray(he*Et/ut.data.BYTES_PER_ELEMENT,(he+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ut.width,ut.height,1,Ct,Ot,Yt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Ot,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,ut.width,ut.height,ut.depth,0,Ct,Ot,ut.data);else if(A.isData3DTexture)wt?(Lt&&e.texStorage3D(s.TEXTURE_3D,jt,J,ut.width,ut.height,ut.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,Ot,ut.data)):e.texImage3D(s.TEXTURE_3D,0,J,ut.width,ut.height,ut.depth,0,Ct,Ot,ut.data);else if(A.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(s.TEXTURE_2D,jt,J,ut.width,ut.height);else{let Et=ut.width,he=ut.height;for(let Yt=0;Yt<jt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,J,Et,he,0,Ct,Ot,null),Et>>=1,he>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Et=s.canvas;if(Et.getAttribute("content")!=="drawable"&&Et.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Et){Et.appendChild(ut),f.add(A),Et.onpaint=ue=>{let je=ue.changedElements;for(let ni of f)je.includes(ni.image)&&(ni.needsUpdate=!0)},Et.requestPaint();return}let he;try{he=Et.getElementImageDefaultSize(ut)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;Et.requestPaint();return}let Yt=Math.ceil(he.width),Dt=Math.ceil(he.height);if(Yt===0||Dt===0)return;(Lt||P.__width!==Yt||P.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Yt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Yt,P.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ut,{width:Yt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(wt&&Lt){let Et=B(_t[0]);e.texStorage2D(s.TEXTURE_2D,jt,J,Et.width,Et.height)}for(let Et=0,he=_t.length;Et<he;Et++)ht=_t[Et],wt?zt&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Ct,Ot,ht):e.texImage2D(s.TEXTURE_2D,Et,J,Ct,Ot,ht);A.generateMipmaps=!1}else if(wt){if(Lt){let Et=B(ut);e.texStorage2D(s.TEXTURE_2D,jt,J,Et.width,Et.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Ot,ut)}else e.texImage2D(s.TEXTURE_2D,0,J,Ct,Ot,ut);N(A)&&A.mipmapsAutoUpdate===!0&&D(at),vt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Se(P,A,q){if(A.image.length!==6)return;let at=Re(P,A),lt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let yt=n.get(lt);if(lt.version!==yt.__version||at===!0){e.activeTexture(s.TEXTURE0+q);let vt=xe.getPrimaries(xe.workingColorSpace),ct=A.colorSpace===Gi?null:xe.getPrimaries(A.colorSpace),ut=A.colorSpace===Gi||vt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Ot=A.image[0]&&A.image[0].isDataTexture,J=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!Ot?J[Dt]=I(A.image[Dt],!0,i.maxCubemapSize):J[Dt]=Ot?A.image[Dt].image:A.image[Dt],J[Dt]=C(A,J[Dt]);let ht=J[0],_t=o.convert(A.format,A.colorSpace),wt=o.convert(A.type),Lt=L(A.internalFormat,_t,wt,A.normalized,A.colorSpace),zt=A.isVideoTexture!==!0,jt=yt.__version===void 0||at===!0,Et=lt.dataReady,he=M(A,ht);_e(s.TEXTURE_CUBE_MAP,A);let Yt;if(A.isDepthTexture){if(Lt=R(A.format===Ti,A.type),jt)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,ht.width,ht.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,ht.width,ht.height,0,_t,wt,null)}else if(Ct){zt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Lt,ht.width,ht.height);for(let Dt=0;Dt<6;Dt++){Yt=J[Dt].mipmaps;for(let ue=0;ue<Yt.length;ue++){let je=Yt[ue];A.format!==hi?_t!==null?zt?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,je.width,je.height,_t,je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,Lt,je.width,je.height,0,je.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,0,0,je.width,je.height,_t,wt,je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue,Lt,je.width,je.height,0,_t,wt,je.data)}}}else{if(Yt=A.mipmaps,zt&&jt){Yt.length>0&&he++;let Dt=B(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Lt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Ot){zt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,J[Dt].width,J[Dt].height,_t,wt,J[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,J[Dt].width,J[Dt].height,0,_t,wt,J[Dt].data);for(let ue=0;ue<Yt.length;ue++){let ni=Yt[ue].image[Dt].image;zt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,ni.width,ni.height,_t,wt,ni.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,Lt,ni.width,ni.height,0,_t,wt,ni.data)}}else{zt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t,wt,J[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,_t,wt,J[Dt]);for(let ue=0;ue<Yt.length;ue++){let je=Yt[ue];zt?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,0,0,_t,wt,je.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ue+1,Lt,_t,wt,je.image[Dt])}}}N(A)&&A.mipmapsAutoUpdate===!0&&D(s.TEXTURE_CUBE_MAP),yt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ie(P,A,q,at,lt,yt){let vt=o.convert(q.format,q.colorSpace),ct=o.convert(q.type),ut=L(q.internalFormat,vt,ct,q.normalized,q.colorSpace),Ct=n.get(A),Ot=n.get(q);if(Ot.__renderTarget=A,!Ct.__hasExternalTextures){let J=Math.max(1,A.width>>yt),ht=Math.max(1,A.height>>yt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,yt,ut,J,ht,A.depth,0,vt,ct,null):e.texImage2D(lt,yt,ut,J,ht,0,vt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,lt,Ot.__webglTexture,0,p(A)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,lt,Ot.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pn(P,A,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let at=A.depthTexture,lt=at&&at.isDepthTexture?at.type:null,yt=R(A.stencilBuffer,lt),vt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;m(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,p(A),yt,A.width,A.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,p(A),yt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,yt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,P)}else{let at=A.textures;for(let lt=0;lt<at.length;lt++){let yt=at[lt],vt=o.convert(yt.format,yt.colorSpace),ct=o.convert(yt.type),ut=L(yt.internalFormat,vt,ct,yt.normalized,yt.colorSpace);m(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,p(A),ut,A.width,A.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,p(A),ut,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ut,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $e(P,A,q){let at=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(A.depthTexture);lt.__renderTarget=A;let yt=at?A.depthTexture.image[0]:A.depthTexture.image;(!lt.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),at?xt(A.depthTexture,0):Tt(A.depthTexture,0);let vt=lt.__webglTexture,ct=p(A),ut=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Ct=A.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===yi)m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,vt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,vt,0);else if(A.depthTexture.format===Ti)m(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ut,vt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ut,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(P){let A=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let at=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){let lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",lt)};at.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=at}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)$e(A.__webglFramebuffer[at],P,at);else P.texture.mipmaps.length>0?$e(A.__webglFramebuffer[0],P,0):$e(A.__webglFramebuffer,P,0);else if(q){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=s.createRenderbuffer(),Pn(A.__webglDepthbuffer[at],P,!1);else{let lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Pn(A.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function d(P,A,q){let at=n.get(P);A!==void 0&&Ie(at.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&yn(P)}function v(P){let A=P.texture,q=n.get(P),at=n.get(A);P.addEventListener("dispose",j),H(P);let lt=P.textures,yt=P.isWebGLCubeRenderTarget===!0,vt=lt.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=A.version,r.memory.textures++),yt){q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps.length>0){q.__webglFramebuffer[ct]=[];for(let ut=0;ut<A.mipmaps.length;ut++)q.__webglFramebuffer[ct][ut]=s.createFramebuffer()}else q.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)q.__webglFramebuffer[ct]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(vt)for(let ct=0,ut=lt.length;ct<ut;ct++){let Ct=n.get(lt[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&m(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ct=0;ct<lt.length;ct++){let ut=lt[ct];q.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let Ct=o.convert(ut.format,ut.colorSpace),Ot=o.convert(ut.type),J=L(ut.internalFormat,Ct,Ot,ut.normalized,ut.colorSpace,P.isXRRenderTarget===!0),ht=p(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,J,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,q.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Pn(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),_e(s.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)Ie(q.__webglFramebuffer[ct][ut],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else Ie(q.__webglFramebuffer[ct],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);N(A)?D(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let ct=0,ut=lt.length;ct<ut;ct++){let Ct=lt[ct],Ot=n.get(Ct),J=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,Ot.__webglTexture),_e(J,Ct),Ie(q.__webglFramebuffer,P,Ct,s.COLOR_ATTACHMENT0+ct,J,0),N(Ct)&&D(J)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,at.__webglTexture),_e(ct,A),A.mipmaps.length>0)for(let ut=0;ut<A.mipmaps.length;ut++)Ie(q.__webglFramebuffer[ut],P,A,s.COLOR_ATTACHMENT0,ct,ut);else Ie(q.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,ct,0);N(A)?D(ct):A.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&yn(P)}function u(P){let A=P.textures;for(let q=0,at=A.length;q<at;q++){let lt=A[q];if(N(lt)&&lt.mipmapsAutoUpdate===!0){let yt=F(P),vt=n.get(lt).__webglTexture;e.bindTexture(yt,vt),D(yt),e.unbindTexture()}}}let E=[];function g(P){if(P.samples>0){if(m(P)===!1){let A=P.textures,q=P.width,at=P.height,lt=s.COLOR_BUFFER_BIT,yt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(P),ct=A.length>1;if(ct)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ot=n.get(A[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,q,at,0,0,q,at,lt,s.NEAREST),l===!0&&(E.length=0,E.push(s.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&E.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,E))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ot=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function p(P){return Math.min(i.maxSamples,P.samples)}function m(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function T(P){let A=r.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function C(P,A){let q=P.colorSpace,at=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==or&&q!==Gi&&(xe.getTransfer(q)===be?(at!==hi||lt!==Un)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",q)),A}function B(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=ot,this.getTextureUnits=K,this.setTextureUnits=Ft,this.setTexture2D=Tt,this.setTexture2DArray=kt,this.setTexture3D=Mt,this.setTextureCube=xt,this.rebindTextures=d,this.setupRenderTarget=v,this.updateRenderTargetMipmap=u,this.updateMultisampleRenderTarget=g,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=m,this.dispose=X}function uy(s,t){function e(n,i=Gi){let o,r=xe.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gd)return s.BYTE;if(n===xd)return s.SHORT;if(n===bo)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===_d)return s.ALPHA;if(n===Ed)return s.RGB;if(n===hi)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===Pl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===zl)return s.RGBA_INTEGER;if(n===Hr||n===Ur||n===Fr||n===kr)if(r===be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Hr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Hr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Bl||n===Hl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Dl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===kl||n===Ol||n===Gl||n===Or||n===Vl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ul||n===Fl)return r===be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===kl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return o.COMPRESSED_R11_EAC;if(n===Gl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return o.COMPRESSED_RG11_EAC;if(n===Vl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Wl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return r===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===oc||n===rc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===sc)return r===be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===Gr||n===cc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ac)return o.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:fy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends _i{constructor(t,e){super();let n=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,x=null,y=null,_=null,w=typeof XRWebGLBinding<"u",S=new Vd,b={},I=e.getContextAttributes(),N=null,D=null,F=[],L=[],R=new Rt,M=null,H=null,k=new Tn;k.viewport=new Ne;let V=new Tn;V.viewport=new Ne;let j=[k,V],tt=new wl,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new ho,F[dt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new ho,F[dt]=Tt),Tt.getGripSpace()},this.getHand=function(dt){let Tt=F[dt];return Tt===void 0&&(Tt=new ho,F[dt]=Tt),Tt.getHandSpace()};function $(dt){let Tt=L.indexOf(dt.inputSource);if(Tt===-1)return;let kt=F[Tt];kt!==void 0&&(kt.update(dt.inputSource,dt.frame,c||r),kt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function O(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",it);for(let dt=0;dt<F.length;dt++){let Tt=L[dt];Tt!==null&&(L[dt]=null,F[dt].disconnect(Tt))}W=null,X=null,S.reset();for(let dt in b)delete b[dt];if(t.setRenderTarget(N),y=null,x=null,f=null,i=null,D=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(R.width,R.height,!1),H!==null){let dt=H.camera;dt.fov=H.fov,dt.zoom=H.zoom,dt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){o=dt,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){a=dt,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(dt){c=dt},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(dt){if(i=dt,i!==null){if(N=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",O),i.addEventListener("inputsourceschange",it),I.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(R),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Mt=null,xt=null;I.depth&&(xt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=I.stencil?Ti:yi,Mt=I.stencil?Ls:ci);let oe={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};f=this.getBinding(),x=f.createProjectionLayer(oe),i.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),D=new cn(x.textureWidth,x.textureHeight,{format:hi,type:Un,depthTexture:new Hi(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let kt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(i,e,kt),i.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new cn(y.framebufferWidth,y.framebufferHeight,{format:hi,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function it(dt){for(let Tt=0;Tt<dt.removed.length;Tt++){let kt=dt.removed[Tt],Mt=L.indexOf(kt);Mt>=0&&(L[Mt]=null,F[Mt].disconnect(kt))}for(let Tt=0;Tt<dt.added.length;Tt++){let kt=dt.added[Tt],Mt=L.indexOf(kt);if(Mt===-1){for(let oe=0;oe<F.length;oe++)if(oe>=L.length){L.push(kt),Mt=oe;break}else if(L[oe]===null){L[oe]=kt,Mt=oe;break}if(Mt===-1)break}let xt=F[Mt];xt&&xt.connect(kt)}}function st(dt,Tt){Tt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(Tt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(i===null)return;let Tt=dt.near,kt=dt.far;S.texture!==null&&(S.depthNear>0&&(Tt=S.depthNear),S.depthFar>0&&(kt=S.depthFar)),tt.near=V.near=k.near=Tt,tt.far=V.far=k.far=kt,(W!==tt.near||X!==tt.far)&&(i.updateRenderState({depthNear:tt.near,depthFar:tt.far}),W=tt.near,X=tt.far),tt.layers.mask=dt.layers.mask|6,k.layers.mask=tt.layers.mask&-5,V.layers.mask=tt.layers.mask&-3;let Mt=dt.parent,xt=tt.cameras;st(tt,Mt);for(let oe=0;oe<xt.length;oe++)st(xt[oe],Mt);tt.projectionMatrix.copy(k.projectionMatrix),tt.projectionMatrixInverse.copy(k.projectionMatrixInverse),H===null&&dt.isPerspectiveCamera&&(H={camera:dt,fov:dt.fov,zoom:dt.zoom}),ot(dt,tt,Mt)};function ot(dt,Tt,kt){kt===null?dt.matrix.copy(Tt.matrixWorld):(dt.matrix.copy(kt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(Tt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(Tt.projectionMatrix),dt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=lo*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(x===null&&y===null))return l},this.setFoveation=function(dt){l=dt,x!==null&&(x.fixedFoveation=dt),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=dt)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(tt)},this.getCameraTexture=function(dt){return b[dt]};let K=null;function Ft(dt,Tt){if(h=Tt.getViewerPose(c||r),_=Tt,h!==null){let kt=h.views;y!==null&&(t.setRenderTargetFramebuffer(D,y.framebuffer),t.setRenderTarget(D));let Mt=!1;kt.length!==tt.cameras.length&&(tt.cameras.length=0,Mt=!0);for(let Zt=0;Zt<kt.length;Zt++){let _e=kt[Zt],Re=null;if(y!==null)Re=y.getViewport(_e);else{let ze=f.getViewSubImage(x,_e);Re=ze.viewport,Zt===0&&(t.setRenderTargetTextures(D,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(D))}let le=j[Zt];le===void 0&&(le=new Tn,le.layers.enable(Zt),le.viewport=new Ne,j[Zt]=le),le.matrix.fromArray(_e.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(_e.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Re.x,Re.y,Re.width,Re.height),Zt===0&&(tt.matrix.copy(le.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Mt===!0&&tt.cameras.push(le)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let Zt=f.getDepthInformation(kt[0]);Zt&&Zt.isValid&&Zt.texture&&S.init(Zt,i.renderState)}if(xt&&xt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let Zt=0;Zt<kt.length;Zt++){let _e=kt[Zt].camera;if(_e){let Re=b[_e];Re||(Re=new pr,b[_e]=Re);let le=f.getCameraImage(_e);Re.sourceTexture=le}}}}for(let kt=0;kt<F.length;kt++){let Mt=L[kt],xt=F[kt];Mt!==null&&xt!==void 0&&xt.update(Mt,Tt,c||r)}K&&K(dt,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),_=null}let ce=new S0;ce.setAnimationLoop(Ft),this.setAnimationLoop=function(dt){K=dt},this.dispose=function(){}}},my=new ye,z0=new ae;z0.set(-1,0,0,0,1,0,0,0,1);function gy(s,t){function e(S,b){S.matrixAutoUpdate===!0&&S.updateMatrix(),b.value.copy(S.matrix)}function n(S,b){b.color.getRGB(S.fogColor.value,Pd(s)),b.isFog?(S.fogNear.value=b.near,S.fogFar.value=b.far):b.isFogExp2&&(S.fogDensity.value=b.density)}function i(S,b,I,N,D){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?o(S,b):b.isMeshLambertMaterial?(o(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(o(S,b),f(S,b)):b.isMeshPhongMaterial?(o(S,b),h(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(o(S,b),x(S,b),b.isMeshPhysicalMaterial&&y(S,b,D)):b.isMeshMatcapMaterial?(o(S,b),_(S,b)):b.isMeshDepthMaterial?o(S,b):b.isMeshDistanceMaterial?(o(S,b),w(S,b)):b.isMeshNormalMaterial?o(S,b):b.isLineBasicMaterial?(r(S,b),b.isLineDashedMaterial&&a(S,b)):b.isPointsMaterial?l(S,b,I,N):b.isSpriteMaterial?c(S,b):b.isShadowMaterial?(S.color.value.copy(b.color),S.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function o(S,b){S.opacity.value=b.opacity,b.color&&S.diffuse.value.copy(b.color),b.emissive&&S.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(S.map.value=b.map,e(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.bumpMap&&(S.bumpMap.value=b.bumpMap,e(b.bumpMap,S.bumpMapTransform),S.bumpScale.value=b.bumpScale,b.side===Ke&&(S.bumpScale.value*=-1)),b.normalMap&&(S.normalMap.value=b.normalMap,e(b.normalMap,S.normalMapTransform),S.normalScale.value.copy(b.normalScale),b.side===Ke&&S.normalScale.value.negate()),b.displacementMap&&(S.displacementMap.value=b.displacementMap,e(b.displacementMap,S.displacementMapTransform),S.displacementScale.value=b.displacementScale,S.displacementBias.value=b.displacementBias),b.emissiveMap&&(S.emissiveMap.value=b.emissiveMap,e(b.emissiveMap,S.emissiveMapTransform)),b.specularMap&&(S.specularMap.value=b.specularMap,e(b.specularMap,S.specularMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest);let I=t.get(b),N=I.envMap,D=I.envMapRotation;N&&(S.envMap.value=N,S.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(D)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(z0),S.reflectivity.value=b.reflectivity,S.ior.value=b.ior,S.refractionRatio.value=b.refractionRatio),b.lightMap&&(S.lightMap.value=b.lightMap,S.lightMapIntensity.value=b.lightMapIntensity,e(b.lightMap,S.lightMapTransform)),b.aoMap&&(S.aoMap.value=b.aoMap,S.aoMapIntensity.value=b.aoMapIntensity,e(b.aoMap,S.aoMapTransform))}function r(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,b.map&&(S.map.value=b.map,e(b.map,S.mapTransform))}function a(S,b){S.dashSize.value=b.dashSize,S.totalSize.value=b.dashSize+b.gapSize,S.scale.value=b.scale}function l(S,b,I,N){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.size.value=b.size*I,S.scale.value=N*.5,b.map&&(S.map.value=b.map,e(b.map,S.uvTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function c(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.rotation.value=b.rotation,b.map&&(S.map.value=b.map,e(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,e(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function h(S,b){S.specular.value.copy(b.specular),S.shininess.value=Math.max(b.shininess,1e-4)}function f(S,b){b.gradientMap&&(S.gradientMap.value=b.gradientMap)}function x(S,b){S.metalness.value=b.metalness,b.metalnessMap&&(S.metalnessMap.value=b.metalnessMap,e(b.metalnessMap,S.metalnessMapTransform)),S.roughness.value=b.roughness,b.roughnessMap&&(S.roughnessMap.value=b.roughnessMap,e(b.roughnessMap,S.roughnessMapTransform)),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)}function y(S,b,I){S.ior.value=b.ior,b.diffuseRoughness>0&&(S.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=b.diffuseRoughnessMap,e(b.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),b.sheen>0&&(S.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),S.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(S.sheenColorMap.value=b.sheenColorMap,e(b.sheenColorMap,S.sheenColorMapTransform)),b.sheenRoughnessMap&&(S.sheenRoughnessMap.value=b.sheenRoughnessMap,e(b.sheenRoughnessMap,S.sheenRoughnessMapTransform))),b.clearcoat>0&&(S.clearcoat.value=b.clearcoat,S.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(S.clearcoatMap.value=b.clearcoatMap,e(b.clearcoatMap,S.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,e(b.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(S.clearcoatNormalMap.value=b.clearcoatNormalMap,e(b.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Ke&&S.clearcoatNormalScale.value.negate())),b.dispersion>0&&(S.dispersion.value=b.dispersion),b.retroreflectivity>0&&(S.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(S.iridescence.value=b.iridescence,S.iridescenceIOR.value=b.iridescenceIOR,S.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(S.iridescenceMap.value=b.iridescenceMap,e(b.iridescenceMap,S.iridescenceMapTransform)),b.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=b.iridescenceThicknessMap,e(b.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),b.transmission>0&&(S.transmission.value=b.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),b.transmissionMap&&(S.transmissionMap.value=b.transmissionMap,e(b.transmissionMap,S.transmissionMapTransform)),S.thickness.value=b.thickness,b.thicknessMap&&(S.thicknessMap.value=b.thicknessMap,e(b.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=b.attenuationDistance,S.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(S.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(S.anisotropyMap.value=b.anisotropyMap,e(b.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=b.specularIntensity,S.specularColor.value.copy(b.specularColor),b.specularColorMap&&(S.specularColorMap.value=b.specularColorMap,e(b.specularColorMap,S.specularColorMapTransform)),b.specularIntensityMap&&(S.specularIntensityMap.value=b.specularIntensityMap,e(b.specularIntensityMap,S.specularIntensityMapTransform))}function _(S,b){b.matcap&&(S.matcap.value=b.matcap)}function w(S,b){let I=t.get(b).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xy(s,t,e,n){let i={},o={};function r(I,N){let D=N.program;n.uniformBlockBinding(I,D,i[I.id])}function a(I,N){let D=i[I.id];D===void 0&&(_(I),D=l(I),i[I.id]=D,I.addEventListener("dispose",S));let F=N.program;n.updateUBOMapping(I,F);let L=t.render.frame;o[I.id]!==L&&(c(I),o[I.id]=L)}function l(I){let N=s.createBuffer(),D=I.__size,F=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,D,F),s.bindBuffer(s.UNIFORM_BUFFER,null),N}function c(I){let N=i[I.id],D=I.uniforms,F=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let L=0,R=D.length;L<R;L++){let M=D[L];if(Array.isArray(M))for(let H=0,k=M.length;H<k;H++)h(M[H],L,H,F);else h(M,L,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(I,N,D,F){if(x(I,N,D,F)===!0){let L=I.__offset,R=I.value;if(Array.isArray(R)){let M=0;for(let H=0;H<R.length;H++){let k=R[H],V=w(k,!0);f(k,I.__data,M),M+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(R,I.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}function f(I,N,D){typeof I=="number"||typeof I=="boolean"?N[D]=I:I.isMatrix3?(N[D]=I.elements[0],N[D+1]=I.elements[1],N[D+2]=I.elements[2],N[D+3]=0,N[D+4]=I.elements[3],N[D+5]=I.elements[4],N[D+6]=I.elements[5],N[D+7]=0,N[D+8]=I.elements[6],N[D+9]=I.elements[7],N[D+10]=I.elements[8],N[D+11]=0):ArrayBuffer.isView(I)?N.set(I.subarray(0,N.length-D),D):I.toArray(N,D)}function x(I,N,D,F){let L=I.value,R=N+"_"+D;if(Array.isArray(L)){F[R]===void 0&&(F[R]=[]);let M=F[R],H=!1;for(let k=0;k<L.length;k++)y(L[k],M,k)===!0&&(H=!0);return H}return y(L,F,R)}function y(I,N,D){if(N[D]===void 0)return typeof I=="number"||typeof I=="boolean"?N[D]=I:ArrayBuffer.isView(I)?N[D]=I.slice():N[D]=I.clone(),!0;{let F=N[D];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return N[D]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(F.equals(I)===!1)return F.copy(I),!0}}return!1}function _(I){let N=I.uniforms,D=0,F=16;for(let R=0,M=N.length;R<M;R++){let H=Array.isArray(N[R])?N[R]:[N[R]];for(let k=0,V=H.length;k<V;k++){let j=H[k],tt=Array.isArray(j.value)?j.value:[j.value],W=Array.isArray(N[R])||Array.isArray(j.value),X=D;for(let O=0,it=tt.length;O<it;O++){let st=tt[O],ot=w(st,W),K=D%F,Ft=K%ot.boundary,ce=K+Ft;D+=Ft,ce!==0&&F-ce<ot.storage&&(D+=F-ce),O===0&&(X=D),D+=ot.storage}let $=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new $((D-X)/Float32Array.BYTES_PER_ELEMENT),j.__offset=X}}let L=D%F;return L>0&&(D+=F-L),I.__size=D,I.__cache={},this}function w(I,N){let D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=16,D.storage=48):I.isMatrix4?(D.boundary=16,D.storage=64):I.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(D.boundary=16,D.storage=I.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",I),N===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function S(I){let N=I.target;N.removeEventListener("dispose",S),s.deleteBuffer(i[N.id]),delete i[N.id],delete o[N.id]}function b(){for(let I in i)s.deleteBuffer(i[I]);i={},o={}}return{bind:r,update:a,dispose:b}}var My=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function yy(){return Ri===null&&(Ri=new dr(My,16,16,hs,_n),Ri.name="DFG_LUT",Ri.minFilter=Ln,Ri.magFilter=Ln,Ri.wrapS=Jn,Ri.wrapT=Jn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var pc=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:x=!1,outputBufferType:y=Un}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let w=y,S=new Set([zl,Ll,Il]),b=new Set([Un,ci,bo,Ls,Al,Cl]),I=new Uint32Array(4),N=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,L=null,R=[],M=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,V=!1,j=null,tt=null,W=null,X=null;this._outputColorSpace=en;let $=0,O=0,it=null,st=-1,ot=null,K=new Ne,Ft=new Ne,ce=null,dt=new pt(0),Tt=0,kt=e.width,Mt=e.height,xt=1,oe=null,Xe=null,Zt=new Ne(0,0,kt,Mt),_e=new Ne(0,0,kt,Mt),Re=!1,le=new es,ze=new nl,ke=!1,Se=!1,Ie=new ye,Pn=new z,$e=new Ne,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},d=!1;function v(){return it===null?xt:1}let u=n;function E(U,Q){return e.getContext(U,Q)}let g,p,m,T,C,B,P,A,q,at,lt,yt,vt,ct,ut,Ct,Ot,J,ht,_t,wt,Lt,zt;try{let U={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),u===null){let Q="webgl2";if(u=E(Q,U),u===null)throw E(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(U){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),te("WebGLRenderer: "+U.message),U}function jt(){g=new P1(u),g.init(),wt=new uy(u,g),p=new y1(u,g,t,wt),m=new hy(u,g),p.reversedDepthBuffer&&x&&m.buffers.depth.setReversed(!0),tt=u.createFramebuffer(),W=u.createFramebuffer(),X=u.createFramebuffer(),T=new z1(u),C=new $M,B=new dy(u,g,m,C,p,wt,T),P=new C1(k),A=new Lm(u),Lt=new x1(u,A),q=new I1(u,A,T,Lt),at=new N1(u,q,A,Lt,T),J=new D1(u,p,B),ut=new _1(C),lt=new JM(k,P,g,p,Lt,ut),yt=new gy(k,C),vt=new QM,ct=new sy(g),Ot=new g1(k,P,m,at,_,l),Ct=new cy(k,at,p),zt=new xy(u,T,p,m),ht=new M1(u,g,T),_t=new L1(u,g,T),T.programs=lt.programs,k.capabilities=p,k.extensions=g,k.properties=C,k.renderLists=vt,k.shadowMap=Ct,k.state=m,k.info=T}w!==Un&&(H=new H1(w,e.width,e.height,a,i,o));let Et=new Wd(k,u);this.xr=Et,this.getContext=function(){return u},this.getContextAttributes=function(){return u.getContextAttributes()},this.forceContextLoss=function(){let U=g.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=g.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(U){U===void 0||U===xt||(xt=U,this.setSize(kt,Mt,!1))},this.getSize=function(U){return U.set(kt,Mt)},this.setSize=function(U,Q,rt=!0){if(Et.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=U,Mt=Q,e.width=Math.floor(U*xt),e.height=Math.floor(Q*xt),rt===!0&&(e.style.width=U+"px",e.style.height=Q+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,U,Q)},this.getDrawingBufferSize=function(U){return U.set(kt*xt,Mt*xt).floor()},this.setDrawingBufferSize=function(U,Q,rt){kt=U,Mt=Q,xt=rt,e.width=Math.floor(U*rt),e.height=Math.floor(Q*rt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,U,Q)},this.setEffects=function(U){if(w===Un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Q=0;Q<U.length;Q++)if(U[Q].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(K)},this.getViewport=function(U){return U.copy(Zt)},this.setViewport=function(U,Q,rt,et){U.isVector4?Zt.set(U.x,U.y,U.z,U.w):Zt.set(U,Q,rt,et),m.viewport(K.copy(Zt).multiplyScalar(v()).round())},this.getScissor=function(U){return U.copy(_e)},this.setScissor=function(U,Q,rt,et){U.isVector4?_e.set(U.x,U.y,U.z,U.w):_e.set(U,Q,rt,et),m.scissor(Ft.copy(_e).multiplyScalar(v()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){m.setScissorTest(Re=U)},this.setOpaqueSort=function(U){oe=U},this.setTransparentSort=function(U){Xe=U},this.getClearColor=function(U){return U.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(U=!0,Q=!0,rt=!0){let et=0;if(U){let nt=!1;if(it!==null){let Pt=it.texture.format;nt=S.has(Pt)}if(nt){let Pt=it.texture.type,Gt=b.has(Pt),It=Ot.getClearColor(),Bt=Ot.getClearAlpha(),Jt=It.r,ie=It.g,Me=It.b;Gt?(I[0]=Jt,I[1]=ie,I[2]=Me,I[3]=Bt,u.clearBufferuiv(u.COLOR,0,I)):(N[0]=Jt,N[1]=ie,N[2]=Me,N[3]=Bt,u.clearBufferiv(u.COLOR,0,N))}else et|=u.COLOR_BUFFER_BIT}Q&&(et|=u.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=u.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&u.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),j=U},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H!==null&&H.dispose(),Ot.dispose(),vt.dispose(),ct.dispose(),B.dispose(),C.dispose(),P.dispose(),at.dispose(),q.dispose(),Lt.dispose(),zt.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",yu),Et.removeEventListener("sessionend",_u),Ms.stop()};function he(U){U.preventDefault(),Td("WebGLRenderer: Context Lost."),V=!0}function Yt(){Td("WebGLRenderer: Context Restored."),V=!1;let U=T.autoReset,Q=Ct.enabled,rt=Ct.autoUpdate,et=Ct.needsUpdate,nt=Ct.type;jt(),T.autoReset=U,Ct.enabled=Q,Ct.autoUpdate=rt,Ct.needsUpdate=et,Ct.type=nt}function Dt(U){te("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ue(U){let Q=U.target;Q.removeEventListener("dispose",ue),je(Q)}function je(U){ni(U),C.remove(U)}function ni(U){let Q=C.get(U).programs;Q!==void 0&&(Q.forEach(function(rt){lt.releaseProgram(rt)}),(U.isShaderMaterial||U.isNodeMaterial)&&lt.releaseShaderCache(U))}this.renderBufferDirect=function(U,Q,rt,et,nt,Pt){Q===null&&(Q=yn);let Gt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,It=gp(U,Q,rt,et,nt);m.setMaterial(et,Gt);let Bt=rt.index,Jt=1;if(et.wireframe===!0){if(Bt=q.getWireframeAttribute(rt),Bt===void 0)return;Jt=2}let ie=rt.drawRange,Me=rt.attributes.position,qt=ie.start*Jt,ge=(ie.start+ie.count)*Jt;Pt!==null&&(qt=Math.max(qt,Pt.start*Jt),ge=Math.min(ge,(Pt.start+Pt.count)*Jt)),Bt!==null?(qt=Math.max(qt,0),ge=Math.min(ge,Bt.count)):Me!=null&&(qt=Math.max(qt,0),ge=Math.min(ge,Me.count));let Ze=ge-qt;if(Ze<0||Ze===1/0)return;Lt.setup(nt,et,It,rt,Bt);let He,De=ht;if(Bt!==null&&(He=A.get(Bt),De=_t,De.setIndex(He)),nt.isMesh)et.wireframe===!0?(m.setLineWidth(et.wireframeLinewidth*v()),De.setMode(u.LINES)):De.setMode(u.TRIANGLES);else if(nt.isLine){let vn=et.linewidth;vn===void 0&&(vn=1),m.setLineWidth(vn*v()),nt.isLineSegments?De.setMode(u.LINES):nt.isLineLoop?De.setMode(u.LINE_LOOP):De.setMode(u.LINE_STRIP)}else nt.isPoints?De.setMode(u.POINTS):nt.isSprite&&De.setMode(u.TRIANGLES);if(nt.isBatchedMesh)if(g.get("WEBGL_multi_draw"))De.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let vn=nt._multiDrawStarts,Vt=nt._multiDrawCounts,In=nt._multiDrawCount,we=Bt?A.get(Bt).bytesPerElement:1,ys=C.get(et).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)ys.setValue(u,"_gl_DrawID",Sn),De.render(vn[Sn]/we,Vt[Sn])}else if(nt.isInstancedMesh)De.renderInstances(qt,Ze,nt.count);else if(rt.isInstancedBufferGeometry){let vn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Vt=Math.min(rt.instanceCount,vn);De.renderInstances(qt,Ze,Vt)}else De.render(qt,Ze)};function Mu(U,Q,rt,et){j!==null&&U.isNodeMaterial&&j.setObject(et,U),ke===!0&&ut.setState(U,rt,!1),U.transparent===!0&&U.side===se&&U.forceSinglePass===!1?(U.side=Ke,U.needsUpdate=!0,Yo(U,Q,et),U.side=ls,U.needsUpdate=!0,Yo(U,Q,et),U.side=se):Yo(U,Q,et)}this.compile=function(U,Q,rt=null){rt===null&&(rt=U),j!==null&&j.renderStart(U,Q,rt),L=ct.get(rt),L.init(Q),M.push(L),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Q.layers)&&(L.pushLight(nt),nt.castShadow&&L.pushShadow(nt))}),U!==rt&&U.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Q.layers)&&(L.pushLight(nt),nt.castShadow&&L.pushShadow(nt))}),L.setupLights(),j!==null&&j.updateLights(L.state.lightsArray),Se=this.localClippingEnabled,ke=ut.init(this.clippingPlanes,Se),ke===!0&&ut.setGlobalState(this.clippingPlanes,Q),j!==null&&Ct.render(L.state.shadowsArray,rt,Q);let et=new Set;return U.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Pt=nt.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let It=Pt[Gt];Mu(It,rt,Q,nt),et.add(It)}else Mu(Pt,rt,Q,nt),et.add(Pt)}),L=M.pop(),j!==null&&j.renderEnd(),et},this.compileAsync=function(U,Q,rt=null){let et=this.compile(U,Q,rt);return new Promise(nt=>{function Pt(){if(et.forEach(function(Gt){let Bt=C.get(Gt).currentProgram;(Bt===void 0||Bt.isReady())&&et.delete(Gt)}),et.size===0){nt(U);return}setTimeout(Pt,10)}g.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let wh=null;function pp(U){wh&&wh(U)}function yu(){Ms.stop()}function _u(){Ms.start()}let Ms=new S0;Ms.setAnimationLoop(pp),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(U){wh=U,Et.setAnimationLoop(U),U===null?Ms.stop():Ms.start()},Et.addEventListener("sessionstart",yu),Et.addEventListener("sessionend",_u),this.render=function(U,Q){if(Q!==void 0&&Q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;j!==null&&j.renderStart(U,Q);let rt=Et.enabled===!0&&Et.isPresenting===!0,et=H!==null&&(it===null||rt)&&H.begin(k,it);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Q),Q=Et.getCamera()),U.isScene===!0&&U.onBeforeRender(k,U,Q,it),L=ct.get(U,M.length),L.init(Q),L.state.textureUnits=B.getTextureUnits(),M.push(L),Ie.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ze.setFromArrayCamera(Q):le.setFromProjectionMatrix(Ie,$n,Q.reversedDepth),Se=this.localClippingEnabled,ke=ut.init(this.clippingPlanes,Se),F=vt.get(U,R.length),F.init(),R.push(F),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Gt=k.xr.getDepthSensingMesh();Gt!==null&&Th(Gt,Q,-1/0,k.sortObjects)}Th(U,Q,0,k.sortObjects),F.finish(),j!==null&&j.updateLights(L.state.lightsArray),k.sortObjects===!0&&F.sort(oe,Xe),d=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,d&&Ot.addToRenderList(F,U),this.info.autoReset===!0&&this.info.reset(),ke===!0&&ut.beginShadows();let nt=L.state.shadowsArray;if(Ct.render(nt,U,Q),ke===!0&&ut.endShadows(),(et&&H.hasRenderPass())===!1){let Gt=F.opaque,It=F.transmissive;if(L.setupLights(),Q.isArrayCamera){let Bt=Q.cameras;if(It.length>0)for(let Jt=0,ie=Bt.length;Jt<ie;Jt++){let Me=Bt[Jt];vu(Gt,It,U,Me)}d&&Ot.render(U);for(let Jt=0,ie=Bt.length;Jt<ie;Jt++){let Me=Bt[Jt];Eu(F,U,Me,Me.viewport)}}else It.length>0&&vu(Gt,It,U,Q),d&&Ot.render(U),Eu(F,U,Q)}it!==null&&O===0&&(B.updateMultisampleRenderTarget(it),B.updateRenderTargetMipmap(it)),et&&H.end(k),U.isScene===!0&&U.onAfterRender(k,U,Q),Lt.resetDefaultState(),st=-1,ot=null,M.pop(),M.length>0?(L=M[M.length-1],B.setTextureUnits(L.state.textureUnits),ke===!0&&ut.setGlobalState(k.clippingPlanes,L.state.camera)):L=null,R.pop(),R.length>0?F=R[R.length-1]:F=null,j!==null&&j.renderEnd()};function Th(U,Q,rt,et){if(U.visible===!1)return;if(U.layers.test(Q.layers)){if(U.isGroup)rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Q);else if(U.isLight)L.pushLight(U),U.castShadow&&L.pushShadow(U);else if(U.isSprite){let Gt=Q.isArrayCamera?ze:le;if(!U.frustumCulled||U.intersectsFrustum(Gt)){et&&$e.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ie);let It=at.update(U),Bt=U.material;Bt.visible&&F.push(U,It,Bt,rt,$e.z,null,Q)}}else if(U.isMesh||U.isLine||U.isPoints){let Gt=Q.isArrayCamera?ze:le;if(!U.frustumCulled||U.intersectsFrustum(Gt)){let It=at.update(U),Bt=U.material;if(et&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$e.copy(U.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),$e.copy(It.boundingSphere.center)),$e.applyMatrix4(U.matrixWorld).applyMatrix4(Ie)),Array.isArray(Bt)){let Jt=It.groups;for(let ie=0,Me=Jt.length;ie<Me;ie++){let qt=Jt[ie],ge=Bt[qt.materialIndex];ge&&ge.visible&&F.push(U,It,ge,rt,$e.z,qt,Q)}}else Bt.visible&&F.push(U,It,Bt,rt,$e.z,null,Q)}}}let Pt=U.children;for(let Gt=0,It=Pt.length;Gt<It;Gt++)Th(Pt[Gt],Q,rt,et)}function Eu(U,Q,rt,et){let{opaque:nt,transmissive:Pt,transparent:Gt}=U;L.setupLightsView(rt),ke===!0&&ut.setGlobalState(k.clippingPlanes,rt),et&&m.viewport(K.copy(et)),nt.length>0&&ra(nt,Q,rt),Pt.length>0&&ra(Pt,Q,rt),Gt.length>0&&ra(Gt,Q,rt),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function vu(U,Q,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[et.id]===void 0){let qt=g.has("EXT_color_buffer_half_float")||g.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[et.id]=new cn(1,1,{generateMipmaps:!0,type:qt?_n:Un,minFilter:Is,samples:Math.max(4,p.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Pt=L.state.transmissionRenderTarget[et.id],Gt=et.viewport||K;Pt.setSize(Gt.z*k.transmissionResolutionScale,Gt.w*k.transmissionResolutionScale);let It=k.getRenderTarget(),Bt=k.getActiveCubeFace(),Jt=k.getActiveMipmapLevel();k.setRenderTarget(Pt),k.getClearColor(dt),Tt=k.getClearAlpha(),Tt<1&&k.setClearColor(16777215,.5),k.clear(),d&&Ot.render(rt);let ie=k.toneMapping;k.toneMapping=wi;let Me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),L.setupLightsView(et),ke===!0&&ut.setGlobalState(k.clippingPlanes,et),ra(U,rt,et),B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt),g.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ge=0,Ze=Q.length;ge<Ze;ge++){let He=Q[ge],{object:De,geometry:vn,material:Vt,group:In}=He;if(Vt.side===se&&De.layers.test(et.layers)){let we=Vt.side;Vt.side=Ke,Vt.needsUpdate=!0,Su(De,rt,et,vn,Vt,In),Vt.side=we,Vt.needsUpdate=!0,qt=!0}}qt===!0&&(B.updateMultisampleRenderTarget(Pt),B.updateRenderTargetMipmap(Pt))}k.setRenderTarget(It,Bt,Jt),k.setClearColor(dt,Tt),Me!==void 0&&(et.viewport=Me),k.toneMapping=ie}function ra(U,Q,rt){let et=Q.isScene===!0?Q.overrideMaterial:null;for(let nt=0,Pt=U.length;nt<Pt;nt++){let Gt=U[nt],{object:It,geometry:Bt,group:Jt}=Gt,ie=Gt.material;ie.allowOverride===!0&&et!==null&&(ie=et),It.layers.test(rt.layers)&&Su(It,Q,rt,Bt,ie,Jt)}}function Su(U,Q,rt,et,nt,Pt){j!==null&&nt.isNodeMaterial&&j.setObject(U,nt),U.onBeforeRender(k,Q,rt,et,nt,Pt),U.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),nt.onBeforeRender(k,Q,rt,et,U,Pt),nt.transparent===!0&&nt.side===se&&nt.forceSinglePass===!1?(nt.side=Ke,nt.needsUpdate=!0,k.renderBufferDirect(rt,Q,et,nt,U,Pt),nt.side=ls,nt.needsUpdate=!0,k.renderBufferDirect(rt,Q,et,nt,U,Pt),nt.side=se):k.renderBufferDirect(rt,Q,et,nt,U,Pt),U.onAfterRender(k,Q,rt,et,nt,Pt)}function bu(U){let Q=0;for(let rt of U)rt.texture!==null&&Q++;return Q}function Yo(U,Q,rt){Q.isScene!==!0&&(Q=yn);let et=C.get(U),nt=L.state.lights,Pt=L.state.shadowsArray,Gt=nt.state.version,It=lt.getParameters(U,nt.state,Pt,Q,rt,L.state.lightProbeGridArray),Bt=lt.getProgramCacheKey(It),Jt=et.programs;et.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Q.environment:null,et.fog=Q.fog;let ie=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;et.envMap=P.get(U.envMap||et.environment,ie),et.envMapRotation=et.environment!==null&&U.envMap===null?Q.environmentRotation:U.envMapRotation,Jt===void 0&&(U.addEventListener("dispose",ue),Jt=new Map,et.programs=Jt,et.programVariants=new Map);let Me=Jt.get(Bt);if(Me!==void 0){if(et.currentProgram===Me&&et.lightsStateVersion===Gt)return Tu(U,It),Me}else It.uniforms=lt.getUniforms(U),j!==null&&U.isNodeMaterial&&j.build(U,rt,It),U.onBeforeCompile(It,k),Me=lt.acquireProgram(It,Bt),Jt.set(Bt,Me),et.uniforms=It.uniforms;let qt=et.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(qt.clippingPlanes=ut.uniform),Tu(U,It),et.needsLights=Mp(U),et.lightsStateVersion=Gt,et.needsLights&&(qt.ambientLightColor.value=nt.state.ambient,qt.sunLights.value=nt.state.sun,qt.sunLightShadows.value=nt.state.sunShadow,qt.directionalLights.value=nt.state.directional,qt.directionalLightShadows.value=nt.state.directionalShadow,qt.spotLights.value=nt.state.spot,qt.spotLightShadows.value=nt.state.spotShadow,qt.rectAreaLights.value=nt.state.rectArea,qt.ltc_1.value=nt.state.rectAreaLTC1,qt.ltc_2.value=nt.state.rectAreaLTC2,qt.pointLights.value=nt.state.point,qt.pointLightShadows.value=nt.state.pointShadow,qt.hemisphereLights.value=nt.state.hemi,qt.sunShadowMatrix.value=nt.state.sunShadowMatrix,qt.sunShadowCascade.value=nt.state.sunShadowCascade,qt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,qt.spotLightMatrix.value=nt.state.spotLightMatrix,qt.spotLightMap.value=nt.state.spotLightMap,qt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=bu(L.state.lightProbeGridArray),et.currentProgram=Me,et.uniformsList=null,Me}function mp(U,Q,rt,et,nt){let Pt=C.get(U),Gt=Pt.currentProgram.id+","+et+","+nt,It=Pt.programVariants.get(Gt);return It===void 0?(It=Yo(U,Q,rt),Pt.programVariants.set(Gt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=et,Pt.toneMapping=nt),It}function wu(U){if(U.uniformsList===null){let Q=U.currentProgram.getUniforms();U.uniformsList=Ro.seqWithValue(Q.seq,U.uniforms)}return U.uniformsList}function Tu(U,Q){let rt=C.get(U);rt.outputColorSpace=Q.outputColorSpace,rt.batching=Q.batching,rt.batchingColor=Q.batchingColor,rt.instancing=Q.instancing,rt.instancingColor=Q.instancingColor,rt.instancingMorph=Q.instancingMorph,rt.skinning=Q.skinning,rt.morphTargets=Q.morphTargets,rt.morphNormals=Q.morphNormals,rt.morphColors=Q.morphColors,rt.morphTargetsCount=Q.morphTargetsCount,rt.numClippingPlanes=Q.numClippingPlanes,rt.numIntersection=Q.numClipIntersection,rt.vertexAlphas=Q.vertexAlphas,rt.vertexTangents=Q.vertexTangents,rt.toneMapping=Q.toneMapping}function gp(U,Q,rt,et,nt){Q.isScene!==!0&&(Q=yn),B.resetTextureUnits();let Pt=Q.fog,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Q.environment:null,It=it===null?k.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:xe.workingColorSpace,Bt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Jt=P.get(et.envMap||Gt,Bt),ie=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Me=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),qt=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,Ze=!!rt.morphAttributes.color,He=wi;et.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(He=k.toneMapping);let De=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,vn=De!==void 0?De.length:0,Vt=C.get(et),In=L.state.lights;if(ke===!0&&(Se===!0||U!==ot)){let Oe=U===ot&&et.id===st;ut.setState(et,U,Oe)}let we=!1,ys=!1;et.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==In.state.version||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==Jt||et.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ut.numPlanes||Vt.numIntersection!==ut.numIntersection)||Vt.vertexAlphas!==ie||Vt.vertexTangents!==Me||Vt.morphTargets!==qt||Vt.morphNormals!==ge||Vt.morphColors!==Ze||Vt.morphTargetsCount!==vn||Vt.numLightProbeGrids!==bu(L.state.lightProbeGridArray)?we=!0:(Vt.outputColorSpace!==It||Vt.toneMapping!==He)&&(ys=!0):(we=!0,Vt.__version=et.version);let Sn=Vt.currentProgram;(we===!0||ys===!0)&&(Sn=ys===!0?mp(et,Q,nt,It,He):Yo(et,Q,nt),j&&et.isNodeMaterial&&j.onUpdateProgram(et,Sn,Vt));let aa=!1,$i=!1,_s=!1,Ee=Sn.getUniforms(),fn=Vt.uniforms;if(m.useProgram(Sn.program)&&(aa=!0,$i=!0,_s=!0),et.id!==st&&(st=et.id,$i=!0),aa||ot!==U){m.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ee.setValue(u,"projectionMatrix",U.projectionMatrix),Ee.setValue(u,"viewMatrix",U.matrixWorldInverse);let an=Ee.map.cameraPosition;an!==void 0&&an.setValue(u,Pn.setFromMatrixPosition(U.matrixWorld)),p.logarithmicDepthBuffer&&Ee.setValue(u,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(u,"isOrthographic",U.isOrthographicCamera===!0),ot!==U&&(ot=U,$i=!0,_s=!0)}if(Vt.needsLights&&(In.state.sunShadowMap.length>0&&Ee.setValue(u,"sunShadowMap",In.state.sunShadowMap,B),In.state.directionalShadowMap.length>0&&Ee.setValue(u,"directionalShadowMap",In.state.directionalShadowMap,B),In.state.spotShadowMap.length>0&&Ee.setValue(u,"spotShadowMap",In.state.spotShadowMap,B),In.state.pointShadowMap.length>0&&Ee.setValue(u,"pointShadowMap",In.state.pointShadowMap,B)),nt.isSkinnedMesh){Ee.setOptional(u,nt,"bindMatrix"),Ee.setOptional(u,nt,"bindMatrixInverse");let Oe=nt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ee.setValue(u,"boneTexture",Oe.boneTexture,B))}nt.isBatchedMesh&&(Ee.setOptional(u,nt,"batchingTexture"),Ee.setValue(u,"batchingTexture",nt._matricesTexture,B),Ee.setOptional(u,nt,"batchingIdTexture"),Ee.setValue(u,"batchingIdTexture",nt._indirectTexture,B),Ee.setOptional(u,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(u,"batchingColorTexture",nt._colorsTexture,B));let ii=rt.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&J.update(nt,rt,Sn),($i||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,Ee.setValue(u,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Q.environment!==null&&(fn.envMapIntensity.value=Q.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=yy()),$i){if(Ee.setValue(u,"toneMappingExposure",k.toneMappingExposure),Vt.needsLights&&xp(fn,_s),Pt&&et.fog===!0&&yt.refreshFogUniforms(fn,Pt),yt.refreshMaterialUniforms(fn,et,xt,Mt,L.state.transmissionRenderTarget[U.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Oe=D,an=0;for(let mi of L.state.lightProbeGridArray)mi.texture!==null&&(Oe.textures[an]=mi.texture,Oe.min[an]=mi.boundingBox.min,Oe.max[an]=mi.boundingBox.max,Oe.resolution[an]=mi.resolution,Oe.intensity[an]=mi.intensity,an++);for(let mi in Oe)Oe[mi].length=an;fn.probesSH.value=Oe.textures,fn.probesMin.value=Oe.min,fn.probesMax.value=Oe.max,fn.probesResolution.value=Oe.resolution,fn.probesIntensity.value=Oe.intensity}Ro.upload(u,wu(Vt),fn,B)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ro.upload(u,wu(Vt),fn,B),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(u,"center",nt.center),Ee.setValue(u,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(u,"normalMatrix",nt.normalMatrix),Ee.setValue(u,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Oe=et.uniformsGroups;for(let an=0,mi=Oe.length;an<mi;an++){let Au=Oe[an];zt.update(Au,Sn),zt.bind(Au,Sn)}}return Sn}function xp(U,Q){U.ambientLightColor.needsUpdate=Q,U.sunLights.needsUpdate=Q,U.sunLightShadows.needsUpdate=Q,U.directionalLights.needsUpdate=Q,U.directionalLightShadows.needsUpdate=Q,U.pointLights.needsUpdate=Q,U.pointLightShadows.needsUpdate=Q,U.spotLights.needsUpdate=Q,U.spotLightShadows.needsUpdate=Q,U.rectAreaLights.needsUpdate=Q,U.hemisphereLights.needsUpdate=Q}function Mp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(U,Q,rt){let et=C.get(U);et.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),C.get(U.texture).__webglTexture=Q,C.get(U.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Q){let rt=C.get(U);rt.__webglFramebuffer=Q,rt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(U,Q=0,rt=0){it=U,$=Q,O=rt;let et=null,nt=!1,Pt=!1;if(U){let It=C.get(U);if(It.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(u.FRAMEBUFFER,It.__webglFramebuffer),K.copy(U.viewport),Ft.copy(U.scissor),ce=U.scissorTest,m.viewport(K),m.scissor(Ft),m.setScissorTest(ce),st=-1;return}else if(It.__webglFramebuffer===void 0)B.setupRenderTarget(U);else if(It.__hasExternalTextures)B.rebindTextures(U,C.get(U.texture).__webglTexture,C.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ie=U.depthTexture;if(It.__boundDepthTexture!==ie){if(ie!==null&&C.has(ie)&&(U.width!==ie.image.width||U.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(U)}}let Bt=U.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Pt=!0);let Jt=C.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?et=Jt[Q][rt]:et=Jt[Q],nt=!0):U.samples>0&&B.useMultisampledRTT(U)===!1?et=C.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?et=Jt[rt]:et=Jt,K.copy(U.viewport),Ft.copy(U.scissor),ce=U.scissorTest}else K.copy(Zt).multiplyScalar(xt).round(),Ft.copy(_e).multiplyScalar(xt).round(),ce=Re;if(rt!==0&&(et=tt),m.bindFramebuffer(u.FRAMEBUFFER,et)&&m.drawBuffers(U,et),m.viewport(K),m.scissor(Ft),m.setScissorTest(ce),nt){let It=C.get(U.texture);u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It.__webglTexture,rt)}else if(Pt){let It=Q;for(let Bt=0;Bt<U.textures.length;Bt++){let Jt=C.get(U.textures[Bt]);u.framebufferTextureLayer(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0+Bt,Jt.__webglTexture,rt,It)}}else if(U!==null&&rt!==0){let It=C.get(U.texture);u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,It.__webglTexture,rt)}st=-1};function Ru(U){let Q=C.get(U);return(Q.__readFormat!==U.format||Q.__readType!==U.type)&&(Q.__readFormat=U.format,Q.__readType=U.type,Q.__formatReadable=p.textureFormatReadable(U.format),Q.__typeReadable=p.textureTypeReadable(U.type)),Q}this.readRenderTargetPixels=function(U,Q,rt,et,nt,Pt,Gt,It=0){if(!(U&&U.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=C.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let Jt=m.getBoundFramebuffer(u.READ_FRAMEBUFFER);m.bindFramebuffer(u.READ_FRAMEBUFFER,Bt);try{let ie=U.textures[It],Me=ie.format,qt=ie.type;U.textures.length>1&&u.readBuffer(u.COLOR_ATTACHMENT0+It);let ge=Ru(ie);if(ge.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=U.width-et&&rt>=0&&rt<=U.height-nt&&u.readPixels(Q,rt,et,nt,wt.convert(Me),wt.convert(qt),Pt)}finally{m.bindFramebuffer(u.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(U,Q,rt,et,nt,Pt,Gt,It=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=C.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(Q>=0&&Q<=U.width-et&&rt>=0&&rt<=U.height-nt){let Jt=m.getBoundFramebuffer(u.READ_FRAMEBUFFER);m.bindFramebuffer(u.READ_FRAMEBUFFER,Bt);let ie=U.textures[It],Me=ie.format,qt=ie.type;U.textures.length>1&&u.readBuffer(u.COLOR_ATTACHMENT0+It);let ge=Ru(ie);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=u.createBuffer();u.bindBuffer(u.PIXEL_PACK_BUFFER,Ze),u.bufferData(u.PIXEL_PACK_BUFFER,Pt.byteLength,u.STREAM_READ),u.readPixels(Q,rt,et,nt,wt.convert(Me),wt.convert(qt),0),u.bindBuffer(u.PIXEL_PACK_BUFFER,null),m.bindFramebuffer(u.READ_FRAMEBUFFER,Jt);let He=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0);return u.flush(),await Jf(u,He,4),u.bindBuffer(u.PIXEL_PACK_BUFFER,Ze),u.getBufferSubData(u.PIXEL_PACK_BUFFER,0,Pt),u.bindBuffer(u.PIXEL_PACK_BUFFER,null),u.deleteBuffer(Ze),u.deleteSync(He),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Q=null,rt=0){let et=Math.pow(2,-rt),nt=Math.floor(U.image.width*et),Pt=Math.floor(U.image.height*et),Gt=Q!==null?Q.x:0,It=Q!==null?Q.y:0;B.setTexture2D(U,0),m.activeTexture(u.TEXTURE0),u.copyTexSubImage2D(u.TEXTURE_2D,rt,0,0,Gt,It,nt,Pt),m.unbindTexture()},this.copyTextureToTexture=function(U,Q,rt=null,et=null,nt=0,Pt=0){let Gt,It,Bt,Jt,ie,Me,qt,ge,Ze,He=U.isCompressedTexture?U.mipmaps[Pt]:U.image;if(rt!==null)Gt=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Bt=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ie=rt.min.y,Me=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-nt);Gt=Math.floor(U.width*Ee),It=Math.floor(U.height*Ee),U.isDataArrayTexture?Bt=He.depth:U.isData3DTexture?Bt=Math.floor(He.depth*Ee):Bt=1,Jt=0,ie=0,Me=0}et!==null?(qt=et.x,ge=et.y,Ze=et.z):(qt=0,ge=0,Ze=0);let De=wt.convert(Q.format),vn=wt.convert(Q.type),Vt;Q.isData3DTexture?(B.setTexture3D(Q,0),Vt=u.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(B.setTexture2DArray(Q,0),Vt=u.TEXTURE_2D_ARRAY):(B.setTexture2D(Q,0),Vt=u.TEXTURE_2D),m.activeTexture(u.TEXTURE0),m.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,Q.flipY),m.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),m.pixelStorei(u.UNPACK_ALIGNMENT,Q.unpackAlignment);let In=m.getParameter(u.UNPACK_ROW_LENGTH),we=m.getParameter(u.UNPACK_IMAGE_HEIGHT),ys=m.getParameter(u.UNPACK_SKIP_PIXELS),Sn=m.getParameter(u.UNPACK_SKIP_ROWS),aa=m.getParameter(u.UNPACK_SKIP_IMAGES);m.pixelStorei(u.UNPACK_ROW_LENGTH,He.width),m.pixelStorei(u.UNPACK_IMAGE_HEIGHT,He.height),m.pixelStorei(u.UNPACK_SKIP_PIXELS,Jt),m.pixelStorei(u.UNPACK_SKIP_ROWS,ie),m.pixelStorei(u.UNPACK_SKIP_IMAGES,Me);let $i=U.isDataArrayTexture||U.isData3DTexture,_s=Q.isDataArrayTexture||Q.isData3DTexture;if(U.isDepthTexture){let Ee=C.get(U),fn=C.get(Q),ii=C.get(Ee.__renderTarget),Oe=C.get(fn.__renderTarget);m.bindFramebuffer(u.READ_FRAMEBUFFER,ii.__webglFramebuffer),m.bindFramebuffer(u.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let an=0;an<Bt;an++)$i&&(u.framebufferTextureLayer(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,C.get(U).__webglTexture,nt,Me+an),u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,C.get(Q).__webglTexture,Pt,Ze+an)),u.blitFramebuffer(Jt,ie,Jt+Gt,ie+It,qt,ge,qt+Gt,ge+It,u.DEPTH_BUFFER_BIT,u.NEAREST);m.bindFramebuffer(u.READ_FRAMEBUFFER,null),m.bindFramebuffer(u.DRAW_FRAMEBUFFER,null)}else if(nt!==0||U.isRenderTargetTexture||C.has(U)){let Ee=C.get(U),fn=C.get(Q);m.bindFramebuffer(u.READ_FRAMEBUFFER,W),m.bindFramebuffer(u.DRAW_FRAMEBUFFER,X);for(let ii=0;ii<Bt;ii++)$i?u.framebufferTextureLayer(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,Me+ii):u.framebufferTexture2D(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,Ee.__webglTexture,nt),_s?u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,fn.__webglTexture,Pt,Ze+ii):u.framebufferTexture2D(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,fn.__webglTexture,Pt),nt!==0?u.blitFramebuffer(Jt,ie,Jt+Gt,ie+It,qt,ge,qt+Gt,ge+It,u.COLOR_BUFFER_BIT,u.NEAREST):_s?u.copyTexSubImage3D(Vt,Pt,qt,ge,Ze+ii,Jt,ie,Gt,It):u.copyTexSubImage2D(Vt,Pt,qt,ge,Jt,ie,Gt,It);m.bindFramebuffer(u.READ_FRAMEBUFFER,null),m.bindFramebuffer(u.DRAW_FRAMEBUFFER,null)}else _s?U.isDataTexture||U.isData3DTexture?u.texSubImage3D(Vt,Pt,qt,ge,Ze,Gt,It,Bt,De,vn,He.data):Q.isCompressedArrayTexture?u.compressedTexSubImage3D(Vt,Pt,qt,ge,Ze,He.width,He.height,Bt,De,He.data):u.texSubImage3D(Vt,Pt,qt,ge,Ze,Gt,It,Bt,De,vn,He):U.isDataTexture?u.texSubImage2D(u.TEXTURE_2D,Pt,qt,ge,Gt,It,De,vn,He.data):U.isCompressedTexture?u.compressedTexSubImage2D(u.TEXTURE_2D,Pt,qt,ge,He.width,He.height,De,He.data):u.texSubImage2D(u.TEXTURE_2D,Pt,qt,ge,Gt,It,De,vn,He);m.pixelStorei(u.UNPACK_ROW_LENGTH,In),m.pixelStorei(u.UNPACK_IMAGE_HEIGHT,we),m.pixelStorei(u.UNPACK_SKIP_PIXELS,ys),m.pixelStorei(u.UNPACK_SKIP_ROWS,Sn),m.pixelStorei(u.UNPACK_SKIP_IMAGES,aa),Pt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&u.generateMipmap(Vt),m.unbindTexture()},this.initRenderTarget=function(U){C.get(U).__webglFramebuffer===void 0&&B.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?B.setTextureCube(U,0):U.isData3DTexture?B.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?B.setTexture2DArray(U,0):B.setTexture2D(U,0),m.unbindTexture()},this.resetState=function(){$=0,O=0,it=null,m.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_y=new As(-1,1,1,-1,0,1),Xd=class extends ve{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},Ey=new Xd,ds=class{constructor(t){this._mesh=new G(Ey,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_y)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xc=class extends Xn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vi.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zr=class extends Xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}},Mc=class extends Xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var yc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(Io),this.copyPass.material.blending=ki,this.timer=new wr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,o=this.passes.length;i<o;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zr!==void 0&&(r instanceof Zr?n=!0:r instanceof Mc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _c=class extends Xn{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}};var D0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Lo=class s extends Xn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(o,r,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new cn(o,r,{type:_n,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let x=new cn(o,r,{type:_n,depthBuffer:!1});x.texture.name="UnrealBloomPass.v"+h,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),o=Math.round(o/2),r=Math.round(r/2)}let a=D0;this.highPassUniforms=Vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(Io.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,premultipliedAlpha:!0,blending:re,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let i=[],o=[];for(let r=1;r<t;r+=2){let a=e[r],l=r+1<t?e[r+1]:0,c=a+l;i.push((r*a+(r+1)*l)/c),o.push(c)}return new Ve({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}};Lo.BlurDirectionX=new Rt(1,0);Lo.BlurDirectionY=new Rt(0,1);var Jr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ec=class extends Xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vi.clone(Jr.uniforms),this.material=new _o({name:Jr.name,uniforms:this.uniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vc=class extends Ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new mt;t.deleteAttribute("uv");let e=new Xt({side:Ke}),n=new Xt,i=new Wn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let o=new G(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new Qn(t,n,6),a=new pn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let l=new G(t,zo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new G(t,zo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new G(t,zo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new G(t,zo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let x=new G(t,zo(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let y=new G(t,zo(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zo(s){return new yr({color:0,emissive:16777215,emissiveIntensity:s})}function qd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let f=s[h],x=0,y=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in f.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(f.attributes[_]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in f.morphAttributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==s[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(f.morphAttributes[_]),y++}if(y!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0,f=[];for(let x=0;x<s.length;++x){let y=s[x].index;for(let _=0;_<y.count;++_)f.push(y.getX(_)+h);h+=s[x].attributes.position.count}l.setIndex(f)}for(let h in o){let f=N0(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let x=0;x<f;++x){let y=[];for(let w=0;w<r[h].length;++w)y.push(r[h][w][x]);let _=N0(y);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function N0(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}let r=new t(o),a=new qe(r,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let x=0,y=h.count;x<y;x++)for(let _=0;_<e;_++){let w=h.getComponent(x,_);a.setComponent(x+f,_,w)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var vy=new Float64Array(1),U2=new Int32Array(vy.buffer);var di=5.5,us=4.2,B0=5.5,Sy=4.2,nn=1,H0=32,Sc=Math.PI/2;function bc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var No=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new ye,this.q=new ln,this.e=new Dn,this.vp=new z,this.vs=new z,this.onImpact=null,this.onStep=null,this.dmin=1e9,this.dmax=-1,this.ready=!1}set(t,e,n,i,o,r,a,l,c,h){let f=t*3;this.p[f]=e,this.p[f+1]=n,this.p[f+2]=i,this.r[f]=o,this.r[f+1]=r,this.r[f+2]=a,this.s[f]=l,this.s[f+1]=c,this.s[f+2]=h,this.o[f]=e,this.o[f+1]=n,this.o[f+2]=i,this.s0[f]=l,this.s0[f+1]=c,this.s0[f+2]=h,this.write(t)}write(t){t<this.dmin&&(this.dmin=t),t>this.dmax&&(this.dmax=t);let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,i,o=1){if(this.state[t]!==0)return!1;this.state[t]=1;let r=t*3;return this.v[r]=e,this.v[r+1]=n,this.v[r+2]=i,this.w[r]=(Math.random()-.5)*6*o,this.w[r+1]=(Math.random()-.5)*6*o,this.w[r+2]=(Math.random()-.5)*6*o,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],i=e*e;for(let o=0;o<this.n;o++){if(this.state[o]===0||this.state[o]===4)continue;let r=o*3,a=this.o[r]-t.x,l=this.o[r+2]-t.z;a*a+l*l>i||(this.ps[r]=this.p[r],this.ps[r+1]=this.p[r+1],this.ps[r+2]=this.p[r+2],this.rs[r]=this.r[r],this.rs[r+1]=this.r[r+1],this.rs[r+2]=this.r[r+2],this.state[o]===3&&(this.ps[r]=this.o[r],this.ps[r+1]=this.o[r+1]+60,this.ps[r+2]=this.o[r+2]),this.s[r]=this.s0[r],this.s[r+1]=this.s0[r+1],this.s[r+2]=this.s0[r+2],this.state[o]=4,this.age[o]=0,this.rew.push(o),n.push(o))}return n}update(t){let{p:e,v:n,r:i,w:o,active:r}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let c=this.rew[l],h=c*3;this.age[c]+=t/1.5,a=!0;let f=Math.min(1,this.age[c]),x=f*f*(3-2*f);e[h]=this.ps[h]+(this.o[h]-this.ps[h])*x,e[h+1]=this.ps[h+1]+(this.o[h+1]-this.ps[h+1])*x,e[h+2]=this.ps[h+2]+(this.o[h+2]-this.ps[h+2])*x,i[h]=this.rs[h]*(1-x),i[h+1]=this.rs[h+1]*(1-x),i[h+2]=this.rs[h+2]*(1-x),f>=1&&(i[h]=i[h+1]=i[h+2]=0,this.state[c]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(c)),this.write(c)}for(let l=r.length-1;l>=0;l--){let c=r[l];if(this.state[c]!==1){r[l]=r[r.length-1],r.pop();continue}let h=c*3;if(a=!0,n[h+1]-=H0*t,e[h]+=n[h]*t,e[h+1]+=n[h+1]*t,e[h+2]+=n[h+2]*t,i[h]+=o[h]*t,i[h+1]+=o[h+1]*t,i[h+2]+=o[h+2]*t,this.age[c]+=t,this.onStep&&this.onStep(c),this.state[c]!==1){this.write(c);continue}let f=this.hr?this.hr[c]:this.rad;if(e[h+1]<f){let x=Math.hypot(n[h],n[h+1],n[h+2]);this.onImpact&&-n[h+1]>5&&this.onImpact(c,-n[h+1]),e[h+1]=f,n[h+1]=-n[h+1]*.22,n[h]*=.62,n[h+2]*=.62,o[h]*=.5,o[h+1]*=.5,o[h+2]*=.5,(x<6||this.age[c]>18)&&(this.state[c]=2,this.rubble.push(c),i[h]=Math.round(i[h]/Sc)*Sc,i[h+2]=Math.round(i[h+2]/Sc)*Sc,n[h]=n[h+1]=n[h+2]=0,r[l]=r[r.length-1],r.pop())}e[h+1]<-60&&this.kill(c),this.write(c)}if(a||this.dirty){let l=this.mesh.instanceMatrix;l.needsUpdate=!0,this.dirty=!1,this.ready&&this.dmax>=this.dmin&&l.clearUpdateRanges&&(l.clearUpdateRanges(),l.addUpdateRange(this.dmin*16,(this.dmax-this.dmin+1)*16)),this.ready=!0,this.dmin=1e9,this.dmax=-1}}slam(t,e,n){let i=0;for(let o of this.active){let r=o*3,a=t.x-this.p[r],l=t.z-this.p[r+2];Math.hypot(a,l)>e||(this.v[r]=a*.6,this.v[r+2]=l*.6,this.v[r+1]=-n,i++)}return i}attract(t,e,n,i,o,r,a){let{p:l,v:c}=this,h=0;for(let f=this.active.length-1;f>=0;f--){let x=this.active[f],y=x*3,_=t.x-l[y],w=t.y-l[y+1],S=t.z-l[y+2],b=Math.hypot(_,w,S);if(b>e)continue;if(b<o){a&&a(l[y],l[y+1],l[y+2]),this.kill(x),h++;continue}let I=n*(1.2-b/e)*i/b;c[y]+=_*I+-S*I*r,c[y+1]+=w*I+H0*i*.9,c[y+2]+=S*I+_*I*r;let N=1-.6*i;c[y]*=N,c[y+2]*=N}return h}};function by(){let t=bc(7),e=()=>{let c=document.createElement("canvas");return c.width=c.height=128,c},n=e(),i=e(),o=n.getContext("2d"),r=i.getContext("2d");o.fillStyle="#d9d4cb",o.fillRect(0,0,128,128);for(let c=0;c<600;c++)o.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,o.fillRect(t()*128,t()*128,3,3);r.fillStyle="#000",r.fillRect(0,0,128,128),o.fillStyle="rgba(0,0,0,0.18)",o.fillRect(0,0,128,4),o.fillRect(0,0,3,128);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let f=12+c*60,x=12+h*58,y=44,_=42;o.fillStyle="#222",o.fillRect(f-3,x-3,y+6,_+6);let w=t()<.42;o.fillStyle=w?"#ffd68a":t()<.5?"#1c2a40":"#27384f",o.fillRect(f,x,y,_);let S=o.createLinearGradient(f,x,f+y,x+_);S.addColorStop(0,"rgba(255,255,255,0.28)"),S.addColorStop(.5,"rgba(255,255,255,0)"),o.fillStyle=S,o.fillRect(f,x,y,_),o.fillStyle="#1a1a1a",o.fillRect(f+y/2-1,x,2,_),w&&(r.fillStyle="#ff9a3a",r.fillRect(f,x,y,_))}let a=new Si(n),l=new Si(i);return a.colorSpace=en,l.colorSpace=en,a.anisotropy=8,[a,l]}var Bo=25,ti=12,Bn=64,wc=12,Do=(s,t)=>{let e=s-ti,n=t-ti;return s>=0&&t>=0&&s<Bo&&t<Bo&&Math.abs(e)<=wc&&Math.abs(n)<=wc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},An={x0:-96,x1:96,z0:-416,z1:-32};var $r=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Yd=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],Ns=(s,t,e)=>Yd.some(([n,i])=>Math.hypot(s-n,t-i)<e);function wy(s,t){return Math.abs(s)<=1&&t>=-6&&t<=-1?"park":s>=5&&t>=7||s<=-8&&t>=-9&&t<=-3?"indus":Math.abs(s)<=3&&t>=-7&&t<=3||Math.abs(s)<=2&&t>=6&&t<=8?"downtown":Math.hypot(s,t*.9)<8.2?"mid":"resid"}var U0={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},Ty=(s,t)=>Math.floor((s+1024)/32)*128+Math.floor((t+1024)/32),Tc=class{constructor(t,e=bc(1337),n={}){this.scene=t,this.rng=e,wc=n.lite?7:12,this.lite=!!n.lite,nn=n.F||(n.lite?1:2),di=B0/nn,us=Sy/nn,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=$r,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return Do(t,e)}onLand(t,e){return Do(Math.floor((t+32)/Bn)+ti,Math.floor((e+32)/Bn)+ti)}tileTexture(){let e=512/Bn,n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),o=bc(5),r=l=>(l+32)*e;i.fillStyle="#2b2c30",i.fillRect(0,0,512,512);for(let l=0;l<1800;l++)i.fillStyle=`rgba(${o()<.5?255:0},${o()<.5?255:0},${o()<.5?255:0},${o()*.06})`,i.fillRect(o()*512,o()*512,4,4);i.fillStyle="#a2a19b",i.fillRect(r(-25),r(-25),50*e,50*e),i.fillStyle="#6f6e6a",i.fillRect(r(-23),r(-23),46*e,46*e),i.fillStyle="#c9c8c2",i.fillRect(r(-25),r(-25),50*e,.4*e),i.fillRect(r(-25),r(24.6),50*e,.4*e),i.fillRect(r(-25),r(-25),.4*e,50*e),i.fillRect(r(24.6),r(-25),.4*e,50*e),i.fillStyle="#d6a92a",i.fillRect(0,r(-25),.4*e,50*e),i.fillRect(512-.4*e,r(-25),.4*e,50*e),i.fillRect(r(-25),0,50*e,.4*e),i.fillRect(r(-25),512-.4*e,50*e,.4*e),i.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let c=-22;c<22;c+=8)i.fillRect(r(l-.12),r(c),.25*e,3.5*e),i.fillRect(r(c),r(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<4;h++){let f=28.8+h*1;i.fillRect(r(l>0?f:-f-.6),r(c>0?25.8:-28),.6*e,2.2*e),i.fillRect(r(l>0?25.8:-28),r(c>0?f:-f-.6),2.2*e,.6*e)}let a=new Si(n);return a.colorSpace=en,a.anisotropy=8,a.wrapS=a.wrapT=Jn,a}buildGround(){let t=[],e=[],n=[],i=[],o=0;this.cells=[];for(let c=0;c<Bo;c++)for(let h=0;h<Bo;h++){if(!Do(c,h))continue;let f=(c-ti)*Bn,x=(h-ti)*Bn,y=Bn/2;this.cells.push([f,x]),t.push(f-y,0,x-y,f+y,0,x-y,f+y,0,x+y,f-y,0,x+y),e.push(0,1,1,1,1,0,0,0);for(let _=0;_<4;_++)i.push(0,1,0);n.push(o,o+2,o+1,o,o+3,o+2),o+=4}let r=new ve;r.setAttribute("position",new Kt(t,3)),r.setAttribute("uv",new Kt(e,2)),r.setAttribute("normal",new Kt(i,3)),r.setIndex(n),this.ground=new G(r,new Xt({map:this.tileTexture(),roughness:.93,side:se})),this.scene.add(this.ground);let a=new Qn(new mt(Bn,6,Bn),new Xt({color:7829103,roughness:1}),this.cells.length),l=new ye;this.cells.forEach(([c,h],f)=>{l.makeTranslation(c,-3.05,h),a.setMatrixAt(f,l)}),this.scene.add(a),this.ocean=new G(new Ae(14e3,14e3).rotateX(-Math.PI/2),new Rs({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,i,o,r=.06){this.overlay.push({x:t,z:e,sx:n,sz:i,color:o,y:r})}buildBlocks(){let t=this.rng;for(let e=0;e<Bo;e++)for(let n=0;n<Bo;n++){if(!Do(e,n))continue;let i=e-ti,o=n-ti,r=i*Bn,a=o*Bn,l=wy(i,o);if(this.blocks.push({bx:r,bz:a,kind:l,u:i,v:o}),l!=="park")if(l==="resid"){this.ov(r,a,46,46,new pt().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let c of[-8.4,8.4])this.ov(r,a+c,46,7.5,3815998,.075),this.ov(r+c,a,7.5,46,3815998,.075),this.ov(r,a+c,46,.25,14538400,.09),this.ov(r+c,a,.25,46,14538400,.09)}else if(l==="indus"){if(this.ov(r,a,46,46,8092277),o===9){this.ov(r,a,Bn,14,5722956,.09);for(let c of[-3.2,3.2])this.ov(r,a+c,Bn,.35,10132122,.11)}}else this.ov(r,a,46,16,3026482,.08),this.ov(r,a,16,46,3026482,.08),this.ov(r,a,46,.3,15261856,.1),this.ov(r,a,.3,46,15261856,.1)}}buildOverlays(){let t=new Ae(1,1).rotateX(-Math.PI/2),e=new Xt({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new Qn(t,e,this.overlay.length),i=new ye,o=new pt;this.overlay.forEach((r,a)=>{i.compose(new z(r.x,r.y,r.z),new ln,new z(r.sx,1,r.sz)),n.setMatrixAt(a,i),n.setColorAt(a,o.set(r.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=An.x1-An.x0,e=An.z1-An.z0,n=5.3,i=document.createElement("canvas");i.width=Math.round(t*n),i.height=Math.round(e*n);let o=i.getContext("2d"),r=bc(21),a=y=>(y-An.x0)*n,l=y=>(y-An.z0)*n;o.fillStyle="#3d6a2c",o.fillRect(0,0,i.width,i.height);for(let y=0;y<2600;y++)o.fillStyle=`rgba(${r()<.5?"70,120,50":"30,80,30"},0.2)`,o.beginPath(),o.arc(r()*i.width,r()*i.height,(3+r()*14)*n*.5,0,7),o.fill();o.fillStyle="rgba(130,170,80,0.35)";for(let[y,_,w,S]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])o.beginPath(),o.ellipse(a(y),l(_),w*n,S*n,.3,0,7),o.fill();let c=y=>{this.paths.push(y),o.strokeStyle="#cdbd97",o.lineWidth=3.4*n,o.lineCap=o.lineJoin="round",o.beginPath(),y.forEach(([_,w],S)=>S?o.lineTo(a(_),l(w)):o.moveTo(a(_),l(w))),o.stroke()};for(let y of $r){let _=[];for(let w=0;w<=6.4;w+=.25)_.push([y.x+Math.cos(w)*(y.rx+6),y.z+Math.sin(w)*(y.rz+6)]);c(_)}c([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),c([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),c([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),c([[94,-36],[60,-100],[40,-160],[30,-190]]),c([[0,-412],[0,-330],[0,-260],[0,-215]]),c([[0,-36],[0,-100],[0,-150]]),c([[-94,-190],[-60,-190],[-42,-190]]),c([[94,-190],[60,-190],[42,-190]]);for(let y of $r)o.fillStyle="#2a4f66",o.beginPath(),o.ellipse(a(y.x),l(y.z),y.rx*n,y.rz*n,0,0,7),o.fill(),o.strokeStyle="#8a8a7c",o.lineWidth=n,o.stroke();let h=new Si(i);h.colorSpace=en,h.anisotropy=8;let f=new Ae(t,e).rotateX(-Math.PI/2),x=new G(f,new Xt({map:h,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));x.position.set((An.x0+An.x1)/2,.1,(An.z0+An.z1)/2),this.scene.add(x);for(let y of $r){let _=new G(new Be(1,48).rotateX(-Math.PI/2),new Rs({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));_.scale.set(y.rx,1,y.rz),_.position.set(y.x,.2,y.z),this.scene.add(_)}}distToPath(t,e){let n=1e9;for(let i of this.paths)for(let o=0;o<i.length-1;o++){let[r,a]=i[o],[l,c]=i[o+1],h=l-r,f=c-a,x=Math.max(0,Math.min(1,((t-r)*h+(e-a)*f)/(h*h+f*f||1)));n=Math.min(n,Math.hypot(t-r-h*x,e-a-f*x))}return n}buildRoundabouts(){let t=new Xt({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new Xt({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new Ut({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Yd.forEach(([i,o],r)=>{if(!this.onLand(i,o)||!this.onLand(i+20,o+20)||!this.onLand(i-20,o-20))return;let a=new G(new Be(23,48).rotateX(-Math.PI/2),t);a.position.set(i,.12,o);let l=new G(new Ue(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(i,.14,o);let c=new G(new Be(9.5,40).rotateX(-Math.PI/2),e);if(c.position.set(i,.16,o),this.scene.add(a,l,c),r===0||r===2){let h=new G(new ee(6.5,7,1.3,24),new Xt({color:12104614,roughness:.8}));h.position.set(i,.7,o);let f=new G(new Be(5.8,24).rotateX(-Math.PI/2),new Rs({color:3837112,shininess:120,specular:16777215}));f.position.set(i,1.3,o);let x=new G(new ee(.6,1.1,5,10),h.material);x.position.set(i,3.4,o),this.scene.add(h,f,x),this.fountains.push({x:i,z:o})}})}buildBridges(){this.bridges=[];let o=new Xt({color:3487291,roughness:.85}),r=new Xt({color:12172482,roughness:.6,metalness:.4}),a=new Xt({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let c=l*Bn+32,h=_=>Do(l+ti,_+ti)||Do(l+1+ti,_+ti);if(!h(3)||!h(6))continue;let f=l===0;if(!f&&(l+13)%3!==0)continue;let x=new G(new mt(14,1.4,134),o);x.position.set(c,.4,288),this.scene.add(x);let y=new G(new mt(.4,.05,134),new Ut({color:14068010}));y.position.set(c,1.12,288),this.scene.add(y);for(let _ of[-1,1]){let w=new G(new mt(.6,1.4,134),r);w.position.set(c+_*6.8,1.6,288),this.scene.add(w)}for(let _=0;_<4;_++){let w=new G(new mt(5,8,3),r);w.position.set(c,-3,224+(_+.5)*128/4),this.scene.add(w)}if(this.bridges.push(c),f){for(let D of[-1,1])for(let F of[250,326]){for(let L of[-1,1]){let R=new G(new mt(3,84,3),a);R.position.set(c+D*10,84/2,F+L*2.5),this.scene.add(R)}for(let L of[30,58,82]){let R=new G(new mt(2.6,2.4,8),a);R.position.set(c+D*10,L,F),this.scene.add(R)}}for(let D of[80])for(let F of[250,326]){let L=new G(new mt(23,2.6,2.6),a);L.position.set(c,D,F),this.scene.add(L)}let b=new Xt({color:14211292,metalness:.6,roughness:.4}),I=[];for(let D of[-1,1]){let F=[];for(let L=0;L<=24;L++){let R=L/24;F.push(new z(c+D*10,6+74*(2*R-1)**2,250+76*R))}this.scene.add(new G(new ss(new Fi(F),60,.5,6),b));for(let L=1;L<24;L++)I.push(F[L].x,F[L].y,F[L].z,F[L].x,1.8,F[L].z);for(let[L,R]of[[250,-1],[326,1]]){let M=[];for(let H=0;H<=8;H++){let k=H/8;M.push(new z(c+D*10,80-78*k,L+R*40*k))}this.scene.add(new G(new ss(new Fi(M),20,.4,5),b))}}let N=new ve;N.setAttribute("position",new Kt(I,3)),this.scene.add(new is(N,new Gn({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=B0,i=(f,x,y,_,w,S)=>e.push({x0:x,z0:y,nx:_*nn,nz:w*nn,nf:S*nn,kind:f,col:U0[f][t()*U0[f].length|0]});for(let f of this.blocks){let{bx:x,bz:y,kind:_,u:w,v:S}=f;if(_==="park")continue;let b=Math.hypot(w,S+2),I=Math.max(0,1-b/9);if(_==="downtown"||_==="mid")for(let[N,D]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let F=x+N,L=y+D;if(Ns(F,L,38))continue;let R=t()<.7?3:4,M=t()<.7?3:4,H;_==="downtown"?(H=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(I,1.1))),I>.5&&t()<.16&&(H=42+(t()*14|0),R=M=4)):(H=3+Math.floor(t()*9),t()<.2&&(H=2+(t()*2|0),R=3,M=3));let k=R*n,V=M*n;i(_,F-k/2+(t()-.5)*(22-k),L-V/2+(t()-.5)*(22-V),R,M,H)}else if(_==="resid")for(let N of[-16.7,0,16.7])for(let D of[-16.7,0,16.7]){if(t()<.22)continue;let F=x+N+(t()-.5)*2,L=y+D+(t()-.5)*2;Ns(F,L,34)||i("resid",F-n,L-n,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let N of[-13,13]){if(t()<.1)continue;let D=t()<.5?3:4,F=x+(t()-.5)*10,L=y+N;Ns(F,L,40)||S===9&&Math.abs(N)<8||(i("indus",F-3*n,L-D*n/2,6,D,2+(t()*2|0)),t()<.35&&i("indus",x+(t()<.5?-20:20),L+(N>0?9:-9)*0,1,1,10+(t()*8|0)))}}let o=0;for(let f of e){f.f1=f.nf,f.f2=f.nf;let x=f.nf/nn,y=f.nx/nn,_=f.nz/nn;x>13&&y>=3&&_>=3&&(f.f1=Math.floor(x*(.55+t()*.15))*nn,x>26&&(f.f2=Math.floor(x*.86)*nn)),f.mx=(y-1>>1)*nn,f.mz=(_-1>>1)*nn,f.idx=new Int32Array(f.nx*f.nz*f.nf).fill(-1),f.base=o;let w=0;for(let S=0;S<f.nx;S++)for(let b=0;b<f.nz;b++)for(let I=0;I<f.nf;I++){let N=I<f.f1?0:I<f.f2?1:2,D=!0,F=0,L=f.nx-1,R=0,M=f.nz-1,H=0,k=f.f1-1;N===1&&(F=nn,L=f.nx-1-nn,R=nn,M=f.nz-1-nn,H=f.f1,k=f.f2-1,D=S>=F&&S<=L&&b>=R&&b<=M),N===2&&(F=f.mx,L=f.mx+nn-1,R=f.mz,M=f.mz+nn-1,H=f.f2,k=f.nf-1,D=S>=F&&S<=L&&b>=R&&b<=M),N===0&&f.f1===f.nf&&(k=f.nf-1),D&&(nn>1&&S>F&&S<L&&b>R&&b<M&&I>H&&I<k||(f.idx[(S*f.nz+b)*f.nf+I]=o+w,w++))}f.count=w,o+=w,f.alive=w}this.total=o;let[r,a]=by();this.sideMat=new Xt({map:r,emissiveMap:a,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let l=new Xt({color:12434877,roughness:.9}),c=new Qn(new mt(1,1,1),[this.sideMat,this.sideMat,l,l,this.sideMat,this.sideMat],o);c.frustumCulled=!1,this.chunkMesh=c,this.chunks=new No(c,o,us*.5),this.cb=new Int32Array(o),this.cix=new Int16Array(o),this.ciz=new Int16Array(o),this.ciy=new Int16Array(o);let h=new pt;e.forEach((f,x)=>{f.id=x,f.w=f.nx*di,f.d=f.nz*di,f.h=f.nf*us,f.cx=f.x0+f.w/2,f.cz=f.z0+f.d/2,f.r=Math.hypot(f.w,f.d)/2;let y=new pt(f.col);for(let _=0;_<f.nx;_++)for(let w=0;w<f.nz;w++)for(let S=0;S<f.nf;S++){let b=f.idx[(_*f.nz+w)*f.nf+S];b<0||(this.cb[b]=x,this.cix[b]=_,this.ciz[b]=w,this.ciy[b]=S,this.chunks.set(b,f.x0+(_+.5)*di,(S+.5)*us,f.z0+(w+.5)*di,0,0,0,di,us,di),h.copy(y).multiplyScalar(.9+t()*.2),c.setColorAt(b,h))}for(let _=Math.floor((f.x0+1024)/32);_<=Math.floor((f.x0+f.w+1024)/32);_++)for(let w=Math.floor((f.z0+1024)/32);w<=Math.floor((f.z0+f.d+1024)/32);w++){let S=_*128+w,b=this.hash.get(S);b||this.hash.set(S,b=[]),b.push(f)}}),this.buildings=e,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.scene.add(c),this.chunks.onImpact=(f,x)=>{let y=f*3;this.dustCb&&this.dustCb(this.chunks.p[y],1,this.chunks.p[y+2],x)},this.chunks.onStep=f=>this.crush(f),this.chunks.onRestore=f=>{this.destroyed--,this.buildings[this.cb[f]].alive++}}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}alive(t,e,n,i){let o=this.cell(t,e,n,i);return o>=0&&this.chunks.state[o]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],i=this.ciz[t],o=this.ciy[t],r=.1+Math.random()*.15;for(let[a,l,c]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let h=this.cell(e,n+a,i+l,o+c);h>=0&&this.chunks.state[h]===0&&this.queueCheck(h,r)}}detachChunk(t,e,n,i,o=1){return this.chunks.detach(t,e,n,i,o)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],i=this.ciz[t],o=this.ciy[t];if(o===0||this.alive(e,n,i,o-1))return!0;for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+r,i+a,o)&&this.alive(e,n+r,i+a,o-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let i=this.buildings[this.cb[t]],o=this.cell(i,Math.floor((e.p[n]-i.x0)/di),Math.floor((e.p[n+2]-i.z0)/di),Math.floor((e.p[n+1]-us*.5-.2)/us));o>=0&&e.state[o]===0&&(this.detachChunk(o,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(!n||(n.t-=t,n.t>0))continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let i=n.c;if(this.chunks.state[i]===0&&!this.supported(i)){let o=i*3,r=this.chunks;this.detachChunk(i,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(r.p[o],r.p[o+1],r.p[o+2],5)}}this.pending.length>8e3&&(this.pending.length=8e3),this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let i=this.hash.get(Ty(t,n));if(!i)return null;for(let o of i){if(t<o.x0||n<o.z0||t>o.x0+o.w||n>o.z0+o.d||e>o.h||e<0)continue;let r=this.cell(o,Math.floor((t-o.x0)/di),Math.floor((n-o.z0)/di),Math.floor(e/us));if(r>=0&&this.chunks.state[r]===0)return r}return null}raycast(t,e,n=700,i=2.2){let o=new z,r=0;for(let a=i;a<=n;a+=i){if(o.copy(t).addScaledVector(e,a),o.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(o.x,o.y,o.z)!==null){let l=r,c=a;for(let h=0;h<4;h++){let f=(l+c)/2;o.copy(t).addScaledVector(e,f),this.solidAt(o.x,o.y,o.z)!==null?c=f:l=f}return{point:t.clone().addScaledVector(e,c),dist:c,ground:!1}}r=a}return null}randomTarget(t,e){let n=[];for(let r of this.buildings)r.alive>0&&Math.hypot(r.cx-t.x,r.cz-t.z)<e+r.r&&n.push(r);if(!n.length)return null;let i=n[Math.random()*n.length|0],o=null;for(let r=0;r<10;r++){let a=i.base+(Math.random()*i.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==i.id)continue;let l=this.chunks.p[a*3+1];(!o||l>o.y)&&(o=new z(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return o}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let i=this.chunks,o=0,r=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),c=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),h=Math.max(0,t.y-a.h);if(l*l+c*c+h*h>r)continue;let f=a.base+a.count;for(let x=a.base;x<f;x++){if(i.state[x]!==0)continue;let y=x*3,_=i.p[y]-t.x,w=i.p[y+1]-t.y,S=i.p[y+2]-t.z,b=_*_+w*w+S*S;if(b>r)continue;let I=Math.sqrt(b);if(I>e*.7&&Math.random()>1-(I/e-.7)/.3*.95)continue;let N=1-I/e,D=1/(I+.001),F=n*(.3+.7*N)*(.55+Math.random()*.9);this.detachChunk(x,_*D*F,w*D*F*.8+n*.25*N+Math.random()*6,S*D*F,1.4)&&o++}}for(let a of this.sets){let l=a.p;for(let c=0;c<a.n;c++){if(a.state[c]!==0)continue;let h=c*3,f=l[h]-t.x,x=l[h+1]-t.y,y=l[h+2]-t.z,_=Math.hypot(f,x,y);if(_>e*1.25)continue;let w=1/(_+.01),S=n*.6*(1.2-_/(e*1.25));a.detach(c,f*w*S,Math.max(x*w,.3)*S+8,y*w*S,1.5)}}return o}shockBand(t,e,n,i,o){let r=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let c=Math.hypot(l.cx-t.x,l.cz-t.z);if(c+l.r<e||c-l.r>n)continue;let h=l.base+l.count;for(let f=l.base;f<h;f++){if(r.state[f]!==0)continue;let x=f*3;if(r.p[x+1]>i)continue;let y=r.p[x]-t.x,_=r.p[x+2]-t.z,w=Math.hypot(y,_);if(w<e||w>n)continue;let S=1/(w+.01),b=.6+Math.random()*.8;this.detachChunk(f,y*S*o*.6,o*b*(1.2-r.p[x+1]/i*.6),_*S*o*.6,1.4)&&a++}}for(let l of this.sets)for(let c=0;c<l.n;c++){if(l.state[c]!==0)continue;let h=c*3,f=l.p[h]-t.x,x=l.p[h+2]-t.z,y=Math.hypot(f,x);if(y<e||y>n)continue;let _=1/(y+.01);l.detach(c,f*_*o*.7,o*.9,x*_*o*.7,2)}return a}pull(t,e,n,i,o,r){let a=this.chunks,l=0;for(let c of this.buildings){if(c.alive<=0||Math.hypot(c.cx-t.x,c.cz-t.z)-c.r>e)continue;let h=c.base+c.count;for(let f=c.base;f<h;f++){if(a.state[f]!==0)continue;let x=f*3,y=t.x-a.p[x],_=t.y-a.p[x+1],w=t.z-a.p[x+2],S=Math.hypot(y,_,w);if(!(S>e)&&Math.random()<n*(1.2+5*(1-S/e))*i){let b=1/(S+.01);this.detachChunk(f,y*b*12+(Math.random()-.5)*6,8+Math.random()*10,w*b*12+(Math.random()-.5)*6,1.5)}}}for(let c of this.sets){for(let h=0;h<c.n;h++){if(c.state[h]!==0)continue;let f=h*3,x=t.x-c.p[f],y=t.z-c.p[f+2];Math.hypot(x,y)<e&&Math.random()<n*3*i&&c.detach(h,x*.1,12,y*.1,2)}for(let h of c.rubble)if(c.state[h]===2){let f=h*3;Math.hypot(t.x-c.p[f],t.z-c.p[f+2])<e*.8&&Math.random()<n*2&&(c.wake(h),c.v[f+1]=6)}l+=c.attract(t,e,260*i,n,o,.55,r)}for(let c of a.rubble)if(a.state[c]===2){let h=c*3;Math.hypot(t.x-a.p[h],t.z-a.p[h+2])<e*.8&&Math.random()<n*2.5&&(a.wake(c),a.v[h+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(c=>a.state[c]===2)),l+=a.attract(t,e,300*i,n,o,.55,r),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let h=0;h<6e3&&e.length<n;h++){let f=An.x0+4+t()*(An.x1-An.x0-8),x=An.z0+4+t()*(An.z1-An.z0-8);$r.some(_=>((f-_.x)/(_.rx+5))**2+((x-_.z)/(_.rz+5))**2<1)||Math.sin(f*.045)*Math.cos(x*.05)+Math.sin(f*.11+x*.07)*.5<-.25&&t()<.8||this.distToPath(f,x)<3.4||e.push([f,x])}for(let h of this.blocks)if(h.kind!=="park"){if(h.kind==="resid"){for(let f of[-16.7,0,16.7])for(let x of[-16.7,0,16.7])for(let[y,_]of[[1,1],[-1,-1]])if(t()<.3){let w=h.bx+f+y*8.3,S=h.bz+x+_*8.3;Ns(w,S,26)||e.push([w,S])}}else for(let f=-22;f<=22;f+=11)for(let x of[-1,1])if(!(t()<.5))for(let[y,_]of[[h.bx+f,h.bz+x*26.4],[h.bx+x*26.4,h.bz+f]])Ns(y,_,24)||e.push([y,_])}Yd.forEach(([h,f])=>{if(!(!this.onLand(h,f)||!this.onLand(h+20,f+20)))for(let x=0;x<6;x++)e.push([h+Math.cos(x*1.05)*6.5,f+Math.sin(x*1.05)*6.5])});let i=new ee(.35,.5,4,6).toNonIndexed();i.translate(0,2,0);let o=new mn(3.2,1);o.scale(1,1.25,1),o.translate(0,6.4,0);let r=(h,f)=>{let x=new pt(f),y=new Float32Array(h.attributes.position.count*3);for(let _=0;_<y.length;_+=3)y[_]=x.r,y[_+1]=x.g,y[_+2]=x.b;h.setAttribute("color",new qe(y,3))};r(i,5913894),r(o,5212730);let a=new Qn(qd([i,o]),new Xt({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new No(a,e.length,2.5),c=new pt;e.forEach(([h,f],x)=>{let y=.8+t()*.9;l.set(x,h,.1,f,0,t()*6,0,y,y*(.9+t()*.4),y),c.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(x,c.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(b,I)=>{let N=new pt(I),D=new Float32Array(b.attributes.position.count*3);for(let F=0;F<D.length;F+=3)D[F]=N.r,D[F+1]=N.g,D[F+2]=N.b;b.setAttribute("color",new qe(D,3))},i=new mt(4.4,.9,2).toNonIndexed();i.translate(0,.75,0);let o=new mt(2.3,.75,1.75).toNonIndexed();o.translate(-.2,1.55,0),n(i,16777215),n(o,3160648);let r=this.lite?300:900,a=new Qn(qd([i,o]),new Xt({vertexColors:!0,roughness:.4,metalness:.5}),r);a.frustumCulled=!1;let l=new No(a,r,.8),c=new pt,h=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],f=(wc+.5)*Bn;for(let b=0;b<r;b++){let I=0,N=0,D=0;for(let F=0;F<40;F++){let L=(Math.floor(t()*26)-13)*Bn+32,R=(t()*2-1)*f,M=(t()<.5?-1:1)*(2+t()*3.2),H=t()<.5;if(I=H?R:L+M,N=H?L+M:R,D=(H?0:e)+(M>0?0:Math.PI),this.onLand(I,N)&&!Ns(I,N,24))break;I=99999}I===99999&&(I=0,N=99999),l.set(b,I,.1,N,0,D,0,1,1,1),c.setHex(h[t()*h.length|0]),a.setColorAt(b,c)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let x=new mt(12,3.2,3).toNonIndexed();x.translate(0,2.4,0);let y=new Qn(x,new Xt({roughness:.6,metalness:.3}),40);y.frustumCulled=!1;let _=new No(y,40,1.6),w=this.blocks.filter(b=>b.kind==="indus"&&b.v===9);for(let b=0;b<40;b++){if(!w.length){_.set(b,0,.1,99999,0,0,0,1,1,1);continue}let I=w[b/4|0%w.length]||w[0];_.set(b,I.bx-28+b%4*15,.5,I.bz+(b%2?1.7:-1.7)*0,0,0,0,1,1,1),y.setColorAt(b,c.setHex([11680298,3824266,6974042,13144618][b%4]))}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),this.scene.add(y),this.trains=_;let S=[];for(let b of this.blocks)for(let[I,N]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])Ns(b.bx+I,b.bz+N,24)||S.push(b.bx+I,3.6,b.bz+N);this.lamps=new Float32Array(S)}fold(t,e){let n=0,i=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let r=o.base+o.count;for(let a=o.base;a<r;a++){if(i.state[a]!==0)continue;let l=a*3,c=i.p[l]-t.x,h=i.p[l+2]-t.z,f=Math.hypot(c,h);if(f>e)continue;let x=1/(f+1);this.detachChunk(a,-h*x*14+(Math.random()-.5)*8,26+Math.random()*22,c*x*14+(Math.random()-.5)*8,2)&&n++}}for(let o of this.sets)for(let r=0;r<o.n;r++){if(o.state[r]!==0)continue;let a=r*3;Math.hypot(o.p[a]-t.x,o.p[a+2]-t.z)<e&&o.detach(r,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let i of[this.chunks,...this.sets])i.slam(t,e,n)}snap(t,e,n){let i=[],o=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let a=r.base+r.count;for(let l=r.base;l<a;l++){if(o.state[l]!==0||Math.random()>n)continue;let c=l*3;Math.hypot(o.p[c]-t.x,o.p[c+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&i.push([o,l])}}for(let r of this.sets)for(let a=0;a<r.n;a++){if(r.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(r.p[l]-t.x,r.p[l+2]-t.z)<e&&r.detach(a,0,1.5,0,.2)&&i.push([r,a])}return i}rewind(t,e){let n=[];for(let i of[this.chunks,...this.sets])for(let o of i.rewind(t,e))n.push([i,o]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function F0(s){let t={sun:{value:new z(.5,.2,-.85)},horizon:{value:new z(1,.62,.36)},mid:{value:new z(.55,.38,.58)},top:{value:new z(.08,.12,.3)},cloudA:{value:new z(.95,.5,.35)},cloudB:{value:new z(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new Ve({side:Ke,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`}),n=new G(new Ht(6e3,32,24),e);return n.renderOrder=-10,s.add(n),n.set=i=>{t.sun.value.copy(i.sun),t.horizon.value.set(...i.horizon),t.mid.value.set(...i.mid),t.top.value.set(...i.top),t.cloudA.value.set(...i.cloudA),t.cloudB.value.set(...i.cloudB),t.stars.value=i.stars,t.sunGlow.value=i.sunGlow},n}var k0=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,O0=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Ry=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Ac=class{constructor(t,e,n,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let o=new ve;this.gp=new qe(this.pos,3).setUsage(Vr),this.gc=new qe(this.col,4).setUsage(Vr),this.gs=new qe(this.size,1).setUsage(Vr),o.setAttribute("position",this.gp),o.setAttribute("col",this.gc),o.setAttribute("size",this.gs),this.uniforms={uScale:{value:i}};let r=new Ve({uniforms:this.uniforms,vertexShader:k0,fragmentShader:n?O0:Ry,transparent:!0,depthWrite:!1,blending:n?re:bi});this.points=new xo(o,r),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,i,o,r,a,l,c,h,f,x,y=.5,_=0){if(Ho.keep<1&&Math.random()>Ho.keep)return;this.additive&&(x*=Ho.glow);let w=this.i;this.i=(w+1)%this.n;let S=w*3;this.pos[S]=t,this.pos[S+1]=e,this.pos[S+2]=n,this.vel[S]=i,this.vel[S+1]=o,this.vel[S+2]=r,this.life[w]=a,this.max[w]=a,this.s0[w]=l,this.s1[w]=c,this.c0[S]=h[0],this.c0[S+1]=h[1],this.c0[S+2]=h[2],this.c1[S]=f[0],this.c1[S+1]=f[1],this.c1[S+2]=f[2],this.a0[w]=x,this.drag[w]=y,this.grav[w]=_}update(t){let{pos:e,vel:n,life:i,max:o,col:r,size:a,s0:l,s1:c,c0:h,c1:f,a0:x,drag:y,grav:_}=this;for(let w=0;w<this.n;w++){if(i[w]<=0){a[w]=0;continue}i[w]-=t;let S=1-Math.max(i[w],0)/o[w],b=w*3,I=w*4,N=Math.max(0,1-y[w]*t);n[b]*=N,n[b+1]=n[b+1]*N-_[w]*t,n[b+2]*=N,e[b]+=n[b]*t,e[b+1]+=n[b+1]*t,e[b+2]+=n[b+2]*t,e[b+1]<.2&&_[w]>0&&(e[b+1]=.2,n[b+1]*=-.3,n[b]*=.8,n[b+2]*=.8),a[w]=l[w]+(c[w]-l[w])*S,r[I]=h[b]+(f[b]-h[b])*S,r[I+1]=h[b+1]+(f[b+1]-h[b+1])*S,r[I+2]=h[b+2]+(f[b+2]-h[b+2])*S,r[I+3]=x[w]*Math.min(1,S*12)*(1-S)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},ui={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},green:{core:[1.4,3.6,1],mid:[.5,2.4,.3],end:[.05,.4,.05],spark:[2.4,3.4,1.2],light:6356816,ring:7405408},ice:{core:[2.6,3.6,4.6],mid:[1,2.2,3.6],end:[.1,.3,.6],spark:[3,4,4.6],light:10148095,ring:11461887},neon:{core:[3.6,1,3.4],mid:[2.6,.2,2.8],end:[.3,0,.5],spark:[3.6,2.4,3.8],light:16728288,ring:16740592},aqua:{core:[1,3.2,4.4],mid:[.3,1.8,3.6],end:[0,.2,.5],spark:[2.4,3.8,4.6],light:4239615,ring:6342911},steel:{core:[3.6,2.8,2.2],mid:[2.8,1.4,.8],end:[.4,.15,.05],spark:[3.8,3.2,2.6],light:16752736,ring:16760976},sonic:{core:[3.8,3.6,1.2],mid:[3,2.6,.3],end:[.4,.4,0],spark:[3.8,3.8,2],light:16773216,ring:16775296},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},Ho={keep:1,glow:.8},Cc=class{constructor(t,e,n){this.scene=t,this.camera=e;let o=n.domElement.height/2/Math.tan(gn.degToRad(e.fov)/2);this.add=new Ac(t,14e3,!0,o),this.smoke=new Ac(t,5e3,!1,o),this.uScale=o,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new Wn(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new Ue(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let r=new Be(1,24);r.rotateX(-Math.PI/2),this._decalGeo=r,this._decalMat=new Ut({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(gn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,i=.9){let o=t.length/3,r=new ve,a=new Float32Array(o*4),l=new Float32Array(o).fill(n);for(let f=0;f<o;f++)a[f*4]=e[0],a[f*4+1]=e[1],a[f*4+2]=e[2],a[f*4+3]=i;r.setAttribute("position",new qe(t,3)),r.setAttribute("col",new qe(a,4)),r.setAttribute("size",new qe(l,1));let c=new Ve({uniforms:{uScale:{value:this.uScale}},vertexShader:k0,fragmentShader:O0,transparent:!0,depthWrite:!1,blending:re}),h=new xo(r,c);return h.frustumCulled=!1,h.visible=!1,this.scene.add(h),this.glows.push(h),h}flashLight(t,e,n,i){let o=this.lights[0];for(let r of this.lights)if(r.t<=0){o=r;break}else r.t<o.t&&(o=r);o.l.position.copy(t),o.l.color.set(e),o.peak=n,o.dur=i,o.t=i}addRing(t,e,n,i,o=!1,r=1){let a=new Ut({color:e,transparent:!0,opacity:1,blending:re,depthWrite:!1,side:se});a.color.multiplyScalar(2.2);let l=new G(this._ringGeo,a);l.position.copy(t),o&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:i,maxR:n,thick:r})}addDecal(t,e,n){if(this.decals.length>90){let o=this.decals.shift();this.scene.remove(o)}let i=new G(this._decalGeo,this._decalMat);i.position.set(t,.12,e),i.scale.setScalar(n),i.rotation.y=Math.random()*6,this.scene.add(i),this.decals.push(i)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",i={}){let o=ui[n]||ui.fire,{add:r,smoke:a}=this,l=e,c=Math.min(90,14+l*2.2)|0;for(let y=0;y<c;y++){let _=Rc(),w=l*(.5+Math.random()*1.6);r.emit(t.x+_[0]*l*.15,t.y+_[1]*l*.15,t.z+_[2]*l*.15,_[0]*w,_[1]*w*.9+l*.4,_[2]*w,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?o.core:o.mid,o.end,.95,2.4,-2)}r.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],o.core,1,0,0);let h=Math.min(150,20+l*4)|0;for(let y=0;y<h;y++){let _=Rc(),w=l*(2+Math.random()*4);r.emit(t.x,t.y,t.z,_[0]*w,Math.abs(_[1])*w+l,_[2]*w,.6+Math.random()*1.2,.5+l*.04,.05,o.spark,o.mid,1,.8,30)}let f=Math.min(50,8+l*1.2)|0;for(let y=0;y<f;y++){let _=Rc(),w=l*(.2+Math.random()*.6),S=.06+Math.random()*.08;a.emit(t.x+_[0]*l*.3,t.y+Math.abs(_[1])*l*.3,t.z+_[2]*l*.3,_[0]*w,Math.abs(_[1])*w+l*.5+Math.random()*l*.4,_[2]*w,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[S*1.6,S*1.4,S*1.3],[S,S,S],.8,.9,-1.2)}this.flashLight(t,o.light,40+l*14,.5+l*.02),t.y<l*2.2&&!i.noRing&&(this.addRing(new z(t.x,Math.max(.5,t.y*.2),t.z),o.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let x=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+x*.01)))),l>30&&this.flash(.55,"#fff"),o}burst(t,e,n,i,o=1){let r=ui[i]||ui.fire;for(let a=0;a<e;a++){let l=Rc(),c=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*c,l[1]*c,l[2]*c,.3+Math.random()*.6,o*(.6+Math.random()),.05,r.spark,r.mid,1,1.2,10)}}dust(t,e,n,i=4,o=5){for(let r=0;r<i;r++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,o*.5,o*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],i=.28,o=0,r=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),c=[],h=new z().subVectors(e,t),f=h.length();for(let y=0;y<=l;y++){let _=y/l,w=t.clone().addScaledVector(h,_);if(y>0&&y<l){let S=f*r*Math.sin(_*Math.PI)*.6+.3;w.x+=(Math.random()-.5)*S*2,w.y+=(Math.random()-.5)*S*2,w.z+=(Math.random()-.5)*S*2}c.push(w)}let x=[];for(let y=0;y<3;y++){let _=new ve().setFromPoints(c.map(b=>y===0?b:b.clone().add(new z((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),w=new Gn({color:new pt(n[0],n[1],n[2]).multiplyScalar(y===0?1.6:.8),transparent:!0,blending:re,depthWrite:!1}),S=new ns(_,w);S.visible=o<=0,S.frustumCulled=!1,this.scene.add(S),x.push(S)}return this.bolts.push({lines:x,t:i,life:i,delay:o,pts:c,color:n}),c}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let i=n.t/n.dur;if(i>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let o=1-(1-i)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*o)),n.m.material.opacity=(1-i)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let i=n.s,o=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*i,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*i,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*i*o,.6,ui.fire.mid,ui.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*i,10*i,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*o,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(r=>r.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(r=>{this.scene.remove(r),r.geometry.dispose(),r.material.dispose()}),this.bolts.splice(e,1);continue}let i=n.t/n.life,o=.6+.4*Math.random();n.lines.forEach(r=>{r.material.opacity=i*o})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function Rc(){let s=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-s*s);return[e*Math.cos(t),s,e*Math.sin(t)]}function Zd(){let s=new Wt,t=new Xt({color:4870496,metalness:.6,roughness:.4}),e=new Ut({color:new pt(1.4,2.6,4.4)}),n=new G(new ee(.09,.09,2.6,8),t);n.position.y=.4,s.add(n);let i=new G(new ee(.55,.55,1.5,14),t);i.rotation.z=Math.PI/2,i.position.y=1.7,s.add(i);for(let r of[-1,1]){let a=new G(new Qt(.4,.5,10),t);a.rotation.z=-r*Math.PI/2,a.position.set(r*1,1.7,0),s.add(a);let l=new G(new ne(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(r*.5,1.7,0),s.add(l)}let o=new G(new Ht(.16,8,8),e);return o.position.y=-.95,s.add(o),s}var xn=class{constructor(t,e="king"){let n=e==="mage",i=e==="storm",o=e==="witch",r=e==="titan",a=e==="tech",l=e==="void",c=e==="fire",h=e==="nature",f=e==="trick",x=e==="ice",y=e==="neon",_=e==="aqua",w=e==="mag",S=e==="sonic",b=n||i||o||r||a||l||c||h||f||x||y||_||w||S;this.root=new Wt,t.add(this.root),this.body=new Wt,this.root.add(this.body);let I=new Xt({color:2829622,metalness:.9,roughness:.32}),N=new Xt({color:4869980,metalness:.9,roughness:.28}),D=new Xt({color:3808368,roughness:.85,side:se}),F=new Xt({color:1904445,roughness:.9,side:se}),L=new Xt({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new Ut({color:new pt(2.5,.8,3.6)});let R=o?new Xt({color:2754320,roughness:.8}):r?I:i?new Xt({color:14672874,roughness:.9}):D;i&&(I.color.set(5858426),N.color.set(9082026),D.color.set(2371662),F.color.set(1383474),L.color.set(6737151),L.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),o&&(I.color.set(5902108),N.color.set(10099760),D.color.set(11538480),F.color.set(4851220),L.color.set(16734842),L.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),r&&(I.color.set(6965910),N.color.set(13214266),D.color.set(3811930),F.color.set(2364736),L.color.set(16765514),L.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(I.color.set(2767442),N.color.set(14673906),N.metalness=1,N.roughness=.18,D.color.set(1920922),F.color.set(1189962),L.color.set(7268607),L.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(I.color.set(328968),N.color.set(1447454),I.metalness=.3,N.metalness=.4,D.color.set(460555),F.color.set(197381),L.color.set(16777215),L.emissive.set(13156607),L.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),c&&(I.color.set(1707272),N.color.set(3807760),D.color.set(9051141),F.color.set(3803650),L.color.set(16747040),L.emissive.set(16734720),L.emissiveIntensity=1.6,this.glow.color.setRGB(4,1.5,.3)),h&&(I.color.set(3811866),N.color.set(5929530),D.color.set(2779690),F.color.set(1194516),L.color.set(10157920),L.emissive.set(4247584),this.glow.color.setRGB(1.4,3.6,.9)),f&&(I.color.set(928282),N.color.set(1919532),D.color.set(1002026),F.color.set(468506),L.color.set(13148746),L.emissive.set(4259728),L.emissiveIntensity=.9,this.glow.color.setRGB(.8,4,1.6)),x&&(I.color.set(8366280),N.color.set(15267583),N.metalness=.3,D.color.set(10146032),F.color.set(4881064),L.color.set(16777215),L.emissive.set(8442111),this.glow.color.setRGB(2.4,3.6,4.6)),y&&(I.color.set(1312798),N.color.set(2757696),D.color.set(1706542),F.color.set(656404),L.color.set(16728288),L.emissive.set(16720080),L.emissiveIntensity=1.8,this.glow.color.setRGB(3.6,.8,3.4)),_&&(I.color.set(670296),N.color.set(2788016),D.color.set(678538),F.color.set(340040),L.color.set(8448255),L.emissive.set(2142463),this.glow.color.setRGB(.8,3.2,4.4)),w&&(I.color.set(4868690),N.color.set(10132136),N.metalness=1,D.color.set(8001560),F.color.set(3803658),L.color.set(16738864),L.emissive.set(16728080),this.glow.color.setRGB(3.4,1.6,.6)),S&&(I.color.set(2763280),N.color.set(14209088),D.color.set(1710618),F.color.set(657930),L.color.set(16773184),L.emissive.set(16769040),this.glow.color.setRGB(3.8,3.6,.7)),n&&(I.color.set(13482112),N.color.set(15852733),D.color.set(15722194),F.color.set(2915462),L.color.set(16762960),L.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let M=(X,$,O,it=0,st=0,ot=0)=>{let K=new G($,O);return K.position.set(it,st,ot),X.add(K),K},H=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([X,$])=>new Rt(X,$)),k=M(this.body,new Mr(H,14),D,0,.1,0);k.scale.set(1,1,.8),M(this.body,new ee(.62,.55,.28,12),I,0,2.55,0).scale.z=.8,M(this.body,new mt(.34,.3,.12),L,0,2.55,.5);let V=M(this.body,new ee(.78,.6,1.5,10),N,0,3.3,0);V.scale.z=.7,M(this.body,new mt(.5,1,.12),L,0,3.35,.5).material=L,M(this.body,new ne(.72,.06,6,18),I,0,3.95,0).rotation.x=Pc();for(let X of[-1,1]){let $=new Wt;if($.position.set(X*.98,3.95,0),this.body.add($),M($,new Ht(.5,12,8,0,Math.PI*2,0,Math.PI*.6),I).scale.set(1.15,1,1),i&&M($,new Ht(.62,10,8),new Xt({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!b){let O=M($,new Qt(.16,.9,6),N,X*.25,.45,0);O.rotation.z=-X*.5}M($,new ne(.42,.045,6,16),L,0,.05,0).rotation.x=Pc()}this.head=new Wt,this.head.position.set(0,4.55,0),this.body.add(this.head);let j=M(this.head,new Ht(.62,16,12),R,0,.1,-.05);j.scale.set(1.05,1.15,1.05),!i&&!o&&!r&&!a&&(M(this.head,new Qt(.55,.9,12),D,0,.9,-.2).rotation.x=-.35);let tt=M(this.head,new Ht(.42,16,12),o?new Xt({color:15320754,roughness:.7}):I,0,.05,.22);tt.scale.set(.9,1.1,.9),M(this.head,new mt(.5,.28,.2),N,0,-.22,.43),M(this.head,new mt(.08,.5,.1),N,0,.05,.6);for(let X of[-1,1]){let $=M(this.head,new mt(.2,.055,.06),this.glow,X*.17,.12,.6);if($.rotation.z=-X*.28,!b){let O=M(this.head,new Qt(.1,.9,6),N,X*.46,.65,.05);O.rotation.z=-X*.7,O.rotation.x=-.2}}M(this.head,new ne(.46,.04,6,16),L,0,.5,.2).rotation.x=Pc()-.2,this.arms=[];for(let X of[-1,1]){let $=new Wt;$.position.set(X*1,3.9,0),this.body.add($);let O=M($,new ee(.2,.17,.95,8),D,0,-.45,0),it=new Wt;it.position.set(0,-.95,0),$.add(it),M(it,new ee(.2,.15,.9,8),N,0,-.42,0),M(it,new Ht(.2,8,6),I,0,0,0);let st=new Wt;st.position.set(0,-.95,0),it.add(st),M(st,new mt(.3,.34,.2),I,0,-.12,0);for(let K=0;K<4;K++)M(st,new mt(.055,.26,.06),N,-.1+K*.067,-.38,0);let ot=M(st,new Ht(.14,8,8),this.glow,0,-.2,.14);ot.name="orb",this.arms.push({sh:$,el:it,hand:st,s:X,up:O})}let W=new Ae(2.2,3.7,8,12);if(W.translate(0,-1.85,0),this.cape=new G(W,F),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=W.attributes.position.array.slice(),i){let X=M(this.head,new Qt(.36,.95,8),R,0,-.6,.38);X.rotation.x=Math.PI-.15;for(let O of[-1,1]){let it=M(this.head,new Qt(.2,1.5,6),R,O*.25,-.85,-.5);it.rotation.x=Math.PI}M(this.head,new ne(.5,.05,6,20),L,0,.45,.15).rotation.x=Math.PI/2,this.hammer=Zd(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){k.visible=!1,this.cape.visible=!1,j.visible=!1,tt.visible=!1;for(let $ of[-1,1]){M(this.body,new ee(.34,.26,1.3,10),N,$*.38,1.85,0),M(this.body,new ee(.26,.22,1.2,10),I,$*.38,.65,0),M(this.body,new mt(.5,.3,.85),N,$*.38,.1,.12),M(this.body,new Ht(.27,8,8),L,$*.38,1.2,.1);let O=M(this.body,new Qt(.12,.5,8),this.glow,$*.38,-.2,0);O.rotation.x=Math.PI}let X=M(this.body,new ee(.34,.34,.12,20),this.glow,0,3.55,.5);X.rotation.x=Math.PI/2,X.scale.set(1,1,1),M(this.body,new ne(.4,.06,8,24),N,0,3.55,.52);for(let $=0;$<3;$++)M(this.body,new mt(.14,.7,.1),N,($-1)*.3,3,.52).rotation.z=($-1)*.2;M(this.head,new mt(.86,.9,.9),N,0,.05,.05),M(this.head,new mt(.62,.62,.1),I,0,.12,.52),M(this.head,new mt(.4,.5,.1),N,0,-.15,.55);for(let $ of[-1,1])M(this.head,new mt(.2,.07,.06),this.glow,$*.17,.2,.585),M(this.head,new mt(.09,.8,.85),N,$*.47,.05,.05);for(let $ of this.arms){let O=$.hand.getObjectByName("orb");O&&O.scale.setScalar(2.2),M($.hand,new ee(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new Wt,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let X=new Xt({color:197382,roughness:.3,metalness:.6});for(let $=0;$<14;$++){let O=$/14*Math.PI*2,it=2.3+$%3*.5,st=M(this.halo,new Qt(.22,1.5+$%4*.35,5),X,Math.cos(O)*it,Math.sin(O)*it,$%2*.4);st.rotation.z=O-Math.PI/2}M(this.halo,new ne(2,.05,6,64),this.glow),M(this.head,new Ht(.2,8,8),this.glow,0,.42,.52),M(this.body,new ne(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(c){for(let X=0;X<7;X++){let $=(X-3)*.32,O=M(this.head,new Qt(.1,.8+(3-Math.abs(X-3))*.3,6),this.glow,Math.sin($)*.55,.55+Math.cos($)*.25,0);O.rotation.z=-$}for(let X of[-1,1])M(this.body,new Ht(.62,10,8),L,X*1,4.1,0).scale.set(1.1,.8,1);M(this.body,new ne(.8,.09,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(h){for(let X of[-1,1])for(let $=0;$<3;$++){let O=M(this.head,new Qt(.07,.9-$*.15,5),N,X*(.3+$*.12),.6+$*.28,0);O.rotation.z=-X*(.5+$*.35)}for(let X=0;X<9;X++){let $=M(this.body,new Ht(.3,8,6),L,Math.cos(X/9*6.28)*.85,4.05,Math.sin(X/9*6.28)*.5);$.scale.set(1,.3,1.6),$.rotation.y=X}M(this.body,new ne(.75,.08,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(f){let X=new Xt({color:1183240,metalness:.9,roughness:.25,emissive:6967312,emissiveIntensity:.5});for(let $ of[-1,1]){let O=M(this.head,new ne(1.1,.07,6,24,2.3),X,$*.5,.5,0);O.rotation.z=$>0?.05:Math.PI-.05-2.3+.05,O.rotation.y=0,O.scale.set(.8,1.35,1)}M(this.head,new ne(.6,.08,6,20),X,0,.5,0).rotation.x=Pc();for(let $=0;$<6;$++){let O=M(this.body,new Ae(.25,2.2+$%3*.7),this.glow,Math.cos($/6*6.28)*1.5,2.6,Math.sin($/6*6.28)*.9);O.rotation.y=$,O.material=new Ut({color:new pt(.6,3,1.2),transparent:!0,opacity:.45,side:se,blending:re,depthWrite:!1})}}if(x){for(let X=0;X<7;X++){let $=(X-3)*.38,O=M(this.head,new Qt(.1,.7+(3-Math.abs(X-3))*.35,5),N,Math.sin($)*.55,.55+Math.cos($)*.2,0);O.rotation.z=-$}for(let X of[-1,1])M(this.body,new Qt(.25,1.3,5),N,X*1.1,4.5,0).rotation.z=-X*.4}if(y){M(this.head,new mt(.9,.22,.2),this.glow,0,.12,.6);for(let X=0;X<5;X++)M(this.body,new mt(.45,.45,.45),this.glow,Math.cos(X*1.26)*1.7,3+X%3*.7,Math.sin(X*1.26)*.9).rotation.set(X,X*2,0)}if(_){for(let X=-2;X<=2;X++){let $=M(this.head,new Qt(.14,.9-Math.abs(X)*.15,4),N,0,.7-Math.abs(X)*.1,-.35+X*0);$.rotation.z=X*.35,$.rotation.x=-.4}for(let X of[-1,1])M(this.body,new Qt(.3,1.5,4),L,X*1.3,3.7,-.2).rotation.z=-X*1.2}if(w){let X=new Wt;X.position.set(0,5.4,0),this.head.add(X);for(let $ of[-1,1])M(X,new mt(.28,1.1,.4),$>0?L:N,$*.5,0,0);M(X,new ne(.5,.14,6,14,Math.PI),N,0,.55,0);for(let $ of[-1,1])M(this.body,new mt(.9,.5,.9),N,$*1.1,4.25,0)}if(S){for(let X of[-1,1]){let $=M(this.body,new mt(.9,.9,.5),I,X*1.2,4.1,.2);M($,new Be(.32,14),this.glow,0,0,.26)}M(this.head,new ne(.5,.08,6,16,Math.PI),N,0,.2,0).rotation.y=Math.PI/2}if(o){for(let O of[-1,1]){let it=M(this.head,new Qt(.1,1.1,6),L,O*.4,.8,.05);it.rotation.z=-O*.55;let st=M(this.head,new Qt(.08,.7,6),L,O*.18,.9,.1);st.rotation.z=-O*.25}M(this.head,new Qt(.1,.9,6),L,0,.95,.1),M(this.head,new Ht(.6,12,10),R,0,0,-.25).scale.set(1.05,1.4,1);for(let O of[-1,1]){let it=M(this.head,new Qt(.22,1.7,6),R,O*.45,-.6,-.1);it.rotation.x=Math.PI}let $=M(this.head,new Ht(.09,8,8),this.glow,0,.45,.5);for(let O of this.arms){let it=O.hand.getObjectByName("orb");it&&it.scale.setScalar(1.8)}}if(r){M(this.head,new mt(.75,.55,.5),I,0,-.25,.3);for(let O of[-1,1]){let it=M(this.head,new mt(.12,.5,.1),N,O*.3,.45,.45);it.rotation.z=O*.4}M(this.head,new ee(.55,.62,.35,12),N,0,.55,-.05);let X=this.arms[0].hand;M(X,new mt(.46,.5,.34),N,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((O,it)=>M(X,new Ht(.07,8,8),new Ut({color:new pt(O).multiplyScalar(2.2)}),-.17+it%3*.17,-.05-Math.floor(it/3)*.17,.19))}if(n){M(this.head,new Ht(.09,10,8),this.glow,0,.42,.58),this.halo=new Wt,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[X,$]of[[2.7,.08],[2.05,.05]])M(this.halo,new ne(X,$,8,64),L);for(let X=0;X<12;X++){let $=X/12*Math.PI*2,O=M(this.halo,new mt(.26,.5,.08),this.glow,Math.cos($)*2.4,Math.sin($)*2.4,0);O.rotation.z=$}M(this.body,new ne(.66,.1,6,18),L,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new Rt,this.vel=new z,this.aimDir=new z(0,0,-1),this._v=new z,this.light=new Wn(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),i=this.handPos(1);return n.add(i).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new z).add(new z(0,0,0))}update(t,e,n,i){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let o=e-this.root.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),this.root.rotation.y+=o*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let r=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*r-n.z*a,c=n.x*a+n.z*r;this.lean.x+=(-c/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let h=this.cast;for(let _ of this.arms){let w=Math.sin(this.t*2+_.s)*.06;_.sh.rotation.z=gn.lerp(_.s*.25+w,_.s*.12,h),_.sh.rotation.x=gn.lerp(.1,-1.45,h),_.el.rotation.x=gn.lerp(-.25,-.15,h)}let f=this.cape.geometry.attributes.position,x=this.capeBase,y=Math.min(1,n.length()/60);for(let _=0;_<f.count;_++){let w=x[_*3],S=x[_*3+1],b=Math.min(1,-S/3.7);f.array[_*3+2]=x[_*3+2]+b*(.35+y*1.4)+Math.sin(this.t*3+S*1.6+w)*.16*b,f.array[_*3]=w+Math.sin(this.t*2+S)*.08*b}f.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function Pc(){return Math.PI/2}var Ay="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",Cy=`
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
}`,Kr=gn.lerp,Jd=gn.clamp;function Py(s,t,e,n){let i=s.clone().sub(e),o=i.dot(t),r=i.dot(i)-n*n,a=o*o-r;if(a<0)return null;let l=-o-Math.sqrt(a);return l>0?l:-o+Math.sqrt(a)>0?.01:null}var Ic=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new z,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new Wt;this.scene.add(t);let e=new Xt({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new Xt({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),i=new Xt({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),o=new mn(70,4),r=o.attributes.position,a=new z;for(let x=0;x<r.count;x++){a.fromBufferAttribute(r,x);let y=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(y),r.setXYZ(x,a.x,a.y,a.z)}o.computeVertexNormals(),this.core=new G(o,e),t.add(this.core),this.veinMat=new Ut({color:new pt(3,.8,.5)}),this.veinBase=new pt(3,.8,.5);for(let x=0;x<22;x++){let y=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),_=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),w=[];for(let S=0;S<=26;S++){let b=S/26,I=y.clone().lerp(_,b).normalize();I.x+=Math.sin(b*19+x)*.04,I.y+=Math.cos(b*23+x)*.04,I.normalize().multiplyScalar(71.2),I.z>52&&Math.hypot(I.x,I.y)<55&&(I.z=52),w.push(I)}t.add(new G(new ss(new Fi(w),26,.7,4),this.veinMat))}for(let x=0;x<60;x++){let y=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(y.z>.5&&Math.hypot(y.x,y.y)<.8)continue;let _=10+Math.random()*22,w=new G(new Qt(3+Math.random()*4,_,5),n);w.geometry.rotateX(Math.PI/2),w.position.copy(y).multiplyScalar(68),w.lookAt(y.clone().multiplyScalar(200)),t.add(w)}let l=new G(new ee(56,50,26,40,1,!0).rotateX(Math.PI/2),new Xt({color:1182746,roughness:.5,metalness:.6,side:se}));l.position.z=58,t.add(l);let c=new G(new ne(56,9,12,56),n);c.position.z=71,t.add(c),this.mawU={time:{value:0},glow:{value:.35}};let h=new G(new Be(50,48),new Ve({uniforms:this.mawU,vertexShader:Ay,fragmentShader:Cy}));h.position.z=52,t.add(h),this.rings=[];for(let[x,y,_,w,S]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let b=new Wt;b.position.z=_,t.add(b);for(let I=0;I<x;I++){let N=I/x*Math.PI*2,D=new G(new Qt(3.8,w,6).rotateX(Math.PI/2),i);D.position.set(Math.cos(N)*y,Math.sin(N)*y,0),D.lookAt(0,0,_-0+w*2.2+30),b.add(D)}this.rings.push({g:b,dir:S,spd:.25+.1*Math.abs(S)})}this.eyes=[];let f=new Ut({color:new pt(3.4,.4,2.2)});for(let x of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let y=new z(...x).normalize().multiplyScalar(69),_=new G(new Ht(6,14,10),f);_.position.copy(y),_.scale.set(1,.7,1),_.lookAt(y.clone().multiplyScalar(2)),t.add(_),this.eyes.push(_)}this.tent=[];for(let x=0;x<6;x++){let y=x/6*Math.PI*2+.3,_=new z(Math.cos(y),Math.sin(y),-.55).normalize(),w=[];for(let I=0;I<18;I++){let N=new G(new Ht(1,10,8),I%3===2?n:e),D=Kr(11,2.2,I/17);N.scale.setScalar(D),t.add(N),w.push(N)}let S=new z().crossVectors(_,new z(0,1,.2)).normalize(),b=new z().crossVectors(_,S).normalize();this.tent.push({base:_,side:S,up:b,segs:w,ph:x*1.3})}this.rocks=[];for(let x=0;x<30;x++){let y=new G(new mn(2+Math.random()*6,0),e);t.add(y),this.rocks.push({m:y,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new Wn(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new z(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:Py(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new z(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,i=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let o=i.pos.x-this.pos.x,r=i.pos.z-this.pos.z,a=Math.hypot(o,r),c=Math.atan2(o,r)-this.yaw;if(c=Math.atan2(Math.sin(c),Math.cos(c)),this.yaw+=c*Math.min(1,t*1.6),this.state!=="dying"){let w=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,S=230+Math.sin(this.time*.6)*14,b=Math.min(1,t*.5),I=a>1?-o/a:0,N=a>1?-r/a:1,D=i.pos.x+I*w,F=i.pos.z+N*w,L=this.state==="intro"?.9:.35;this.pos.x=Kr(this.pos.x,D,Math.min(1,t*L*.6)),this.pos.z=Kr(this.pos.z,F,Math.min(1,t*L*.6)),this.pos.y=Kr(this.pos.y,S,b)}let h=this.state==="dying"?1:0;this.group.position.copy(this.pos),h&&this.group.position.add(new z((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let f=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(w=>{w.g.rotation.z+=t*w.dir*w.spd*f*(1+this.glow*2)}),this.tent.forEach(w=>{let S=w.base.clone().multiplyScalar(60);for(let b=0;b<w.segs.length;b++){let I=b/(w.segs.length-1),N=22*I*I+4*I,D=w.base.clone().addScaledVector(w.side,Math.sin(this.time*1.4+w.ph+b*.35)*.55*I).addScaledVector(w.up,Math.cos(this.time*1.1+w.ph*.7+b*.3)*.45*I).normalize();S.addScaledVector(D,11.5-4*I),w.segs[b].position.copy(S)}}),this.rocks.forEach(w=>{w.a+=t*w.s,w.m.position.set(Math.cos(w.a)*w.r,w.y,Math.sin(w.a)*w.r*.7),w.m.rotation.x+=t,w.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let x=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+x*.5+Math.sin(this.time*3)*.15);for(let w of this.eyes)w.material.color.setRGB(3.4+x*2,.4,2.2-x*1.2);let y=this.attack?this.attack.glow??1:.35;this.glow=Kr(this.glow,y,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let _=this.mouth();if(Math.random()<.7&&n.add.emit(_.x+(Math.random()-.5)*40,_.y+(Math.random()-.5)*40,_.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,_,i):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let w=this.orbs.length-1;w>=0;w--){let S=this.orbs[w];S.m.position.addScaledVector(S.v,t),S.life-=t;let b=S.m.position;n.add.emit(b.x,b.y,b.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let I=b.distanceTo(i.pos)<12,N=b.y<=1||e.city.solidAt(b.x,b.y,b.z)!==null;(I||N||S.life<=0)&&(this.scene.remove(S.m),this.orbs.splice(w,1),e.explode(b.clone(),26,75,"crimson",!0,!0),b.distanceTo(i.pos)<38&&e.hurt(170))}for(let w of this.marks)w.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,i=n.x-this.pos.x,o=n.z-this.pos.z,r=Math.hypot(i,o)||1,a=-o/r,l=i/r,c=150;this.attack.T0=new z(n.x-a*c,0,n.z-l*c),this.attack.T1=new z(n.x+a*c,0,n.z+l*c);for(let x of[this.attack.T0,this.attack.T1]){let y=new G(new Ue(12,16,32).rotateX(-Math.PI/2),new Ut({color:new pt(3,.3,.3),transparent:!0,blending:re,depthWrite:!1}));y.position.set(x.x,1,x.z),this.scene.add(y),this.marks.push(y)}let h=new ve().setFromPoints([this.attack.T0,this.attack.T1]),f=new ns(h,new Gn({color:new pt(3,.3,.3),transparent:!0}));f.position.y=1,f.material.opacity=.8,this.scene.add(f),this.marks.push(f),this.beam=this.beam||{core:new G(new ee(1,1,1,16,1,!0),new Ut({color:new pt(5,3.5,4),transparent:!0,blending:re,depthWrite:!1})),glow:new G(new ee(1,1,1,16,1,!0),new Ut({color:new pt(3,.35,1.2),transparent:!0,opacity:.5,blending:re,depthWrite:!1}))};for(let x of[this.beam.core,this.beam.glow])x.frustumCulled=!1,x.visible=!1,this.scene.add(x)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let i=this.attack,o=this.ctx,r=o.fx;if(i.t+=t,i.kind===0){if(i.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,c=60+Math.random()*80,h=new z(e.x+Math.cos(l)*c,e.y+Math.sin(l)*c,e.z+(Math.random()-.5)*c),f=e.clone().sub(h).multiplyScalar(2.2);r.add.emit(h.x,h.y,h.z,f.x,f.y,f.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}r.doShake(.3+i.t*.25),r.flashLight(e,16726688,400*i.t,.12),i.t>2.4&&(i.phase=1,i.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),o.sfx.boom(5,1),o.sfx.rumble(3.4,1),r.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(i.phase===1){let a=Jd(i.t/3.4,0,1),l=a*a*(3-2*a),c=i.T0.clone().lerp(i.T1,l),h=c.clone().sub(e).normalize(),f=o.city.raycast(e,h,2200,3),x=f?f.point:c.clone(),y=e.distanceTo(x),_=e.clone().add(x).multiplyScalar(.5),w=new ln().setFromUnitVectors(new z(0,1,0),h.clone()),S=1+Math.sin(this.time*40)*.12;for(let[D,F]of[[this.beam.core,3.2*S],[this.beam.glow,9*S]])D.position.copy(_),D.quaternion.copy(w),D.scale.set(F,y,F);i.tick-=t,r.doShake(1),r.flashLight(x,16726656,600,.12);for(let D=0;D<36;D++){let F=Math.random()*y,L=e.clone().addScaledVector(h,F);r.add.emit(L.x+(Math.random()-.5)*8,L.y+(Math.random()-.5)*8,L.z+(Math.random()-.5)*8,h.x*120,h.y*120,h.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let D=0;D<6;D++)r.add.emit(x.x,x.y,x.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);i.tick<=0&&(i.tick=.09,o.city.blast(x,20,52),r.explosion(x,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&r.addFire(new z(x.x,Math.max(0,x.y-3),x.z),14));let b=x.clone().sub(e),I=Jd(n.pos.clone().sub(e).dot(b)/b.lengthSq(),0,1);e.clone().addScaledVector(b,I).distanceTo(n.pos)<20&&o.hurt(260*t),i.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(i.kind===1)if(i.phase===0)i.glow=1,i.t>1&&(i.phase=1,i.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",o.sfx.rumble(5,1),o.sfx.charge(4.5,1));else{let l=Jd(i.t/1.2,0,1);o.city.pull(e,520,t,1.3*l,45,(f,x,y)=>{Math.random()<.2&&r.add.emit(f,x,y,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let f=0;f<90;f++){let x=Math.random()*6.28,y=(Math.random()-.3)*1.2,_=120+Math.random()*380,w=new z(e.x+Math.cos(x)*Math.cos(y)*_,e.y+Math.sin(y)*_*.8,e.z+Math.sin(x)*Math.cos(y)*_),S=e.clone().sub(w).multiplyScalar(.9);r.add.emit(w.x,Math.max(2,w.y),w.z,S.x,S.y,S.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}r.doShake(.6),r.flashLight(e,16726688,500,.1);let c=e.clone().sub(n.pos),h=c.length();if(h<640){let f=150*Math.pow(1-h/640,.75)*l;o.push(c.normalize().multiplyScalar(f*t))}h<55&&o.hurt(420*t),i.t>5.2&&(o.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(i.glow=.9,i.tick-=t,i.tick<=0&&i.shots<9){i.tick=.3,i.shots++,o.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,i.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),c=new G(new Ht(8,14,10),new Ut({color:new pt(3.6,.8,1.8)}));c.position.copy(e),this.scene.add(c),this.orbs.push({m:c,v:l.multiplyScalar(190),life:9}),r.burst(e,20,60,"crimson",3)}i.shots>=9&&i.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(new z((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"crimson",!0,!0),n.addRing(i,16736320,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};function G0(s){let{fx:t,city:e,sfx:n,P:i,look:o,scene:r,explode:a,later:l,vol:c,gaim:h,gboss:f,aimBoss:x,bossPoint:y,groundPoint:_,hand:w,setInv:S,ups:b,setSlow:I,heal:N,getHero:D,setDist:F,held:L}=s,R=(d,v)=>d>=v&&(!L()||d>=v*3),M=(d,v,u)=>new z(d,v,u),H=d=>b.push(d),k=()=>Math.random()*6.283,V=(d,v,u)=>{let E=f();E&&E.alive&&E.contains(d,v)&&E.damage(u,d)},j=()=>{let d=M(o.x,0,o.z);return d.lengthSq()<1e-4&&d.set(0,0,-1),d.normalize()},tt=(d,v=1)=>new pt(d[0]*v,d[1]*v,d[2]*v),W=(d,v=1,u=!0)=>new Ut({color:tt(d),transparent:v<1||u,opacity:v,blending:u?re:bi,depthWrite:!1,side:se}),X=(d,v,u=.5)=>new Xt({color:d,metalness:.7,roughness:.35,emissive:v,emissiveIntensity:u}),$=(d,v=.9)=>new G(new ee(1,1,1,24,1,!0),W(d,v)),O=(...d)=>d.forEach(v=>r.remove(v)),it=(d,v,u,E=.04,g=[1,1,1])=>{for(let p=0;p<v;p++)t.smoke.emit(d.x+(Math.random()-.5)*8,d.y+(Math.random()-.5)*8,d.z+(Math.random()-.5)*8,(Math.random()-.5)*12,3+Math.random()*8,(Math.random()-.5)*12,2,u*.4,u,[E*g[0],E*g[1],E*g[2]],[0,0,0],.8,.5,0)},st=(d,v,u,E=20,g=.5,p=3)=>{for(let m=0;m<v;m++)t.add.emit(d.x,d.y,d.z,(Math.random()-.5)*E,(Math.random()-.5)*E,(Math.random()-.5)*E,g,p,.2,u,[u[0]*.2,u[1]*.2,u[2]*.2],.9,1,0)},ot=(d,v)=>{for(let u in v)u==="position"?d.position.copy(v[u]):d[u]=v[u];return d},K={};K.legion=()=>{let d=j(),v=[],u=X(3817290,4259728,.4);for(let g=0;g<5;g++){let p=new Wt,m=new G(new mt(2.2,3,1.4),u),T=new G(new mt(1.4,1.4,1.4),u),C=new G(new mt(1,.2,.2),W([1.2,3.4,1.8]));T.position.y=2.4,C.position.set(0,2.5,.75),p.add(m,T,C),p.scale.setScalar(3.2);let B=M(-d.z,0,d.x),P=i.pos.clone().addScaledVector(d,25).addScaledVector(B,(g-2)*15);P.y=6,p.position.copy(P),r.add(p),v.push({g:p,tick:Math.random()*.4})}let E=0;n.charge(.8,.9),H(g=>{E+=g;for(let p of v)if(p.g.position.addScaledVector(d,40*g),p.g.position.y=6+Math.abs(Math.sin(E*7))*1.2,p.g.rotation.y=Math.atan2(d.x,d.z),p.tick-=g,p.tick<=0){p.tick=.4;let m=e.randomTarget(p.g.position,150)||_(p.g.position.x+d.x*90+(Math.random()-.5)*90,p.g.position.z+d.z*90+(Math.random()-.5)*90);t.addBolt(p.g.position.clone().add(M(0,8,0)),m,[1.2,3.4,1.8],.12,0,.04,1.6),a(m.clone(),12,48,"cyan",!1),V(m,12,120)}if(E>=6.5){for(let p of v)a(p.g.position.clone(),24,85,"fire",!1),O(p.g);return!0}})},K.gauntlet=()=>{let d=h().clone(),v=new Wt,u=X(2764088,8405247,.6),E=new G(new mt(22,9,24),u);v.add(E);for(let B=0;B<4;B++){let P=new G(new mt(4.6,5,17),u);P.position.set(-8.4+B*5.6,0,20),v.add(P)}let g=new G(new mt(5,5,14),u);g.position.set(14,0,4),g.rotation.y=.7,v.add(g);let p=new G(new ne(13,.8,8,24),W([2.6,.8,3.6]));p.rotation.x=Math.PI/2,p.position.y=-5,v.add(p),v.scale.setScalar(1.8),v.position.set(d.x,Math.max(d.y,0)+420,d.z),r.add(v);let m=60,T=0,C=!1;n.rumble(2,.9),n.whoosh(1),H(B=>{if(!C)m+=700*B,v.position.y-=m*B,it(v.position,2,18,.03),v.position.y<=d.y+8&&(C=!0,v.position.y=d.y+8,a(d.clone(),55,135,"violet",!0),t.addRing(M(d.x,2,d.z),11559167,220,1.1),t.addRing(M(d.x,2,d.z),16777215,120,.7),e.shockBand(d,0,130,60,75),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),V(d,70,3500));else if(T+=B,v.position.y+=B*4,T>1.2)return O(v),!0})},K.timeplat=()=>{let d=new G(new Be(1,48).rotateX(-Math.PI/2),W([.6,.3,1.4],.55));d.position.set(i.pos.x,1,i.pos.z),r.add(d);let v=0;I(!0),n.charge(.7,1),t.flash(.4,"#c8a0ff"),t.addRing(i.pos.clone(),11559167,180,1.2),H(u=>{if(v+=u/Math.max(.2,s.timeScale()),d.scale.setScalar(Math.min(150,v*400)),d.material.opacity=.55*Math.max(0,1-v/5)+.05,d.rotation.y+=u,v>5)return I(!1),O(d),!0})},K.prison=()=>{let d=h().clone(),v=[];for(let E=0;E<8;E++){let g=E/8*6.283,p=$([2.4,.8,3.6],.8);p.scale.set(4,1,4),p.userData.a=g,r.add(p),v.push(p)}let u=0;n.charge(1.4,1),H(E=>{u+=E;let g=Math.min(1,u/.8),p=u<1.4?0:Math.min(1,(u-1.4)/.5),m=90*(1-p*.95);for(let T of v)T.scale.y=260*g,T.position.set(d.x+Math.cos(T.userData.a)*m,d.y+130*g,d.z+Math.sin(T.userData.a)*m);if(u<.9)for(let T of v)e.blast(M(T.position.x,5,T.position.z),14,40);if(t.doShake(.3+p),u>=1.9)return a(d.clone(),72,135,"violet",!0),t.addRing(M(d.x,2,d.z),11559167,200,1),t.flash(.8,"#e0c8ff"),t.doShake(3.5),n.boom(5,1),V(d,80,3800),O(...v),!0})},K.mines=()=>{let d=h().clone(),v=[];for(let E=0;E<8;E++){let g=k(),p=22+Math.random()*75,m=_(d.x+Math.cos(g)*p,d.z+Math.sin(g)*p),T=new G(new mn(2.6,0),W([3.6,.6,.4],1,!1));T.position.set(m.x,m.y+2.6,m.z),r.add(T),v.push({m:T,pt:m,at:1.3+E*.22})}let u=0;n.small(.6),H(E=>{u+=E;let g=0;for(let p of v)p.done||(g++,p.m.scale.setScalar(1+Math.sin(u*22)*.2),u>=p.at&&(p.done=!0,O(p.m),a(p.pt.clone(),30,92,"fire",!1),t.addRing(M(p.pt.x,p.pt.y+2,p.pt.z),16736320,70,.6),V(p.pt,30,700)));return g===0})},K.cannon=()=>{let d=w(2),v=h().clone(),u=v.clone().sub(d).normalize(),E=new G(new Ht(1,20,14),W([2.6,.8,3.6],.9));E.position.copy(d),r.add(E);let g=0;n.charge(.8,1),H(p=>{g+=p,E.position.addScaledVector(u,210*p),E.scale.setScalar(5+g*9);let m=E.position;for(let C=0;C<6;C++)t.add.emit(m.x+(Math.random()-.5)*E.scale.x,m.y+(Math.random()-.5)*E.scale.x,m.z+(Math.random()-.5)*E.scale.x,0,0,0,.4,6,.5,[2.6,.8,3.6],[.3,.1,.5],.8,.5,0);t.flashLight(m,11559167,350,.1),t.doShake(.3);let T=f();if(m.y<=4||e.solidAt(m.x,m.y,m.z)!==null||T&&T.alive&&T.contains(m,4)||g>6){let C=m.clone();return O(E),a(C,100,150,"violet",!0),t.addRing(M(C.x,2,C.z),11559167,300,1.4),t.addRing(M(C.x,2,C.z),16777215,170,1),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),e.shockBand(C,0,180,120,80),!0}})},K.hellfire=()=>{let d=h().clone();n.rumble(2,1),[[40,12,0],[90,20,.45],[150,28,.9]].forEach(([v,u,E])=>{for(let g=0;g<u;g++){let p=g/u*6.283+v,m=_(d.x+Math.cos(p)*v,d.z+Math.sin(p)*v);l(E+g*.01,()=>{let T=$([4,1.4,.3],.85);T.scale.set(6,1,6),T.position.set(m.x,m.y,m.z),r.add(T),a(m.clone(),15,58,"fire",!1),t.addFire(M(m.x,m.y,m.z),12),V(m,15,250);let C=0;H(B=>{if(C+=B,T.scale.y=110*Math.min(1,C*5),T.position.y=m.y+T.scale.y/2,T.material.opacity=.85*Math.max(0,1-C/.9),C>.9)return O(T),!0})})}t.addRing(M(d.x,2,d.z),16736288,v,.5)})},K.bands=()=>{let d=h().clone(),v=[];for(let E=0;E<5;E++){let g=new G(new ne(1,.03,8,64),W([3.4,1.8,.4]));g.rotation.x=Math.PI/2,r.add(g),v.push(g)}let u=0;n.charge(1.5,1),H(E=>{u+=E;let g=Math.min(1,u/1.7),p=70*(1-g*.92);if(v.forEach((m,T)=>{m.scale.set(p,p,p*.04+.1),m.scale.set(p,p,1),m.position.set(d.x,d.y+8+T*16+Math.sin(u*4+T)*3,d.z),m.rotation.z+=E*(T%2?4:-4),m.geometry.dispose}),u<1.7&&Math.random()<.4&&e.blast(M(d.x,d.y+20,d.z),p*.9,40),t.doShake(.3+g),u>=1.9)return a(d.clone(),48,115,"gold",!0),t.addRing(M(d.x,2,d.z),16762960,160,.9),t.flash(.6,"#ffe0a0"),t.doShake(3),n.boom(4,1),V(d,60,3e3),O(...v),!0})},K.astral=()=>{let d=i.pos.clone().add(M(0,3,0)),v=h().clone().add(M(0,8,0)),u=v.clone().sub(d),E=u.length();u.normalize();let g=new Wt;g.add(new G(new Ui(1.1,3,4,10),W([2.4,2,.8],.5)),ot(new G(new Ht(1,12,10),W([3,2.6,1.2],.55)),{position:M(0,3.2,0)})),g.scale.setScalar(2.4),g.position.copy(d),r.add(g);let p=0;n.whoosh(1),n.charge(.6,.8),H(m=>{p+=330*m,g.position.copy(d).addScaledVector(u,p),g.rotation.y=Math.atan2(u.x,u.z);for(let T=0;T<6;T++)t.add.emit(g.position.x+(Math.random()-.5)*4,g.position.y+Math.random()*6,g.position.z+(Math.random()-.5)*4,0,6,0,.7,4,.3,[3,2.2,.8],[.4,.2,.1],.7,.5,0);if(p>=E){O(g);for(let T=0;T<3;T++)l(T*.18,()=>{a(v.clone(),26+T*14,90+T*15,"gold",T===2),t.addRing(M(v.x,v.y,v.z),16765040,100+T*40,.6)});return V(v,40,2200),!0}})},K.cloak=()=>{let d=[];for(let u=0;u<6;u++){let E=new G(new ne(4,.6,6,14,2.4),W([3.4,2.2,.6]));r.add(E),d.push({m:E,a:u/6*6.283})}let v=0;n.whoosh(1),H(u=>{v+=u;for(let E of d)E.a+=u*6,E.m.position.set(i.pos.x+Math.cos(E.a)*22,i.pos.y+Math.sin(v*3+E.a)*5,i.pos.z+Math.sin(E.a)*22),E.m.rotation.set(Math.PI/2,E.a,v*8),Math.random()<.5&&e.blast(E.m.position,9,55),Math.random()<.2&&t.explosion(E.m.position.clone(),4,"gold",{noRing:!0}),Math.random()<.2&&V(E.m.position,6,80);if(R(v,7))return O(...d.map(E=>E.m)),!0})},K.gale=()=>{let d=j(),v=0,u=0;n.whoosh(1),n.rumble(2.6,.7),H(E=>{v+=E,u-=E;let g=i.pos;for(let p=0;p<40;p++){let m=20+Math.random()*200,T=(Math.random()-.5)*m*.9,C=M(-d.z,0,d.x);t.add.emit(g.x+d.x*m+C.x*T,g.y+(Math.random()-.3)*30,g.z+d.z*m+C.z*T,d.x*220,10,d.z*220,.5,1.8,.2,[2.6,2.8,3],[.6,.7,.8],.6,.3,0)}if(u<=0){u=.07;let p=40+Math.random()*230,m=(Math.random()-.5)*p*.8,T=M(-d.z,0,d.x),C=M(g.x+d.x*p+T.x*m,12,g.z+d.z*p+T.z*m);e.blast(C,24,48),V(C,20,60)}if(t.doShake(.5),R(v,2.6))return!0})},K.bifrost=()=>{let d=h().clone(),v=[[3,.4,.4],[3,2,.3],[.4,3,.4],[.4,1.6,3],[2,.5,3]].map((g,p)=>{let m=$(g,.8);return m.scale.set(8-p*1.4,1,8-p*1.4),m.position.set(d.x,d.y+350,d.z),m.visible=!0,r.add(m),m}),u=0,E=!1;n.charge(1,1),n.zap(1),H(g=>{u+=g;let p=Math.min(1,u/.5);if(v.forEach(m=>{m.scale.y=700*p,m.position.y=d.y+350*p,m.rotation.y+=g*3}),!E&&u>.95){E=!0,i.pos.set(d.x,d.y+12,d.z),i.vel.set(0,0,0),a(d.clone(),42,105,"bolt",!0);for(let m=0;m<5;m++)t.addRing(M(d.x,2+m*6,d.z),[16732240,16760896,6356832,6332671,11559167][m],90+m*18,.8);t.flash(.8,"#fff"),t.doShake(3),n.boom(4,1),V(d,50,2500)}if(u>1.8&&v.forEach(m=>m.material.opacity=Math.max(0,.8-(u-1.8)*2)),u>2.4)return O(...v),!0})},K.web=()=>{let d=h().clone();n.zap(1);let v=[{p:d,d:0}];for(let u=0;u<4;u++){let E=[];for(let g of v)for(let p=0;p<(u===0?3:2);p++){let m=e.randomTarget(g.p,110)||_(g.p.x+(Math.random()-.5)*150,g.p.z+(Math.random()-.5)*150),T=g.p.clone(),C=m.clone();l(u*.2+p*.03,()=>{t.addBolt(T,C,[1.6,2.6,4.4],.4,0,.18,1.4),a(C.clone(),12,50,"bolt",!1),V(C,12,160),n.zap(.3*c(C))}),E.push({p:m,d:u+1})}v=E}},K.twister=()=>{let d=j(),v=i.pos.clone().addScaledVector(d,40),u=[];for(let p=0;p<7;p++){let m=new G(new ee(6+p*3,4+p*2.6,16,14,1,!0),W([1.4,1.6,1.9],.35));r.add(m),u.push(m)}let E=0,g=0;n.rumble(6,1),H(p=>{E+=p,v.addScaledVector(d,55*p);let m=_(v.x,v.z);u.forEach((T,C)=>{T.position.set(v.x+Math.sin(E*3+C*.7)*4,m.y+8+C*15,v.z+Math.cos(E*3+C*.7)*4),T.rotation.y+=p*(8-C)});for(let T=0;T<12;T++){let C=k(),B=Math.random()*100;t.add.emit(v.x+Math.cos(C)*(8+B*.35),m.y+B,v.z+Math.sin(C)*(8+B*.35),-Math.sin(C)*70,18,Math.cos(C)*70,.6,3,.3,[1.8,2,2.3],[.5,.5,.6],.6,.3,0)}if(g-=p,g<=0&&(g=.1,e.pull(M(v.x,m.y+10,v.z),80,.1,1.6,8),e.blast(M(v.x,m.y+14,v.z),28,62),V(v,30,160)),t.doShake(.4),R(E,6.5))return O(...u),!0})},K.flight=()=>{let d=0,v=0;S(6.2),n.zap(1),n.whoosh(1),H(u=>{d+=u,v-=u;let E=o.clone().normalize(),g=i.pos.clone();if(i.pos.addScaledVector(E,290*u),i.pos.y=Math.max(4,i.pos.y),i.vel.copy(E).multiplyScalar(90),t.addBolt(g,i.pos.clone().addScaledVector(E,-30),[1.6,2.6,4.4],.25,0,.3,1.2),st(i.pos,4,[1.6,2.6,4.4],40,.4,3),v<=0){v=.06;let p=i.pos.clone().add(M(0,-8,0));e.blast(p,22,62),t.explosion(p,6,"bolt",{noRing:!0}),V(i.pos,20,140)}if(t.doShake(.5),R(d,6))return!0})},K.field=()=>{let d=i.pos.clone(),v=85,u=new G(new Ue(v-2,v,64).rotateX(-Math.PI/2),W([1.6,2.6,4.4],.8)),E=new G(new Be(v,48).rotateX(-Math.PI/2),W([.3,.6,1.2],.25));u.position.set(d.x,1.2,d.z),E.position.set(d.x,1,d.z),r.add(u,E);let g=0,p=0;n.rumble(8,.6),H(m=>{if(g+=m,p-=m,E.material.opacity=.2+Math.sin(g*20)*.08,p<=0){p=.07;for(let T=0;T<2;T++){let C=k(),B=Math.random()*v,P=k(),A=Math.random()*v,q=M(d.x+Math.cos(C)*B,2,d.z+Math.sin(C)*B),at=M(d.x+Math.cos(P)*A,22+Math.random()*20,d.z+Math.sin(P)*A);t.addBolt(q,at,[1.6,2.6,4.4],.14,0,.2,1.1),e.blast(q,11,44),a(q.clone(),5,20,"bolt",!1)}V(d,v,90)}if(R(g,8))return O(u,E),!0})},K.curtain=()=>{let d=j(),v=M(-d.z,0,d.x),u=i.pos.clone().addScaledVector(d,30),E=new G(new Ae(520,240),W([.8,1.6,3.4],.4));E.rotation.y=Math.atan2(d.x,d.z),r.add(E);let g=0,p=0,m=!1;n.rumble(4,1),n.zap(1),H(T=>{g+=T,u.addScaledVector(d,115*T),E.position.set(u.x,120+Math.max(0,i.pos.y-100)*0,u.z),E.material.opacity=.35+Math.sin(g*40)*.08,p-=T;for(let C=0;C<4;C++){let B=(Math.random()-.5)*500,P=M(u.x+v.x*B,0,u.z+v.z*B);t.addBolt(M(P.x,220,P.z),M(P.x,2,P.z),[1.8,3,4.6],.1,0,.12,1)}if(p<=0){p=.06;for(let B=-5;B<=5;B++){let P=M(u.x+v.x*B*46,14,u.z+v.z*B*46);e.blast(P,30,75),Math.random()<.15&&t.explosion(M(P.x,8,P.z),8,"bolt",{noRing:!0})}let C=f();C&&C.alive&&!m&&Math.abs((C.pos.x-u.x)*d.x+(C.pos.z-u.z)*d.z)<C.R&&(m=!0,C.damage(3200,C.pos))}if(t.doShake(.6),R(g,4))return O(E),!0})};let Ft=()=>e.chunks;K.flip=()=>{let d=h().clone();e.fold(d,150),t.addRing(M(d.x,2,d.z),16724064,150,1),n.charge(1,1);let v=0;H(u=>{v+=u;let E=Ft();for(let g of E.active){if(E.state[g]!==1)continue;let p=g*3;Math.hypot(E.p[p]-d.x,E.p[p+2]-d.z)>170||v>.4&&(E.v[p+1]=Math.min(E.v[p+1]+260*u,120),E.p[p+1]>420&&E.kill(g))}for(let g=0;g<8;g++){let p=k(),m=Math.random()*150;t.add.emit(d.x+Math.cos(p)*m,5,d.z+Math.sin(p)*m,0,110,0,1.2,3,.3,[3.6,.5,1.1],[.4,0,.1],.8,.2,0)}if(t.doShake(.5),v>3.2)return!0})},K.roulette=()=>{let d=h().clone(),v=0,u=0;n.charge(.6,.8),H(E=>{if(v+=E,u-=E,u<=0){u=.2;let g=k(),p=Math.random()*140,m=_(d.x+Math.cos(g)*p,d.z+Math.sin(g)*p),T=Math.random()*6|0;if(T===0)a(m.clone(),22,80,"crimson",!1);else if(T===1)t.addBolt(M(m.x,260,m.z),m,[3.6,.5,1.1],.3,0,.1,2),a(m.clone(),16,70,"bolt",!1);else if(T===2)t.addRing(M(m.x,3,m.z),16724064,90,.6),e.shockBand(m,0,60,90,50);else if(T===3)t.addFire(M(m.x,m.y,m.z),12),e.blast(m,24,60);else if(T===4)e.fold(m,50),t.burst(M(m.x,m.y+4,m.z),18,60,"violet",1.5);else for(let C=0;C<5;C++)l(C*.05,()=>a(M(m.x+(Math.random()-.5)*50,m.y,m.z+(Math.random()-.5)*50),9,50,"gold",!1));V(m,20,180),n.zap(.25)}if(t.flashLight(d.clone().setY(40),16724064,150,.1),v>6)return!0})},K.hurl=()=>{let d=h().clone(),v=j();e.fold(d,115);for(let u=0;u<8;u++)t.addBolt(w(u%2),M(d.x+(Math.random()-.5)*90,d.y+30+Math.random()*40,d.z+(Math.random()-.5)*90),[3.6,.5,1.1],.8,u*.05,.2,1.2);n.charge(1,1),l(1,()=>{let u=Ft(),E=0,g=x()&&f()&&f().alive?f().pos.clone():d.clone().addScaledVector(v,220);for(let p of u.active){if(u.state[p]!==1)continue;let m=p*3;if(Math.hypot(u.p[m]-d.x,u.p[m+2]-d.z)>190)continue;let T=g.clone().sub(M(u.p[m],u.p[m+1],u.p[m+2])).normalize();u.v[m]=T.x*300+(Math.random()-.5)*30,u.v[m+1]=T.y*200+30,u.v[m+2]=T.z*300+(Math.random()-.5)*30,E++}t.flash(.4,"#ffb0c0"),t.doShake(2),n.boom(3,1),t.addRing(M(d.x,d.y+20,d.z),16724064,120,.6),V(g,120,1500)})},K.mist=()=>{let d=j(),v=h().clone(),u=0,E=0;n.rumble(7,.6),H(g=>{u+=g,E-=g,v.addScaledVector(d,34*g);let p=50+u*5;for(let m=0;m<16;m++){let T=k(),C=Math.sqrt(Math.random())*p;t.smoke.emit(v.x+Math.cos(T)*C,v.y+6+Math.random()*40,v.z+Math.sin(T)*C,d.x*10,5,d.z*10,2.4,22,48,[.45,.04,.1],[.1,0,.03],.55,.3,0)}if(E<=0){E=.1;let m=k(),T=Math.sqrt(Math.random())*p,C=_(v.x+Math.cos(m)*T,v.z+Math.sin(m)*T);e.blast(M(C.x,C.y+8,C.z),13,42),Math.random()<.3&&t.explosion(C,5,"crimson",{noRing:!0}),V(v,p,90)}if(R(u,7))return!0})},K.shatter=()=>{let d=h().clone().add(M(0,55,0)),v=[],u=new Xt({color:16765144,metalness:1,roughness:.05,emissive:16719952,emissiveIntensity:.5,side:se});for(let g=0;g<26;g++){let p=new G(new Ae(7,11),u);p.position.copy(d).add(M((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)),p.rotation.set(k(),k(),k()),r.add(p),v.push({m:p,v:p.position.clone().sub(d).normalize().multiplyScalar(240),alive:!0})}let E=0;n.charge(.8,.9),t.flashLight(d,16724064,500,.7),H(g=>{E+=g;let p=0;for(let m of v){if(!m.alive)continue;if(p++,E<.8){m.m.rotation.x+=g*5,m.m.rotation.y+=g*4;continue}m.v.y-=120*g,m.m.position.addScaledVector(m.v,g),m.m.rotation.x+=g*9;let T=m.m.position;t.add.emit(T.x,T.y,T.z,0,0,0,.2,2,.2,[3.6,.6,1.2],[.4,0,.1],.9,0,0),(T.y<2||e.solidAt(T.x,T.y,T.z)!==null)&&(m.alive=!1,O(m.m),a(T.clone(),11,55,"crimson",!1),V(T,10,160))}return p===0||E>5})},K.phoenix=()=>{let d=i.pos.clone().add(M(0,6,0)),v=h().clone(),u=v.clone().sub(d),E=u.length();u.normalize();let g=new Wt,p=new Ae(14,6),m=W([4,1.4,.3],.8),T=new G(p,m),C=new G(p,m);T.position.x=-8,C.position.x=8,g.add(T,C,new G(new Qt(2,9,8).rotateX(Math.PI/2),W([4,2,.5])),ot(new G(new Qt(1.5,12,6).rotateX(-Math.PI/2),W([3,.5,.2],.7)),{position:M(0,0,-9)})),g.scale.setScalar(1.8),r.add(g);let B=0,P=0;n.whoosh(1),H(A=>{P+=A,B+=300*A;let q=d.clone().addScaledVector(u,B);q.y+=Math.sin(B*.03)*14,g.position.copy(q),g.rotation.y=Math.atan2(u.x,u.z),T.rotation.z=Math.sin(P*18)*.7,C.rotation.z=-Math.sin(P*18)*.7;for(let at=0;at<8;at++)t.add.emit(q.x+(Math.random()-.5)*10,q.y+(Math.random()-.5)*6,q.z+(Math.random()-.5)*10,0,-6,0,.8,4,.3,[4,1.5,.3],[.5,.1,0],.8,.3,0);if(B>=E){O(g),a(v.clone(),80,140,"crimson",!0),t.addRing(M(v.x,2,v.z),16736304,220,1.1);for(let at=0;at<8;at++){let lt=at/8*6.283;l(.1+at*.04,()=>{let yt=_(v.x+Math.cos(lt)*60,v.z+Math.sin(lt)*60);a(yt,14,60,"fire",!1),t.addFire(M(yt.x,yt.y,yt.z),10)})}return t.flash(.8,"#ffd0a0"),t.doShake(3),n.boom(5,1),V(v,80,3400),!0}})},K.spiral=()=>{let d=h().clone();n.rumble(2,.8);for(let v=0;v<3;v++)for(let u=0;u<16;u++){let E=v*2.094+u*.42,g=10+u*11,p=_(d.x+Math.cos(E)*g,d.z+Math.sin(E)*g);l(u*.07,()=>{a(p.clone(),14,60,"crimson",!1),t.addBolt(d.clone().setY(d.y+40),M(p.x,p.y+20,p.z),[3.6,.5,1.1],.2,0,.1,1),V(p,14,140)})}l(1.2,()=>{a(d.clone(),40,100,"crimson",!0),t.addRing(M(d.x,2,d.z),16724064,200,.9),t.doShake(2)})},K.sentinels=()=>{let d=h().clone(),v=[];for(let E=0;E<4;E++){let g=new Wt,p=E/4*6.283;g.add(new G(new Ht(3.2,14,12),W([3.4,.4,.9],.9,!1)),ot(new G(new Ht(1.5,10,8),W([.1,0,.05],1,!1)),{position:M(0,0,2.6)}),ot(new G(new ne(5,.3,6,24),W([3.6,.8,1.2])),{})),g.position.set(d.x+Math.cos(p)*60,d.y+38,d.z+Math.sin(p)*60),r.add(g),v.push({g,tick:E*.12}),t.burst(g.position,14,50,"crimson",1.5)}let u=0;n.charge(.8,1),H(E=>{u+=E;for(let g of v)if(g.g.position.y+=Math.sin(u*3)*.05,g.g.children[2].rotation.x+=E*2,g.tick-=E,g.tick<=0&&u<8){g.tick=.45;let p=x()&&f()&&f().alive?y():_(d.x+(Math.random()-.5)*150,d.z+(Math.random()-.5)*150);t.addBolt(g.g.position.clone(),p,[3.6,.5,1.1],.18,0,.08,2),a(p.clone(),14,56,"crimson",!1),V(p,12,180)}if(u>=8.4){for(let g of v)O(g.g),a(g.g.position.clone(),20,70,"crimson",!1);return!0}})},K.scatter=()=>{let d=i.pos.clone();t.flash(.8,"#ff2050"),n.charge(1.2,1),n.rumble(3,1),t.addRing(M(d.x,2,d.z),16724064,340,1.2),l(1,()=>{let v=e.snap(d,340,.55);for(let[u,E]of v){let g=E*3;u.v[g]=(Math.random()-.5)*220,u.v[g+1]=Math.random()*160+20,u.v[g+2]=(Math.random()-.5)*220}t.flash(1,"#ff6080"),t.doShake(3.5),n.boom(6,1),t.explosion(d.clone().setY(d.y+5),30,"crimson"),V(d,340,4500)})},K.fissure=()=>{let d=j(),v=M(i.pos.x,0,i.pos.z).addScaledVector(d,25),u=430,E=new G(new mt(7,.6,1),W([.05,.02,.06],1,!1)),g=new G(new mt(3,.7,1),W([3.4,1.2,.4],.9));r.add(E,g);let p=0;n.rumble(2.5,1),n.boom(3,1),H(m=>{p+=m;let T=u*Math.min(1,p/.9);for(let B of[E,g])B.scale.z=T,B.position.copy(v).addScaledVector(d,T/2).setY(1.2),B.rotation.y=Math.atan2(d.x,d.z);let C=v.clone().addScaledVector(d,T);if(e.blast(M(C.x,6,C.z),30,75),t.explosion(M(C.x,3,C.z),8,"violet",{noRing:!0}),t.doShake(.8),V(C,25,220),p>3&&(E.material.opacity=Math.max(0,1-(p-3)),p>4))return O(E,g),!0})},K.harvest=()=>{let d=[];for(let u=0;u<36;u++){let E=e.randomTarget(i.pos,190)||_(i.pos.x+(Math.random()-.5)*280,i.pos.z+(Math.random()-.5)*280);l(u*.05,()=>{e.blast(E,12,46),d.push({p:E.clone().setY(E.y+4),t:0,a:k()}),n.zap(.2*c(E))})}n.charge(2.2,.9),t.flash(.2,"#d8a8ff");let v=0;H(u=>{v+=u;for(let E=d.length-1;E>=0;E--){let g=d[E];g.t+=u;let p=i.pos.clone().add(M(0,5,0)).sub(g.p),m=p.length();p.normalize();let T=M(-p.z,0,p.x).multiplyScalar(Math.sin(g.t*6+g.a)*30);g.p.addScaledVector(p,(120+g.t*160)*u).addScaledVector(T,u);for(let C=0;C<3;C++)t.add.emit(g.p.x,g.p.y,g.p.z,0,0,0,.5,2.6,.2,[3.2,1.2,3.6],[.5,.2,.6],.9,0,0);m<6&&(N(8),t.burst(i.pos,3,20,"violet",.8),d.splice(E,1))}return v>2.5&&d.length===0||v>6})},K.swarm=()=>{let d=h().clone(),v=j(),u=[];n.whoosh(1);for(let g=0;g<34;g++)l(g*.05,()=>{let p=new Wt;p.add(new G(new mt(2.6,.9,5),X(2443858,4251856,.8)),ot(new G(new mt(5.4,.3,1.6),X(1716792,4251856,.6)),{position:M(0,0,1)})),p.scale.setScalar(1.7),p.position.copy(i.pos).add(M((Math.random()-.5)*20,4+Math.random()*14,(Math.random()-.5)*20)),r.add(p),u.push({g:p,tgt:_(d.x+(Math.random()-.5)*190,d.z+(Math.random()-.5)*190),v:v.clone().multiplyScalar(90).add(M(0,40,0)),t:0})});let E=0;H(g=>{E+=g;for(let p=u.length-1;p>=0;p--){let m=u[p];m.t+=g;let T=m.tgt.clone().add(M(0,6,0)).sub(m.g.position).normalize().multiplyScalar(250);m.v.lerp(T,Math.min(1,g*1.6)),m.g.position.addScaledVector(m.v,g),m.g.lookAt(m.g.position.clone().add(m.v)),t.add.emit(m.g.position.x,m.g.position.y,m.g.position.z,0,0,0,.3,2.4,.3,[1,3.2,3],[.1,.4,.4],.9,0,0),(m.g.position.distanceTo(m.tgt)<10||m.t>5)&&(a(m.tgt.clone(),13,58,"cyan",!1),V(m.tgt,12,150),O(m.g),u.splice(p,1))}return E>1.8&&u.length===0})},K.gems=()=>{let d=h().clone(),v=[[3.6,.4,.4],[3.6,3,.4],[.4,3.4,.5],[.5,1.6,3.8],[3.6,1.6,.3],[2.6,.6,3.6]],u=v.map((g,p)=>{let m=new G(new Ht(2.4,12,10),W(g,1,!1)),T=p/6*6.283;return m.userData={a:T,col:g},r.add(m),m}),E=0;n.charge(1.6,1),H(g=>{E+=g;let p=Math.min(1,E/2.2);if(u.forEach(m=>{let T=m.userData.a+p*3.2,C=95*Math.sin(p*Math.PI)+4,B=20+p*40;m.position.set(d.x+Math.cos(T)*C,d.y+B,d.z+Math.sin(T)*C),t.add.emit(m.position.x,m.position.y,m.position.z,0,0,0,.6,4,.3,m.userData.col,[.2,.1,.3],.9,0,0),Math.random()<.2&&t.addBolt(m.position.clone(),d.clone().setY(d.y+30),m.userData.col,.1,0,.1,1)}),p>=1)return O(...u),a(d.clone(),64,128,"gold",!0),v.forEach((m,T)=>t.addRing(M(d.x,2+T*3,d.z),new pt(Math.min(1,m[0]/3.6),Math.min(1,m[1]/3.6),Math.min(1,m[2]/3.6)).getHex(),90+T*25,.8)),t.flash(.9,"#fff"),t.doShake(3.5),n.boom(5,1),V(d,70,3600),!0})},K.spears=()=>{let d=h().clone(),v=[];for(let u=0;u<6;u++){let E=u/6*6.283,g=25+Math.random()*55,p=_(d.x+Math.cos(E)*g,d.z+Math.sin(E)*g),m=new Wt;m.add(new G(new ee(.5,.5,26,8),X(3811930,10502399,.6)),ot(new G(new Qt(1.6,7,8),X(13214266,16760896,.8)),{position:M(0,-16,0)})),m.rotation.z=.35,m.position.set(p.x+90,p.y+400,p.z),r.add(m),v.push({g:m,pt:p,st:0,landed:!1,t:0,n:u})}n.whoosh(1),H(u=>{let E=0;for(let g of v){if(g.dead){E++;continue}g.t+=u,g.landed?(g.g.children[1].material.emissiveIntensity=.8+Math.sin(g.t*20)*.6,g.t>1.2+g.n*.15&&(g.dead=!0,O(g.g),a(g.pt.clone(),32,98,"violet",!1),t.addRing(M(g.pt.x,g.pt.y+2,g.pt.z),12607743,80,.6),V(g.pt,30,800))):(g.g.position.y-=520*u,g.g.position.x-=120*u,g.g.position.y<=g.pt.y+10&&(g.landed=!0,g.g.position.set(g.pt.x,g.pt.y+10,g.pt.z),t.dust(g.pt.x,g.pt.y+3,g.pt.z,6,14),t.doShake(.6),g.t=0))}return E===v.length})},K.lava=()=>{let d=h().clone(),v=90,u=new G(new Be(v,48).rotateX(-Math.PI/2),W([3,.7,.1],.75));u.position.set(d.x,Math.max(d.y,0)+.8,d.z),r.add(u),e.blast(d,v,55),t.addRing(M(d.x,2,d.z),16736288,v+20,.8),n.rumble(8,1);let E=0,g=0;H(p=>{if(E+=p,g-=p,u.material.opacity=.55+Math.sin(E*5)*.2,it(M(d.x+(Math.random()-.5)*v,8,d.z+(Math.random()-.5)*v),2,24,.05,[1,.8,.7]),g<=0){g=.22;let m=k(),T=Math.sqrt(Math.random())*v,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);a(C.clone(),13,58,"fire",!1),t.addFire(M(C.x,C.y,C.z),10),t.add.emit(C.x,C.y,C.z,0,90,0,1,5,.5,[4,1.4,.3],[.5,.1,0],.9,.2,-60),V(d,v,120)}if(R(E,8))return O(u),!0})},K.stasis=()=>{let d=i.pos.clone(),v=0;n.charge(1,1),t.addRing(M(d.x,2,d.z),4259712,400,1.2),t.flash(.4,"#b0ffd0"),H(u=>{v+=u;let E=Ft();if(v<3.6){for(let g of E.active){if(E.state[g]!==1)continue;let p=g*3;Math.hypot(E.p[p]-d.x,E.p[p+2]-d.z)>420||(E.v[p]=E.v[p+1]=E.v[p+2]=0,E.w[p]=E.w[p+1]=E.w[p+2]=.2)}for(let g=0;g<3;g++){let p=k(),m=Math.random()*300;t.add.emit(d.x+Math.cos(p)*m,20+Math.random()*120,d.z+Math.sin(p)*m,0,0,0,1,3,.4,[.8,3.2,1.4],[.1,.5,.2],.7,0,0)}Math.random()<.2&&t.addRing(M(d.x,2,d.z),4259712,300,.5)}else{for(let g of E.active){if(E.state[g]!==1)continue;let p=g*3,m=E.p[p]-d.x,T=E.p[p+2]-d.z,C=Math.hypot(m,T)+1;C>420||(E.v[p]=m/C*120+(Math.random()-.5)*20,E.v[p+1]=10+Math.random()*40,E.v[p+2]=T/C*120+(Math.random()-.5)*20)}return t.flash(.5,"#fff"),t.doShake(2.5),n.boom(4,1),V(d,420,1500),!0}})},K.hulk=()=>{let d=D(),v=d.root.scale.x,u=0,E=0;S(8.5),F(46),n.charge(1,1),t.flash(.4,"#aef"),t.addRing(i.pos.clone(),6741503,120,.8),H(g=>{u+=g;let p=Math.min(1,u/.6);if(d.root.scale.setScalar(v*(1+2.4*p)),E-=g,E<=0&&u>.6){E=.75;let m=i.pos.clone();m.y=3,a(m,34,95,"cyan",!1),t.addRing(M(m.x,2,m.z),6741503,110,.5),e.shockBand(m,0,90,40,60),t.doShake(1.6),n.boom(3,.9),V(m,90,700)}if(u>=8)return d.root.scale.setScalar(v),F(17),!0})},K.lockon=()=>{let d=h().clone(),v=[];for(let g=0;g<9;g++)v.push(g===0&&x()&&f()&&f().alive?y():e.randomTarget(d,210)||_(d.x+(Math.random()-.5)*300,d.z+(Math.random()-.5)*300));let u=v.map(g=>{let p=new G(new Ue(.85,1,32).rotateX(-Math.PI/2),W([3.6,.4,.4],.9));return p.position.set(g.x,g.y+1.5,g.z),r.add(p),p}),E=0;n.charge(1.3,.9),H(g=>{if(E+=g,u.forEach((p,m)=>{let T=30*Math.max(.3,1-E/1.4)+5;p.scale.set(T,1,T),p.rotation.y+=g*5,p.material.opacity=.5+Math.sin(E*30+m)*.4}),E>=1.4)return O(...u),v.forEach((p,m)=>{t.addBolt(M(p.x,p.y+420,p.z),p,[1.5,3.4,4.6],.4,0,.02,3.2),a(p.clone(),24,82,"cyan",!1),V(p,14,650)}),n.boom(3,1),t.doShake(2),!0})},K.plunge=()=>{let d=h().clone(),v=0,u=0;S(3),n.charge(.6,1),n.whoosh(1),H(E=>{if(u+=E,v===0)i.pos.y+=520*E,st(i.pos,4,[1.5,3.4,4.6],30,.4,4),t.addBolt(i.pos.clone(),i.pos.clone().add(M(0,-40,0)),[1.5,3.4,4.6],.15,0,.1,2),u>.55&&(v=1,u=0);else if(v===1&&u<.25)i.vel.set(0,0,0);else{v=2;let g=d.clone().add(M(0,10,0)).sub(i.pos),p=g.length();if(g.normalize(),i.pos.addScaledVector(g,Math.min(p,900*E)),t.addBolt(i.pos.clone(),i.pos.clone().addScaledVector(g,-40),[1.5,3.4,4.6],.15,0,.1,2),t.doShake(.6),p<14||u>3)return a(d.clone(),58,135,"cyan",!0),t.addRing(M(d.x,2,d.z),6741503,200,1),e.shockBand(d,0,140,80,80),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),V(d,60,3300),!0}})},K.flame=()=>{let d=0,v=0;n.rumble(2.8,1),H(u=>{d+=u,v-=u;let E=w(2),g=o.clone().normalize();for(let p=0;p<40;p++){let m=160+Math.random()*90;t.add.emit(E.x,E.y,E.z,g.x*m+(Math.random()-.5)*36,g.y*m+(Math.random()-.5)*36,g.z*m+(Math.random()-.5)*36,.6,3,9,[4,1.8,.4],[.6,.1,0],.8,.8,-8)}if(it(E.clone().addScaledVector(g,90),2,24,.05),v<=0){v=.06;let p=E.clone().addScaledVector(g,60+Math.random()*100);p.y<4&&(p.y=4),e.blast(p,22,44),Math.random()<.25&&t.addFire(M(p.x,Math.max(0,p.y-3),p.z),9),V(p,20,90)}if(t.doShake(.3),R(d,2.8))return!0})},K.nuke=()=>{let d=h().clone(),v=new G(new Ue(40,44,48).rotateX(-Math.PI/2),W([3.6,.3,.3],.9));v.position.set(d.x,Math.max(d.y,0)+1,d.z),r.add(v);let u=0,E=!1,g,p;n.charge(1.6,1),H(m=>{if(u+=m,!E)v.material.opacity=.4+Math.sin(u*24)*.5,v.scale.setScalar(1+u%.4*2),u>=1.6&&(E=!0,u=0,O(v),a(d.clone(),120,170,"fire",!0),e.shockBand(d,0,280,400,85),t.addRing(M(d.x,2,d.z),16777215,340,1.4),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),V(d,130,6e3),g=new G(new ee(1,1.6,1,18,1,!0),W([3.4,1.4,.4],.7)),p=new G(new Ht(1,20,14),W([3.6,1.6,.5],.65)),r.add(g,p));else{let T=Math.min(1,u/2.6);if(g.scale.set(22,220*T,22),g.position.set(d.x,d.y+110*T,d.z),p.scale.set(70*T+8,40*T+6,70*T+8),p.position.set(d.x,d.y+220*T+10,d.z),it(M(d.x,d.y+220*T,d.z),6,60,.12,[1,.8,.6]),g.material.opacity=p.material.opacity=.7*(1-Math.max(0,(u-2.2)/1.2)),u>3.4)return O(g,p),!0}})},K.tentacles=()=>{let d=h().clone(),v=[],u=X(460553,6303936,.5);for(let g=0;g<7;g++){let p=g/7*6.283,m=10+Math.random()*40,T=_(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=[];for(let B=0;B<12;B++){let P=new G(new Ht(3.4-B*.2,8,6),u);r.add(P),C.push(P)}v.push({pt:T,segs:C,ph:Math.random()*6,tick:.3+g*.1})}let E=0;n.rumble(5,1),n.charge(.8,.8),H(g=>{E+=g;let p=Math.min(1,E/.8)*(E>5?Math.max(0,1-(E-5)*2):1);for(let m of v){m.segs.forEach((C,B)=>{let P=B*7*p;C.position.set(m.pt.x+Math.sin(E*3+m.ph+B*.5)*(4+B*2.2),m.pt.y+P,m.pt.z+Math.cos(E*2.4+m.ph+B*.5)*(4+B*2.2)),C.scale.setScalar(Math.max(.01,p))});let T=m.segs[11].position;if(m.tick-=g,m.tick<=0&&E<5){m.tick=.3;let C=_(T.x,T.z);t.addBolt(T.clone(),C,[1.2,.6,2.6],.12,0,.2,1.5),a(C.clone(),14,55,"violet",!1),it(C,3,20,.02),V(C,14,160)}}if(E>5.6){for(let m of v)O(...m.segs);return!0}})},K.rebirth=()=>{N(9999),S(3.5),t.flash(.7,"#1a0830"),t.addRing(i.pos.clone(),11575551,140,.9),t.addRing(i.pos.clone(),3149920,90,.7,!0),n.charge(1,1),n.boom(3,.9),t.burst(i.pos.clone().add(M(0,4,0)),40,80,"violet",2),e.shockBand(M(i.pos.x,2,i.pos.z),0,70,60,50),it(i.pos,14,30,.02),V(i.pos,60,800);let d=0;H(v=>(d+=v,it(i.pos.clone().add(M(0,3,0)),2,16,.02),st(i.pos,2,[2.4,2,3.6],20,.5,2),d>3))},K.hounds=()=>{let d=j(),v=[],u=X(328967,8413439,.6);for(let g=0;g<5;g++){let p=new Wt;p.add(new G(new mt(2,2,5),u),ot(new G(new mt(1.6,1.6,2.2),u),{position:M(0,.6,3.4)}),ot(new G(new Qt(.5,3,5).rotateX(-Math.PI/2),u),{position:M(0,.8,-3.6)}),ot(new G(new mt(.9,.2,.2),W([3,3,4.6])),{position:M(0,1.1,4.4)})),p.scale.setScalar(2.2);let m=M(-d.z,0,d.x);p.position.copy(i.pos).addScaledVector(d,14).addScaledVector(m,(g-2)*12),p.position.y=Math.max(2.5,p.position.y-3),p.rotation.y=Math.atan2(d.x,d.z),r.add(p),v.push({g:p,d:0,bite:0,off:(Math.random()-.5)*.6})}let E=0;n.whoosh(1),n.rumble(2,.8),H(g=>{E+=g;for(let p of v){let m=115*g;if(p.g.position.addScaledVector(d,m),p.g.position.x+=Math.sin(E*5+p.off*9)*.6,p.d+=m,p.g.position.y=2.6+Math.abs(Math.sin(E*12+p.off*5))*1.6,it(p.g.position,2,18,.02),p.bite-=m,p.bite<=0){p.bite=22;let T=M(p.g.position.x,4,p.g.position.z);a(T,13,55,"violet",!1),V(T,14,150)}}if(E>=3.2){for(let p of v)t.burst(p.g.position,16,60,"violet",1.6),it(p.g.position,8,26,.02),O(p.g);return!0}})},K.collapse=()=>{let d=h().clone(),v=new Wt;v.add(new G(new ee(260,260,14,48),new Ut({color:0})),ot(new G(new ne(262,2.4,8,64).rotateX(Math.PI/2),W([2.6,2.2,4.2])),{position:M(0,7,0)})),v.position.set(d.x,Math.max(d.y,0)+520,d.z),r.add(v);let u=40,E=0,g=!1;n.rumble(3.5,1),n.charge(2,1),t.flash(.3,"#100020"),H(p=>{if(!g)u+=520*p,v.position.y-=u*p,t.doShake(.6),v.position.y<=d.y+10&&(g=!0,v.position.y=d.y+10,a(d.clone(),90,150,"violet",!0),e.shockBand(d,0,320,600,95),e.blast(d,160,120),t.addRing(M(d.x,2,d.z),11575551,380,1.3),t.addRing(M(d.x,2,d.z),16777215,220,.9),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),it(d,30,80,.03),V(d,260,6e3));else if(E+=p,v.children[0].material.opacity=1,E>1.1)return O(v),!0})},K.clones=()=>{let d=[],v=W([3.2,2.4,.8],.6);for(let E=0;E<4;E++){let g=new Wt;g.add(new G(new Ui(1.2,3.4,4,10),v),ot(new G(new Ht(1.2,12,10),v),{position:M(0,3.3,0)}),ot(new G(new ne(2.6,.12,6,28),W([3.6,2.8,1])),{position:M(0,1.5,1.2)})),g.scale.setScalar(2.6);let p=E/4*6.283+.78;g.position.set(i.pos.x+Math.cos(p)*34,i.pos.y+2,i.pos.z+Math.sin(p)*34),r.add(g),d.push({g,a:p,tick:.5+E*.25,k:E}),t.burst(g.position,14,40,"gold",1.4)}let u=0;n.charge(.8,1.1),H(E=>{u+=E;for(let g of d)if(g.a+=E*.7,g.g.position.set(i.pos.x+Math.cos(g.a)*34,i.pos.y+2+Math.sin(u*3+g.k)*1.5,i.pos.z+Math.sin(g.a)*34),g.g.rotation.y=-g.a,g.g.children[2].rotation.z+=E*3,g.tick-=E,g.tick<=0&&u<6.5){g.tick=.9;let p=e.randomTarget(i.pos,230)||_(i.pos.x+(Math.random()-.5)*300,i.pos.z+(Math.random()-.5)*300),m=g.g.position.clone().add(M(0,5,0));if(g.k%2===0)t.addBolt(m,p,[3.4,2.4,.7],.25,0,.06,2.2),a(p.clone(),20,72,"gold",!1);else{t.addRing(M(p.x,p.y+2,p.z),16762960,50,.5);for(let T=0;T<3;T++)l(T*.12,()=>a(M(p.x+(Math.random()-.5)*30,p.y,p.z+(Math.random()-.5)*30),12,55,"gold",!1))}V(p,20,260),n.zap(.3*c(p))}if(u>=7.2){for(let g of d)t.burst(g.g.position,20,50,"gold",1.5),O(g.g);return!0}})},K.rewind=()=>{let v=new G(new ne(120,1.6,8,72).rotateX(Math.PI/2),W([3.4,2.6,.9])),u=new G(new Be(120,48).rotateX(-Math.PI/2),W([1.4,1.1,.4],.18)),E=new G(new mt(2,.6,120*.9).translate(0,0,-120*.45),W([3.6,3,1.2])),g=new G(new mt(2.4,.6,120*.6).translate(0,0,-120*.3),W([3.6,3,1.2])),p=new Wt;p.add(v,u,E,g),r.add(p);let m=0,T=0,C=[];n.charge(1.2,.8),t.flash(.3,"#ffe9a0"),N(200),H(B=>{m+=B,T-=B;let P=_(i.pos.x,i.pos.z);if(p.position.set(i.pos.x,Math.max(P.y,0)+1.5,i.pos.z),v.rotation.y-=B*.8,E.rotation.y+=B*3.2,g.rotation.y+=B*.5,u.material.opacity=.14+Math.sin(m*6)*.05,T<=0){T=.18;let A=e.rewind(M(i.pos.x,0,i.pos.z),120);A.length&&C.push(A.length>300?A.filter((q,at)=>at%Math.ceil(A.length/300)===0):A),N(6),C.length>12&&C.shift()}for(let A of C)for(let q=0;q<6&&A.length;q++){let[at,lt]=A[Math.random()*A.length|0],yt=lt*3;at.state[lt]===4&&t.add.emit(at.p[yt],at.p[yt+1],at.p[yt+2],0,5,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}if(R(m,3))return O(p),!0})};let ce=0;K.g1=d=>{if(ce-=d,ce>0)return;ce=.11;let v=h(),u=k(),E=Math.random()*32,g=_(v.x+Math.cos(u)*E,v.z+Math.sin(u)*E),p=$([4,1.5,.3],.85);p.scale.set(7,1,7),p.position.set(g.x,g.y,g.z),r.add(p),a(g.clone(),24,100,"fire",!1),t.addFire(M(g.x,g.y,g.z),9),V(g,22,260),n.boom(1,.5*c(g));for(let T=0;T<14;T++)t.add.emit(g.x,g.y+2,g.z,(Math.random()-.5)*60,90+Math.random()*90,(Math.random()-.5)*60,1.1,5,1,[4,1.6,.3],[.6,.1,0],.9,.2,-90);let m=0;H(T=>{if(m+=T,p.scale.y=90*Math.min(1,m*7),p.position.y=g.y+p.scale.y/2,p.material.opacity=.85*Math.max(0,1-m/.5),m>.5)return O(p),!0})},K.volcano=()=>{let d=_(h().x,h().z),v=X(2756616,16726528,.7),u=new G(new Qt(1,1,18,1,!0),v),E=[];u.position.set(d.x,d.y,d.z),r.add(u),e.blast(d.clone().setY(5),70,130),t.addRing(M(d.x,2,d.z),16736288,200,1),n.rumble(6,1),t.doShake(2);let g=0,p=0;H(m=>{g+=m;let T=Math.min(1,g/1.5);if(u.scale.set(110*T,90*T,110*T),u.position.y=d.y+45*T,p-=m,g>1.2&&g<7.2&&p<=0){p=.12;let C=k(),B=90+Math.random()*130,P=new G(new Ht(3+Math.random()*3,8,6),W([4,1.6,.3],1,!1));P.position.set(d.x,d.y+95,d.z),r.add(P),E.push({m:P,v:M(Math.cos(C)*B,150+Math.random()*120,Math.sin(C)*B)}),t.burst(M(d.x,d.y+95,d.z),10,70,"fire",1.2)}for(let C=E.length-1;C>=0;C--){let B=E[C];B.v.y-=120*m,B.m.position.addScaledVector(B.v,m),t.add.emit(B.m.position.x,B.m.position.y,B.m.position.z,0,0,0,.5,4,.5,[4,1.5,.3],[.5,.1,0],.8,.5,0);let P=B.m.position;(P.y<3||e.solidAt(P.x,P.y,P.z)!==null)&&(a(P.clone(),30,105,"fire",!1),t.addFire(M(P.x,2,P.z),10),V(P,30,600),O(B.m),E.splice(C,1))}if(it(M(d.x,d.y+95,d.z),2,40,.05,[1,.7,.6]),t.flashLight(M(d.x,d.y+100,d.z),16732192,500,.1),g>8){O(u);for(let C of E)O(C.m);return!0}})},K.pyro=()=>{let d=M(i.pos.x,0,i.pos.z),v=new G(new ne(1,.05,8,64).rotateX(Math.PI/2),W([4,1.4,.3],.7));v.position.copy(d).setY(10),r.add(v);let u=0,E=0;n.rumble(4,1),n.boom(4,1),t.flash(.5,"#ff9040"),H(g=>{u+=g;let p=Math.min(300,u*190);v.scale.set(p,p*.3,p),v.material.opacity=.7*(1-p/340),e.shockBand(d,E,p+12,200,85),e.blast(M(d.x+Math.cos(u*9)*p,15,d.z+Math.sin(u*9)*p),24,70);for(let m=0;m<18;m++){let T=k();t.smoke.emit(d.x+Math.cos(T)*p,6+Math.random()*40,d.z+Math.sin(T)*p,Math.cos(T)*60,10,Math.sin(T)*60,2,20,50,[.15,.1,.08],[.05,.03,.02],.7,.3,0),t.add.emit(d.x+Math.cos(T)*p,5+Math.random()*20,d.z+Math.sin(T)*p,Math.cos(T)*80,12,Math.sin(T)*80,.6,12,2,[4,1.5,.3],[.5,.1,0],.8,.5,0)}if(V(d,p,90),E=p-10,t.doShake(1),p>=300)return O(v),!0})},K.dome=()=>{let d=h().clone(),v=new G(new Ht(1,28,14,0,6.283,0,1.5708),W([4,1.3,.2],.35));v.position.set(d.x,Math.max(d.y,0),d.z),r.add(v),n.charge(1,.8);let u=0,E=0;H(g=>{u+=g,E-=g;let p=u<.6?u/.6:u>4.2?Math.max(0,1-(u-4.2)/.4):1,m=115;if(v.scale.setScalar(m*p+.01),v.rotation.y+=g,u>.6&&u<4.2&&E<=0){E=.045;for(let T=0;T<2;T++){let C=k(),B=Math.sqrt(Math.random())*m*.95,P=_(d.x+Math.cos(C)*B,d.z+Math.sin(C)*B),A=M(P.x,P.y+140+Math.random()*60,P.z);t.addBolt(A,P,[4,1.5,.3],.12,0,.08,1.8),a(P.clone(),17,80,"fire",!1)}V(d,m,90)}if(u>=4.6)return O(v),a(d.clone(),80,150,"fire",!0),e.shockBand(d,0,150,100,80),t.addRing(M(d.x,2,d.z),16736288,240,1),t.flash(.7,"#ffb060"),t.doShake(3.5),n.boom(5,1),V(d,100,3e3),!0})},K.dragon=()=>{let d=j(),v=M(-d.z,0,d.x),u=26,E=[],g=[],p=W([4,1.4,.3],.85);for(let A=0;A<u;A++){let q=new G(new Ht(1,10,8),p);q.scale.setScalar(Math.max(2,7-A*.18)),r.add(q),E.push(q)}let m=new Wt;m.add(ot(new G(new Qt(4,12,8).rotateX(Math.PI/2),W([4.4,2,.5])),{}),ot(new G(new Qt(1.2,8,6),W([4,1.6,.4])),{position:M(3,4,-2)}),ot(new G(new Qt(1.2,8,6),W([4,1.6,.4])),{position:M(-3,4,-2)})),r.add(m);let T=i.pos.clone().addScaledVector(d,30).add(M(0,45,0)),C=0,B=0,P=0;n.rumble(3,1),n.whoosh(1),H(A=>{C+=A,P+=210*A;let q=Math.sin(C*2.2)*90,at=55+Math.sin(C*3.1)*25;T.copy(i.pos).addScaledVector(d,30+P).addScaledVector(v,q),T.y=at,g.unshift(T.clone()),g.length>400&&g.pop(),m.position.copy(T);let lt=g[Math.min(g.length-1,4)];if(m.lookAt(T.clone().add(T.clone().sub(lt).add(d))),E.forEach((yt,vt)=>{let ct=g[Math.min(g.length-1,5+vt*5)];yt.position.copy(ct),vt%2===0&&t.add.emit(ct.x,ct.y,ct.z,0,-6,0,.7,6,.5,[4,1.5,.3],[.5,.1,0],.8,.3,0)}),B-=A,B<=0){B=.07;let yt=T.clone().addScaledVector(d,50),vt=_(yt.x,yt.z);t.addBolt(T.clone(),vt,[4,1.6,.4],.12,0,.3,2.4),a(vt.clone(),26,95,"fire",!1),t.addFire(M(vt.x,vt.y,vt.z),9),V(vt,26,300)}if(t.doShake(.4),C>=5.2)return O(m,...E),t.burst(T,40,100,"fire",2),!0})},K.fists=()=>{let d=j(),v=M(i.pos.x,0,i.pos.z);n.rumble(2.5,1);for(let u=0;u<8;u++){let E=_(v.x+d.x*(30+u*34),v.z+d.z*(30+u*34)),g=26+u*3.5;l(u*.26,()=>{let p=new G(new mt(1,.8,1),X(3806216,16730624,.9));p.scale.set(g*.9,g*.7,g*.9),p.position.set(E.x,E.y+140,E.z),r.add(p);let m=0;H(T=>{if(m+=T,m<.14?p.position.y=E.y+140-m/.14*(140-g*.35):m<.15&&(p.position.y=E.y+g*.35,a(E.clone(),g,100+u*7,"fire",!0),t.addRing(M(E.x,2,E.z),16736288,g*3,.7),t.doShake(1.5),n.boom(3,1),e.shockBand(E,0,g*1.6,40,55),V(E,g,700),t.flash(.2,"#ff9040")),m>.7)return O(p),!0})})}},K.napalm=()=>{let d=h().clone(),v=[];for(let u=0;u<3;u++){let E=u/3*6.283+.4,g=u===0?0:55,p=_(d.x+Math.cos(E)*g,d.z+Math.sin(E)*g),m=w(u%2),T=new G(new ee(2,2,6,10),X(3355443,16734720,.8));T.position.copy(m),r.add(T);let C=1.1,B=p.clone().sub(m).multiplyScalar(1/C);B.y=(p.y-m.y)/C+.5*90*C,v.push({m:T,v:B,tg:p})}n.whoosh(1),H(u=>{let E=0;for(let g of v)if(!g.done&&(E++,g.v.y-=90*u,g.m.position.addScaledVector(g.v,u),g.m.rotation.x+=u*8,t.add.emit(g.m.position.x,g.m.position.y,g.m.position.z,0,0,0,.4,3,.4,[4,1.5,.3],[.4,.1,0],.8,.5,0),g.m.position.y<=g.tg.y+3)){g.done=!0,O(g.m),a(g.tg.clone(),36,110,"fire",!0);let p=new G(new Be(48,32).rotateX(-Math.PI/2),W([4,1.2,.2],.6));p.position.set(g.tg.x,g.tg.y+.8,g.tg.z),r.add(p);let m=0,T=0;H(C=>{if(m+=C,T-=C,p.material.opacity=.5+Math.sin(m*9)*.15,T<=0&&m<5){T=.2;let B=k(),P=Math.sqrt(Math.random())*46,A=_(g.tg.x+Math.cos(B)*P,g.tg.z+Math.sin(B)*P);a(A.clone(),16,75,"fire",!1),t.addFire(M(A.x,A.y,A.z),10),V(A,16,120)}if(m>5.5)return O(p),!0})}return E===0})},K.star=()=>{let d=i.pos.clone(),v=[];for(let E=0;E<8;E++)v.push({a:E*.7854+.2,d:0});let u=0;n.charge(.5,1.2),n.boom(3,1),t.flash(.4,"#ff9040"),t.addRing(M(d.x,2,d.z),16736288,120,.6),H(E=>{u+=E;for(let g of v){g.d+=360*E;let p=_(d.x+Math.cos(g.a)*g.d,d.z+Math.sin(g.a)*g.d);t.addBolt(M(d.x,d.y,d.z),M(p.x,p.y+6,p.z),[4,1.5,.3],.07,0,.12,3),e.blast(M(p.x,p.y+8,p.z),26,100),t.explosion(M(p.x,p.y+3,p.z),9,"fire",{noRing:!0}),V(p,24,110)}if(t.doShake(1),u>=1.4)return t.addRing(M(d.x,2,d.z),16736288,520,.6),!0})},K.golem=()=>{let d=j(),v=X(3805190,16730624,.9),u=new Wt,E=(P,A,q,at,lt,yt)=>{let vt=new G(new mt(P,A,q),v);return vt.position.set(at,lt,yt),u.add(vt),vt};E(9,13,6,0,14,0),E(6,6,6,0,23,0),E(3.6,17,3.6,-6.4,13,0);let g=E(3.6,17,3.6,6.4,13,0),p=E(4,12,4,-2.6,6,0),m=E(4,12,4,2.6,6,0);ot(new G(new mt(5,.8,.5),W([4,2,.5])),{position:M(0,23.5,3.1)}),u.add(ot(new G(new mt(5,.8,.5),W([4,2,.5])),{position:M(0,23.5,3.1)})),u.scale.setScalar(3.2),u.position.copy(i.pos).addScaledVector(d,70).setY(0),u.rotation.y=Math.atan2(d.x,d.z),r.add(u);let T=0,C=0,B=.9;n.rumble(5,1),t.burst(u.position.clone().setY(20),40,80,"fire",2),H(P=>{T+=P,u.position.addScaledVector(d,26*P);let A=Math.sin(T*5);if(p.rotation.x=A*.5,m.rotation.x=-A*.5,C-=P,B-=P,it(u.position.clone().setY(60),1,30,.05,[1,.7,.6]),t.add.emit(u.position.x,60+Math.random()*30,u.position.z,0,20,0,.8,8,1,[4,1.5,.3],[.5,.1,0],.7,.3,0),C<=0){C=.62;let q=u.position.clone().setY(2);a(q,32,105,"fire",!1),t.doShake(1.2),e.shockBand(q,0,70,30,40),V(q,40,300)}if(B<=0&&T<7.4){B=1.5,g.rotation.x=-2.2;let q=u.position.clone().addScaledVector(d,55).setY(14);l(.2,()=>{g.rotation.x=0,a(q,40,135,"fire",!0),t.addRing(M(q.x,2,q.z),16736288,110,.6),V(q,45,900)})}if(T>=8){let q=u.position.clone().setY(15);return O(u),a(q,70,150,"fire",!0),t.addRing(M(q.x,2,q.z),16736288,200,.9),t.doShake(3),!0}})},K.sun=()=>{let d=h().clone(),v=new G(new Ht(1,28,20),W([5,3,1],1,!1)),u=new G(new Ht(1,20,14),W([4,1.4,.2],.3));v.position.set(d.x,Math.max(d.y,0)+620,d.z),r.add(v,u);let E=0,g=0;n.charge(5,.6),t.flash(.3,"#ffe0a0"),H(p=>{E+=p,g-=p;let m=Math.min(1,E/5),T=620-m*500,C=22+m*48;if(v.position.y=d.y+T,v.scale.setScalar(C),u.position.copy(v.position),u.scale.setScalar(C*1.7+Math.sin(E*9)*4),t.flashLight(v.position,16752720,2e3,.1),t.doShake(.3+m*1.4),g<=0&&m<1){g=.08-m*.04;for(let B=0;B<2;B++){let P=k(),A=Math.random()*180,q=_(d.x+Math.cos(P)*A,d.z+Math.sin(P)*A);e.blast(M(q.x,q.y+10,q.z),18+m*12,60+m*40),t.addFire(M(q.x,q.y,q.z),9),t.explosion(M(q.x,q.y+3,q.z),6,"fire",{noRing:!0})}}if(m>=1)return O(v,u),a(d.clone(),140,175,"fire",!0),e.shockBand(d,0,360,520,92),e.blast(d,190,150),t.addRing(M(d.x,2,d.z),16777215,420,1.4),t.addRing(M(d.x,2,d.z),16744496,300,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),V(d,200,6500),!0})};let dt=0;K.g2=d=>{if(dt-=d,dt>0)return;dt=.17;let v=h().clone(),u=k(),E=Math.random()*20,g=_(v.x+Math.cos(u)*E,v.z+Math.sin(u)*E),p=w(1);t.addBolt(p,M(g.x,g.y+4,g.z),[1.2,3.4,.7],.2,0,.55,3.2),t.addBolt(p,M(g.x,g.y+4,g.z),[2,3.6,1.2],.14,.03,.25,1.6),a(g.clone(),22,95,"green",!1),t.addRing(M(g.x,g.y+2,g.z),7405408,55,.4);for(let m=0;m<10;m++)t.add.emit(g.x,g.y+3,g.z,(Math.random()-.5)*80,20+Math.random()*50,(Math.random()-.5)*80,.8,4,.5,[1.4,3.6,.8],[.2,.6,.1],.8,.5,-50);V(g,22,260),n.zap(.3*c(g))},K.roots=()=>{let d=h().clone(),v=[],u=X(4861720,2120208,.5);for(let g=0;g<14;g++){let p=g/14*6.283+Math.random()*.4,m=8+Math.random()*75,T=_(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=new G(new ee(1.2,6.5,1,9).translate(0,.5,0),u);C.position.set(T.x,T.y,T.z),C.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),r.add(C),v.push({m:C,pt:T,d:g*.07})}let E=0;n.rumble(3,1),n.boom(3,1),H(g=>{E+=g;for(let p of v){let m=Math.max(0,Math.min(1,(E-p.d)/.5));p.m.scale.set(1,150*m,1),p.m.rotation.y+=g*2,m>0&&!p.hit&&(p.hit=!0,e.blast(M(p.pt.x,p.pt.y+6,p.pt.z),30,125),a(p.pt.clone(),24,105,"green",!1),t.dust(p.pt.x,p.pt.y+2,p.pt.z,8,20)),m>0&&m<1&&e.blast(M(p.pt.x,p.pt.y+150*m,p.pt.z),20,70),E>2.6&&(p.m.scale.y=Math.max(.01,150*(1-(E-2.6)/.6)))}if(E%.4<g&&V(d,90,500),t.doShake(.8),E>3.2){for(let p of v)O(p.m);return!0}})},K.worldtree=()=>{let d=_(h().x,h().z),v=new G(new ee(7,11,1,12).translate(0,.5,0),X(4861720,2120208,.4)),u=[];v.position.set(d.x,d.y,d.z),r.add(v);for(let p=0;p<7;p++){let m=new G(new Ht(1,12,10),X(2787882,4247584,.5));m.userData={a:p/7*6.283,r:p===0?0:36},r.add(m),u.push(m)}let E=0,g=!1;n.rumble(5,1),H(p=>{E+=p;let m=Math.min(1,E/1.8),T=260*m;if(v.scale.set(1,T,1),u.forEach(C=>{C.scale.setScalar(Math.max(.1,34*m)),C.position.set(d.x+Math.cos(C.userData.a)*C.userData.r*m,d.y+T+6*(C.userData.r?0:1)-(C.userData.r?10:0),d.z+Math.sin(C.userData.a)*C.userData.r*m)}),E<2&&(e.blast(M(d.x,12,d.z),70*m+20,120),t.doShake(1.5)),!g&&E>=3.3){g=!0;let C=M(d.x,d.y+T,d.z);O(...u);for(let B=0;B<26;B++){let P=B/26*6.283,A=90+Math.random()*90,q=new G(new Ht(3,8,6),W([1.4,3.6,.8],1,!1));q.position.copy(C),r.add(q);let at=M(Math.cos(P)*A,20+Math.random()*80,Math.sin(P)*A);H(lt=>{if(at.y-=90*lt,q.position.addScaledVector(at,lt),t.add.emit(q.position.x,q.position.y,q.position.z,0,0,0,.5,3,.4,[1.4,3.6,.8],[.2,.5,.1],.8,.5,0),q.position.y<3||e.solidAt(q.position.x,q.position.y,q.position.z)!==null)return a(q.position.clone(),26,100,"green",!1),V(q.position,26,500),O(q),!0})}a(C,50,110,"green",!0),t.flash(.5,"#c0ffa0")}if(g&&(v.scale.y=Math.max(.01,v.scale.y-p*400),E>3.9))return a(d.clone(),90,150,"green",!0),e.shockBand(d,0,150,120,80),t.addRing(M(d.x,2,d.z),7405408,240,1),t.doShake(3.5),n.boom(5,1),V(d,100,3200),O(v),!0})},K.sink=()=>{let d=h().clone(),v=120,u=new G(new Be(v,40).rotateX(-Math.PI/2),new Ut({color:133634})),E=new G(new Ue(v-4,v,48).rotateX(-Math.PI/2),W([1.2,3.4,.7],.8));u.position.set(d.x,Math.max(d.y,0)+.6,d.z),E.position.copy(u.position).setY(u.position.y+.2),r.add(u,E);let g=0,p=0;n.rumble(4,1),H(m=>{if(g+=m,p-=m,u.scale.setScalar(Math.min(1,g*3)),E.scale.copy(u.scale),E.rotation.y+=m,e.slam(d,v,70),p<=0&&(p=.1,e.shockBand(d,0,v,35,30),e.blast(M(d.x+(Math.random()-.5)*v,6,d.z+(Math.random()-.5)*v),28,80),t.dust(d.x+(Math.random()-.5)*v,2,d.z+(Math.random()-.5)*v,6,24),V(d,v,120)),t.doShake(1),g>3)return a(d.clone(),70,120,"green",!0),t.addRing(M(d.x,2,d.z),7405408,200,.9),t.doShake(3),n.boom(4,1),O(u,E),!0})},K.stampede=()=>{let d=j(),v=M(-d.z,0,d.x),u=[],E=X(6982234,4247584,.5);for(let p=0;p<3;p++){let m=new Wt,T=(B,P,A,q)=>{let at=new G(B,E);return at.position.set(P,A,q),m.add(at),at};T(new Ht(1,12,10),0,3.4,0).scale.set(2.2,1.7,3.2),T(new Ht(1.5,10,8),0,3.8,4.2);for(let B of[-1,1]){let P=T(new Qt(.4,4,6),B*1.2,2.2,6.2);P.rotation.x=Math.PI/2-.4,P.material=W([3.4,3.4,2.4])}let C=[];for(let B of[-1.4,1.4])for(let P of[-2,2])C.push(T(new ee(.6,.7,3.2,8),B,1.6,P));m.userData.legs=C,m.scale.setScalar(4.4),m.position.copy(i.pos).addScaledVector(d,30).addScaledVector(v,(p-1)*48).setY(0),m.rotation.y=Math.atan2(d.x,d.z),r.add(m),u.push({g:m,tk:p*.08}),t.burst(m.position.clone().setY(8),18,60,"green",1.6)}let g=0;n.rumble(4.5,1),H(p=>{g+=p;for(let m of u)if(m.g.position.addScaledVector(d,95*p),m.g.userData.legs.forEach((T,C)=>T.rotation.x=Math.sin(g*11+C*1.6)*.6),m.g.position.y=Math.abs(Math.sin(g*11))*1.4,m.tk-=p,m.tk<=0){m.tk=.22;let T=m.g.position.clone().setY(3),C=T.clone().addScaledVector(d,40);a(T,24,100,"green",!1),e.blast(M(C.x,12,C.z),30,110),t.doShake(.8),V(T,30,260)}if(g>=4.2){for(let m of u)t.burst(m.g.position.clone().setY(8),24,70,"green",2),O(m.g);return!0}})},K.thorns=()=>{let d=j(),v=M(-d.z,0,d.x),u=M(i.pos.x,0,i.pos.z),E=[];n.rumble(3,1);for(let p=0;p<7;p++)for(let m=-3;m<=3;m++){let T=u.x+d.x*(32+p*30)+v.x*(m*30+(Math.random()-.5)*12),C=u.z+d.z*(32+p*30)+v.z*(m*30+(Math.random()-.5)*12),B=_(T,C),P=new G(new Qt(1,1,8).translate(0,.5,0),X(4876836,6344736,.5));P.position.set(B.x,B.y,B.z),P.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),r.add(P),E.push({m:P,pt:B,d:p*.17+Math.random()*.05})}let g=0;H(p=>{g+=p;for(let m of E){let T=Math.max(0,Math.min(1,(g-m.d)/.22)),C=g>2.2?Math.max(0,1-(g-2.2)/.5):1;m.m.scale.set(7*T,95*T*C+.01,7*T),T>0&&!m.hit&&(m.hit=!0,e.blast(M(m.pt.x,m.pt.y+20,m.pt.z),24,110),a(m.pt.clone(),18,90,"green",!1),V(m.pt,16,260))}if(t.doShake(.6),g>2.8){for(let m of E)O(m.m);return!0}})},K.earthwave=()=>{let d=j(),v=M(-d.z,0,d.x),u=M(i.pos.x,0,i.pos.z).addScaledVector(d,25),E=new G(new mt(1,1,1),X(5917226,2117648,.3));E.scale.set(210,26,26),E.rotation.y=Math.atan2(d.x,d.z),r.add(E);let g=0,p=0;n.rumble(4,1),n.boom(3,1),H(m=>{g+=m,u.addScaledVector(d,175*m);let T=_(u.x,u.z);if(E.position.set(u.x,T.y+6+Math.sin(g*8)*4,u.z),E.scale.y=26+Math.sin(g*10)*6,p-=m,p<=0){p=.05;for(let C=-3;C<=3;C++){let B=M(u.x+v.x*C*32,10,u.z+v.z*C*32);e.blast(B,30,100),Math.random()<.3&&(t.dust(B.x,4,B.z,6,26),t.explosion(M(B.x,5,B.z),8,"green",{noRing:!0}))}V(u,80,220)}if(t.doShake(1),g>2.6)return O(E),!0})},K.lens=()=>{let d=h().clone(),v=[0,1,2].map(g=>{let p=new G(new ne(1,.05,8,48).rotateX(Math.PI/2),W([1.6,3.6,1.2]));return p.scale.setScalar(70-g*14),p.position.set(d.x,200+g*38,d.z),r.add(p),p}),u=0,E=0;n.charge(1.2,1),H(g=>{if(u+=g,v.forEach((p,m)=>{p.rotation.y+=g*(3-m),p.scale.setScalar((70-m*14)*(1+Math.sin(u*6+m)*.04))}),u>1.1&&u<4.4){let p=(u-1.1)/3.3;E+=g*6;let m=p*150,T=_(d.x+Math.cos(E)*m,d.z+Math.sin(E)*m),C=M(d.x,290,d.z);for(let B=0;B<2;B++)t.addBolt(C,M(T.x,T.y+2,T.z),[2.6,4,1.6],.08,0,.02,B?5:2);e.blast(M(T.x,T.y+8,T.z),26,105),t.explosion(M(T.x,T.y+3,T.z),12,"green",{noRing:!0}),t.addFire(M(T.x,T.y,T.z),6),V(T,20,160),t.doShake(.8)}if(u>4.8)return O(...v),!0})},K.bloom=()=>{let d=_(h().x,h().z),v=new G(new ee(1.5,2.5,1,8).translate(0,.5,0),X(2779690,4247584,.4)),u=[];v.position.set(d.x,d.y,d.z),r.add(v);for(let p=0;p<8;p++){let m=new Wt,T=new G(new Ae(14,44).translate(0,22,0),W([3.4,1.2,2.4],.9));T.rotation.x=-Math.PI/2+.3,m.add(T),m.rotation.y=p/8*6.283,r.add(m),u.push({g:m,a:p/8*6.283,m:T,d:0})}let E=0,g=!1;n.charge(1.6,1.1),H(p=>{E+=p;let m=Math.min(1,E/1.2),T=d.y+70*m;v.scale.set(1,70*m,1);for(let C of u)if(!g)C.g.position.set(d.x,T,d.z),C.m.rotation.x=-Math.PI/2+.3+m*1;else{C.d+=330*p,C.g.position.set(d.x+Math.cos(C.a)*C.d,16+Math.sin(C.d*.1)*6,d.z+Math.sin(C.a)*C.d),C.g.rotation.y+=p*14;let B=C.g.position;Math.random()<.7&&(e.blast(M(B.x,12,B.z),20,95),t.explosion(M(B.x,6,B.z),7,"green",{noRing:!0})),V(B,14,40)}if(!g&&E>1.7&&(g=!0,a(M(d.x,T,d.z),60,125,"green",!0),t.flash(.5,"#e0ffd0"),t.addRing(M(d.x,2,d.z),7405408,160,.8),n.boom(4,1),t.doShake(3)),g&&(v.scale.y=Math.max(.01,v.scale.y-p*150),E>3.2))return O(v,...u.map(C=>C.g)),!0})},K.overgrowth=()=>{let d=h().clone(),v=[],u=X(2779674,4247584,.5);for(let p=0;p<14;p++){let m=[];for(let T=0;T<11;T++){let C=new G(new Ht(1,8,6),u);C.scale.setScalar(5.5-T*.3),r.add(C),m.push(C)}v.push({a:p/14*6.283,segs:m})}let E=0,g=0;n.rumble(6,1),H(p=>{E+=p,g-=p;let m=Math.min(1,E/2),T=E>2?Math.min(1,(E-2)/1.2):0,C=150*(1-T*.85);for(let B of v)B.segs.forEach((P,A)=>{let q=A/10*m,at=C*(1-q*.75),lt=190*Math.sin(q*1.5708)*(1-T*.4),yt=B.a+q*1.8+E*.4;P.position.set(d.x+Math.cos(yt)*at,d.y+lt,d.z+Math.sin(yt)*at)});if(g<=0){g=.1;for(let B=0;B<3;B++){let P=k(),A=M(d.x+Math.cos(P)*C,10,d.z+Math.sin(P)*C);e.blast(A,30,90+T*50),t.explosion(M(A.x,6,A.z),7,"green",{noRing:!0})}T>0&&(e.shockBand(d,C-20,C+10,120,55),V(d,160,200))}if(t.doShake(.6+T),E>3.6)return O(...v.flatMap(B=>B.segs)),a(d.clone(),110,160,"green",!0),e.shockBand(d,0,170,160,85),t.addRing(M(d.x,2,d.z),7405408,300,1.1),t.flash(.8,"#d0ffb0"),t.doShake(4.5),n.boom(6,1),V(d,140,4800),!0})};let Tt=[.7,3.6,1.4],kt=0;K.g3=d=>{if(kt-=d,kt>0)return;kt=.13;let v=h().clone();for(let u=0;u<5;u++){let E=k(),g=8+Math.random()*48,p=_(v.x+Math.cos(E)*g,v.z+Math.sin(E)*g),m=w(u%2);t.addBolt(m,M(p.x,p.y+5,p.z),Tt,.3,u*.02,.9,1.1),u<3&&(a(p.clone(),17,88,"green",!1),V(p,18,150))}n.zap(.3)},K.blink=()=>{let d=h().clone(),v=[];for(let p=0;p<6;p++){let m=p/6*6.283+Math.random()*.5,T=70+Math.random()*50,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);v.push(M(C.x,C.y+12,C.z))}let u=0,E=i.pos.clone();S(2.4),n.whoosh(1);let g=()=>{if(u>=v.length){let B=d.clone();i.pos.set(B.x,B.y+14,B.z),a(B,70,140,"green",!0),t.addRing(M(B.x,2,B.z),6356880,220,.9),t.flash(.6,"#c0ffd8"),t.doShake(3),V(B,80,2600);return}let p=v[u++];t.addBolt(E.clone(),p.clone(),Tt,.3,0,.2,2),t.burst(E,14,60,"green",1.5),i.pos.copy(p),i.vel.set(0,0,0);let m=new G(new Ui(1.4,3,4,8),W(Tt,.5));m.position.copy(p).add(M(0,1,0)),m.scale.setScalar(2.4),r.add(m);let T=0;H(B=>{if(T+=B,m.material.opacity=.5*Math.max(0,1-T*1.5),T>.7)return O(m),!0});let C=M(d.x,4,d.z);t.addBolt(p.clone(),C,Tt,.15,0,.1,2.2),a(C.clone().add(M((Math.random()-.5)*70,0,(Math.random()-.5)*70)),28,100,"green",!1),E=p,l(.22,g)};g()},K.daggers=()=>{let d=[],v=W([1.4,4,2.2],.95),u=h().clone();for(let g=0;g<44;g++){let p=new G(new Qt(.9,9,4).rotateX(Math.PI/2),v);r.add(p),d.push({m:p,a:g/44*6.283,h:Math.random()*18,tg:e.randomTarget(u,220)||_(u.x+(Math.random()-.5)*260,u.z+(Math.random()-.5)*260),go:!1,v:M()})}let E=0;n.charge(1.2,1.3),H(g=>{E+=g;let p=0;for(let m of d)if(!m.dead)if(p++,E<1.4+m.a*.2){let T=m.a+E*2;m.m.position.set(i.pos.x+Math.cos(T)*20,i.pos.y+6+m.h+Math.sin(E*4+m.a)*2,i.pos.z+Math.sin(T)*20),m.m.lookAt(m.m.position.clone().add(M(Math.cos(T+1.57),0,Math.sin(T+1.57))))}else m.go||(m.go=!0,m.v.copy(m.tg).sub(m.m.position).normalize().multiplyScalar(340)),m.m.position.addScaledVector(m.v,g),m.m.lookAt(m.m.position.clone().add(m.v)),t.add.emit(m.m.position.x,m.m.position.y,m.m.position.z,0,0,0,.3,2.4,.2,[1.4,4,2],[.2,.6,.3],.9,0,0),(m.m.position.distanceTo(m.tg)<14||m.m.position.y<2)&&(m.dead=!0,O(m.m),a(m.tg.clone(),22,92,"green",!1),V(m.tg,20,260));return p===0||E>8})},K.spear=()=>{let d=w(1).clone(),v=o.clone().normalize(),u=new Wt;u.add(new G(new ee(.5,.5,40,8).rotateX(Math.PI/2),W([1.2,4,2])),ot(new G(new Qt(2.6,10,8).rotateX(Math.PI/2),W([2,4.4,2.6])),{position:M(0,0,24)})),u.position.copy(d),u.lookAt(d.clone().add(v)),r.add(u);let E=0;n.charge(.6,1.4),n.whoosh(1),H(g=>{E+=760*g;let p=d.clone().addScaledVector(v,E);u.position.copy(p),t.addBolt(p.clone().addScaledVector(v,-120),p,Tt,.2,0,.1,2);for(let T=0;T<8;T++)t.add.emit(p.x,p.y,p.z,(Math.random()-.5)*40,(Math.random()-.5)*40,(Math.random()-.5)*40,.5,4,.3,[1.2,4,2],[.2,.6,.3],.8,.5,0);e.blast(p,24,100);let m=f();if(m&&m.alive&&m.contains(p,6)&&m.damage(500,p),p.y<3&&(p.y=3),Math.random()<.5&&t.explosion(p.clone(),9,"green",{noRing:!0}),E>1500||p.y<=2||e.solidAt(p.x,p.y,p.z)!==null&&E>1300)return O(u),a(p.clone(),70,145,"green",!0),t.addRing(M(p.x,2,p.z),6356880,240,1),t.doShake(3),n.boom(5,1),V(p,80,3e3),!0})},K.throne=()=>{let d=i.pos.clone(),v=new Wt,u=X(6967312,13148192,.5);v.add(ot(new G(new mt(9,3,9),u),{position:M(0,1.5,0)}),ot(new G(new mt(9,16,2),u),{position:M(0,9,-4)}));for(let m of[-1,1])v.add(ot(new G(new ne(7,.5,6,24,3),u),{position:M(m*3,21,-4)}));v.scale.setScalar(1.6);let E=_(d.x,d.z);v.position.set(d.x,E.y,d.z),r.add(v),i.pos.y=E.y+12;let g=0,p=0;n.charge(1.2,1),n.rumble(5,.8),H(m=>{if(g+=m,p-=m,v.rotation.y=i.yaw,v.position.set(i.pos.x,_(i.pos.x,i.pos.z).y,i.pos.z),p<=0){p=.1;for(let T=0;T<8;T++){let C=k(),B=40+Math.random()*220,P=_(i.pos.x+Math.cos(C)*B,i.pos.z+Math.sin(C)*B);t.addBolt(w(T%2),M(P.x,P.y+4,P.z),Tt,.25,0,1,1.4),T<3&&(a(P.clone(),20,95,"green",!1),V(P,20,130))}}if(t.doShake(.6),R(g,3.5))return O(v),!0})},K.echo=()=>{s.echoOn(5.5),t.flash(.5,"#c0ffd8"),t.addRing(i.pos.clone(),6356880,160,.8),t.addRing(i.pos.clone(),12648408,100,1.2,!0),n.charge(1,1.5);let d=0,v=new G(new ne(10,.25,6,40),W(Tt,.8));r.add(v),H(u=>{if(d+=u,v.position.copy(i.pos).add(M(0,8,0)),v.rotation.x+=u*3,v.rotation.y+=u*2,v.scale.setScalar(1+Math.sin(d*8)*.12),d>5.5)return O(v),!0})},K.serpents=()=>{let d=j(),v=M(-d.z,0,d.x),u=[];for(let g=0;g<16;g++){let p=[],m=W([1,3.6,1.4],.95);for(let T=0;T<9;T++){let C=new G(new Ht(1,6,5),m);C.scale.setScalar(Math.max(.8,2.2-T*.15)),r.add(C),p.push(C)}u.push({segs:p,hist:[],p:i.pos.clone().addScaledVector(d,20).setY(0),a:(g-7.5)*.09,ph:Math.random()*6,d:0,dead:!1})}n.whoosh(1);let E=0;H(g=>{E+=g;let p=0;for(let m of u){if(m.dead)continue;p++,m.d+=150*g;let T=Math.atan2(d.z,d.x)+m.a,C=Math.sin(m.d*.06+m.ph)*.9,B=M(Math.cos(T+C*.4),0,Math.sin(T+C*.4));m.p.addScaledVector(B,150*g);let P=_(m.p.x,m.p.z);m.p.y=P.y+1.5,m.hist.unshift(m.p.clone()),m.hist.length>60&&m.hist.pop(),m.segs.forEach((A,q)=>A.position.copy(m.hist[Math.min(m.hist.length-1,q*3)])),Math.random()<.35&&(a(M(m.p.x,m.p.y+2,m.p.z),15,78,"green",!1),V(m.p,16,90)),(e.solidAt(m.p.x+B.x*6,3,m.p.z+B.z*6)!==null||m.d>520)&&(m.dead=!0,m.segs.forEach(A=>O(A)),a(m.p.clone(),36,115,"green",!0),t.addRing(M(m.p.x,2,m.p.z),6356880,90,.5),V(m.p,36,500))}return p===0||E>6})},K.shell=()=>{let d=h().clone(),v=M(-o.z,0,o.x).normalize(),u=[],E=Math.random()*3|0;for(let T=0;T<3;T++){let C=new G(new Ht(1,16,10,0,6.283,0,1.5708),W(Tt,.55));C.scale.setScalar(26),r.add(C),u.push({m:C,slot:T})}let g=0,p=!1;n.charge(1.6,1.2),t.addRing(M(d.x,2,d.z),6356880,90,.7);let m=T=>{let C=d.clone().addScaledVector(v,(T-1)*70),B=_(C.x,C.z);return M(C.x,B.y,C.z)};H(T=>{g+=T;let C=g*3.2;if(u.forEach((B,P)=>{let A=(P-1)*70+Math.sin(C+P*2.1)*70*(g<2.4?1:0),q=d.clone().addScaledVector(v,A),at=_(q.x,q.z);B.m.position.set(q.x,at.y,q.z),B.m.position.z+=Math.cos(C+P*2.1)*18*(g<2.4?1:0)}),!p&&g>3.2)return p=!0,u.forEach((B,P)=>{let A=B.m.position.clone();O(B.m),P===E?(a(A,85,150,"green",!0),t.addRing(M(A.x,2,A.z),6356880,280,1),t.flash(.7,"#c0ffd8"),t.doShake(3.5),n.boom(5,1),V(A,90,3400),e.shockBand(A,0,160,90,75)):(t.burst(A.clone().add(M(0,8,0)),30,80,"green",2),a(A,26,90,"green",!1))}),!0})},K.timedoor=()=>{let d=j(),v=i.pos.clone().addScaledVector(d,24),u=new Wt,E=W([3.6,2.8,1]);u.add(ot(new G(new mt(2,40,1),E),{position:M(-11,20,0)}),ot(new G(new mt(2,40,1),E),{position:M(11,20,0)}),ot(new G(new mt(24,2,1),E),{position:M(0,41,0)}),ot(new G(new Ae(22,40),W(Tt,.35)),{position:M(0,20,0)})),u.position.copy(v).setY(Math.max(0,v.y-6)),u.lookAt(u.position.clone().add(d)),u.scale.setScalar(1.6),r.add(u);let g=[],p=0,m=0,T=0;n.charge(.8,1.2),H(C=>{if(p+=C,m-=C,p>.5&&T<16&&m<=0){m=.12,T++;let B=new G(new ne(1,.04,8,36),W(Tt,.9));B.scale.setScalar(26),B.position.copy(u.position).add(M(0,32,0)),B.lookAt(B.position.clone().add(d)),r.add(B),g.push({r:B,d:0}),n.zap(.4)}for(let B=g.length-1;B>=0;B--){let P=g[B];P.d+=430*C,P.r.position.addScaledVector(d,430*C),P.r.scale.setScalar(26+P.d*.05),P.r.position.y+=(24-P.r.position.y)*.02;let A=P.r.position.clone();e.blast(M(A.x,Math.max(10,A.y-12),A.z),36,105),Math.random()<.6&&t.explosion(M(A.x,8,A.z),11,"green",{noRing:!0}),V(A,38,140),P.d>900&&(O(P.r),g.splice(B,1))}if(t.doShake(.8),p>2.8&&g.length===0)return O(u),!0})},K.apocalypse=()=>{let d=h().clone(),v=[];n.charge(4,.8),n.rumble(5,1),t.flash(.3,"#80ffb0");let u=new G(new Ue(300,306,64).rotateX(-Math.PI/2),W(Tt,.7));u.position.set(d.x,Math.max(d.y,0)+1.5,d.z),r.add(u);for(let p=0;p<50;p++){let m=k(),T=Math.random()*280,C=_(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T),B=new G(new Ht(10+Math.random()*14,10,8),W([.8,3,1.4],.35));B.position.set(C.x+200,700+Math.random()*500,C.z),r.add(B),v.push({m:B,p:C,at:Math.random()*3.2})}let E=0,g=!1;H(p=>{E+=p,u.rotation.y+=p;for(let m of v)E>m.at&&m.m.position.lerp(m.p,Math.min(1,p*1.4)),m.m.material.opacity=.35+Math.sin(E*20+m.at)*.15,t.add.emit(m.m.position.x,m.m.position.y,m.m.position.z,0,0,0,.4,7,.5,[.8,3,1.4],[.1,.5,.2],.6,.5,0);if(t.doShake(.4+E*.2),!g&&E>4.2){g=!0,O(u),v.forEach(m=>O(m.m)),t.flash(1,"#e0ffe8");for(let m=0;m<44;m++){let T=k(),C=Math.sqrt(Math.random())*300,B=_(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C);l(Math.random()*.9,()=>{a(B.clone(),36,120,"green",!0),V(B,36,400)})}return a(d.clone(),110,165,"green",!0),e.shockBand(d,0,330,300,90),t.addRing(M(d.x,2,d.z),6356880,420,1.4),t.doShake(5),n.boom(8,1),V(d,220,6e3),!0}})};let Mt=(d,v,u,E,g,p)=>{a(d,v,u,E,g),V(d,v,p||v*9)},xt=(d,v)=>_(d,v),oe=(d,v,u,E,g,p={})=>{d.position.copy(v),r.add(d);let m=u.clone().sub(v),T=m.length();m.normalize();let C=0;H(B=>{if(C+=E*B,d.position.copy(v).addScaledVector(m,Math.min(C,T)),p.trail&&p.trail(d.position),p.spin&&(d.rotation.x+=B*p.spin),C>=T)return O(d),g(u),!0})},Xe=[2.4,3.6,4.6],Zt=[3.6,.8,3.4],_e=[.6,2.8,4.4],Re=[3.4,1.8,1],le=[3.8,3.6,.7],ze=()=>new Xt({color:12118271,emissive:4231423,emissiveIntensity:.5,metalness:.2,roughness:.1,transparent:!0,opacity:.85,flatShading:!0}),ke=(d,v=3)=>u=>t.add.emit(u.x,u.y,u.z,0,0,0,.4,v,.3,d,[d[0]*.2,d[1]*.2,d[2]*.2],.8,0,0),Se={m:[],last:-1,on:!1,fire:0,t:0};K.g4=d=>{if(Se.last=performance.now(),Se.fire-=d,Se.on||(Se.on=!0,H(v=>{if(Se.t+=v,performance.now()-Se.last>450)return Se.m.forEach(u=>O(u)),Se.m=[],Se.on=!1,!0;if(Se.m.length<8&&Math.random()<v*14){let u=new G(new Qt(1.4,8,5).rotateX(Math.PI/2),ze());r.add(u),Se.m.push(u)}Se.m.forEach((u,E)=>{let g=Se.t*3+E/Math.max(1,Se.m.length)*6.283;u.position.set(i.pos.x+Math.cos(g)*26,i.pos.y+6+Math.sin(Se.t*2+E)*4,i.pos.z+Math.sin(g)*26),u.lookAt(u.position.clone().add(M(-Math.sin(g),0,Math.cos(g))))})})),Se.fire<=0&&Se.m.length){Se.fire=.13;let v=Se.m.shift(),u=h(),E=xt(u.x+(Math.random()-.5)*36,u.z+(Math.random()-.5)*36),g=new G(new Qt(2.2,14,5).rotateX(Math.PI/2),ze());O(v),g.lookAt(E.clone().sub(v.position)),oe(g,v.position.clone(),E,520,p=>Mt(p,22,98,"ice",!1,170),{trail:ke(Xe)}),g.lookAt(E)}},K.glacier=()=>{let d=h().clone(),v=j(),u=new G(new mt(60,50,90),ze());u.rotation.y=Math.atan2(v.x,v.z),u.position.set(d.x-v.x*200,520,d.z-v.z*200),r.add(u);let E=0,g=0,p=!1,m=0;n.rumble(4,1),H(T=>{if(E+=T,!p)m+=800*T,u.position.y-=m*T,u.position.x+=v.x*140*T,u.position.z+=v.z*140*T,u.position.y<=26&&(p=!0,u.position.y=26,E=0,Mt(u.position.clone().setY(8),70,140,"ice",!0,2800),t.addRing(M(u.position.x,2,u.position.z),11461887,220,.8),t.doShake(3),n.boom(5,1));else{let C=300*Math.max(0,1-E/2.8);if(u.position.addScaledVector(v,C*T),u.position.y=26+Math.sin(E*30)*.4,g-=T,g<=0){g=.045;let B=u.position.clone().setY(14);e.blast(B,44,120),t.explosion(M(B.x,4,B.z),12,"ice",{noRing:!0}),V(B,50,150)}if(t.dust(u.position.x,4,u.position.z,6,24),t.doShake(.8),E>2.8)return O(u),!0}})},K.flash=()=>{let d=h().clone(),v=75,u=new G(new Ht(1,24,16),W([1.4,2.8,4],.4));u.position.copy(d),r.add(u);let E=0;n.charge(1.8,1.6),H(g=>{E+=g,u.scale.setScalar(v*Math.min(1,E/.5)),u.material.opacity=.35+Math.sin(E*24)*.1;for(let p=0;p<5;p++){let m=k(),T=k(),C=Math.random()*v;t.addBolt(M(d.x+Math.cos(m)*C,d.y+Math.random()*40,d.z+Math.sin(m)*C),M(d.x+Math.cos(T)*C,d.y+Math.random()*40,d.z+Math.sin(T)*C),[2.6,3.6,4.6],.12,0,.1,.8)}if(t.doShake(.4+E*.4),E>=1.9){O(u),e.snap(d,v,.9),Mt(d.clone(),v,150,"ice",!0,3e3),t.addRing(M(d.x,2,d.z),11461887,250,.9),t.flash(.7,"#e0f4ff"),t.doShake(3.5),n.boom(5,1);for(let p=0;p<40;p++)t.add.emit(d.x,d.y+10,d.z,(Math.random()-.5)*240,Math.random()*160,(Math.random()-.5)*240,1.4,4,.5,[2.6,3.8,4.6],[.5,.8,1],.9,.4,-90);return!0}})},K.skate=()=>{let d=0,v=0;S(4.4),n.whoosh(1),n.charge(.5,1.8);let E=j().clone();H(g=>{d+=g,v-=g;let p=j();if(E.lerp(p,Math.min(1,g*2.5)).normalize(),i.pos.addScaledVector(E,250*g),i.pos.y+=(16-i.pos.y)*Math.min(1,g*5),i.vel.copy(E).multiplyScalar(60),v<=0){v=.05;let m=xt(i.pos.x,i.pos.z),T=new G(new Qt(5,1,5).translate(0,.5,0),ze());T.position.set(m.x,m.y,m.z),T.scale.set(1,1,1),r.add(T),e.blast(M(m.x,m.y+8,m.z),28,105),V(m,28,120);let C=0;H(B=>{if(C+=B,T.scale.y=50*Math.min(1,C*8)*Math.max(.01,1-Math.max(0,C-.9)*3),C>1.2)return O(T),!0})}for(let m=0;m<6;m++)t.add.emit(i.pos.x,i.pos.y-8,i.pos.z,(Math.random()-.5)*50,Math.random()*30,(Math.random()-.5)*50,.7,3,.3,[2.6,3.8,4.6],[.4,.7,1],.8,.4,0);if(t.doShake(.4),d>=4)return!0})},K.hail=()=>{let d=h().clone(),v=[],u=0,E=0;n.rumble(4,.8);let g=new G(new Ue(178,184,64).rotateX(-Math.PI/2),W(Xe,.7));g.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(g),H(p=>{if(u+=p,E-=p,g.rotation.y+=p,u<3.8&&E<=0){E=.05;for(let m=0;m<2;m++){let T=k(),C=Math.sqrt(Math.random())*180,B=xt(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C),P=new G(new mn(2.5+Math.random()*3,0),ze());P.position.set(B.x+40,420,B.z),r.add(P),v.push({m:P,p:B,v:M(-40,-380,0)})}}for(let m=v.length-1;m>=0;m--){let T=v[m];T.m.position.addScaledVector(T.v,p),T.m.rotation.x+=p*6,(T.m.position.y<=T.p.y+3||e.solidAt(T.m.position.x,T.m.position.y,T.m.position.z)!==null)&&(O(T.m),Mt(T.m.position.clone(),17,88,"ice",!1,140),v.splice(m,1))}if(u>4.4&&v.length===0)return O(g),!0})},K.forest=()=>{let d=h().clone(),v=[];for(let E=0;E<36;E++){let g=k(),p=Math.sqrt(Math.random())*160,m=xt(d.x+Math.cos(g)*p,d.z+Math.sin(g)*p),T=new G(new yo(1,0),ze());T.position.set(m.x,m.y,m.z),T.scale.set(.01,.01,.01),T.rotation.y=k(),r.add(T),v.push({m:T,p:m,h:40+Math.random()*60,at:E*.06,ex:2.4+E*.07})}let u=0;n.rumble(3,1),H(E=>{u+=E;let g=0;for(let p of v){if(p.dead)continue;g++;let m=Math.min(1,Math.max(0,(u-p.at)/.5)),T=u>p.ex-.5?1+Math.sin(u*40)*.15:1;p.m.scale.set(9*m*T,p.h*m*T,9*m*T),p.m.position.y=p.p.y+p.h*m*.9,u>=p.ex&&(p.dead=!0,O(p.m),Mt(M(p.p.x,p.p.y+20,p.p.z),26,105,"ice",!1,240),t.addRing(M(p.p.x,p.p.y+3,p.p.z),11461887,70,.5))}return g===0})},K.bowling=()=>{let d=j(),v=M(-d.z,0,d.x),u=[];for(let g=0;g<5;g++){let p=new G(new mn(14,1),ze()),m=i.pos.clone().addScaledVector(d,40).addScaledVector(v,(g-2)*34);m.y=14,p.position.copy(m),r.add(p);let T=(g-2)*.1,C=d.clone().applyAxisAngle(M(0,1,0),T);u.push({m:p,d:C})}let E=0;n.rumble(3,1),H(g=>{E+=g;for(let p of u){p.m.position.addScaledVector(p.d,270*g);let m=xt(p.m.position.x,p.m.position.z);p.m.position.y=m.y+14+Math.abs(Math.sin(E*7+p.d.x*4))*8,p.m.rotation.x+=g*12,Math.random()<.5&&(e.blast(p.m.position,26,105),t.explosion(M(p.m.position.x,6,p.m.position.z),9,"ice",{noRing:!0})),t.dust(p.m.position.x,3,p.m.position.z,4,18),V(p.m.position,20,100)}if(t.doShake(.6),E>=3.4){for(let p of u)O(p.m),Mt(p.m.position.clone(),40,120,"ice",!0,700);return!0}})},K.prism=()=>{let d=h().clone(),v=new G(new yo(14,0),ze()),u=M(d.x,d.y+280,d.z);v.position.copy(u),v.scale.set(1,1.7,1),r.add(v);let E=0,g=0;n.charge(1.4,1.4);let p=[[4,.3,.3],[4,1.6,.2],[3.6,3.4,.3],[.4,3.6,.5],[.4,2.4,4.4],[.8,.6,4.4],[2.8,.5,4]];H(m=>{if(E+=m,g-=m,v.rotation.y+=m*2,t.flashLight(u,16777215,800,.1),E<.9)t.addBolt(M(u.x,u.y+400,u.z),u,[4,4,4],.1,0,.02,4);else{let T=(E-.9)/3.6;if(p.forEach((C,B)=>{let P=T*7+B/7*6.283,A=40+T*140,q=xt(d.x+Math.cos(P)*A,d.z+Math.sin(P)*A);t.addBolt(u,M(q.x,q.y+2,q.z),C,.07,0,.02,2.6),g<=0&&(e.blast(M(q.x,q.y+8,q.z),24,100),t.explosion(M(q.x,q.y+3,q.z),10,"ice",{noRing:!0}),V(q,22,120))}),g<=0&&(g=.07),t.doShake(.7),E>4.5)return O(v),Mt(d.clone(),70,135,"ice",!0,2500),!0}})},K.iceage=()=>{let d=h().clone(),v=400,u=0,E=0;n.rumble(6,1),n.charge(2,.7),t.flash(.3,"#d8f0ff"),t.addRing(M(d.x,2,d.z),11461887,v,2);let g=new G(new Be(v,48).rotateX(-Math.PI/2),W([1.6,2.6,3.4],.2));g.position.set(d.x,Math.max(0,d.y)+.8,d.z),r.add(g),H(p=>{u+=p,E-=p,g.scale.setScalar(Math.min(1,u/1.5));for(let m=0;m<40;m++){let T=k(),C=Math.sqrt(Math.random())*v;t.smoke.emit(d.x+Math.cos(T)*C,120+Math.random()*120,d.z+Math.sin(T)*C,(Math.random()-.5)*20,-70,(Math.random()-.5)*20,2.4,3,3,[.9,.95,1],[.8,.9,1],.8,.2,0)}if(E<=0){E=.14,e.snap(d,v,.05);let m=k(),T=Math.sqrt(Math.random())*v,C=xt(d.x+Math.cos(m)*T,d.z+Math.sin(m)*T);Mt(C,26,100,"ice",!1,150)}if(t.doShake(.5),R(u,6))return O(g),e.shockBand(d,0,v,150,75),Mt(d.clone(),90,150,"ice",!0,3500),t.addRing(M(d.x,2,d.z),16777215,v,1),t.doShake(4),n.boom(6,1),!0})},K.shard=()=>{let d=h().clone(),v=j(),u=new G(new Qt(22,130,6).rotateX(Math.PI/2),ze()),E=M(d.x-v.x*700,d.y+760,d.z-v.z*700);u.position.copy(E),u.lookAt(d),r.add(u);let g=0;n.charge(1.6,1.2),n.whoosh(1),H(p=>{g+=p;let m=Math.min(1,g/1.7),T=E.clone().lerp(d,m*m);u.position.copy(T);for(let C=0;C<14;C++)t.add.emit(T.x+(Math.random()-.5)*26,T.y+(Math.random()-.5)*26,T.z+(Math.random()-.5)*26,0,0,0,.8,10,.5,[2.6,3.8,4.6],[.4,.7,1],.8,.3,0);if(t.addBolt(T.clone().addScaledVector(v,-180).add(M(0,160,0)),T,Xe,.1,0,.1,5),t.doShake(.5+m),m>=1)return O(u),Mt(d.clone(),125,175,"ice",!0,6e3),e.shockBand(d,0,310,300,92),t.addRing(M(d.x,2,d.z),11461887,420,1.3),t.addRing(M(d.x,2,d.z),16777215,240,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),!0})};let Ie=0;K.g5=d=>{if(Ie-=d,Ie>0)return;Ie=.12;let v=h();for(let u=0;u<3;u++){let E=Math.round((v.x+(Math.random()-.5)*90)/36)*36,g=Math.round((v.z+(Math.random()-.5)*90)/36)*36,p=xt(E,g),m=Math.random()<.5?Zt:[.5,3.4,4],T=new G(new mt(1,1,1),W(m,.85));T.scale.set(34,34,34),T.position.set(p.x,p.y+17,p.z),r.add(T),l(u*.03,()=>{Mt(M(p.x,p.y+10,p.z),24,100,"neon",!1,180)});let C=0;H(B=>{if(C+=B,T.visible=Math.sin(C*90)>-.3,T.scale.setScalar(34*Math.max(.01,1-C*3)),C>.34)return O(T),!0})}n.zap(.3)},K.wipe=()=>{let d=j(),v=M(-d.z,0,d.x),u=i.pos.clone().addScaledVector(d,60),E=new G(new mt(8,320,520),W([3.6,.8,3.4],.55));E.rotation.y=Math.atan2(d.x,d.z)+Math.PI/2*0,r.add(E);let g=0,p=0;n.charge(.6,1.6);let m=Math.random()<.5?1:-1;H(T=>{g+=T,p-=T;let C=(g/1.6-.5)*700*m,B=u.clone().addScaledVector(v,C).addScaledVector(d,220);if(E.position.set(B.x,140,B.z),E.rotation.y=Math.atan2(d.x,d.z),E.material.opacity=.45+Math.sin(g*60)*.15,p<=0){p=.03;for(let P=-6;P<=6;P++){let A=u.clone().addScaledVector(v,C).addScaledVector(d,220+P*40);e.blast(M(A.x,14,A.z),30,100),Math.random()<.15&&t.explosion(M(A.x,8,A.z),8,"neon",{noRing:!0})}V(B,140,160)}if(t.doShake(.8),g>1.6)return O(E),!0})},K.fork=()=>{let d=h().clone();n.charge(.8,1.6);let v=(u,E,g)=>{if(Mt(u.clone(),g,95+g,"neon",E===0,g*12),t.addRing(M(u.x,u.y+2,u.z),16740592,g*3,.4),!(E>=5))for(let p=0;p<2;p++){let m=k(),T=g*2.3,C=xt(u.x+Math.cos(m)*T,u.z+Math.sin(m)*T);t.addBolt(M(u.x,u.y+6,u.z),M(C.x,C.y+6,C.z),p?[.5,3.4,4]:Zt,.3,0,.1,1.4),l(.2,()=>v(C,E+1,g*.88))}};v(d,0,38)},K.grid=()=>{let d=h().clone(),v=[],u=52;for(let g=-3;g<=3;g++)for(let p of[0,1]){let m=new G(new mt(p?3:340,1,p?340:3),W([.5,3.4,4],.1));m.position.set(d.x+(p?g*u:0),Math.max(0,d.y)+1.5,d.z+(p?0:g*u)),r.add(m),v.push(m)}let E=0;n.charge(1.5,1.8),H(g=>{if(E+=g,v.forEach((p,m)=>{p.material.opacity=Math.min(.9,E/1.4)*(.7+Math.sin(E*30+m)*.3)}),t.doShake(.3+E*.3),E>=1.5){v.forEach(p=>O(p));for(let p=-3;p<=3;p++)for(let m=-3;m<=3;m++){let T=xt(d.x+p*u,d.z+m*u);Mt(T,26,105,"neon",!1,220),t.addBolt(M(T.x,T.y+300,T.z),T,[.5,3.4,4],.2,0,.05,2)}return t.flash(.5,"#ff80f0"),t.doShake(3),n.boom(5,1),!0}})},K.cubedel=()=>{let d=h().clone(),v=new is(new Mo(new mt(1,1,1)),new Gn({color:new pt(3.6,.8,3.4)})),u=new G(new mt(1,1,1),W(Zt,.15));v.position.copy(d),u.position.copy(d),r.add(v,u);let E=0;n.charge(1.3,1.5),H(g=>{E+=g;let p=300-190*Math.min(1,E/1.1);if(v.scale.setScalar(p),u.scale.setScalar(p),u.material.opacity=.1+E*.4%.3,v.rotation.y+=g*.5,u.rotation.y=v.rotation.y,E>=1.3)return O(v,u),e.snap(d,115,1),Mt(d.clone(),115,170,"neon",!0,5e3),t.addRing(M(d.x,2,d.z),16740592,300,1),t.flash(.9,"#ffc0ff"),t.doShake(4.5),n.boom(6,1),!0})},K.rubber=()=>{let d=i.pos.clone(),v=o.clone().normalize(),u=330,E=0,g=0,p=0;S(1.6),n.whoosh(1);let m=new G(new Ui(1.4,3,4,8),W(Zt,.5));m.scale.setScalar(2.4),m.position.copy(d),r.add(m),H(T=>{E+=T,p-=T;let C;if(g===0)C=Math.min(1,E/.28),i.pos.copy(d).addScaledVector(v,u*C),C>=1&&(g=1,E=0,t.flash(.4,"#ff80f0"),Mt(i.pos.clone(),50,130,"neon",!0,1500));else if(g===1)E>.4&&(g=2,E=0);else if(C=Math.min(1,E/.28),i.pos.copy(d).addScaledVector(v,u*(1-C)),C>=1)return O(m),Mt(d.clone(),50,130,"neon",!0,1500),!0;i.vel.set(0,0,0),g!==1&&p<=0&&(p=.02,e.blast(i.pos,30,105),t.explosion(i.pos.clone(),9,"neon",{noRing:!0}),t.addBolt(d,i.pos.clone(),Zt,.1,0,.1,1.6),V(i.pos,26,90))})},K.blockdrop=()=>{let d=h().clone(),v=[[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[1,1],[1,2],[0,2]]],u=[[3.6,.6,3.4],[.4,3.4,4],[3.6,3,.3],[.5,3.6,.8],[4,1,.3],[.8,.6,4.4]],E=[],g=0;n.rumble(3,1),v.forEach((p,m)=>{let T=m/6*6.283,C=60+Math.random()*90,B=xt(d.x+Math.cos(T)*C,d.z+Math.sin(T)*C),P=new Wt;p.forEach(([A,q])=>{let at=new G(new mt(22,22,22),W(u[m],.9));at.position.set(A*24,0,q*24),P.add(at)}),P.rotation.y=Math.floor(Math.random()*4)*1.5708,P.position.set(B.x,560+m*60,B.z),r.add(P),E.push({g:P,p:B,sh:p,at:m*.22,v:0})}),H(p=>{g+=p;let m=0;for(let T of E)T.dead||(m++,!(g<T.at)&&(T.v+=500*p,T.g.position.y-=T.v*p,T.g.position.y<=T.p.y+14&&(T.dead=!0,O(T.g),T.g.children.forEach(C=>{let B=C.getWorldPosition(M());B.y=T.p.y+8,Mt(B,26,110,"neon",!1,280)}),t.doShake(1.5))));return m===0})},K.overflow=()=>{let d=h().clone(),v=new G(new mt(1,1,1),W([3.6,.8,3.4],.35));v.position.set(d.x,Math.max(0,d.y)+6,d.z),r.add(v);let u=0,E=0;n.charge(1.4,1.8),H(g=>{u+=g,E-=g;let p=Math.min(210,12*Math.pow(2,u/.26));if(v.scale.set(p*(1+(Math.random()-.5)*.06),p,p*(1+(Math.random()-.5)*.06)),v.position.y=Math.max(0,d.y)+p/2,v.rotation.y+=g*2,E<=0){E=.05,e.blast(M(d.x,p/2,d.z),p*.75,105);for(let m=0;m<3;m++)t.explosion(M(d.x+(Math.random()-.5)*p,Math.random()*p,d.z+(Math.random()-.5)*p),8,"neon",{noRing:!0});V(d,p,150)}if(t.doShake(.5+p/150),u>1.9)return O(v),Mt(d.clone(),140,170,"neon",!0,5e3),t.addRing(M(d.x,2,d.z),16740592,300,1),t.flash(.8,"#ffc0ff"),t.doShake(4.5),n.boom(6,1),!0})},K.aimbot=()=>{let d=i.pos.clone(),v=[];for(let g=0;g<14;g++)v.push(g===0&&x()&&f()&&f().alive?y():e.randomTarget(d,280)||xt(d.x+(Math.random()-.5)*400,d.z+(Math.random()-.5)*400));let u=v.map((g,p)=>{let m=new is(new Mo(new mt(1,1,1)),new Gn({color:new pt(3.6,.6,3)}));return m.position.set(g.x,g.y+4,g.z),m.scale.setScalar(.01),r.add(m),m}),E=0;n.charge(1.3,1.8),H(g=>{if(E+=g,u.forEach((p,m)=>{let T=Math.min(1,Math.max(0,(E-m*.06)/.2));p.scale.setScalar(40*T*(1+Math.sin(E*20)*.1)),p.rotation.y+=g*4}),E>=1.4)return u.forEach(p=>O(p)),v.forEach((p,m)=>{l(m*.02,()=>{t.addBolt(w(m%2),M(p.x,p.y+4,p.z),Zt,.12,0,.03,2.2),Mt(p.clone(),24,108,"neon",!1,900)})}),t.doShake(2),n.boom(3,1),!0})},K.crash=()=>{let d=h().clone(),v=j(),u=M(-v.z,0,v.x);n.charge(1.6,.6),t.flash(.8,"#2040ff"),n.rumble(5,1);for(let E=-9;E<=9;E++)l(.5+(E+9)*.07,()=>{let g=E*36,p=E%2?1:-1,m=new G(new mt(34,4,700),W(E%3?Zt:[.5,3.4,4],.55)),T=d.clone().addScaledVector(u,g);m.position.set(T.x,Math.max(0,d.y)+10+Math.random()*20,T.z),m.rotation.y=Math.atan2(v.x,v.z),r.add(m);for(let B=-6;B<=6;B++){let P=T.clone().addScaledVector(v,B*46+p*20),A=xt(P.x,P.z);e.blast(M(A.x,12,A.z),32,110),Math.random()<.4&&t.explosion(M(A.x,8,A.z),9,"neon",{noRing:!0})}t.doShake(1);let C=0;H(B=>{if(C+=B,m.position.addScaledVector(v,p*300*B),m.visible=Math.sin(C*80)>-.4,C>.5)return O(m),!0})});l(2.4,()=>{Mt(d.clone(),120,170,"neon",!0,4500),e.shockBand(d,0,330,250,88),t.addRing(M(d.x,2,d.z),16740592,400,1.2),t.flash(1,"#fff"),t.doShake(5),n.boom(7,1)})};let Pn=0;K.g6=d=>{if(Pn-=d,Pn>0)return;Pn=.17;let v=h().clone(),u=w(Math.random()<.5?1:0),E=xt(v.x+(Math.random()-.5)*34,v.z+(Math.random()-.5)*34),g=new G(new Ht(6+Math.random()*4,14,10),new Xt({color:8444159,transparent:!0,opacity:.45,emissive:2134271,emissiveIntensity:.6,roughness:.05})),p=Math.random()*6,m=u.distanceTo(E),T=E.clone().sub(u).normalize();g.position.copy(u),r.add(g);let C=0;H(B=>{if(C+=170*B,p+=B*8,g.position.copy(u).addScaledVector(T,C).add(M(Math.sin(p)*3,Math.cos(p)*3,0)),g.scale.set(1+Math.sin(p*2)*.1,1-Math.sin(p*2)*.1,1),C>=m){O(g),Mt(E.clone().add(M(0,4,0)),23,95,"aqua",!1,190),t.addRing(M(E.x,E.y+2,E.z),6342911,60,.4);for(let P=0;P<12;P++)t.add.emit(E.x,E.y+4,E.z,(Math.random()-.5)*70,30+Math.random()*60,(Math.random()-.5)*70,.9,3,.4,[1,3,4.4],[.2,.6,1],.8,.5,-70);return!0}}),n.zap(.2)},K.tsunami=()=>{let d=j(),v=M(-d.z,0,d.x),u=i.pos.clone().addScaledVector(d,40).setY(0),E=new G(new ee(1,1,460,18,1,!0,0,3.4).rotateZ(Math.PI/2),new Xt({color:4239615,transparent:!0,opacity:.55,emissive:1077456,emissiveIntensity:.5,side:se,roughness:.1}));E.scale.set(1,95,95),E.rotation.y=Math.atan2(d.x,d.z)+0,r.add(E);let g=0,p=0;n.rumble(5,1),n.boom(3,1),H(m=>{g+=m,p-=m,u.addScaledVector(d,190*m);let T=xt(u.x,u.z);E.position.set(u.x,T.y+40,u.z),E.rotation.set(0,Math.atan2(d.x,d.z)+Math.PI/2,0),E.rotation.z=0,E.quaternion.setFromEuler(new Dn(0,Math.atan2(d.x,d.z),0)).multiply(new ln().setFromAxisAngle(M(0,0,1),Math.PI/2*0)),E.rotateOnAxis(M(0,0,1),0);for(let C=0;C<30;C++){let B=(Math.random()-.5)*440;t.add.emit(u.x+v.x*B,20+Math.random()*90,u.z+v.z*B,d.x*120,30+Math.random()*40,d.z*120,.8,5,.4,[1,2.6,3.6],[.3,.6,.9],.6,.3,-30)}if(p<=0){p=.05;for(let C=-5;C<=5;C++){let B=M(u.x+v.x*C*42,16,u.z+v.z*C*42);e.blast(B,36,112),Math.random()<.15&&t.explosion(M(B.x,8,B.z),9,"aqua",{noRing:!0})}V(u,120,220)}if(t.doShake(1),g>3.6)return O(E),!0})},K.whirl=()=>{let d=h().clone(),v=[0,1,2].map(g=>{let p=new G(new ne(1,.05,6,48).rotateX(Math.PI/2),W(_e,.7));return r.add(p),p}),u=0,E=0;n.rumble(5,1),H(g=>{u+=g,E-=g,v.forEach((p,m)=>{p.position.set(d.x,Math.max(0,d.y)+2+m*12,d.z),p.scale.setScalar((110-m*28)*Math.min(1,u*2)),p.rotation.y+=g*(5+m*2)}),e.pull(d,120,g,1.7,16,null);for(let p=0;p<24;p++){let m=k()+u*5,T=10+Math.random()*110;t.add.emit(d.x+Math.cos(m)*T,d.y+2+Math.random()*30,d.z+Math.sin(m)*T,-Math.sin(m)*110,20,Math.cos(m)*110,.6,3,.3,[1,3,4.4],[.2,.6,1],.7,.3,0)}if(E<=0&&(E=.12,e.blast(M(d.x+(Math.random()-.5)*90,8,d.z+(Math.random()-.5)*90),24,90),V(d,110,150)),t.doShake(.8),u>4.2)return O(...v),Mt(d.clone(),70,145,"aqua",!0,3e3),t.addRing(M(d.x,2,d.z),6342911,220,1),t.doShake(3.5),n.boom(5,1),!0})},K.flood=()=>{let d=h().clone(),v=380,u=new G(new Be(v,48).rotateX(-Math.PI/2),W([.3,1.6,3],.4));u.position.set(d.x,1,d.z),r.add(u);let E=0,g=0;n.rumble(6,1),H(p=>{E+=p,g-=p;let m=Math.min(1,E/2.6),T=E>4.2?Math.max(0,1-(E-4.2)/.8):1;if(u.position.y=Math.max(0,d.y)+1+58*m*T,u.scale.setScalar(Math.min(1,E*1.2)),u.material.opacity=.35+Math.sin(E*6)*.05,g<=0&&E<4.2){g=.1,e.shockBand(d,0,v,40+45*m,28);let C=k(),B=Math.sqrt(Math.random())*v,P=xt(d.x+Math.cos(C)*B,d.z+Math.sin(C)*B);e.blast(M(P.x,10+40*m,P.z),32,90),t.dust(P.x,4,P.z,5,24),V(d,v,90)}if(t.doShake(.6),E>5)return O(u),!0})},K.whale=()=>{let d=j(),v=h().clone(),u=new Wt,E=new Xt({color:3824248,roughness:.4,emissive:1060944,emissiveIntensity:.4}),g=new G(new Ht(1,16,12),E);g.scale.set(18,20,60),u.add(g);let p=new G(new mt(46,3,16),E);p.position.z=-66,u.add(p);for(let B of[-1,1]){let P=new G(new Ht(2.4,8,8),W([3,3,3],1,!1));P.position.set(B*14,4,42),u.add(P);let A=new G(new mt(26,2,10),E);A.position.set(B*24,-8,10),A.rotation.z=B*.5,u.add(A)}u.scale.setScalar(1.3),r.add(u);let m=v.clone().addScaledVector(d,-380).setY(10),T=v.clone(),C=0;n.rumble(4,1),n.whoosh(1),H(B=>{C+=B;let P=Math.min(1,C/2.2),A=m.clone().lerp(T,P);A.y=6+Math.sin(P*Math.PI)*330,u.position.copy(A);let q=m.clone().lerp(T,Math.min(1,P+.02));q.y=6+Math.sin(Math.min(1,P+.02)*Math.PI)*330,u.lookAt(q);for(let at=0;at<10;at++)t.add.emit(A.x+(Math.random()-.5)*40,A.y-10,A.z+(Math.random()-.5)*40,0,-20,0,.9,5,.4,[1,3,4.4],[.2,.6,1],.7,.3,-50);if(P>.5&&Math.random()<B*8&&e.blast(M(A.x,8,A.z),40,70),P>=1)return O(u),Mt(T.clone().setY(8),85,150,"aqua",!0,3400),t.addRing(M(T.x,2,T.z),6342911,300,1.1),t.addRing(M(T.x,2,T.z),16777215,170,.8),e.shockBand(T,0,170,90,70),t.flash(.6,"#c0e8ff"),t.doShake(4),n.boom(6,1),!0})},K.steam=()=>{let d=h().clone(),v=new G(new Ht(1,24,12,0,6.283,0,1.5708),W([2,2.2,2.4],.3));v.position.set(d.x,Math.max(0,d.y),d.z),r.add(v);let u=0,E=0;n.charge(1,1.2),H(g=>{if(u+=g,v.scale.setScalar(Math.min(150,10+u*130)),v.material.opacity=.3*Math.max(0,1-u/2.6),it(M(d.x+(Math.random()-.5)*120,12+Math.random()*40,d.z+(Math.random()-.5)*120),4,40,.12,[1,1,1]),E<3&&u>.5+E*.4&&(E++,Mt(d.clone(),40+E*22,110+E*12,"aqua",E===3,900),t.addRing(M(d.x,2,d.z),16777215,80+E*60,.5),t.doShake(1.5)),u>2&&Math.random()<g*9){let p=k(),m=Math.random()*130,T=xt(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m);Mt(T,20,80,"aqua",!1,100)}if(t.doShake(.4),u>2.8)return O(v),!0})},K.torpedo=()=>{let d=[];for(let v=0;v<10;v++)d.push(e.randomTarget(i.pos,300)||xt(h().x+(Math.random()-.5)*200,h().z+(Math.random()-.5)*200));n.whoosh(1),d.forEach((v,u)=>l(u*.09,()=>{let E=new G(new Ui(1.6,8,4,8).rotateX(Math.PI/2),X(3168376,4239615,.8)),g=w(u%2).clone(),p=M(o.x,0,o.z).normalize().multiplyScalar(130).add(M((Math.random()-.5)*120,0,(Math.random()-.5)*120));E.position.copy(g),r.add(E);let m=0;H(T=>{m+=T;let C=M(v.x,8+Math.sin(m*6)*3,v.z).sub(E.position).normalize().multiplyScalar(300);p.lerp(C,Math.min(1,T*2.4)),E.position.addScaledVector(p,T),E.position.y=Math.max(E.position.y,xt(E.position.x,E.position.z).y+5),E.lookAt(E.position.clone().add(p));for(let B=0;B<3;B++)t.add.emit(E.position.x,E.position.y,E.position.z,(Math.random()-.5)*10,2,(Math.random()-.5)*10,.7,4,.4,[1.6,3.4,4.4],[.3,.6,1],.7,.4,0);if(E.position.distanceTo(v)<12||m>4||e.solidAt(E.position.x,E.position.y,E.position.z)!==null)return O(E),Mt(E.position.clone(),28,105,"aqua",!1,600),!0})}))},K.drill=()=>{let d=o.clone().normalize(),v=i.pos.clone(),u=new Wt,E=new G(new Qt(9,40,14,1,!0).rotateX(Math.PI/2),W(_e,.7));u.add(E);for(let m=0;m<3;m++){let T=new G(new ne(10+m*4,.6,6,30,5).rotateY(0),W([1.4,3.4,4.4],.9));T.position.z=-8-m*8,T.userData.i=m,u.add(T)}r.add(u);let g=0,p=0;S(1.6),n.charge(.5,1.5),n.whoosh(1),H(m=>{g+=m,p-=m;let T=Math.min(1,g/.9);if(i.pos.copy(v).addScaledVector(d,640*T),i.vel.set(0,0,0),u.position.copy(i.pos).addScaledVector(d,28),u.lookAt(u.position.clone().add(d)),u.children.forEach((C,B)=>{B&&(C.rotation.z+=m*18*(B%2?1:-1))}),p<=0&&(p=.02,e.blast(u.position,34,115),t.explosion(u.position.clone(),11,"aqua",{noRing:!0}),V(u.position,32,110)),t.doShake(1),T>=1)return O(u),Mt(i.pos.clone(),60,140,"aqua",!0,1800),t.addRing(i.pos.clone(),6342911,220,.8),!0})},K.slice=()=>{let d=i.pos.clone(),v=52,u=new G(new mt(3,2.4,1),W([1.6,3.6,4.6],.95));r.add(u);let E=Math.atan2(o.x,o.z)-.8,g=0,p=0;n.charge(.6,1.8),n.whoosh(1),H(m=>{g+=m,p-=m;let T=E+Math.min(1,g/1.3)*1.6,C=M(Math.sin(T),0,Math.cos(T)),B=560,P=d.clone().addScaledVector(C,B/2).setY(v);if(u.position.copy(P),u.scale.z=B,u.rotation.y=T,p<=0){p=.03;for(let A=1;A<=14;A++){let q=d.clone().addScaledVector(C,A*40).setY(v);e.blast(q,24,88),Math.random()<.2&&t.explosion(q.clone(),8,"aqua",{noRing:!0})}V(d.clone().addScaledVector(C,200).setY(v),120,160)}for(let A=0;A<20;A++)t.add.emit(d.x+C.x*Math.random()*B,v,d.z+C.z*Math.random()*B,0,5,0,.4,3,.3,[1.6,3.6,4.6],[.3,.6,1],.8,.3,0);if(t.doShake(.8),g>1.5)return O(u),!0})},K.deluge=()=>{let d=h().clone(),v=0,u=0;n.rumble(6,1),n.charge(1.5,.9);let E=new G(new Ue(370,378,64).rotateX(-Math.PI/2),W(_e,.6));E.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(E),H(g=>{v+=g,u-=g,E.rotation.y+=g;for(let p=0;p<60;p++){let m=k(),T=Math.sqrt(Math.random())*380;t.add.emit(d.x+Math.cos(m)*T,380,d.z+Math.sin(m)*T,0,-520,0,.7,1.6,.4,[1.2,2.8,4],[.3,.6,1],.5,0,0)}if(u<=0){u=.07;let p=k(),m=Math.sqrt(Math.random())*370,T=xt(d.x+Math.cos(p)*m,d.z+Math.sin(p)*m),C=$([1.2,3,4.4],.7);C.scale.set(14,1,14),C.position.set(T.x,T.y+200,T.z),r.add(C),C.scale.y=400,Mt(T,22,92,"aqua",!1,160);let B=0;H(P=>{if(B+=P,C.material.opacity=.7*Math.max(0,1-B/.3),B>.3)return O(C),!0})}if(t.doShake(.5),R(v,6))return O(E),Mt(d.clone(),100,150,"aqua",!0,3500),e.shockBand(d,0,380,120,70),t.addRing(M(d.x,2,d.z),6342911,380,1.2),t.doShake(4),n.boom(6,1),!0})};let $e=0;K.g7=d=>{if($e-=d,$e>0)return;$e=.09;let v=e.chunks,u=h(),E=0;for(let g of v.active){if(v.state[g]!==1)continue;let p=g*3,m=v.p[p]-i.pos.x,T=v.p[p+2]-i.pos.z;if(m*m+T*T>28900)continue;let C=u.clone().sub(M(v.p[p],v.p[p+1],v.p[p+2])).normalize();if(v.v[p]=C.x*360,v.v[p+1]=C.y*360+20,v.v[p+2]=C.z*360,t.addBolt(i.pos.clone().add(M(0,4,0)),M(v.p[p],v.p[p+1],v.p[p+2]),Re,.1,0,.3,.9),++E>=3)break}for(let g=E;g<3;g++){let p=w(g%2),m=xt(u.x+(Math.random()-.5)*30,u.z+(Math.random()-.5)*30),T=new G(new mt(3,3,10),X(7368824,16734752,.7));oe(T,p.clone(),m,520,C=>Mt(C,21,98,"steel",!1,170),{trail:ke(Re,2.4),spin:6})}n.zap(.2)},K.press=()=>{let d=h().clone(),v=M(-o.z,0,o.x).normalize(),u=[-1,1].map(p=>{let m=new G(new mt(70,160,170),X(7368824,16734752,.5));return m.rotation.y=Math.atan2(v.x,v.z)+Math.PI/2*0,m.position.copy(d).addScaledVector(v,p*240).setY(Math.max(0,d.y)+80),m.userData.s=p,r.add(m),m}),E=0,g=!1;n.charge(1.2,.8),n.rumble(3,1),H(p=>{E+=p;let m=Math.min(1,Math.max(0,(E-.5)/.8)),T=m*m,C=240-204*T;if(u.forEach(B=>{if(B.position.copy(d).addScaledVector(v,B.userData.s*C).setY(Math.max(0,d.y)+80),B.lookAt(B.position.clone().add(M(v.x,0,v.z))),m>0&&m<1){let P=B.position.clone().addScaledVector(v,-B.userData.s*36);e.blast(M(P.x,40,P.z),46,125),t.explosion(M(P.x,20,P.z),12,"steel",{noRing:!0})}}),t.doShake(.4+m),!g&&m>=1&&(g=!0,Mt(d.clone().setY(30),80,160,"steel",!0,3200),e.shockBand(d,0,150,90,75),t.addRing(M(d.x,2,d.z),16760976,260,1),t.flash(.6,"#ffd8b0"),t.doShake(4),n.boom(5,1)),E>2.8)return u.forEach(B=>O(B)),!0})},K.rail=()=>{let d=w(1).clone(),v=o.clone().normalize(),u=[];for(let p=0;p<5;p++){let m=new G(new ne(1,.06,6,28),W(Re,.9));m.scale.setScalar(9-p*1.1),m.position.copy(d).addScaledVector(v,14+p*12),m.lookAt(m.position.clone().add(v)),r.add(m),u.push(m)}let E=0,g=!1;n.charge(1,1.8),H(p=>{if(E+=p,u.forEach((m,T)=>{m.rotation.z+=p*10,m.position.copy(w(1)).addScaledVector(v,14+T*12),m.scale.setScalar((9-T*1.1)*(1+Math.sin(E*30-T)*.1))}),t.doShake(.3+E*.4),t.flashLight(w(1),16752736,300*E,.1),!g&&E>=1){g=!0;let m=e.raycast(d,v,1800,3),T=m?m.point:d.clone().addScaledVector(v,1800),C=d.distanceTo(T);t.addBolt(d,T,[4,3.4,2.6],.4,0,.02,4),t.addBolt(d,T,Re,.5,0,.1,9);for(let P=30;P<C;P+=30){let A=d.clone().addScaledVector(v,P);e.blast(A,26,115),P%90===0&&(t.addRing(A,16760976,40,.4),t.explosion(A.clone(),8,"steel",{noRing:!0}))}let B=f();if(B&&B.alive){let P=B.rayHit(d,v);P&&B.damage(5200,d.clone().addScaledVector(v,P))}Mt(T.clone(),60,140,"steel",!0,1500),t.flash(.5,"#fff0d0"),t.doShake(3),n.boom(5,1)}if(E>1.5)return O(...u),!0})},K.carrain=()=>{let d=h().clone(),v=e.cars,u=0;n.charge(.8,1.2),t.addRing(i.pos.clone(),16760976,300,.7);for(let E=0;E<v.n&&u<28;E++){if(v.state[E]!==0)continue;let g=E*3;if(Math.hypot(v.p[g]-i.pos.x,v.p[g+2]-i.pos.z)>520)continue;u++;let p=xt(d.x+(Math.random()-.5)*130,d.z+(Math.random()-.5)*130),m=1.8+Math.random()*.4,T=v.p[g],C=v.p[g+1],B=v.p[g+2];v.detach(E,(p.x-T)/m,(p.y-C)/m+.5*32*m+30,(p.z-B)/m,1.5),l(m,()=>{Mt(p.clone(),26,108,"steel",!1,500),t.addRing(M(p.x,p.y+2,p.z),16760976,60,.4)})}if(u<10)for(let E=0;E<14;E++){let g=k(),p=i.pos.clone().add(M(Math.cos(g)*30,6,Math.sin(g)*30)),m=xt(d.x+(Math.random()-.5)*120,d.z+(Math.random()-.5)*120),T=new G(new mt(5,3,9),X(10100768,6295568,.4));l(E*.05,()=>oe(T,p,m,360,C=>Mt(C,26,108,"steel",!1,500),{spin:8}))}t.doShake(1.5),n.whoosh(1)},K.polarity=()=>{let d=h().clone(),v=new G(new Ht(8,14,10),W([4,.6,.4],1,!1)),u=new G(new Ht(8,14,10),W([.5,.8,4.4],1,!1));r.add(v,u);let E=0,g=0;n.charge(1.6,.9),H(p=>{if(E+=p,v.position.set(d.x,d.y+70+Math.sin(E*6)*4,d.z),u.position.set(d.x,Math.max(0,d.y)+6,d.z),g===0){e.pull(d,280,p,2.2,14,null);let m=6;for(let T=0;T<m;T++){let C=k(),B=60+Math.random()*220,P=M(d.x+Math.cos(C)*B,d.y+10+Math.random()*90,d.z+Math.sin(C)*B);t.addBolt(P,v.position.clone(),T%2?[4,.6,.4]:[.5,.8,4.4],.1,0,.3,.8)}t.doShake(.7),E>1.7&&(g=1,E=0)}else if(E<.05&&(t.flash(.8,"#ffe0c0"),Mt(d.clone(),90,165,"steel",!0,4e3),e.shockBand(d,0,290,200,92),t.addRing(M(d.x,2,d.z),16744512,380,1.1),t.addRing(M(d.x,2,d.z),6328575,250,.9),t.doShake(5),n.boom(7,1)),E>.5)return O(v,u),!0})},K.anvil=()=>{let d=h().clone();n.rumble(3,1);for(let v=0;v<8;v++){let u=v/8*6.283+Math.random()*.5,E=v===0?0:40+Math.random()*110,g=xt(d.x+Math.cos(u)*E,d.z+Math.sin(u)*E);l(v*.22,()=>{let p=new Wt,m=X(3158068,16734752,.3);p.add(ot(new G(new mt(24,6,14),m),{position:M(0,-9,0)}),ot(new G(new mt(12,10,10),m),{position:M(0,-2,0)}),ot(new G(new mt(34,8,16),m),{position:M(0,5,0)}),ot(new G(new Qt(5,14,6).rotateZ(-Math.PI/2),m),{position:M(23,5,0)})),p.scale.setScalar(2.2),p.position.set(g.x,g.y+560,g.z),r.add(p);let T=0;H(C=>{if(T+=700*C,p.position.y-=T*C,p.rotation.y+=C,p.position.y<=g.y+14)return O(p),Mt(M(g.x,g.y+6,g.z),40,125,"steel",!0,900),t.addRing(M(g.x,g.y+3,g.z),16760976,120,.6),t.doShake(1.5),n.boom(3,1),!0})})}},K.wreck=()=>{let d=new G(new Ht(12,16,12),X(3158068,16734752,.8));for(let g=0;g<12;g++){let p=new G(new Qt(2.4,7,5),X(5263448,16734752,.5)),m=M(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();p.position.copy(m).multiplyScalar(13),p.lookAt(m.clone().multiplyScalar(30)),d.add(p)}r.add(d);let v=[];for(let g=0;g<14;g++){let p=new G(new mt(2,2,5),X(7368824,0,0));r.add(p),v.push(p)}let u=0,E=0;n.rumble(5,1),n.whoosh(1),H(g=>{u+=g,E-=g;let p=u*4.2,m=85,T=i.pos.clone().add(M(0,8,0)),C=T.clone().add(M(Math.cos(p)*m,Math.sin(u*3)*14-6,Math.sin(p)*m)),B=xt(C.x,C.z).y+12;if(C.y=Math.max(C.y,B),d.position.copy(C),d.rotation.x+=g*5,v.forEach((P,A)=>{let q=(A+1)/(v.length+1);P.position.copy(T).lerp(C,q),P.lookAt(C)}),E<=0&&(E=.035,e.blast(C,32,125),t.explosion(C.clone(),10,"steel",{noRing:!0}),V(C,26,140),C.y<B+3&&(t.dust(C.x,3,C.z,6,24),t.doShake(.6))),R(u,5))return O(d,...v),Mt(C.clone(),60,140,"steel",!0,1600),!0})},K.pylons=()=>{let d=h().clone(),v=[],u=62;for(let p=0;p<4;p++){let m=p*1.5708+.785,T=xt(d.x+Math.cos(m)*u,d.z+Math.sin(m)*u),C=new G(new ee(2.4,4,1,8).translate(0,.5,0),X(5263448,16744512,.6));C.position.set(T.x,T.y,T.z);let B=new G(new Ht(4,10,8),W([4,2,.8],1,!1));r.add(C,B),v.push({m:C,tip:B,p:T})}let E=0,g=0;n.rumble(3,1),n.charge(1,1.4),H(p=>{E+=p,g-=p;let m=Math.min(1,E/.6),T=E>5.2?Math.max(0,1-(E-5.2)/.4):1;if(v.forEach(C=>{C.m.scale.set(1,70*m*T+.01,1),C.tip.position.set(C.p.x,C.p.y+72*m*T,C.p.z)}),g<=0&&E>.6){g=.05;for(let C=0;C<4;C++){let B=v[C].tip.position,P=v[(C+1)%4].tip.position,A=v[(C+2)%4].tip.position;t.addBolt(B,P,Re,.12,0,.5,1.4),C<2&&t.addBolt(B,A,[3.4,3,2.4],.1,0,.5,1)}if(Math.random()<.5){let C=xt(d.x+(Math.random()-.5)*u*1.6,d.z+(Math.random()-.5)*u*1.6);t.addBolt(v[Math.random()*4|0].tip.position,M(C.x,C.y+3,C.z),[3.4,3,2.4],.1,0,.3,1.5),Mt(C,20,95,"steel",!1,170)}Math.random()<.25&&e.blast(M(d.x+(Math.random()-.5)*140,20,d.z+(Math.random()-.5)*140),34,100)}if(t.doShake(.5),E>5.6)return v.forEach(C=>O(C.m,C.tip)),Mt(d.clone(),90,150,"steel",!0,3e3),t.addRing(M(d.x,2,d.z),16760976,230,1),t.doShake(3.5),n.boom(5,1),!0})},K.train=()=>{let d=j(),v=[],u=X(11579584,16738848,.4),E=M(i.pos.x,0,i.pos.z).addScaledVector(d,-700);for(let p=0;p<14;p++){let m=new Wt;m.add(new G(new mt(18,16,46),p===0?X(13684960,16728080,.7):u)),p===0&&m.add(ot(new G(new Qt(9,22,8).rotateX(Math.PI/2),u),{position:M(0,0,33)})),m.add(ot(new G(new mt(16,3,40),W([4,1.6,.4],.9)),{position:M(0,-9,0)})),m.rotation.y=Math.atan2(d.x,d.z),r.add(m),v.push(m)}let g=0;n.rumble(4,1),n.whoosh(1),t.addRing(M(E.x,2,E.z),16760976,80,.6),H(p=>{g+=p;let m=E.clone().addScaledVector(d,g*560);v.forEach((C,B)=>{let P=m.clone().addScaledVector(d,-B*52),A=xt(P.x,P.z).y;C.position.set(P.x,A+11,P.z)});let T=v[0].position;for(let C=0;C<v.length;C+=2){let B=v[C].position;e.blast(M(B.x,10,B.z),32,120),Math.random()<.2&&t.explosion(M(B.x,8,B.z),9,"steel",{noRing:!0}),t.add.emit(B.x,B.y-8,B.z,(Math.random()-.5)*60,30,(Math.random()-.5)*60,.5,3,.3,[4,2.4,.8],[.5,.2,0],.9,.5,0)}if(V(T,60,220),t.doShake(1),g>3.2)return v.forEach(C=>{O(C)}),Mt(M(T.x,8,T.z),70,145,"steel",!0,1800),!0})},K.magnetar=()=>{let d=h().clone(),v=M(d.x,Math.max(0,d.y)+380,d.z),u=new G(new Ht(1,20,14),W([3.6,3.8,4.6],1,!1)),E=[0,1,2].map(C=>{let B=new G(new ne(1,.04,6,40),W([.8,1.6,4.4],.8));return r.add(B),B});u.position.copy(v),r.add(u);let g=0,p=0,m=0;n.charge(3.4,.7),H(C=>{if(g+=C,p-=C,E.forEach((B,P)=>{B.position.copy(v),B.scale.setScalar(50+P*22+Math.sin(g*4+P)*4),B.rotation.set(g*(1+P*.7),g*(.8-P*.2),P)}),u.scale.setScalar(24+Math.sin(g*8)*2),m===0){t.doShake(.6),p<=0&&(p=.1,e.blast(M(d.x+(Math.random()-.5)*360,8,d.z+(Math.random()-.5)*360),30,70));let B=e.chunks;for(let P of B.active){if(B.state[P]!==1)continue;let A=P*3;Math.hypot(B.p[A]-d.x,B.p[A+2]-d.z)>460||(B.v[A+1]=Math.min(B.v[A+1]+210*C,150),B.v[A]+=(d.x-B.p[A])*.4*C,B.v[A+2]+=(d.z-B.p[A+2])*.4*C,Math.random()<.02&&t.addBolt(M(B.p[A],B.p[A+1],B.p[A+2]),v,[.8,1.6,4.4],.08,0,.3,.8))}for(let P=0;P<e.cars.n&&Math.random()<.02;P++)if(e.cars.state[P]===0){let A=P*3;Math.hypot(e.cars.p[A]-d.x,e.cars.p[A+2]-d.z)<460&&e.cars.detach(P,0,90,0,1.2)}g>3.6&&(m=1,g=0)}else{g<.05&&(e.slam(d,480,260),t.flash(.9,"#e0e8ff"));let B=e.chunks;for(let P of B.active){if(B.state[P]!==1)continue;let A=P*3;Math.hypot(B.p[A]-d.x,B.p[A+2]-d.z)>480||(B.v[A+1]=Math.min(B.v[A+1],-200-Math.random()*120))}if(t.doShake(2),g>.45&&!T&&(T=!0,Mt(d.clone(),130,175,"steel",!0,6e3),e.shockBand(d,0,340,300,92),t.addRing(M(d.x,2,d.z),16760976,440,1.4),t.addRing(M(d.x,2,d.z),6328575,300,1.1),t.doShake(5),n.boom(8,1)),g>1.2)return O(u,...E),!0}});var T=!1};let yn=0;return K.g8=d=>{if(yn-=d,yn>0)return;yn=.15;let v=w(1).clone(),u=h().clone(),E=u.clone().sub(v).normalize(),g=v.distanceTo(u),p=new G(new ne(1,.07,6,32),W(le,.9));p.position.copy(v),p.lookAt(v.clone().add(E)),r.add(p);let m=0;n.zap(.2),H(T=>{m+=560*T;let C=v.clone().addScaledVector(E,Math.min(m,g));if(p.position.copy(C),p.scale.setScalar(6+m*.12),Math.random()<.7&&e.blast(C,22,95),V(C,14,20),m>=g)return O(p),Mt(u.clone(),26,100,"sonic",!1,220),t.addRing(M(u.x,u.y+2,u.z),16775296,80,.4),!0})},K.resonance=()=>{let d=h().clone(),v=new G(new Ue(46,52,40).rotateX(-Math.PI/2),W(le,.8));v.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(v);let u=0,E=0;n.charge(2.2,1.1),H(g=>{if(u+=g,E-=g,v.rotation.y+=g*(2+u*6),v.scale.setScalar(1+u%.35*1.4),v.material.opacity=.9-u%.35*2,t.doShake(.2+u*.7),E<=0&&(E=.07,e.blast(d,20+u*8,25+u*14),t.dust(d.x+(Math.random()-.5)*60,4,d.z+(Math.random()-.5)*60,5,18),t.addRing(M(d.x,d.y+2,d.z),16775296,30+u*40,.3)),u>=2.3)return O(v),e.snap(d,75,.9),Mt(d.clone(),75,150,"sonic",!0,3200),t.addRing(M(d.x,2,d.z),16775296,260,.9),t.flash(.6,"#fffbd0"),t.doShake(4),n.boom(5,1),!0})},K.mach=()=>{let d=o.clone().normalize(),v=i.pos.clone(),u=new G(new Qt(14,60,14,1,!0).rotateX(-Math.PI/2),W([3,3,2.4],.5));r.add(u);let E=0,g=0,p=0;S(1.4),n.charge(.5,2),n.whoosh(1),H(m=>{E+=m,g-=m;let T=Math.min(1,E/.7);if(i.pos.copy(v).addScaledVector(d,560*T),i.vel.set(0,0,0),u.position.copy(i.pos).addScaledVector(d,-34),u.lookAt(i.pos.clone().add(d)),T*560>p&&(p+=40,t.addRing(i.pos.clone(),16775296,70,.4,!0)),g<=0&&(g=.02,e.blast(i.pos,28,100),t.explosion(i.pos.clone(),8,"sonic",{noRing:!0}),V(i.pos,26,100)),t.doShake(.8),T>=1)return O(u),Mt(i.pos.clone(),60,145,"sonic",!0,1800),t.addRing(i.pos.clone(),16777215,260,.8),t.flash(.5,"#fff"),t.doShake(3),n.boom(4,1),!0})},K.speakers=()=>{let d=j(),v=M(-d.z,0,d.x),u=i.pos.clone().addScaledVector(d,100),E=[];for(let m=-1;m<=1;m++)for(let T=0;T<3;T++){let C=new Wt;C.add(new G(new mt(32,32,16),X(2105376,16769040,.3)));let B=new G(new Be(11,20),W(le,.9));B.position.z=8.3,C.add(B),C.position.copy(u).addScaledVector(v,m*36),C.position.y=Math.max(0,u.y)+20+T*34-40,C.lookAt(C.position.clone().add(d)),C.userData.cn=B,r.add(C),E.push(C)}let g=0,p=0;n.charge(1.6,.8),n.rumble(3,1),H(m=>{if(g+=m,E.forEach((T,C)=>{let B=Math.min(1,g/.5);T.scale.setScalar(Math.max(.01,B)),T.userData.cn.scale.setScalar(1+Math.sin(g*40+C)*.18)}),g>1.3&&p<3&&g>1.3+p*.35&&(p++,E.forEach(T=>{t.addRing(T.position.clone(),16775296,60,.4);for(let C=40;C<700;C+=55){let B=T.position.clone().addScaledVector(d,C);e.blast(M(B.x,Math.max(10,B.y),B.z),24,105),C%165===0&&t.explosion(B.clone(),8,"sonic",{noRing:!0})}}),t.doShake(2.5),n.boom(4,1),V(u.clone().addScaledVector(d,300),220,1100)),g>3.2)return E.forEach(T=>O(T)),!0})},K.tuning=()=>{let d=h().clone(),v=new Wt,u=X(12632264,16773184,.5),E=[-1,1].map(P=>{let A=new G(new mt(6,130,6),u);return A.position.set(P*11,80,0),v.add(A),A});v.add(ot(new G(new ee(4,4,70,8),u),{position:M(0,10,0)}),ot(new G(new ne(11,3,6,14,Math.PI).rotateZ(Math.PI),u),{position:M(0,14,0)}));let g=xt(d.x,d.z);v.position.set(g.x,g.y+520,g.z),v.rotation.y=k(),r.add(v);let p=0,m=0,T=0,C=!1,B=0;n.whoosh(1),H(P=>{if(!C){B+=900*P,v.position.y-=B*P,v.position.y<=g.y+20&&(C=!0,v.position.y=g.y+20,p=0,Mt(M(g.x,g.y+4,g.z),50,135,"sonic",!0,1400),t.doShake(3),n.boom(4,1));return}if(p+=P,m-=P,E.forEach((A,q)=>{A.position.x=(q?1:-1)*(11+Math.sin(p*50)*2.4)}),it(M(g.x,g.y+90,g.z),1,8,.01),t.addRing(M(g.x,g.y+100,g.z),16775296,30+p%.3*90,.3,!0),m<=0&&p<3){m=.36,T++;let A=270;t.addRing(M(g.x,3,g.z),16775296,A,.7),e.shockBand(g,0,A,T%2?40:110,T%2?40:75),V(g,A,120),t.doShake(1.5),n.boom(2,.8)}if(p>3.3)return O(v),Mt(M(g.x,g.y+6,g.z),100,160,"sonic",!0,3600),e.shockBand(g,0,320,160,85),t.addRing(M(g.x,3,g.z),16777215,340,1),t.doShake(4.5),n.boom(6,1),!0})},K.bassdrop=()=>{let d=i.pos.clone();n.charge(2,.5);let v=(u,E)=>{t.addRing(M(d.x,2,d.z),16775296,E,.5),t.addRing(M(d.x,2,d.z),16777215,E*.7,.4,!0),e.shockBand(d,E*.15,E,40+u*40,45+u*20),Mt(M(d.x,d.y-3,d.z),24+u*14,80+u*20,"sonic",u===3,300+u*600),t.doShake(1+u),n.boom(2+u,1),t.flash(.15+u*.1,"#fffbd0")};[[.4,90],[.95,140],[1.5,200],[2.4,360]].forEach(([u,E],g)=>l(u,()=>v(g,E)))},K.drums=()=>{let d=h().clone(),v=[];for(let g=0;g<6;g++){let p=g/6*6.283,m=xt(d.x+Math.cos(p)*95,d.z+Math.sin(p)*95),T=new G(new ee(18,18,24,20),X(2103304,16769040,.4)),C=new G(new Be(17,20).rotateX(-Math.PI/2),W(le,.8));C.position.y=12.2,T.add(C),T.position.set(m.x,m.y-20,m.z),r.add(T),v.push({m:T,p:m,top:C})}let u=0,E=0;n.rumble(3,1),H(g=>{u+=g;let p=Math.min(1,u/.5);v.forEach((T,C)=>{T.m.position.y=T.p.y+12*p-20*(1-p),T.top.material.opacity=.5+Math.max(0,Math.sin(u*20))*.4});let m=Math.floor((u-.7)/.28);for(;E<=m&&E<14&&u>.7;){let T=v[E%6];E++,Mt(M(T.p.x,T.p.y+8,T.p.z),30,108,"sonic",!1,330),t.addRing(M(T.p.x,T.p.y+4,T.p.z),16775296,90,.4),e.shockBand(T.p,0,70,60,50),t.doShake(1),n.boom(1.5,1),T.m.scale.setScalar(1.2),l(.1,()=>T.m.scale.setScalar(1))}if(E>=14&&u>.7+14*.28+.2)return v.forEach(T=>O(T.m)),Mt(d.clone(),90,160,"sonic",!0,3400),e.shockBand(d,0,200,100,80),t.addRing(M(d.x,2,d.z),16777215,280,1),t.doShake(4),n.boom(5,1),!0})},K.glassbreak=()=>{let d=h().clone();n.charge(1,2.2),t.flash(.3,"#fffbd0");let v=0,u=()=>{t.addRing(M(d.x,70+v*40,d.z),16775296,280,.7,!0);for(let E=0;E<26;E++){let g=k(),p=Math.sqrt(Math.random())*260,m=60+Math.random()*160,T=M(d.x+Math.cos(g)*p,m,d.z+Math.sin(g)*p);l(Math.random()*.6,()=>{e.blast(T,42,70);for(let C=0;C<6;C++)t.add.emit(T.x,T.y,T.z,(Math.random()-.5)*90,(Math.random()-.5)*60,(Math.random()-.5)*90,1.4,2,.3,[3.6,3.8,4],[.8,.9,1],.9,.4,-70);Math.random()<.3&&t.explosion(T.clone(),9,"sonic",{noRing:!0})})}V(d,260,600),t.doShake(2),n.boom(3,1)};l(.5,()=>{u(),v++}),l(1.2,()=>{u(),v++}),l(1.9,()=>{u(),e.shockBand(d,0,260,160,60),Mt(d.clone(),70,130,"sonic",!0,2200)})},K.sonar=()=>{let d=i.pos.clone(),v=380,u=new G(new Ue(.97,1,64).rotateX(-Math.PI/2),W(le,.8));u.position.set(d.x,6,d.z),r.add(u);let E=e.buildings.filter(m=>m.alive>0&&Math.hypot(m.cx-d.x,m.cz-d.z)<v).sort(()=>Math.random()-.5).slice(0,46).map(m=>({b:m,d:Math.hypot(m.cx-d.x,m.cz-d.z),mk:null,done:!1}));E.sort((m,T)=>m.d-T.d);let g=0,p=0;n.charge(1.4,1.7),H(m=>{g+=m;let T=Math.min(v,g*300);u.scale.set(T,1,T),u.material.opacity=.8*(1-T/(v*1.1));for(let C of E)!C.mk&&C.d<=T&&(C.mk=new G(new Ue(10,13,24).rotateX(-Math.PI/2),W([3.8,1,.4],.9)),C.mk.position.set(C.b.cx,C.b.h+3,C.b.cz),r.add(C.mk),n.zap(.1));if(E.forEach(C=>{C.mk&&C.mk.scale.setScalar(1+Math.sin(g*20)*.2)}),T>=v&&p===0&&(p=1,g=0,u.visible=!1),p===1&&g>.7&&(p=2,g=0),p===2){let C=Math.floor(g/.05);if(E.forEach((B,P)=>{!B.done&&P<=C&&(B.done=!0,O(B.mk),Mt(M(B.b.cx,B.b.h*.5,B.b.cz),34,112,"sonic",!1,400),t.addBolt(M(B.b.cx,B.b.h+100,B.b.cz),M(B.b.cx,B.b.h,B.b.cz),le,.15,0,.1,1.6))}),C>=E.length)return O(u),t.doShake(3),!0}})},K.symphony=()=>{let d=h().clone();n.charge(5,.7),t.flash(.3,"#fffbd0");let v=new G(new Ue(298,304,64).rotateX(-Math.PI/2),W(le,.6));v.position.set(d.x,Math.max(0,d.y)+1.5,d.z),r.add(v),H(E=>(v.rotation.y+=E,v.material.opacity=.4+Math.sin(Date.now()*.01)*.2,!1));let u=v;l(6.6,()=>O(u)),l(.4,()=>{for(let E=0;E<14;E++){let g=E/14*6.283,p=xt(d.x+Math.cos(g)*240,d.z+Math.sin(g)*240);l(E*.06,()=>{t.addBolt(M(p.x,p.y+300,p.z),d.clone(),le,.3,0,.1,1.6),e.blast(M(p.x*.5+d.x*.5,14,p.z*.5+d.z*.5),34,100)})}n.zap(1)}),l(1.9,()=>{for(let E=0;E<12;E++){let g=E/12*6.283,p=xt(d.x+Math.cos(g)*110,d.z+Math.sin(g)*110);l(E*.05,()=>Mt(p,32,115,"sonic",!0,500))}t.doShake(2)}),l(3.4,()=>{for(let E=0;E<3;E++)l(E*.35,()=>{t.addRing(M(d.x,2,d.z),16775296,340,.6),e.shockBand(d,0,320,100+E*60,55+E*15),t.doShake(2.5),n.boom(4,1)})}),l(5.2,()=>{Mt(d.clone(),130,175,"sonic",!0,6e3),e.shockBand(d,0,340,300,95),t.addRing(M(d.x,2,d.z),16777215,440,1.3),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1)})},K}var V0=gn.clamp,Le=(s=0,t=0,e=0)=>new z(s,t,e),$d=(s,t=1)=>new Ut({color:new pt(s[0],s[1],s[2]),transparent:!0,opacity:t,blending:re,depthWrite:!1,side:se}),Lc=class{constructor(t,e,n){this.scene=t,this.ctx=e,this.maxHp=n.hp,this.hp=n.hp,this.R=n.R,this.alive=!0,this.dead=!1,this.orbs=[],this.pos=Le(),this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.yaw=0,this.dying=0,this.marks=[],this.hurt=0,this.group=new Wt,t.add(this.group),this.names=n.names,this.dist=n.dist,this.alt=n.alt}mouth(){return this.pos.clone()}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){if(this.dead)return null;let n=t.clone().sub(this.pos),i=n.dot(e),o=n.dot(n)-this.R*this.R,r=i*i-o;if(r<0)return null;let a=-i-Math.sqrt(r);return a>0?a:-i+Math.sqrt(r)>0?.01:null}damage(t){this.dead||this.state==="intro"||(this.hp=Math.max(0,this.hp-t),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1)))}mark(t,e,n=[3,.4,.2]){let i=new G(new Ue(e*.8,e,40).rotateX(-Math.PI/2),$d(n,.8));return i.position.set(t.x,Math.max(t.y,0)+1.2,t.z),this.scene.add(i),this.marks.push(i),i}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=Le(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=this.alt+200,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ffb080"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.player;this.time+=t,this.t+=t;let i=n.pos.x-this.pos.x,o=n.pos.z-this.pos.z,r=Math.hypot(i,o);if(this.state!=="dying"){let a=Math.atan2(i,o)-this.yaw;if(a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=a*Math.min(1,t*1.6),!(this.attack&&this.attack.lock)){let l=this.dist+(this.attack&&this.attack.dd||0),c=n.pos.x-i/(r||1)*l,h=n.pos.z-o/(r||1)*l,f=(this.state==="intro"?.9:.35)*.6*this.walk;this.pos.x+=(c-this.pos.x)*Math.min(1,t*f),this.pos.z+=(h-this.pos.z)*Math.min(1,t*f),this.pos.y+=(this.alt+this.bob()-this.pos.y)*Math.min(1,t*.6)}}if(this.hurt=Math.max(0,this.hurt-t),this.group.position.copy(this.pos),this.group.rotation.y=this.yaw,this.anim(t),this.state==="intro"){this.warn="",(this.t>5||r<900)&&(this.state="idle",this.t=0,this.cd=2.2);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let a=this.orbs.length-1;a>=0;a--)this.stepProjectile(a,t);for(let a of this.marks)a.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.attack={kind:t,phase:0,t:0,tick:0,n:0,lock:!1},this.warn=this.names[t],this.init(this.attack)}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.5:2.6,this.warn="",this.clearMarks()}stepProjectile(){}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(Le((Math.random()-.5)*this.R*1.5,(Math.random()-.5)*this.R,(Math.random()-.5)*this.R*1.5));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!0,!0)}if(this.group.position.add(Le((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5)),this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"fire",!0,!0),n.addRing(i,16744512,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#fff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",e.onDeath&&e.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m)}},zc=class extends Lc{constructor(t,e){super(t,e,{hp:26e3,R:95,dist:560,alt:260,names:["\u26A0 METEOR BARRAGE \u2014 \u0E2B\u0E19\u0E35\u0E27\u0E07\u0E41\u0E14\u0E07\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19!","\u26A0 INFERNO BREATH \u2014 \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E44\u0E1F!","\u26A0 DIVE BOMB \u2014 \u0E21\u0E31\u0E19\u0E08\u0E30\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48\u0E04\u0E38\u0E13!"]}),this.walk=1;let n=new Xt({color:3804680,roughness:.4,metalness:.6,emissive:4198400,emissiveIntensity:.5,flatShading:!0}),i=new Xt({color:14207136,roughness:.5});this.eyeMat=new Ut({color:new pt(4,2.4,.5)}),this.segs=[];for(let r=0;r<28;r++){let a=new G(new Ht(1,12,10),n);if(a.scale.setScalar(Math.max(8,34-r*.95)),this.group.add(a),this.segs.push(a),r>2&&r%3===0){let l=new G(new Qt(.5,1.4,5),i);l.position.y=.9,a.add(l)}}this.head=new Wt,this.group.add(this.head),this.head.add(new G(new mt(34,26,54),n));let o=new G(new mt(30,8,44),n);o.position.set(0,-14,4),this.head.add(o);for(let r of[-1,1]){let a=new G(new Qt(5,46,6),i);a.position.set(r*14,18,-14),a.rotation.set(-.7,0,-r*.35),this.head.add(a);let l=new G(new Ht(3.4,8,8),this.eyeMat);l.position.set(r*12,6,24),this.head.add(l)}this.fire=new Wn(16736288,0,800,1.4),this.head.add(this.fire),this.wings=[];for(let r of[-1,1]){let a=new G(new Ae(190,80).translate(r*95,0,0),new Xt({color:6296584,side:se,emissive:8396800,emissiveIntensity:.6,roughness:.8}));a.position.y=25,this.group.add(a),this.wings.push({w:a,s:r})}this.dive=null}bob(){return Math.sin(this.time*.7)*16}mouth(){return this.head.localToWorld(Le(0,-4,30))}anim(t){let e=this.time,n=this.dive;this.segs.forEach((o,r)=>{let a=e*.5-r*.26,l=(66-r*1.7)*(n?.3:1);o.position.set(Math.cos(a)*l,Math.sin(r*.5+e*1.3)*16-r*.6,Math.sin(a)*l-(n?r*14:0))});let i=this.segs[0].position;this.head.position.set(i.x,i.y+10,i.z+6),this.head.lookAt(this.group.localToWorld(Le(i.x+0,i.y+4,i.z+200))),this.wings.forEach(o=>{o.w.rotation.z=o.s*Math.sin(e*2.6)*.5}),this.eyeMat.color.setRGB(4+this.hurt*6,2.4,.5),this.fire.intensity=300+(this.attack?900:0),Math.random()<.6&&this.ctx.fx.add.emit(this.pos.x+(Math.random()-.5)*120,this.pos.y+(Math.random()-.5)*60,this.pos.z+(Math.random()-.5)*120,0,15,0,1.4,5,.4,[3,1.2,.3],[.5,.1,0],.7,.2,0)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(2,1),t.kind===0){t.pts=[];for(let i=0;i<9;i++){let o=Math.random()*6.28,r=i===0?0:30+Math.random()*190,a=Le(n.x+Math.cos(o)*r,0,n.z+Math.sin(o)*r);t.pts.push({p:a,m:this.mark(a,42),at:1.6+i*.28,done:!1})}}else if(t.kind===1){let i=Math.hypot(n.x-this.pos.x,n.z-this.pos.z)||1,o=-(n.z-this.pos.z)/i,r=(n.x-this.pos.x)/i;t.T0=Le(n.x-o*170,0,n.z-r*170),t.T1=Le(n.x+o*170,0,n.z+r*170),this.mark(t.T0,14),this.mark(t.T1,14)}else t.tg=n.clone(),t.tg.y=0,this.mark(t.tg,80),t.lock=!1,t.dd=120}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,o=n.player;if(e.t+=t,e.kind===0){i.doShake(.3);for(let r of e.pts)if(!r.done&&e.t>=r.at){r.done=!0,this.scene.remove(r.m);let a=Le(r.p.x+120,700,r.p.z),l=new G(new Ht(14,12,10),$d([4,1.4,.3],1));l.position.copy(a),this.scene.add(l),this.orbs.push({m:l,v:r.p.clone().sub(a).normalize().multiplyScalar(520),tg:r.p,kind:"met"})}e.t>1.6+9*.28+1.8&&this.finish()}else if(e.kind===1){let r=this.mouth();if(e.phase===0)e.lock=!0,i.doShake(.3+e.t*.2),i.flashLight(r,16740384,300*e.t,.12),e.t>1.8&&(e.phase=1,e.t=0,n.sfx.rumble(3.4,1),n.sfx.boom(4,1),this.clearMarks());else{let a=V0(e.t/3,0,1),l=e.T0.clone().lerp(e.T1,a*a*(3-2*a)),c=l.clone().sub(r).normalize(),h=n.city.raycast(r,c,2e3,3),f=h?h.point:l.clone(),x=r.distanceTo(f);for(let S=0;S<70;S++){let b=Math.random()*x,I=r.clone().addScaledVector(c,b);i.add.emit(I.x+(Math.random()-.5)*14,I.y+(Math.random()-.5)*14,I.z+(Math.random()-.5)*14,c.x*150,c.y*150,c.z*150,.5,7+b/x*12,14,[4,1.6,.3],[.6,.1,0],.8,.4,0)}e.tick-=t,i.doShake(1),e.tick<=0&&(e.tick=.08,n.city.blast(f,24,70),i.explosion(f,12,"fire",{noRing:!0}),i.addFire(Le(f.x,Math.max(0,f.y-3),f.z),12));let y=f.clone().sub(r),_=V0(o.pos.clone().sub(r).dot(y)/y.lengthSq(),0,1);r.clone().addScaledVector(y,_).distanceTo(o.pos)<26&&n.hurt(240*t),e.t>3&&this.finish()}}else if(e.phase===0)e.t>1.8&&(e.phase=1,e.t=0,e.lock=!0,this.dive=!0,e.from=this.pos.clone(),n.sfx.whoosh(1));else if(e.phase===1){let r=e.tg.clone().add(Le(0,40,0)).sub(this.pos),a=r.length();r.normalize(),this.pos.addScaledVector(r,Math.min(a,760*t)),i.addBolt(this.pos.clone(),this.pos.clone().addScaledVector(r,-160),[4,1.6,.3],.15,0,.3,4),i.doShake(1),(a<90||e.t>3)&&(e.phase=2,e.t=0,n.explode(e.tg.clone(),75,140,"fire",!0,!0),i.addRing(Le(e.tg.x,2,e.tg.z),16736288,320,1.1),i.flash(.6,"#ffb060"),i.doShake(3.5),n.sfx.boom(5,1),n.city.shockBand(e.tg,0,200,90,80),o.pos.distanceTo(e.tg)<110&&n.hurt(320),this.clearMarks())}else this.dive=null,this.pos.y+=(this.alt-this.pos.y)*Math.min(1,t*1.5),e.t>1.6&&this.finish()}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,o=n.m.position;o.addScaledVector(n.v,e),i.fx.add.emit(o.x,o.y,o.z,0,0,0,.6,18,2,[4,1.5,.3],[.6,.1,0],.8,.2,0),(o.y<=3||i.city.solidAt(o.x,o.y,o.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(o.clone(),40,105,"fire",!0,!0),i.fx.addRing(Le(o.x,2,o.z),16736288,110,.7),o.distanceTo(i.player.pos)<50&&i.hurt(200))}},Dc=class extends Lc{constructor(t,e){super(t,e,{hp:34e3,R:115,dist:520,alt:125,names:["\u26A0 GROUND POUND \u2014 \u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01!","\u26A0 BOULDER VOLLEY \u2014 \u0E2B\u0E25\u0E1A\u0E01\u0E49\u0E2D\u0E19\u0E2B\u0E34\u0E19!","\u26A0 SEISMIC FISSURE \u2014 \u0E02\u0E22\u0E31\u0E1A\u0E2B\u0E19\u0E35\u0E41\u0E19\u0E27\u0E41\u0E22\u0E01!"]}),this.walk=.5;let n=new Xt({color:4867392,roughness:.9,metalness:.1,flatShading:!0}),i=new Xt({color:2762274,roughness:.9,flatShading:!0});this.glowMat=new Ut({color:new pt(1.2,3.2,3.6)});let o=(a,l,c,h,f,x=this.body=this.body||new Wt)=>{let y=new G(a,l);return y.position.set(c,h,f),x.add(y),y};this.body=new Wt,this.group.add(this.body);let r=this.body;o(new mt(70,80,46),n,0,10,0,r),o(new mt(46,36,30),i,0,-42,0,r),this.head=new Wt,this.head.position.set(0,66,6),r.add(this.head),o(new mt(34,30,30),n,0,0,0,this.head);for(let a of[-1,1])o(new mt(8,6,4),this.glowMat,a*8,3,15.5,this.head),o(new Qt(5,26,5),i,a*20,24,-4,r===this.head?r:this.head).rotation.z=-a*.5;o(new mt(10,36,4),this.glowMat,0,14,23.5,r),this.arms=[-1,1].map(a=>{let l=new Wt;return l.position.set(a*46,40,0),r.add(l),o(new mt(22,70,22),n,0,-30,0,l),o(new mt(32,30,32),i,0,-76,0,l),l}),this.legs=[-1,1].map(a=>{let l=new Wt;return l.position.set(a*20,-40,0),this.group.add(l),o(new mt(26,70,28),n,0,-34,0,l),o(new mt(34,12,44),i,0,-74,6,l),l}),this.group.scale.setScalar(1.15),this.step=0,this.stepT=0}bob(){return Math.abs(Math.sin(this.time*2))*4}mouth(){return this.head.localToWorld(Le(0,0,18))}anim(t){let e=Math.sin(this.time*2);this.legs[0].rotation.x=e*.35,this.legs[1].rotation.x=-e*.35,this.body.rotation.z=e*.03;let n=this.attack,i=n&&n.kind===0&&n.phase===0?Math.min(1,n.t/1.2):0,o=n&&n.kind===0&&n.phase===1?1-Math.min(1,n.t/.2):0;if(this.arms.forEach((r,a)=>{r.rotation.x=n&&n.kind===0?-2.7*(n.phase===0?i:o):n&&n.kind===1&&n.phase===0?-2.2:(a?e:-e)*.4}),this.stepT-=t,this.state!=="dying"&&this.stepT<=0&&!(this.attack&&this.attack.lock)){this.stepT=.95;let r=Le(this.pos.x,2,this.pos.z),a=this.ctx;a.explode(r,34,100,"fire",!1,!0),a.city.shockBand(r,0,80,40,40),a.fx.doShake(.8),a.sfx.boom(2,.9)}this.glowMat.color.setRGB(1.2+this.hurt*6,3.2,3.6)}init(t){let e=this.ctx,n=e.player.pos;if(e.sfx.charge(1.8,.7),t.kind===0)t.lock=!0,this.mark(Le(this.pos.x,0,this.pos.z),120,[3,2,.4]);else if(t.kind===1)t.lock=!0;else{let i=Le(n.x-this.pos.x,0,n.z-this.pos.z).normalize();t.dir=i,t.o=Le(this.pos.x,0,this.pos.z).addScaledVector(i,110),t.len=0;let o=t.o.clone().addScaledVector(i,700);this.mark(o,30,[3,1.5,.3])}}runAttack(t){let e=this.attack,n=this.ctx,i=n.fx,o=n.player;if(e.t+=t,e.kind===0)if(e.phase===0){if(i.doShake(.3+e.t*.4),e.t>1.4){e.phase=1,e.t=0,this.clearMarks();let r=Le(this.pos.x,0,this.pos.z);n.explode(r.clone(),60,140,"fire",!0,!0),i.flash(.5,"#ffd0a0"),i.doShake(3.5),n.sfx.boom(6,1),e.ring=new G(new ne(1,.03,8,64).rotateX(Math.PI/2),$d([3.4,2.6,1],.8)),e.ring.position.set(r.x,6,r.z),this.scene.add(e.ring),e.prev=0,e.c=r}}else{let r=e.t*340,a=e.c;e.ring.scale.set(r,r*.06,r),e.ring.material.opacity=Math.max(0,.8-r/520),n.city.shockBand(a,e.prev,r+14,120,85),i.addRing(Le(a.x,2,a.z),16760960,r,.15),i.doShake(1.2);let l=Math.hypot(o.pos.x-a.x,o.pos.z-a.z);Math.abs(l-r)<28&&o.pos.y<36&&!e.hit&&(e.hit=!0,n.hurt(280)),e.prev=r-10,r>520&&(this.scene.remove(e.ring),this.finish())}else if(e.kind===1){if(e.phase===0&&e.t>1.2&&(e.phase=1,e.t=0),e.phase===1){if(e.tick-=t,e.tick<=0&&e.n<7){e.tick=.4,e.n++,n.sfx.whoosh(.7);let r=this.mouth().add(Le(0,40,0)),a=o.pos.clone().addScaledVector(o.vel,1.6);a.x+=(Math.random()-.5)*70,a.z+=(Math.random()-.5)*70,e.n%3===0&&a.copy(o.pos),a.y=Math.max(0,a.y-3);let l=2.4,c=a.clone().sub(r).multiplyScalar(1/l);c.y=(a.y-r.y)/l+.5*90*l;let h=new G(new mn(15,0),new Xt({color:5920074,emissive:16734736,emissiveIntensity:.6,flatShading:!0}));h.position.copy(r),this.scene.add(h),this.orbs.push({m:h,v:c,kind:"rock"}),i.burst(r,16,60,"fire",2)}e.n>=7&&e.t>4.4&&this.finish()}}else{e.len+=330*t;let r=e.o.clone().addScaledVector(e.dir,e.len),a=n.city.raycast(Le(r.x,400,r.z),Le(0,-1,0),800,3);i.doShake(1),n.city.blast(Le(r.x,8,r.z),30,110),n.explode(Le(r.x,4,r.z),22,85,"fire",!1,!0),i.dust(r.x,3,r.z,8,30),i.addBolt(Le(r.x,60,r.z),Le(r.x,0,r.z),[3.4,2,.5],.1,0,.3,2),Math.hypot(o.pos.x-r.x,o.pos.z-r.z)<32&&o.pos.y<50&&!e.hit&&(e.hit=!0,n.hurt(250)),e.len>700&&this.finish()}}stepProjectile(t,e){let n=this.orbs[t],i=this.ctx,o=n.m.position;n.v.y-=90*e,o.addScaledVector(n.v,e),n.m.rotation.x+=e*3,n.m.rotation.z+=e*2,i.fx.add.emit(o.x,o.y,o.z,0,0,0,.5,10,1,[3.4,1.4,.3],[.5,.1,0],.7,.3,0),(o.y<=5||i.city.solidAt(o.x,o.y,o.z)!==null)&&(this.scene.remove(n.m),this.orbs.splice(t,1),i.explode(o.clone(),34,110,"fire",!0,!0),i.fx.doShake(1.4),o.distanceTo(i.player.pos)<46&&i.hurt(190))}};var We=null,Uo=null,Kd=null;function W0(){if(We){We.state==="suspended"&&We.resume();return}let s=window.AudioContext||window.webkitAudioContext;if(!s)return;We=new s,Uo=We.createGain(),Uo.gain.value=.55;let t=We.createDynamicsCompressor();Uo.connect(t),t.connect(We.destination),Kd=We.createBuffer(1,We.sampleRate*2,We.sampleRate);let e=Kd.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Bs(s,t,e,n,i="lowpass",o=1){if(!We)return;let r=Math.max(2e-4,n||0),a=We.createBufferSource();a.buffer=Kd,a.loop=!0;let l=We.createBiquadFilter();l.type=i,l.Q.value=o;let c=We.createGain(),h=We.currentTime;l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+s),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(r,h+.015),c.gain.exponentialRampToValueAtTime(1e-4,h+s),a.connect(l),l.connect(c),c.connect(Uo),a.start(h,Math.random()),a.stop(h+s+.05)}function Nc(s,t,e,n,i){if(!We)return;let o=Math.max(2e-4,i||0),r=We.createOscillator();r.type=s;let a=We.createGain(),l=We.currentTime;r.frequency.setValueAtTime(t,l),r.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(o,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),r.connect(a),a.connect(Uo),r.start(l),r.stop(l+n+.05)}var St={boom(s=1,t=1){Bs(.5+s*.5,700+s*200,40,.9*t),Nc("sine",90,25,.5+s*.4,.9*t)},small(s=.5){Bs(.25,1500,200,.5*s)},crash(s=.5){Bs(.5,2500,300,.3*s,"bandpass",.7)},zap(s=.6){Bs(.35,6e3,800,.6*s,"highpass",2),Nc("sawtooth",1800,200,.25,.15*s)},whoosh(s=.5){Bs(.9,300,3e3,.5*s,"bandpass",1.5)},charge(s=2,t=.7){Nc("sawtooth",50,400,s,.25*t),Bs(s,200,4e3,.4*t,"bandpass",2)},rumble(s=2,t=.8){Bs(s,200,30,t,"lowpass")},select(){Nc("triangle",500,900,.12,.25)}},Qr=null;function X0(s){if(We){if(s&&!Qr){let t=We.createOscillator(),e=We.createOscillator(),n=We.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,We.currentTime+.1),t.connect(n),e.connect(n),n.connect(Uo),t.start(),e.start(),Qr={o:t,o2:e,g:n}}else if(!s&&Qr){let t=Qr;Qr=null;let e=We.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var Fo=1500,de=s=>document.getElementById(s),rn=new pc({antialias:!1,powerPreference:"high-performance"}),fh=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;fh&&document.body.classList.add("touch");var ph=[{name:"\u0E15\u0E48\u0E33",pr:.7,bloom:0,keep:.35,F:1,lite:!0,fog:2600},{name:"\u0E01\u0E25\u0E32\u0E07",pr:1,bloom:.6,keep:.65,F:1,lite:!1,fog:3400},{name:"\u0E2A\u0E39\u0E07",pr:Math.min(window.devicePixelRatio,1.5),bloom:1,keep:1,F:2,lite:!1,fog:4200}],ps=+localStorage.getItem("hk_q");(!(ps>=0&&ps<=2)||localStorage.getItem("hk_q")===null)&&(ps=fh?0:2);var mh=ph[ps];rn.setPixelRatio(mh.pr);rn.setSize(innerWidth,innerHeight);rn.toneMapping=Ps;rn.toneMappingExposure=.95;de("game").appendChild(rn.domElement);var At=new Ts,Iy=new z(.5,.2,-.85).normalize();At.fog=new hr(15311475,300,4200);var sn=new Tn(66,innerWidth/innerHeight,1,9e3),Ly=new Ao(rn);At.environment=Ly.fromScene(new vc,.04).texture;At.environmentIntensity=.35;var uu=F0(At),ia=new br(16756848,2.8);ia.position.copy(Iy).multiplyScalar(600);At.add(ia);var Fc=new Er(9085144,4206636,1);At.add(Fc);var bt=new Tc(At,void 0,{lite:mh.lite,F:mh.F}),Y=new Cc(At,sn,rn),gh=[new xn(At,"king"),new xn(At,"mage"),new xn(At,"storm"),new xn(At,"witch"),new xn(At,"titan"),new xn(At,"tech"),new xn(At,"void"),new xn(At,"fire"),new xn(At,"nature"),new xn(At,"trick"),new xn(At,"ice"),new xn(At,"neon"),new xn(At,"aqua"),new xn(At,"mag"),new xn(At,"sonic")];gh.forEach((s,t)=>{s.root.visible=t===0});var Te=gh[0],Hn=0,K0=0,ks=new yc(rn);ks.addPass(new _c(At,sn));var xh=new Lo(new Rt(innerWidth/2,innerHeight/2),.85,.65,.94),zy=new Ec;ks.addPass(xh);ks.addPass(zy);addEventListener("resize",()=>{rn.setSize(innerWidth,innerHeight),ks.setSize(innerWidth,innerHeight),sn.aspect=innerWidth/innerHeight,sn.updateProjectionMatrix(),Y.resize(rn)});var gt={pos:new z(0,110,60),vel:new z,yaw:0,pitch:-.18,dist:8},Qe={},gs=!1,Ce=!1,Os=!1,Us=1,rb=new z,Cn=new z,Bc=new z,me=new z,fu=!1,Z=null,ea=[],un=(s,t)=>ea.push({t:s,fn:t}),Fn=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]},{name:"PYRRAX",powers:[]},{name:"VERDALUNE",powers:[]},{name:"SYLTHAR",powers:[]},{name:"GLACYRA",powers:[]},{name:"NEONYX",powers:[]},{name:"AQUARION",powers:[]},{name:"MAGNAR",powers:[]},{name:"RESONA",powers:[]}],ei=Fn[0].powers,qn=0,Go=new Array(10).fill(0),q0=de("powers");function mu(){q0.innerHTML="",ei.forEach((s,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${s.icon}</span><small>${s.name}</small>`,e.onclick=()=>qi(t),q0.appendChild(e)})}function qi(s){qn=s,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===s)),de("ptip").textContent=ei[s].th,St.select()}function Eh(s){Hn=s,gh.forEach((t,e)=>{t.root.visible=e===s}),Te=gh[s],ei=Fn[s].powers,Go.fill(0),on.on=!1,gs=!1,mu(),qi(0),de("heroName").textContent=Fn[s].name,pi=0}mu();qi(0);de("dumBtn").onmousedown=s=>s.stopPropagation();de("dumBtn").onclick=s=>{s.stopPropagation(),Ce&&Sh(6),de("dumBtn").blur()};document.querySelectorAll(".hc").forEach(s=>{s.onclick=()=>{K0=+s.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===s))}});var Dy=Y.makeGlow(bt.lamps,[2.4,1.6,.8],3.2,.8),Ny=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],gu=0,Xi={setWin(){},blast(){},band(){},disc(){},update(){}},Y0=0,jr=1;function vh(s){gu=s;let t=Ny[s],e=new z(...t.sun).normalize();ia.position.copy(e).multiplyScalar(600),ia.color.setHex(t.sunCol),ia.intensity=t.sunI,Fc.color.setHex(t.hs),Fc.groundColor.setHex(t.hg),Fc.intensity=t.hI,At.fog.color.setHex(t.fog),rn.toneMappingExposure=t.exp,bt.sideMat.emissiveIntensity=t.win,Xi.setWin(t.win),At.environmentIntensity=t.env,xh.strength=t.bloom*.8*ph[ps].bloom,xh.enabled=ph[ps].bloom>0,Dy.visible=t.lamps,uu.set({...t.sky,sun:e});let n=de("timeName");n&&(n.textContent=t.name)}vh(0);var Yn=1e3,Vo=1e3,pu=!1,Mn=!1,pi=0,Zi=0;function Q0(s){if(!(pu||Zi>0)){if(pi>0){Y.burst(gt.pos,6,40,"gold",1.5);return}Yn-=s,de("vign").style.opacity=Math.min(.85,.35+s/300),Yn<=0&&(Yn=0,pu=!0,de("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",de("endT").style.color="#ff6a6a",de("end").style.display="flex")}}var By={fx:Y,city:bt,sfx:St,player:gt,hurt:Q0,explode:(...s)=>Je(...s),push:s=>{pi>0&&s.multiplyScalar(.25),gt.pos.add(s),gt.pos.y=Math.max(3,gt.pos.y)},onDeath:()=>{sa("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},ms=[];function sa(s){let t=de("toast");t.textContent=s,t.style.opacity=1,clearTimeout(sa.h),sa.h=setTimeout(()=>{t.style.opacity=0},2500)}function j0(){let s=null,t=1e12;for(let e of ms){if(!e.alive)continue;let n=e.pos.distanceTo(gt.pos)+(e.dead?5e3:0);n<t&&(t=n,s=e)}Z=s}function Fs(s){if(!Ce||ms.filter(i=>i.alive).length>=12)return;let t=[[Ic,"ORBIVORE"],[zc,"EMBERWYRM"],[Dc,"STONEWARDEN"]],e=t[s|0],n=new e[0](At,{...By,onDeath:()=>sa(e[1]+" \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")});sa("\u0E1A\u0E2D\u0E2A\u0E1B\u0E23\u0E32\u0E01\u0E0F: "+e[1]),n.start(gt.pos,Math.random()*6.28),ms.push(n),j0(),de("bossbar").style.display="block",St.boom(6,1)}de("endB").onclick=()=>location.reload();var tp=0;bt.dustCb=(s,t,e,n)=>{tp-- >0&&(Y.dust(s,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&St.crash(Math.max(0,.4-sn.position.distanceTo(new z(s,t,e))/500)))};function Ci(s){return Math.max(.05,1-sn.position.distanceTo(s)/700)}var Mh=0,Qd=!1;function Je(s,t,e,n="fire",i=!1,o=!1){if(Mh>0&&!Qd&&t>=9){let a=s.clone(),l=t*1.35,c=Math.min(190,e*1.2);un(1.1,()=>{Qd=!0,Y.addRing(new z(a.x,a.y+2,a.z),6356880,l*2.2,.5),Je(a,l,c,"green",i,o),Qd=!1})}let r=bt.blast(s,t,e);if(!o)for(let a of ms)a.alive&&!a.dead&&s.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,s),Y.burst(s,14,50,"fire",3));return Y.explosion(s,t,n),St.boom(t/18,Ci(s)),r>3&&t>=7&&Math.random()<(i?1:.35)&&Y.addFire(new z(s.x,Math.max(0,s.y-3),s.z),12+Math.random()*8),r}var Hy=new z(0,1,0),on={on:!1,core:null,glow:null,tick:0,hit:new z};{let s=new Ut({color:new pt(4,4,4.5),transparent:!0,blending:re,depthWrite:!1}),t=new Ut({color:new pt(1.6,.4,2.8),transparent:!0,opacity:.55,blending:re,depthWrite:!1}),e=new ee(1,1,1,12,1,!0);on.core=new G(e,s),on.glow=new G(e,t),on.core.visible=on.glow.visible=!1,on.core.frustumCulled=on.glow.frustumCulled=!1,At.add(on.core,on.glow)}function Uy(s){let t=on.on&&Ce;if(on.core.visible=on.glow.visible=t,X0(t),!t)return;let e=Te.handPos(2),n=me.clone().sub(e).normalize(),i=bt.raycast(e,n,1400,2.8),o=Z&&Z.alive?Z.rayHit(e,n):null;o!==null&&(!i||o<i.dist)&&(i={point:e.clone().addScaledVector(n,o),dist:o,ground:!1,boss:!0});let r=i?i.point:e.clone().addScaledVector(n,900);on.hit.copy(r);let a=e.distanceTo(r),l=e.clone().add(r).multiplyScalar(.5),c=new ln().setFromUnitVectors(Hy,n),h=1+Math.sin(performance.now()*.06)*.15;for(let[f,x]of[[on.core,.55*h],[on.glow,1.7*h]])f.position.copy(l),f.quaternion.copy(c),f.scale.set(x,a,x);for(let f=0;f<40;f++){let x=Math.random()*a,y=e.clone().addScaledVector(n,x),_=Math.random()*6.28,w=1.2+Math.random()*1.4;Y.add.emit(y.x+Math.cos(_)*w,y.y+Math.sin(_)*w,y.z+Math.cos(_*2)*w,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(i){on.tick-=s,Y.burst(r,8,40,"violet",1.4);for(let f=0;f<3;f++)Y.add.emit(r.x,r.y,r.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(Y.flashLight(r,11559167,90,.15),on.tick<=0){on.tick=.1,i.boss&&Z.damage(65,r);let f=bt.blast(r,8.5,34);Y.explosion(r,5.5,"violet",{noRing:!0}),Y.doShake(.35),f>4&&Math.random()<.15&&Y.addFire(new z(r.x,Math.max(0,r.y-3),r.z),12),i.ground&&Y.addDecal(r.x,r.z,5)}}}var kc=[],Oc=[],Gc=[],Vc=[],Wc=[],Fy=new mn(1,1),ky=new Ut({color:new pt(3.4,1.4,.4)});function Oy(){Oc.push({c:me.clone(),t:0,dur:3.4,acc:0,boss:Mn}),Y.addRing(new z(me.x,.6,me.z),16733474,70,3.4),St.whoosh(.7)}function Gy(s,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,i=t&&Z&&Z.alive?Z.pos.clone().add(new z((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new z(s.x+Math.cos(e)*n,0,s.z+Math.sin(e)*n),o=new z(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),r=i.clone().addScaledVector(o,-380),a=new G(Fy,ky),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(r),At.add(a),kc.push({m:a,v:o.multiplyScalar(170+Math.random()*40),s:l})}function Vy(s){for(let t=Oc.length-1;t>=0;t--){let e=Oc[t];for(e.t+=s,e.acc+=s;e.acc>.17&&e.t<e.dur;)e.acc-=.17,Gy(e.c,e.boss);e.t>e.dur&&Oc.splice(t,1)}for(let t=kc.length-1;t>=0;t--){let e=kc[t],n=2,i=!1;for(let r=0;r<n&&!i;r++){e.m.position.addScaledVector(e.v,s/n);let a=e.m.position;(a.y<=1||bt.solidAt(a.x,a.y,a.z)!==null||Z&&Z.alive&&!Z.dead&&Z.contains(a))&&(i=!0)}let o=e.m.position;for(let r=0;r<6;r++)Y.add.emit(o.x+(Math.random()-.5)*2,o.y+(Math.random()-.5)*2,o.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,ui.fire.core,ui.fire.end,.9,0,0);Math.random()<.5&&Y.smoke.emit(o.x,o.y,o.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),i&&(At.remove(e.m),kc.splice(t,1),Je(o.clone(),15+Math.random()*5,62,"fire",!0),Y.flash(.2,"#ffb070"))}}function Wy(){let s=new z(gt.pos.x,0,gt.pos.z);Gc.push({c:s,t:0,dur:2,R:0,maxR:240}),Y.addRing(new z(s.x,1,s.z),7855615,240,2),Y.addRing(new z(s.x,1,s.z),16777215,190,1.7),Y.addRing(new z(gt.pos.x,gt.pos.y,gt.pos.z),7855615,40,.7,!0),Y.explosion(new z(s.x,2,s.z),10,"cyan"),Y.doShake(1.6),Y.flash(.5,"#bff"),St.boom(2.5,1),St.rumble(2.2,.9)}function Xy(s){for(let t=Gc.length-1;t>=0;t--){let e=Gc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),Z&&Z.alive&&!e.hitBoss&&Math.abs(Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)-e.R)<Z.R&&(e.hitBoss=!0,Z.damage(4e3,Z.pos),Y.explosion(Z.pos.clone().setY(Z.pos.y-60),30,"cyan"));let i=bt.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let o=0;o<90;o++){let r=Math.random()*6.28,a=e.c.x+Math.cos(r)*e.R,l=e.c.z+Math.sin(r)*e.R;Y.add.emit(a,.6,l,Math.cos(r)*20,5+Math.random()*14,Math.sin(r)*20,.5,3.5,.4,ui.cyan.core,ui.cyan.end,.7,2,0),o%6===0&&Y.smoke.emit(a,1,l,Math.cos(r)*8,4+Math.random()*6,Math.sin(r)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}Y.doShake(.8*(1-e.t/e.dur)+.2),i>0&&Math.random()<.3&&Y.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Gc.splice(t,1)}}function qy(){let s=Te.handPos(2),t=me.clone(),e=bt.randomTarget(t,25);e&&fu&&!Mn&&(t=e);let n=15,i=s.clone();St.zap(.9);for(let o=0;o<n;o++){let r=o*.07;Y.addBolt(i,t,[1.6,2.4,4.2],.32,r,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,Y.addBolt(a,t,[2,2.6,4.2],.35,r,.05,1.5);for(let h=0;h<2;h++)Y.addBolt(t,t.clone().add(new z((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,r,.15);let l=t.clone();un(r,()=>{Z&&Z.alive&&Z.contains(l,14)&&Z.damage(1100,l),bt.blast(l,10,40),Y.explosion(l,8,"bolt"),St.zap(.35*Ci(l)),St.boom(.6,.5*Ci(l)),Y.flashLight(l,8961023,140,.25),Math.random()<.3&&Y.addFire(new z(l.x,Math.max(0,l.y-3),l.z),9)}),i=t.clone();let c=bt.randomTarget(t,75);if(Mn&&Z&&Z.alive&&o%5===4){let h=new z(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();c=Z.pos.clone().addScaledVector(h,Z.R*.95)}if(!c)break;t=c}Y.doShake(.6)}function Yy(){let s=me.clone();s.y=Math.max(s.y+10,24);let t=new G(new Ht(1,24,16),new Ut({color:0})),e=new Ut({color:new pt(3.2,1,3.8),transparent:!0,blending:re,depthWrite:!1,side:se}),n=new G(new ne(1.5,.12,8,64),e),i=new G(new ne(2.1,.22,8,64),new Ut({color:new pt(2.4,.5,1.2),transparent:!0,opacity:.6,blending:re,depthWrite:!1})),o=new Wt;o.add(t,n,i),o.position.copy(s),o.rotation.x=.35,At.add(o),Vc.push({pos:s,t:0,dur:7.5,g:o,sphere:t,ring:n,ring2:i,R:95}),St.charge(1.5,.7),St.rumble(6,.6)}function Zy(s){for(let t=Vc.length-1;t>=0;t--){let e=Vc[t];e.t+=s;let n=e.t/e.dur,i=Math.min(1,e.t/1.2),o=7*i*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(o),e.ring.scale.setScalar(o*1.2),e.ring2.scale.setScalar(o*1.25),e.ring.rotation.z+=s*3,e.ring2.rotation.z-=s*1.6;let r=e.R*Math.min(1,.35+e.t/3),a=bt.pull(e.pos,r,s,1,o*.9,(l,c,h)=>{Math.random()<.3&&Y.add.emit(l,c,h,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});Z&&Z.alive&&e.pos.distanceTo(Z.pos)<Z.R+90&&Z.damage(520*s,e.pos);for(let l=0;l<70;l++){let c=Math.random()*6.28,h=8+Math.random()*r*.75,f=e.pos.x+Math.cos(c)*h,x=e.pos.z+Math.sin(c)*h,y=e.pos.y+(Math.random()-.5)*h*.25,_=25+3e3/(h+15);Y.add.emit(f,y,x,-Math.sin(c)*_-Math.cos(c)*8,-2+(e.pos.y-y)*.3,Math.cos(c)*_-Math.sin(c)*8,.5+h*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}Y.flashLight(e.pos,9453823,120,.1),Y.doShake(.25+.5*i),e.t>=e.dur&&(At.remove(e.g),Vc.splice(t,1),Je(e.pos.clone(),36,80,"violet",!0),Y.addRing(e.pos.clone(),12615935,140,1.2),Y.addRing(e.pos.clone(),16777215,90,.8),Y.addRing(new z(e.pos.x,1,e.pos.z),12615935,110,1.2),Y.flash(.8,"#e0c0ff"),Y.doShake(3),St.boom(4,1))}}var jd=null;function ep(s="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let i=(a,l,c)=>{n.beginPath();for(let h=0;h<=l;h++){let f=h*c/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(f)*a,Math.sin(f)*a)}n.stroke()};i(330,7,3),i(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let o="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(o[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let r=new Si(e);return r.colorSpace=en,r}function Jy(){jd=jd||ep();let s=70,t=new z(me.x,0,me.z),e=()=>new Ut({map:jd,transparent:!0,blending:re,depthWrite:!1,side:se,color:new pt(3,3,3),opacity:0}),n=new Ae(1,1).rotateX(-Math.PI/2),i=new G(n,e()),o=new G(n,e());i.position.set(t.x,.4,t.z),o.position.set(t.x,.7,t.z),o.scale.setScalar(.1),At.add(i,o);let r=[],a=new ee(1.1,1.1,1,8,1,!0),l=new Ut({color:new pt(3,.8,.4),transparent:!0,opacity:.6,blending:re,depthWrite:!1,side:se});for(let c=0;c<12;c++){let h=new G(a,l),f=c/12*6.283;h.position.set(t.x+Math.cos(f)*s*.88,0,t.z+Math.sin(f)*s*.88),h.userData.ang=f,At.add(h),r.push(h)}Wc.push({c:t,t:0,charge:2.6,R:s,a:i,b:o,pillars:r,done:!1,col:null}),St.charge(2.6,1),Y.doShake(.5)}function $y(s){for(let t=Wc.length-1;t>=0;t--){let e=Wc[t];if(e.t+=s,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let i=30*(1-n*.7);e.col.scale.set(Math.max(1,i),500,Math.max(1,i))}n>=1&&(At.remove(e.a,e.b),e.col&&At.remove(e.col),Wc.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),i=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*i+.1),e.b.scale.setScalar(e.R*1.5*i+.1),e.a.rotation.y+=s*.5,e.b.rotation.y-=s*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(o=>{let r=30+170*n*n;o.scale.set(1,r,1),o.position.y=r/2,o.scale.x=o.scale.z=1+n*2});for(let o=0;o<50;o++){let r=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;Y.add.emit(e.c.x+Math.cos(r)*a,1,e.c.z+Math.sin(r)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(Y.doShake(.15+n*.7),Y.flashLight(new z(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let o=new z(e.c.x,6,e.c.z);Z&&Z.alive&&Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)<170&&Z.damage(5500,Z.pos),Je(o,64,100,"crimson",!0),Y.addRing(new z(e.c.x,1,e.c.z),16736320,200,1.4),Y.addRing(new z(e.c.x,1,e.c.z),16765072,130,1),Y.addRing(new z(e.c.x,40,e.c.z),16736320,150,1.1),Y.flash(1,"#ffd0a0"),Y.doShake(3.5),St.boom(5,1),St.rumble(3,1);let r=new G(new ee(1,1,1,20,1,!0),new Ut({color:new pt(4,1.6,.8),transparent:!0,opacity:.9,blending:re,depthWrite:!1,side:se}));r.position.set(e.c.x,250,e.c.z),r.scale.set(30,500,30),At.add(r),e.col=r;for(let a=0;a<9;a++){let l=Math.random()*6.283,c=Math.random()*e.R*1.2,h=new z(e.c.x+Math.cos(l)*c,4+Math.random()*20,e.c.z+Math.sin(l)*c);un(.1+a*.13,()=>{Je(h,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>At.remove(a))}}}}var Z0={};function Xo(s){return Z0[s]||(Z0[s]=ep(s))}var np=!1,tu=0,ta=null;function Ky(s){ta||(ta=new G(new Ae(14,14),new Ut({map:Xo("#ffc850"),transparent:!0,blending:re,depthWrite:!1,side:se,color:new pt(3.4,2.6,1.1)})),ta.visible=!1,At.add(ta));let t=ta;if(t.visible=np&&Ce&&Hn===1,!t.visible)return;let e=me.clone().sub(gt.pos).normalize(),n=gt.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),Y.flashLight(n,16760912,60,.1),tu-=s,tu>0)return;tu=.11;let i=Math.random()*6.28,o=Math.random()*4.5,r=new z().crossVectors(e,new z(0,1,0)).normalize(),a=new z().crossVectors(r,e),l=n.clone().addScaledVector(r,Math.cos(i)*o).addScaledVector(a,Math.sin(i)*o),c=me.clone().sub(l).normalize();Wo.push({kind:"orb",p:l,v:c.multiplyScalar(560),t:0,life:2.2}),St.small(.2),Y.burst(l,4,30,"gold",.8)}var Xc=[];function Qy(){let s=me.clone(),t=new z(s.x,Math.max(s.y+190,230),s.z),e=Xo("#ffc850"),n=new G(new Ae(1,1).rotateX(-Math.PI/2),new Ut({map:e,transparent:!0,blending:re,depthWrite:!1,side:se,color:new pt(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),At.add(n);let i=new G(new ee(1,1,1,24,1,!0),new Ut({color:new pt(4,3,1.2),transparent:!0,opacity:.8,blending:re,depthWrite:!1,side:se})),o=t.y-s.y;i.position.set(s.x,s.y+o/2,s.z),i.scale.set(.1,o,.1),i.visible=!1,At.add(i);let r=Te.handPos(2);Y.addRing(r,16762960,14,.6,!0),Xc.push({tgt:s,top:t,ring:n,col:i,t:0,tick:0,len:o}),St.charge(.9,.8)}function jy(s){for(let t=Xc.length-1;t>=0;t--){let e=Xc[t];e.t+=s;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=s*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,Y.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let i=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(i,e.len,i),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=s,Y.doShake(.8),Y.flashLight(e.tgt,16760912,300,.1);for(let o=0;o<20;o++){let r=Math.random()*6.28,a=Math.random()*22;Y.add.emit(e.tgt.x+Math.cos(r)*a,e.tgt.y+1,e.tgt.z+Math.sin(r)*a,Math.cos(r)*25,15+Math.random()*30,Math.sin(r)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,bt.blast(e.tgt,27,62),Y.explosion(e.tgt,11,"gold"),Math.random()<.3&&Y.addFire(new z(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),Z&&Z.alive&&Z.contains(e.tgt,28)&&Z.damage(1500*s,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(At.remove(e.ring,e.col),Xc.splice(t,1))}}var qc=[];function t_(){let s=me.clone(),t=120,e=new Ae(10,26),n=new Ut({color:new pt(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:re,depthWrite:!1,side:se}),i=[];for(let a=0;a<28;a++){let l=new G(e,n);l.visible=!1,At.add(l),i.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let o=Xo("#9ae8ff"),r=new G(new Ae(1,1).rotateX(-Math.PI/2),new Ut({map:o,transparent:!0,blending:re,depthWrite:!1,color:new pt(2.4,3,3.4),opacity:0,side:se}));r.position.set(s.x,Math.max(.6,.5),s.z),r.scale.setScalar(1),At.add(r),Y.addRing(new z(s.x,1,s.z),10152191,t*1.6,1),Y.addRing(new z(s.x,1,s.z),16765040,t*1.1,.8),qc.push({c:s,R:t,t:0,lifted:!1,slammed:!1,shards:i,disc:r}),St.charge(1.2,.9)}function e_(s){for(let t=qc.length-1;t>=0;t--){let e=qc[t];e.t+=s;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=s*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,bt.fold(e.c,e.R*.95),Y.doShake(1.4),St.boom(2,.8),Y.flash(.3,"#bff"),e.shards.forEach(i=>{i.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(i=>{i.a+=s*i.s*2.2,i.y+=s*14;let o=i.r*(1-Math.max(0,e.t-1.5)*.9);i.m.position.set(e.c.x+Math.cos(i.a)*o,20+i.y,e.c.z+Math.sin(i.a)*o),i.m.rotation.set(.3,-i.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let i=0;i<40;i++){let o=Math.random()*6.28,r=Math.random()*e.R;Y.add.emit(e.c.x+Math.cos(o)*r,10+Math.random()*80,e.c.z+Math.sin(o)*r,-Math.sin(o)*25,10,Math.cos(o)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,bt.slam(e.c,e.R*1.15,95),Y.doShake(2.6),Y.flash(.5,"#fff"),St.boom(5,1),St.rumble(2,1),Y.explosion(new z(e.c.x,4,e.c.z),36,"gold"),Y.addRing(new z(e.c.x,1,e.c.z),16777215,e.R*2,1),Z&&Z.alive&&Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)<e.R+60&&Z.damage(2600,Z.pos),e.shards.forEach(i=>At.remove(i.m))),e.t>3.4&&(At.remove(e.disc),qc.splice(t,1))}}var Yc=[];function n_(){let s=me.clone(),t=bt.rewind(s,150);Y.addRing(new z(s.x,1,s.z),16765040,150,1.4),Y.addRing(new z(s.x,1,s.z),16777215,110,1),Y.flash(.35,"#ffe9a0"),St.charge(1.4,.8),Yn=Math.min(Vo,Yn+300),Yc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function i_(s){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t];e.t+=s;for(let n=0;n<60&&e.list.length;n++){let[i,o]=e.list[Math.random()*e.list.length|0],r=o*3;i.state[o]===4&&Y.add.emit(i.p[r],i.p[r+1],i.p[r+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&Yc.splice(t,1)}}var fs=(()=>{let s=new Wt,t=new G(new mn(10,2),new Ut({color:new pt(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:re,depthWrite:!1})),e=new G(new Ae(26,26),new Ut({color:new pt(3,2.4,1.2),transparent:!0,opacity:.85,blending:re,depthWrite:!1,side:se}));return s.add(t,e),s.userData={sph:t,man:e},s.visible=!1,At.add(s),s})(),eu=0;function s_(){pi=6.5,fs.userData.man.material.map=Xo("#ffc850"),fs.userData.man.material.needsUpdate=!0,Y.addRing(gt.pos.clone(),16762960,40,.6),Y.flash(.25,"#ffe9a0"),St.charge(.8,.8)}function o_(s){if(pi>0){pi-=s,fs.visible=!0,fs.position.copy(gt.pos);let t=fs.userData,e=new z(-Math.sin(gt.yaw),0,-Math.cos(gt.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,gt.yaw,performance.now()*.0015),t.sph.rotation.y+=s,t.sph.material.opacity=(pi<1?pi:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,pi)*.85,eu-=s,eu<=0&&(eu=.55,Y.addRing(gt.pos.clone(),16762960,30,.5)),Z&&Z.alive)for(let n=Z.orbs.length-1;n>=0;n--){let i=Z.orbs[n];i.m.position.distanceTo(gt.pos)<34&&(Y.explosion(i.m.position.clone(),8,"gold",{noRing:!0}),Z.damage(700,Z.pos),At.remove(i.m),Z.orbs.splice(n,1),St.zap(.5))}}else fs.visible=!1}var Zc=[];function r_(){let s=me.clone(),t=new z(s.x,Math.max(s.y+280,330),s.z),e=Xo("#ffc850"),n=new G(new Ae(1,1).rotateX(-Math.PI/2),new Ut({map:e,transparent:!0,blending:re,depthWrite:!1,side:se,color:new pt(3.2,2.6,1.2),opacity:0})),i=new G(new Be(1,40).rotateX(-Math.PI/2),new Ut({color:0,side:se})),o=new G(new Ue(1,1.35,48).rotateX(-Math.PI/2),new Ut({color:new pt(4.2,3,1.1),transparent:!0,blending:re,depthWrite:!1,side:se}));[n,i,o].forEach(r=>{r.position.copy(t),At.add(r)}),i.position.y-=.5,Zc.push({c:s,top:t,ring:n,core:i,corona:o,t:0,next:1.2,n:0,onBoss:Mn}),St.charge(1.4,1),St.rumble(5,.8),Y.doShake(.6)}function a_(s){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t];e.t+=s;let n=Math.min(1,e.t/1.2),i=1-(1-n)**3;e.ring.scale.setScalar(250*i+1),e.ring.rotation.y+=s*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*i+1),e.corona.scale.setScalar(70*i+1),e.corona.rotation.y-=s*.4,e.corona.material.opacity=e.ring.material.opacity;for(let o=0;o<6;o++){let r=Math.random()*6.28;Y.add.emit(e.top.x+Math.cos(r)*72*i,e.top.y,e.top.z+Math.sin(r)*72*i,Math.cos(r)*10,-10,Math.sin(r)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(Y.flashLight(new z(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let o;if(e.onBoss&&Z&&Z.alive){let c=new z(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();o=Z.pos.clone().addScaledVector(c,Z.R*.9)}else{let c=Math.random()*6.28,h=Math.sqrt(Math.random())*105;o=new z(e.c.x+Math.cos(c)*h,0,e.c.z+Math.sin(c)*h);let f=bt.raycast(new z(o.x,400,o.z),new z(0,-1,0),450,3);f&&o.copy(f.point)}let r=e.top.y-o.y,a=new G(new ee(7,7,r,14,1,!0),new Ut({color:new pt(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:re,depthWrite:!1,side:se}));a.position.set(o.x,o.y+r/2,o.z),At.add(a),un(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),Je(o.clone(),23,70,"gold",!0)}if(e.cols)for(let o=e.cols.length-1;o>=0;o--){let r=e.cols[o];r.t+=s,r.m.material.opacity=Math.max(0,.9-r.t*2.8),r.t>.4&&(At.remove(r.m),e.cols.splice(o,1))}if(!e.done&&e.t>4.9){e.done=!0;let o=e.onBoss&&Z&&Z.alive?Z.pos.clone():new z(e.c.x,8,e.c.z);Je(o,60,110,"gold",!0),Y.addRing(new z(e.c.x,1,e.c.z),16765040,200,1.4),Y.addRing(new z(e.c.x,1,e.c.z),16777215,130,1),Y.flash(.9,"#fff3c0"),Y.doShake(3),St.boom(5,1),e.onBoss&&Z&&Z.alive&&Z.damage(4500,Z.pos)}e.t>6.2&&(At.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(o=>At.remove(o.m)),Zc.splice(t,1))}}var ip=!1,nu=0,Pi=[2.4,3.2,4.6];function l_(s){if(!ip||!Ce||(nu-=s,nu>0))return;nu=.1;let t;if(Mn&&Z&&Z.alive){let n=new z(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=Z.pos.clone().addScaledVector(n,Z.R*.95)}else{t=me.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=bt.raycast(new z(t.x,500,t.z),new z(0,-1,0),520,3);n&&t.copy(n.point)}let e=new z(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);Y.addBolt(e,t,Pi,.2,0,.06,1.1),Y.addBolt(Te.handPos(Math.random()<.5?0:1),Te.handPos(2).add(new z((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Pi,.12,0,.2,.5),bt.blast(t,9,40),Y.explosion(t,6,"bolt",{noRing:!0}),Y.flashLight(t,8961023,120,.15),Y.doShake(.25),Z&&Z.alive&&Z.contains(t,14)&&Z.damage(48,t),Math.random()<.4&&St.zap(.35)}var Jc=[];function c_(){let s=Te.handPos(1),t=me.clone(),e=t.clone().sub(s),n=e.length();e.normalize();let i=Zd();i.scale.setScalar(2.6),i.position.copy(s),At.add(i),Te.hammer&&(Te.hammer.visible=!1),Jc.push({m:i,dir:e,dist:n,travel:0,back:!1,t:0}),St.whoosh(.8)}function h_(s){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t],n=e.m.position;if(e.t+=s,e.back){let i=Te.handPos(1).sub(n),o=i.length();n.addScaledVector(i.normalize(),Math.min(o,520*s)),e.m.rotateY(s*20),Y.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),o<4&&(At.remove(e.m),Jc.splice(t,1),Te.hammer&&(Te.hammer.visible=!0),Y.burst(Te.handPos(1),12,40,"bolt",1.5))}else{let i=420*s,o=3,r=!1;for(let a=0;a<o&&!r;a++)n.addScaledVector(e.dir,i/o),e.travel+=i/o,(n.y<=1||bt.solidAt(n.x,n.y,n.z)!==null||Z&&Z.alive&&Z.contains(n)||e.travel>=e.dist)&&(r=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new z(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)Y.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&Y.addBolt(n.clone(),n.clone().add(new z((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Pi,.1,0,.1,.4),r){let a=n.clone();Je(a,30,90,"bolt",!0),Y.addRing(new z(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),Y.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let c=bt.randomTarget(a,70);c&&(Y.addBolt(a,c,Pi,.3,l*.05,.1,1),un(l*.05,()=>{bt.blast(c,11,45),Y.explosion(c,7,"bolt")}))}e.back=!0,St.zap(1)}}}}var $c=[];function d_(){$c.push({c:me.clone(),t:0,dur:6.5,tick:0,boss:Mn}),St.rumble(6.5,.8),St.whoosh(.8)}function u_(s){for(let t=$c.length-1;t>=0;t--){let e=$c[t];e.t+=s,e.tick-=s;let n=Math.max(e.c.y+230,260),i=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let o=0;o<30;o++){let r=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;Y.smoke.emit(e.c.x+Math.cos(r)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(r)*a,-Math.sin(r)*18,0,Math.cos(r)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*i,.3,0)}if(Math.random()<.3&&Y.flashLight(new z(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let o;if(e.boss&&Z&&Z.alive&&Math.random()<.6){let r=new z(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();o=Z.pos.clone().addScaledVector(r,Z.R*.95)}else{let r=Math.random()*6.28,a=Math.sqrt(Math.random())*125;o=new z(e.c.x+Math.cos(r)*a,0,e.c.z+Math.sin(r)*a);let l=bt.raycast(new z(o.x,480,o.z),new z(0,-1,0),500,3);l&&o.copy(l.point)}Y.addBolt(new z(o.x+(Math.random()-.5)*40,n,o.z+(Math.random()-.5)*40),o,Pi,.25,0,.07,1.3),Je(o,14,52,"bolt",!1),St.zap(.5*Ci(o))}e.t>=e.dur&&$c.splice(t,1)}}var Kc=[];function f_(){let s=gt.pos.clone();Kc.push({c:s,t:0,dur:1.1,R:0,maxR:260,hit:!1}),Y.addRing(new z(s.x,1,s.z),13625599,260,1.1),Y.addRing(new z(s.x,1,s.z),7842559,200,.9),Y.addRing(s.clone(),16777215,120,.7,!0),Y.explosion(s.clone(),14,"bolt"),Y.flash(.7,"#fff"),Y.doShake(2.2),St.boom(4,1),St.zap(1)}function p_(s){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),bt.shockBand(e.c,n-3,e.R+5,700,62);for(let i=0;i<80;i++){let o=Math.random()*6.28;Y.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*140,e.c.z+Math.sin(o)*e.R,Math.cos(o)*30,6,Math.sin(o)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&Y.addBolt(new z(e.c.x,e.c.y,e.c.z),new z(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Pi,.12,0,.12,.8),Z&&Z.alive&&!e.hit&&Math.abs(Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)-e.R)<Z.R&&(e.hit=!0,Z.damage(3500,Z.pos),Y.explosion(Z.pos.clone().setY(Z.pos.y-60),28,"bolt")),Y.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&Kc.splice(t,1)}}var Qc=null;function m_(){Qc={t:0,dur:.38,dir:Cn.clone().normalize(),bossHit:!1},Zi=.55,St.zap(1),St.whoosh(1),Y.flash(.35,"#cfe8ff")}function g_(s){if(Zi=Math.max(0,Zi-s),!Qc)return;let t=Qc;t.t+=s;let e=gt.pos.clone();gt.pos.addScaledVector(t.dir,720*s),gt.pos.y=Math.max(3,gt.pos.y),gt.vel.copy(t.dir).multiplyScalar(60),Y.addBolt(e,gt.pos.clone(),Pi,.35,0,.1,1.5),Y.addBolt(e.clone().add(new z(0,2,0)),gt.pos.clone().add(new z((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Pi,.25,0,.2,1);let n=gt.pos.clone();n.y=Math.max(n.y-6,4),bt.blast(n,18,55),Y.explosion(n,8,"bolt",{noRing:!0}),Y.doShake(.9),Z&&Z.alive&&!t.bossHit&&Z.contains(gt.pos,10)&&(t.bossHit=!0,Z.damage(1800,gt.pos)),t.t>=t.dur&&(Qc=null)}var jc=[];function x_(){let s=me.clone(),t=new G(new ee(1,1,1,24,1,!0),new Ut({color:new pt(4,5,6),transparent:!0,opacity:.95,blending:re,depthWrite:!1,side:se}));t.scale.set(1,700,1),t.position.set(s.x,s.y+350,s.z),t.visible=!1,At.add(t);let e=new G(new Ue(48,54,48).rotateX(-Math.PI/2),new Ut({color:new pt(1.6,2.6,4.4),transparent:!0,blending:re,depthWrite:!1}));e.position.set(s.x,Math.max(s.y,0)+1,s.z),At.add(e),jc.push({c:s,col:t,mark:e,t:0,done:!1,onBoss:Mn}),St.charge(1.9,1),St.rumble(3,1)}function M_(s){for(let t=jc.length-1;t>=0;t--){let e=jc[t];if(e.t+=s,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(At.remove(e.col),jc.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=s;for(let i=0;i<3;i++){let o=Math.random()*6.28,r=Math.random()*120;Y.addBolt(new z(e.c.x+Math.cos(o)*r,380,e.c.z+Math.sin(o)*r),new z(e.c.x+Math.cos(o)*r*.6,e.c.y+250,e.c.z+Math.sin(o)*r*.6),Pi,.12,0,.12,.8)}if(Y.flashLight(new z(e.c.x,200,e.c.z),8961023,300*n,.1),Y.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,At.remove(e.mark),Je(e.c.clone(),72,125,"bolt",!0),Y.addRing(new z(e.c.x,1,e.c.z),13625599,220,1.3),Y.addRing(new z(e.c.x,1,e.c.z),16777215,140,.9),Y.addRing(new z(e.c.x,60,e.c.z),10079487,160,1),Y.flash(1,"#e8f4ff"),Y.doShake(3.5),St.boom(6,1),St.zap(1),e.onBoss&&Z&&Z.alive&&Z.damage(5e3,Z.pos);for(let i=0;i<22;i++){let o=bt.randomTarget(e.c,170);o&&(Y.addBolt(e.c.clone().setY(e.c.y+6),o,Pi,.4,i*.05,.12,1.4),un(i*.05,()=>{Je(o.clone(),12,45,"bolt",!1)}))}}}}}var oa=[3.6,.5,1.1],sp=!1,iu=0,op=!1,su=0;function qo(){let s=new z(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return Z.pos.clone().addScaledVector(s,Z.R*.95)}function xs(s,t){let e=new z(s,0,t),n=bt.raycast(new z(s,500,t),new z(0,-1,0),520,3);return n&&e.copy(n.point),e}function y_(s){if(!sp||!Ce||(iu-=s,iu>0))return;iu=.3;let t=Mn&&Z&&Z.alive?Z.pos.clone():me.clone();for(let e=0;e<3;e++){let n=Te.handPos(e%2),i=t.clone().sub(n).normalize(),o=e*2.09+Math.random(),r=new z().crossVectors(i,new z(0,1,0)).normalize(),a=new z().crossVectors(r,i);Wo.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:i,side:r,up:a,ph:o,t:0,life:2.4,tgt:t})}St.whoosh(.25)}var th=[];function __(){let s=me.clone();s.y=Math.max(s.y,30)+25;let t=new G(new Ht(1,24,16),new Ut({color:new pt(3.6,.3,.9),transparent:!0,opacity:.7,blending:re,depthWrite:!1}));t.position.copy(s),At.add(t),th.push({c:s,m:t,t:0,dur:2.8}),St.charge(2,.8),St.rumble(3,.6)}function E_(s){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=s;let n=e.t/e.dur;v_(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),bt.pull(e.c,120,s,1.1,12);for(let i=0;i<4;i++){let o=Math.random()*6.28,r=40+Math.random()*70,a=(Math.random()-.5)*60;Y.add.emit(e.c.x+Math.cos(o)*r,e.c.y+a,e.c.z+Math.sin(o)*r,-Math.cos(o)*60,-a*.5,-Math.sin(o)*60,.7,3,.3,oa,[.5,0,.1],.9,.2,0)}Y.doShake(.25+n*.5),Y.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(At.remove(e.m),Je(e.c.clone(),58,105,"crimson",!0),Y.addRing(new z(e.c.x,2,e.c.z),16724064,190,1.1),Y.addRing(e.c.clone(),16777215,120,.7,!0),Y.flash(.8,"#ffb0c0"),Y.doShake(3),St.boom(5,1),Z&&Z.alive&&Z.contains(e.c,70)&&Z.damage(1500,e.c),th.splice(t,1))}}function v_(s,t){s.scale.setScalar(t)}var eh=[];function S_(){eh.push({t:0,tick:0,dur:4.5,c:me.clone(),onBoss:Mn}),St.charge(1,.8)}var Hc=[];function b_(s){for(let t=eh.length-1;t>=0;t--){let e=eh[t];if(e.t+=s,e.tick-=s,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&Z&&Z.alive?qo():xs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),i=Math.random()*6.28,o=gt.pos.clone().add(new z(Math.cos(i)*6,8+Math.random()*5,Math.sin(i)*6));Hc.push({p:o,tgt:n,v:new z(Math.cos(i)*80,120,Math.sin(i)*80),t:0}),St.zap(.3)}e.t>=e.dur+3&&eh.splice(t,1)}for(let t=Hc.length-1;t>=0;t--){let e=Hc[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,s*(2+e.t*4))),e.p.addScaledVector(e.v,s);for(let o=0;o<4;o++)Y.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,oa,[.5,0,.1],.9,1,0);(i<10||e.t>4)&&(Je(e.tgt.clone(),18,65,"crimson",!1),Z&&Z.alive&&Z.contains(e.tgt,12)&&Z.damage(260,e.tgt),St.zap(.4*Ci(e.tgt)),Hc.splice(t,1))}}function w_(){let s=me.clone();bt.fold(s,135),Y.addRing(new z(s.x,2,s.z),16724064,135,.7),Y.flash(.3,"#ffb0c0"),Y.doShake(1.4),St.boom(2,.8);for(let t=0;t<6;t++)Y.addBolt(Te.handPos(2),new z(s.x+(Math.random()-.5)*120,s.y+20+Math.random()*40,s.z+(Math.random()-.5)*120),oa,.4,t*.05,.12,1.2);un(.9,()=>{bt.slam(s,160,100),Y.addRing(new z(s.x,2,s.z),16777215,190,1),Y.explosion(new z(s.x,4,s.z),20,"crimson"),Y.flash(.5,"#fff"),Y.doShake(2.8),St.boom(5,1),St.rumble(2,1),Z&&Z.alive&&Z.contains(s,100)&&Z.damage(1500,s)})}function T_(){pi=5.5,fs.userData.man.material.map=Xo("#ff3060"),fs.userData.man.material.needsUpdate=!0,Y.addRing(gt.pos.clone(),16724064,40,.6),Y.flash(.25,"#ffb0c0"),St.charge(.8,.8)}var nh=[];function R_(){let s=gt.pos.clone(),t=new G(new Ht(1,32,20),new Ut({color:new pt(3.2,.25,.7),transparent:!0,opacity:.45,blending:re,depthWrite:!1,side:se}));t.position.copy(s),At.add(t),bt.blast(new z(s.x,4,s.z),90,110),nh.push({c:s,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),Y.addRing(new z(s.x,1,s.z),16724064,280,1.5),Y.addRing(s.clone(),16777215,150,.8,!0),Y.explosion(s.clone(),14,"crimson"),Y.flash(.9,"#ff9ab0"),Y.doShake(3),St.boom(6,1),St.charge(1.2,1)}function A_(s){for(let t=nh.length-1;t>=0;t--){let e=nh[t];e.t+=s;let n=e.R,i=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-i)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-i),bt.shockBand(e.c,n-3,e.R+5,800,64),Y.doShake(1.2*(1-i)+.1);for(let o=0;o<60;o++){let r=Math.random()*6.28;Y.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*120,e.c.z+Math.sin(r)*e.R,Math.cos(r)*25,8,Math.sin(r)*25,.5,5,.3,oa,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let o=Math.random()*6.28;Y.addBolt(e.c.clone(),new z(e.c.x+Math.cos(o)*e.R,3,e.c.z+Math.sin(o)*e.R),oa,.15,0,.12,1)}Z&&Z.alive&&!e.hit&&Math.abs(Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)-e.R)<Z.R&&(e.hit=!0,Z.damage(5e3,Z.pos)),e.t>=e.dur&&(At.remove(e.m),nh.splice(t,1))}}var rp=[[3.4,1,3.8],[3.6,2.6,.6]];function C_(s){if(!op||!Ce||(su-=s,su>0))return;su=.38;let t=Te.handPos(2).add(new z(0,1,0)),e=(Mn&&Z&&Z.alive?Z.pos.clone():me.clone()).sub(t).normalize(),n=new z().crossVectors(e,new z(0,1,0)).normalize(),i=new z().crossVectors(n,e);for(let o=-3;o<=3;o++){let r=e.clone().addScaledVector(n,o*.07).addScaledVector(i,(Math.random()-.5)*.08).normalize();Wo.push({kind:"shard",p:t.clone(),v:r.multiplyScalar(620),t:0,life:1.6,c:o%2?0:1})}Y.burst(t,10,60,"violet",1.2),St.boom(.6,.5),Y.doShake(.35)}var ih=[];function P_(){let s=me.clone(),t=new G(new mn(16,2),new Xt({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(s.x-160,Math.max(s.y,0)+520,s.z-90),At.add(t),ih.push({m:t,c:s,v:s.clone().sub(t.position).normalize().multiplyScalar(340)}),St.rumble(3,.8),St.whoosh(1)}function I_(s){for(let t=ih.length-1;t>=0;t--){let e=ih[t],n=e.m.position;n.addScaledVector(e.v,s),e.m.rotation.x+=s,e.m.rotation.y+=s*.6;for(let i=0;i<8;i++)Y.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let i=0;i<2;i++)Y.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(Y.flashLight(n,16740400,400,.1),n.y<=5||bt.solidAt(n.x,n.y,n.z)!==null||Z&&Z.alive&&Z.contains(n,4)){let i=n.clone();At.remove(e.m),ih.splice(t,1),Je(i,85,140,"fire",!0),Y.addRing(new z(i.x,2,i.z),16752720,260,1.3),Y.addRing(new z(i.x,2,i.z),16777215,150,.9),Y.flash(1,"#ffe0b0"),Y.doShake(4),St.boom(6,1),St.rumble(3,1)}}}var sh=[];function L_(){let s=gt.pos.clone();s.y=2,sh.push({c:s,t:0,dur:.8,R:0,maxR:190,hit:!1}),Y.addRing(new z(s.x,1,s.z),12607743,190,.8),Y.addRing(new z(s.x,1,s.z),16765024,130,.6),Y.explosion(new z(s.x,3,s.z),16,"violet"),Y.doShake(3),St.boom(5,1),St.rumble(2,1),bt.slam(s,120,60)}function z_(s){for(let t=sh.length-1;t>=0;t--){let e=sh[t];e.t+=s;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),bt.shockBand(e.c,n-3,e.R+4,400,72);for(let i=0;i<40;i++){let o=Math.random()*6.28;Y.dust(e.c.x+Math.cos(o)*e.R,2,e.c.z+Math.sin(o)*e.R,1,10)}Z&&Z.alive&&!e.hit&&Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)-e.R<Z.R&&Z.pos.y<260&&(e.hit=!0,Z.damage(2500,Z.pos)),Y.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&sh.splice(t,1)}}function D_(){let s=0;for(let t=0;t<14;t++){let e=bt.randomTarget(gt.pos,140);e&&(s++,un(t*.06,()=>{Y.addBolt(e,gt.pos.clone().add(new z(0,4,0)),rp[t%2],.4,0,.1,1.2),bt.blast(e,14,50),Y.explosion(e,8,"violet"),St.zap(.3)}))}Yn=Math.min(Vo,Yn+120+s*22),Y.addRing(gt.pos.clone(),12607743,150,.9),Y.flash(.35,"#e0b0ff"),St.charge(.9,.9),Z&&Z.alive&&Z.contains(gt.pos,160)&&Z.damage(900,Z.pos)}function N_(){let s=me.clone();for(let t=0;t<16;t++){let e=xs(s.x+(Math.random()-.5)*210,s.z+(Math.random()-.5)*210),n=new z(e.x+60,e.y+400,e.z+40);un(t*.12,()=>{Y.addBolt(n,e,rp[t%2],.25,0,.03,2),St.whoosh(.3)}),un(t*.12+.25,()=>{Je(e.clone(),24,78,"violet",!1),Z&&Z.alive&&Z.contains(e,10)&&Z.damage(350,e)})}}function B_(){St.charge(1.4,1),St.rumble(2,1),Y.flash(.4,"#ffe9a0"),Y.addRing(gt.pos.clone(),16765514,60,1.2),un(1.2,()=>{let s=gt.pos.clone(),t=bt.snap(s,420,.5);Y.flash(1,"#fff"),Y.doShake(3),St.boom(6,1),Y.addRing(new z(s.x,2,s.z),16765514,420,1.6),Y.addRing(s.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,i]=t[e],o=i*3;Y.dust(n.p[o],n.p[o+1],n.p[o+2],1,8),Y.add.emit(n.p[o],n.p[o+1],n.p[o+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}un(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);Y.flash(.4,"#ffe9a0")}),Z&&Z.alive&&Z.damage(Z.hp*.3+1500,Z.pos)})}var Yi=[],ap=0,ou=new Xt({color:15249482,roughness:.7}),ru=new Xt({color:3832789,roughness:.8}),H_=new Xt({color:15782576,roughness:.7});function U_(){let s=new Wt,t=(n,i,o,r,a,l=s)=>{let c=new G(n,i);return c.position.set(o,r,a),l.add(c),c};t(new mt(2,2.6,1.1),ou,0,4.1,0),t(new Ht(.8,12,10),H_,0,6,0),t(new mt(1.7,.3,.2),ru,0,4.6,.58);let e=(n,i,o,r,a)=>{let l=new Wt;return l.position.set(n,i,0),s.add(l),t(new mt(o,r,o),a,0,-r/2,0,l),l};return t(new Ht(.35,8,8),new Ut({color:new pt(1,3,1.5)}),0,8.2,0),s.scale.setScalar(1.8),s.userData={armL:e(-1.35,5.2,.6,2.4,ou),armR:e(1.35,5.2,.6,2.4,ou),legL:e(-.5,2.8,.75,2.8,ru),legR:e(.5,2.8,.75,2.8,ru)},s}function F_(s,t){for(let e of bt.sets){let n=e.p;for(let i=0;i<e.n;i++){if(e.state[i]!==0)continue;let o=i*3;if(Math.abs(n[o]-s)<9&&Math.abs(n[o+2]-t)<9&&n[o+1]>-5)return!0}}return!1}function Sh(s=6){for(let t=0;t<s&&Yi.length<40;t++){let e=null;for(let i=0;i<30&&!e;i++){let o=Math.random()*6.28,r=35+Math.random()*70,a=gt.pos.x+Math.cos(o)*r,l=gt.pos.z+Math.sin(o)*r;(bt.onLand(a,l)||Math.hypot(gt.pos.x,gt.pos.z)>1400)&&bt.solidAt(a,3,l)===null&&bt.solidAt(a,9,l)===null&&!F_(a,l)&&(e=new z(a,0,l))}if(!e)continue;let n=U_();n.position.copy(e),At.add(n),Yi.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new z,spin:new z,rest:0}),Y.burst(e.clone().setY(4),14,30,"cyan",1.2),Y.addRing(e.clone().setY(.5),6741503,10,.5)}St.select(),yh()}function yh(){let s=de("dum");s&&(s.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${Yi.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${ap}`)}function k_(s,t,e=40){if(s.dead)return;s.dead=!0,ap++;let n=s.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),s.v.set(n.x*e,25+e*.4,n.z*e),s.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),s.pos.y=Math.max(s.pos.y,1),Y.burst(s.pos.clone().setY(s.pos.y+6),16,50,"fire",1.4),St.small(.5),yh()}function ko(s,t){for(let e of Yi)!e.dead&&s(e)&&k_(e,Hs,t)}var Hs=new z;{let s=bt.blast.bind(bt),t=bt.shockBand.bind(bt),e=bt.pull.bind(bt),n=bt.fold.bind(bt),i=bt.slam.bind(bt),o=bt.snap.bind(bt);bt.blast=(r,a,l)=>(Hs=r,ko(c=>Math.hypot(c.pos.x-r.x,c.pos.y+3-r.y,c.pos.z-r.z)<a*1.1+4,l),Xi.blast(r,a),s(r,a,l)),bt.shockBand=(r,a,l,c,h)=>(Hs=r,ko(f=>{let x=Math.hypot(f.pos.x-r.x,f.pos.z-r.z);return x>=a-4&&x<=l+4},h*.6),Xi.band(r,a,l,c),t(r,a,l,c,h)),bt.pull=(r,a,l,c,h,f)=>(Hs=r,ko(x=>Math.hypot(x.pos.x-r.x,x.pos.z-r.z)<a*.8,20),Xi.disc(r,a*.8,Math.min(1,l*1.2)),e(r,a,l,c,h,f)),bt.fold=(r,a)=>(Hs=r,ko(l=>Math.hypot(l.pos.x-r.x,l.pos.z-r.z)<a,30),Xi.disc(r,a,.5),n(r,a)),bt.slam=(r,a,l)=>(Hs=r,ko(c=>Math.hypot(c.pos.x-r.x,c.pos.z-r.z)<a,30),Xi.disc(r,a,.5),i(r,a,l)),bt.snap=(r,a,l)=>(Hs=r,ko(c=>Math.hypot(c.pos.x-r.x,c.pos.z-r.z)<a&&Math.random()<l,6),Xi.disc(r,a,l),o(r,a,l))}function O_(s){for(let t=Yi.length-1;t>=0;t--){let e=Yi[t],n=e.m.userData;if(e.t+=s,e.dead)e.v.y-=90*s,e.pos.addScaledVector(e.v,s),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*s,e.m.rotation.z+=e.spin.z*s,e.m.position.copy(e.pos),e.rest+=s,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(At.remove(e.m),Yi.splice(t,1),yh());else{e.turn-=s,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let i=9,o=e.pos.x+Math.sin(e.yaw)*i*s,r=e.pos.z+Math.cos(e.yaw)*i*s;(bt.onLand(o,r)||Math.hypot(o,r)>1400)&&bt.solidAt(o,3,r)===null&&bt.solidAt(o,9,r)===null?(e.pos.x=o,e.pos.z=r):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-gt.pos.x,e.pos.z-gt.pos.z)>900&&(At.remove(e.m),Yi.splice(t,1),yh())}}}var bh=[1.5,3.4,4.6],G_=[4,3,1],lp=!1,au=0,J0=0;function V_(s){if(!lp||!Ce||(au-=s,au>0))return;au=.04,J0^=1;let t=Mn&&Z&&Z.alive?qo():me.clone().add(new z((Math.random()-.5)*14,0,(Math.random()-.5)*14));Y.addBolt(Te.handPos(J0),t,G_,.05,0,.004,.7),bt.blast(t,6.5,34),Y.burst(t,3,40,"gold",.6),Y.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),Y.doShake(.08),Z&&Z.alive&&Z.contains(t,14)&&Z.damage(30,t),Math.random()<.35&&St.small(.25)}var oh=[];function W_(){let s=me.clone(),t=Mn;for(let e=0;e<14;e++)un(e*.07,()=>{let n=t&&Z&&Z.alive?qo():xs(s.x+(Math.random()-.5)*150,s.z+(Math.random()-.5)*150),i=e%2?1:-1,o=Te.handPos(e%2).add(new z(0,3,0));oh.push({p:o,tgt:n,v:new z(i*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),St.whoosh(.3)})}function X_(s){for(let t=oh.length-1;t>=0;t--){let e=oh[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,s*(1.5+e.t*5))),e.p.addScaledVector(e.v,s),Y.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let o=.5;Y.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[o,o,o],[o*.6,o*.6,o*.6],.5,.5,0),(i<9||e.t>4||bt.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&(Je(e.p.clone(),17,64,"fire",!1),Z&&Z.alive&&Z.contains(e.p,8)&&Z.damage(230,e.p),St.small(.5*Ci(e.p)),oh.splice(t,1))}}var rh=[];function q_(){let s=Math.random()*3.14,t=new z(Math.cos(s),0,Math.sin(s)),e=me.clone(),n=new G(new ee(1,1,1,16,1,!0),new Ut({color:new pt(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:re,depthWrite:!1,side:se}));n.scale.set(5,900,5),n.visible=!1,At.add(n);let i=new G(new Ae(1,1).rotateX(-Math.PI/2),new Ut({color:new pt(.4,1.2,1.8),transparent:!0,opacity:.6,blending:re,depthWrite:!1}));i.scale.set(280,1,10),i.position.set(e.x,Math.max(e.y,0)+1.5,e.z),i.rotation.y=-s,At.add(i),rh.push({c:e,dir:t,col:n,warn:i,t:0,ph:0,hit:0}),St.charge(1,.9)}function Y_(s){for(let t=rh.length-1;t>=0;t--){let e=rh[t];if(e.t+=s,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,At.remove(e.warn),Y.flash(.3,"#cfeaff"),St.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),i=xs(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(i.x,i.y+450,i.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,bt.blast(i,19,72),Je(i.clone(),12,40,"cyan",!1),Y.addBolt(new z(i.x,i.y+25,i.z),i,bh,.1,0,.3,1),Y.doShake(.6),Y.flashLight(i,6741503,300,.1);for(let o=0;o<6;o++)Y.add.emit(i.x+(Math.random()-.5)*14,i.y+1,i.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);Z&&Z.alive&&Z.contains(i,20)&&(e.hit-=s,e.hit<=0&&(e.hit=.1,Z.damage(320,i))),e.t>3.4&&(At.remove(e.col),rh.splice(t,1))}}var ah=[];function Z_(){let s=[];for(let t=0;t<5;t++){let e=new Wt,n=new G(new Ht(1.1,10,8),new Xt({color:14673906,metalness:1,roughness:.2})),i=new G(new Ht(.5,8,8),new Ut({color:new pt(1.5,3.4,4.6)}));i.position.z=.9,e.add(n,i);let o=new G(new ne(1.7,.12,6,20),new Ut({color:new pt(1.5,3.4,4.6)}));o.rotation.x=Math.PI/2,e.add(o),At.add(e),s.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}ah.push({group:s,t:0,dur:9,c:me.clone(),onB:Mn}),Y.addRing(gt.pos.clone(),6741503,40,.6),St.charge(.8,.8)}function J_(s){for(let t=ah.length-1;t>=0;t--){let e=ah[t];e.t+=s;let n=e.t>e.dur-.6;for(let i of e.group)if(i.a+=s*1.8,i.g.position.set(gt.pos.x+Math.cos(i.a)*16,gt.pos.y+9+Math.sin(i.a*2)*3,gt.pos.z+Math.sin(i.a)*16),i.g.rotation.y+=s*4,i.tick-=s,i.tick<=0&&!n){i.tick=.3+Math.random()*.2;let o=e.onB&&Z&&Z.alive?qo():xs(me.x+(Math.random()-.5)*160,me.z+(Math.random()-.5)*160);Y.addBolt(i.g.position.clone(),o,bh,.12,0,.03,1.2),bt.blast(o,10,42),Y.explosion(o,6,"cyan",{noRing:!0}),Z&&Z.alive&&Z.contains(o,12)&&Z.damage(90,o),St.zap(.2*Ci(o))}if(e.t>=e.dur){for(let i of e.group)At.remove(i.g),Y.burst(i.g.position,10,30,"cyan",1);ah.splice(t,1)}}}function $_(){let s=new z(Cn.x,0,Cn.z).normalize(),t=me.clone();for(let e=0;e<14;e++){let n=xs(t.x+s.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+s.z*(e-6.5)*20+(Math.random()-.5)*8),i=new z(n.x-s.x*40,n.y+330,n.z-s.z*40);un(e*.11,()=>{Y.addBolt(i,n,[4,2.2,.6],.3,0,.01,1.6),St.whoosh(.25)}),un(e*.11+.3,()=>{Je(n.clone(),28,88,"fire",e===13),Z&&Z.alive&&Z.contains(n,14)&&Z.damage(420,n)})}Y.addBolt(new z(t.x-s.x*500,t.y+360,t.z-s.z*500),new z(t.x+s.x*500,t.y+360,t.z+s.z*500),bh,1.6,0,0,.8)}var lh=[];function K_(){let s=(n,i)=>new G(new ee(n,n,1,16,1,!0),new Ut({color:new pt(1.6,3.4,4.6),transparent:!0,opacity:i,blending:re,depthWrite:!1,side:se})),t=s(2.6,.95),e=s(6,.35);t.visible=e.visible=!1,At.add(t,e),lh.push({a:t,b:e,t:0,tick:0,onB:Mn}),St.charge(1.3,1),Y.flash(.2,"#aef")}function Q_(s){for(let t=lh.length-1;t>=0;t--){let e=lh[t];e.t+=s;let n=Te.handPos(2).add(new z(0,1.2,0)),i=Math.min(1,e.t/1.3);if(e.t<1.3){Y.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+i*3,.5,bh,[.2,.5,1],.9,0,0),Y.flashLight(n,6741503,80*i,.1),Y.doShake(.2*i);continue}let o=e.onB&&Z&&Z.alive?Z.pos.clone():me.clone(),r=o.clone().sub(n),a=r.length();r.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(r,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new z(0,1,0),r);e.tick-=s,e.tick<=0&&(e.tick=.05,bt.blast(o,22,80),Y.explosion(o,11,"cyan",{noRing:!0}),Y.flashLight(o,8969727,400,.1),Math.random()<.4&&Y.addRing(new z(o.x,o.y+1,o.z),8969727,40,.4),Z&&Z.alive&&Z.contains(o,20)&&Z.damage(150,o)),Y.doShake(.9),Math.random()<.15&&St.zap(.5),e.t>3.4&&(At.remove(e.a,e.b),lh.splice(t,1))}}var cp=!1,lu=0,Oo=0;function Gs(s,t=3,e=14){for(let n=0;n<t;n++)Y.smoke.emit(s.x+(Math.random()-.5)*6,s.y+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Uc=[];function j_(s){for(let e=Uc.length-1;e>=0;e--){let n=Uc[e];n.t+=s;let i=n.R;n.R=44*Math.min(1,n.t/.55),bt.shockBand(n.c,i-2,n.R+3,140,38);for(let o=0;o<6;o++){let r=Math.random()*6.28;Gs(new z(n.c.x+Math.cos(r)*n.R,3,n.c.z+Math.sin(r)*n.R),1,12)}n.t>=.55&&Uc.splice(e,1)}if(!cp||!Ce||(lu-=s,lu>0))return;lu=.2;let t=me.clone();t.y=Math.max(t.y,1)+1,Uc.push({c:t,t:0,R:0}),Y.addRing(t.clone(),13154559,44,.55),Y.addRing(t.clone(),4202656,30,.45),Y.doShake(.45),St.small(.35),Z&&Z.alive&&Z.contains(t,40)&&Z.damage(70,t)}var Wo=[];function tE(s){for(let t=Wo.length-1;t>=0;t--){let e=Wo[t];e.t+=s;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*s);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,s);let i=e.p;if(e.kind==="orb")Y.add.emit(i.x,i.y,i.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),Y.add.emit(i.x,i.y,i.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)Y.add.emit(i.x,i.y,i.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else Y.add.emit(i.x,i.y,i.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let o=i.y<=1,r=!o&&bt.solidAt(i.x,i.y,i.z)!==null,a=Z&&Z.alive&&Z.contains(i,2);(o||r||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(bt.blast(i,10,44),Y.explosion(i,6,"gold",{noRing:!0}),Y.flashLight(i,16760912,90,.1),a&&Z.damage(55,i)):e.kind==="wisp"?(bt.blast(i,11,46),Y.explosion(i,6,"crimson",{noRing:!0}),Y.flashLight(i,16719952,90,.1),a&&Z.damage(60,i)):(bt.blast(i,9,52),Y.explosion(i,5,"violet",{noRing:!0}),a&&Z.damage(42,i)),Math.random()<.4&&St.small(.3*Ci(i))),Wo.splice(t,1))}}function eE(){let s=new z(Cn.x,0,Cn.z).normalize(),t=new z(gt.pos.x,0,gt.pos.z).addScaledVector(s,30),e=380,n=Math.atan2(s.x,s.z),i=(h,f)=>{let x=new G(new Ae(e,h),new Ut({color:new pt(f,f*.9,f*1.4),transparent:!0,opacity:1,blending:re,depthWrite:!1,side:se}));return x.position.copy(t).addScaledVector(s,e/2).setY(Math.max(gt.pos.y,60)),x.rotation.y=n+Math.PI/2,At.add(x),x},o=i(2.2,3.2),r=i(14,.7);St.whoosh(1),Y.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let h=(performance.now()-a)/900;if(h>=1){At.remove(o,r);return}o.material.opacity=1-h,r.material.opacity=1-h,r.scale.y=1+h*3,requestAnimationFrame(l)};l();let c=[];for(let h=0;h<=28;h++){let f=t.clone().addScaledVector(s,h*e/28);un(.35+h*.015,()=>{let x=f.clone().setY(55);bt.blast(x,44,95),Gs(new z(f.x,20,f.z),4,20),Y.explosion(new z(f.x,10,f.z),9,"violet",{noRing:!0}),Y.doShake(.6),Z&&Z.alive&&Z.contains(x,20)&&!c.length&&(c.push(1),Z.damage(3200,x))})}un(.35,()=>{St.boom(4,1),Y.doShake(2)})}var ch=[];function nE(){ch.push({c:gt.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),Y.addRing(new z(gt.pos.x,1,gt.pos.z),9072895,320,4.5),St.rumble(4.5,.9),Y.flash(.3,"#b8a8ff")}function iE(s){for(let t=ch.length-1;t>=0;t--){let e=ch[t];e.t+=s,e.tick-=s;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,bt.snap(e.c,n,.045);for(let i=0;i<6;i++){let o=Math.random()*6.28,r=Math.random()*n;Gs(new z(e.c.x+Math.cos(o)*r,8+Math.random()*40,e.c.z+Math.sin(o)*r),1,22)}Y.doShake(.4)}Z&&Z.alive&&!e.hit&&Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)<n+Z.R*.5&&(e.hit=!0,Z.damage(1500,Z.pos)),e.t>=e.dur&&ch.splice(t,1)}}function hp(s){Te.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=s,t.material.opacity=s?.35:1,t.material.needsUpdate=!0)})}function sE(){Oo=4.5,Zi=4.5,hp(!0),Y.flash(.3,"#201030"),Y.burst(gt.pos,30,60,"violet",2),Gs(gt.pos,12,28),St.whoosh(1),St.charge(.6,.7)}function oE(s){Oo<=0||(Oo-=s,Zi=Math.max(Zi,Oo>0?.2:0),Math.random()<.8&&Gs(gt.pos,1,14),Math.random()<.3&&Y.add.emit(gt.pos.x,gt.pos.y,gt.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Oo<=0&&(hp(!1),Y.burst(gt.pos,20,50,"violet",1.6)))}var hh=[];function rE(){let s=me.clone(),t=new z(s.x,Math.max(s.y,0)+170,s.z),e=new Wt;e.add(new G(new Ht(20,24,18),new Ut({color:0})));let n=new G(new ne(24,1.6,8,48),new Ut({color:new pt(3.4,3,4.6)}));e.add(n);let i=new G(new ne(31,.8,8,48),new Ut({color:new pt(1.6,1.2,3)}));i.rotation.x=1.2,e.add(i),e.position.copy(t),e.scale.setScalar(.1),At.add(e),hh.push({g:e,ring:n,ring2:i,pos:t,c:s,t:0,dur:6,tick:0,onB:Mn}),St.charge(1.5,1),St.rumble(5,.8)}function aE(s){for(let t=hh.length-1;t>=0;t--){let e=hh[t];if(e.t+=s,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=s*2,e.ring2.rotation.z-=s*3,e.ring.rotation.x=Math.sin(e.t)*.3,Y.flashLight(e.pos,11176191,200,.1),Gs(e.pos,1,24),Y.doShake(.3),e.tick-=s,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&Z&&Z.alive?qo():xs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);Y.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),Y.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),Je(n.clone(),16,62,"violet",!1),Gs(n,3,18),Z&&Z.alive&&Z.contains(n,12)&&Z.damage(380,n),St.zap(.3*Ci(n))}e.t>=e.dur&&(At.remove(e.g),hh.splice(t,1))}}var dh=[];function lE(){let s=gt.pos.clone(),t=new G(new Ht(1,36,24),new Ut({color:0,transparent:!0,opacity:.88,side:se}));t.position.copy(s),At.add(t);let e=new G(new Ht(1,36,24),new Ut({color:new pt(1.2,1,2.4),transparent:!0,opacity:.35,blending:re,depthWrite:!1,side:Ke}));e.position.copy(s),At.add(e),dh.push({c:s,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),St.charge(1.5,1),St.rumble(4,1),Y.flash(.5,"#150020"),Y.doShake(2)}function cE(s){for(let t=dh.length-1;t>=0;t--){let e=dh[t];e.t+=s;let n=Math.min(1,e.t/e.dur),i=e.maxR*(1-(1-n)**2),o=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,i*.97)),e.rim.scale.setScalar(Math.max(1,i*1.02)),e.m.material.opacity=.88*o,e.rim.material.opacity=.35*o,e.tick-=s,e.tick<=0&&e.t<=e.dur){e.tick=.07;let r=bt.snap(e.c,i,1);un(.4,()=>{for(let[a,l]of r)a.state[l]===1&&a.kill(l)}),Y.addRing(new z(e.c.x,1,e.c.z),11575551,i,.3)}Y.doShake(1.2*(1-n)+.2),Z&&Z.alive&&!e.hit&&Math.hypot(Z.pos.x-e.c.x,Z.pos.z-e.c.z)<i+Z.R*.5&&(e.hit=!0,Z.damage(7e3,Z.pos)),e.t>=e.dur+.8&&(At.remove(e.m,e.rim),dh.splice(t,1))}}function _h(s){Ce&&(Go[s]>0||(Go[s]=ei[s].cd,Te.setCasting(!0,ei[s].col),na=.7,xu[Hn][s]?.()))}var na=0,xu=[[null,Oy,Wy,qy,Yy,Jy],[null,Qy,t_,n_,s_,r_],[null,c_,d_,f_,m_,x_],[null,__,S_,w_,T_,R_],[null,P_,L_,D_,N_,B_],[null,W_,q_,Z_,$_,K_],[null,eE,nE,sE,rE,lE],[null],[null],[null],[null],[null],[null],[null],[null]],uh=[],Wi=G0({fx:Y,city:bt,sfx:St,P:gt,look:Cn,scene:At,explode:(...s)=>Je(...s),later:un,vol:Ci,gaim:()=>me,gboss:()=>Z,aimBoss:()=>Mn,bossPoint:qo,groundPoint:xs,hand:s=>Te.handPos(s),setInv:s=>{Zi=Math.max(Zi,s)},ups:uh,setSlow:s=>{Us=s?.25:1,de("slowmo").style.opacity=s?1:0},timeScale:()=>Us,echoOn:s=>{Mh=s},heal:s=>{Yn=Math.min(Vo,Yn+s)},getHero:()=>Te,held:()=>gs||Qe["Digit"+(qn+1)]||qn===9&&Qe.Digit0,setDist:s=>{gt.dist=s}}),hE=[{col:[2.6,.8,3.6]},{col:[3.4,2.4,.7]},{col:[1.6,2.6,4.4]},{col:[3.6,.5,1]},{col:[3.4,1,3.6]},{col:[1.5,3.4,4.6]},{col:[2.4,2.2,3.6]},{col:[4,1.5,.3]},{col:[1.4,3.6,.9]},{col:[.7,3.6,1.4]},{col:[2.4,3.6,4.6]},{col:[3.6,.8,3.4]},{col:[.6,2.8,4.4]},{col:[3.4,1.8,1]},{col:[3.8,3.6,.7]}],Pe=(s,t)=>{let e=Fn[s].powers.findIndex(n=>n.name===t);return{p:Fn[s].powers[e],c:xu[s][e]}},ft=(s,t,e,n,i,o)=>({p:{name:e,th:n,icon:i,cd:o,col:hE[s].col},c:Wi[t]}),Ji=[[Pe(0,"Void Lance"),ft(0,"legion","Doom Legion","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E2B\u0E38\u0E48\u0E19\u0E40\u0E01\u0E23\u0E32\u0E30 5 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u265C",14),ft(0,"gauntlet","Iron Gauntlet","\u0E01\u0E33\u0E1B\u0E31\u0E49\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E25\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u270A",12),ft(0,"timeplat","Time Dilation","\u0E25\u0E32\u0E19\u0E0A\u0E30\u0E25\u0E2D\u0E40\u0E27\u0E25\u0E32\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u29D7",16),ft(0,"prison","Light Prison","\u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07 8 \u0E15\u0E49\u0E19\u0E25\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u25A5",10),ft(0,"mines","Proximity Mines","\u0E1D\u0E31\u0E07\u0E17\u0E38\u0E48\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 8 \u0E25\u0E39\u0E01 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2731",9),ft(0,"cannon","Plasma Sphere","\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E0A\u0E49\u0E32\u0E46 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E0A\u0E19","\u25C9",13),ft(0,"hellfire","Hellfire Rings","\u0E40\u0E2A\u0E32\u0E44\u0E1F\u0E19\u0E23\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19 3 \u0E0A\u0E31\u0E49\u0E19","\u2668",12),Pe(0,"Meteor Storm"),Pe(0,"Cataclysm Rune")],[Pe(1,"Sigil Barrage"),Pe(1,"Gate Strike"),Pe(1,"Mirror Fold"),ft(1,"rewind","Hourglass Rewind","\u0E27\u0E07\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49 \u0E27\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E15\u0E36\u0E01\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07","\u29D6",6),Pe(1,"Aegis Mandala"),ft(1,"bands","Crimson Bands","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E19\u0E32\u0E01\u0E32\u0E23 5 \u0E0A\u0E31\u0E49\u0E19\u0E23\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u25CC",11),ft(1,"astral","Astral Projection","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E48\u0E32\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u262F",9),ft(1,"cloak","Cloak Crescents","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E2A\u0E35\u0E49\u0E22\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E42\u0E04\u0E08\u0E23\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u263D",13),ft(1,"gale","Gale Chant","\u0E21\u0E19\u0E15\u0E23\u0E4C\u0E1E\u0E32\u0E22\u0E38\u0E1E\u0E31\u0E14\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u224B",8),ft(1,"clones","Multiplicity","\u0E23\u0E48\u0E32\u0E07\u0E41\u0E22\u0E01\u0E17\u0E2D\u0E07 4 \u0E23\u0E48\u0E32\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E23\u0E48\u0E32\u0E22\u0E40\u0E27\u0E17","\u264A",16)],[Pe(2,"Bolt Volley"),Pe(2,"Hammer Throw"),Pe(2,"Tempest"),Pe(2,"Thunderclap"),ft(2,"bifrost","Rainbow Bridge","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E23\u0E38\u0E49\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F308}",12),ft(2,"web","Lightning Web","\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E41\u0E15\u0E01\u0E41\u0E02\u0E19\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E43\u0E22\u0E41\u0E21\u0E07\u0E21\u0E38\u0E21","\u{1F578}",8),ft(2,"twister","Thunder Twister","\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E2D\u0E23\u0E4C\u0E19\u0E32\u0E42\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F32A}",11),ft(2,"flight","Storm Flight","\u0E1A\u0E34\u0E19\u0E14\u0E49\u0E27\u0E22\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E2D\u0E21\u0E15\u0E30 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F54A}",14),ft(2,"field","Static Field","\u0E2A\u0E19\u0E32\u0E21\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E2A\u0E16\u0E34\u0E15\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E2A\u0E38\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u269B",13),ft(2,"curtain","Lightning Curtain","\u0E21\u0E48\u0E32\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25A4",12)],[Pe(3,"Hex Wisps"),Pe(3,"Scarlet Orbs"),Pe(3,"Telekinetic Slam"),ft(3,"flip","Gravity Flip","\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E15\u0E36\u0E01\u0E25\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u21E7",12),ft(3,"roulette","Probability Roulette","\u0E17\u0E2D\u0E22\u0E25\u0E39\u0E01\u0E40\u0E15\u0E4B\u0E32\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 \u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E38\u0E48\u0E21 6 \u0E41\u0E1A\u0E1A","\u{1F3B2}",10),ft(3,"mist","Crimson Mist","\u0E2B\u0E21\u0E2D\u0E01\u0E41\u0E14\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E31\u0E14\u0E01\u0E23\u0E48\u0E2D\u0E19\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2601",11),ft(3,"shatter","Mirror Shards","\u0E40\u0E28\u0E29\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E14\u0E07 26 \u0E0A\u0E34\u0E49\u0E19\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E17\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C7",9),ft(3,"phoenix","Phoenix Dive","\u0E19\u0E01\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E41\u0E25\u0E49\u0E27\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07","\u{1F525}",15),ft(3,"sentinels","Hex Sentinels","\u0E14\u0E27\u0E07\u0E15\u0E32\u0E40\u0E27\u0E17 4 \u0E14\u0E27\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1F441}",14),ft(3,"scatter","Reality Scatter","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E23\u0E31\u0E28\u0E21\u0E35\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E1A\u0E1A\u0E2A\u0E38\u0E48\u0E21","\u2734",20)],[Pe(4,"Crystal Shards"),Pe(4,"The Snap"),Pe(4,"Stone Barrage"),ft(4,"fissure","Titan Fissure","\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E27\u0E34\u0E48\u0E07\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u2307",8),ft(4,"harvest","Soul Harvest","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E15\u0E36\u0E01\u0E44\u0E2B\u0E25\u0E40\u0E02\u0E49\u0E32\u0E15\u0E31\u0E27 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E07","\u2625",12),ft(4,"swarm","Void Swarm","\u0E1D\u0E39\u0E07\u0E22\u0E32\u0E19\u0E23\u0E1A 34 \u0E25\u0E33\u0E42\u0E08\u0E21\u0E15\u0E35\u0E40\u0E1B\u0E49\u0E32","\u26F4",13),ft(4,"gems","Six Stones","\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35 6 \u0E2A\u0E35\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u25C8",17),ft(4,"spears","Titan Spears","\u0E2B\u0E2D\u0E01\u0E44\u0E17\u0E17\u0E31\u0E19\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2B\u0E25\u0E31\u0E07","\u21D3",10),ft(4,"lava","Molten Field","\u0E2A\u0E19\u0E32\u0E21\u0E25\u0E32\u0E27\u0E32\u0E2B\u0E25\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2668",14),ft(4,"stasis","Time Stasis","\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u23F8",16)],[Pe(5,"Gatling Rounds"),Pe(5,"Micro-Missiles"),Pe(5,"Orbital Lance"),Pe(5,"Drone Squad"),Pe(5,"Carpet Bombs"),Pe(5,"Proton Cannon"),ft(5,"hulk","Heavy Armor","\u0E0A\u0E38\u0E14\u0E40\u0E01\u0E23\u0E32\u0E30\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E40\u0E2B\u0E22\u0E35\u0E22\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E38\u0E01\u0E01\u0E49\u0E32\u0E27","\u26E8",20),ft(5,"plunge","Rocket Plunge","\u0E1E\u0E38\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E14\u0E34\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32","\u21E9",11),ft(5,"flame","Flame Jet","\u0E44\u0E1F\u0E1E\u0E48\u0E19\u0E08\u0E32\u0E01\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F525}",9),ft(5,"nuke","Tactical Nuke","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E19\u0E34\u0E27\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E22\u0E38\u0E17\u0E18\u0E27\u0E34\u0E18\u0E35 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E06\u0E40\u0E2B\u0E47\u0E14","\u2622",24)],[Pe(6,"Void Ripples"),Pe(6,"Reality Cut"),Pe(6,"Entropy"),Pe(6,"Phase Shift"),Pe(6,"Black Sun"),Pe(6,"Oblivion"),ft(6,"tentacles","Shadow Tendrils","\u0E2B\u0E19\u0E27\u0E14\u0E40\u0E07\u0E32 7 \u0E40\u0E2A\u0E49\u0E19\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1F\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2941",12),ft(6,"rebirth","Dark Rebirth","\u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21 \u0E2D\u0E21\u0E15\u0E30 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E25\u0E31\u0E01","\u267B",22),ft(6,"hounds","Shadow Hounds","\u0E2A\u0E38\u0E19\u0E31\u0E02\u0E40\u0E07\u0E32 5 \u0E15\u0E31\u0E27\u0E27\u0E34\u0E48\u0E07\u0E01\u0E31\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F43A}",10),ft(6,"collapse","Sky Collapse","\u0E08\u0E32\u0E19\u0E14\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E21\u0E32\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2B1B",20)]];Ji.push([ft(7,"g1","Magma Geyser","\u0E19\u0E49\u0E33\u0E1E\u0E38\u0E41\u0E21\u0E01\u0E21\u0E32\u0E1B\u0E30\u0E17\u0E38\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2668",0),ft(7,"volcano","Volcano Birth","\u0E20\u0E39\u0E40\u0E02\u0E32\u0E44\u0E1F\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1E\u0E48\u0E19\u0E25\u0E32\u0E27\u0E32\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F30B}",16),ft(7,"pyro","Pyroclastic Surge","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E40\u0E16\u0E49\u0E32\u0E44\u0E1F\u0E01\u0E27\u0E32\u0E14\u0E23\u0E32\u0E1A\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E44\u0E01\u0E25\u0E2A\u0E38\u0E14 300 \u0E21.","\u2601",12),ft(7,"dome","Firestorm Dome","\u0E42\u0E14\u0E21\u0E44\u0E1F\u0E04\u0E23\u0E2D\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48 \u0E1D\u0E19\u0E44\u0E1F\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u25D3",14),ft(7,"dragon","Fire Dragon","\u0E21\u0E31\u0E07\u0E01\u0E23\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1A\u0E34\u0E19\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E15\u0E32\u0E21\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u{1F409}",15),ft(7,"fists","Crater Fists","\u0E2B\u0E21\u0E31\u0E14\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E1E\u0E37\u0E49\u0E19 8 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27","\u{1F44A}",11),ft(7,"napalm","Napalm Pools","\u0E01\u0E23\u0E30\u0E1B\u0E4B\u0E2D\u0E07\u0E40\u0E19\u0E1B\u0E32\u0E25\u0E4C\u0E21\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2D\u0E48\u0E07\u0E44\u0E1F\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E0B\u0E49\u0E33","\u2604",12),ft(7,"star","Magma Star","\u0E25\u0E33\u0E41\u0E21\u0E01\u0E21\u0E32 8 \u0E41\u0E09\u0E01\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E39\u0E1B\u0E14\u0E32\u0E27","\u2736",13),ft(7,"golem","Lava Golem","\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E32\u0E27\u0E32\u0E40\u0E14\u0E34\u0E19\u0E15\u0E48\u0E2D\u0E22\u0E15\u0E36\u0E01 8 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F5FF}",18),ft(7,"sun","Solar Descent","\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E08\u0E34\u0E4B\u0E27\u0E25\u0E07\u0E21\u0E32\u0E0A\u0E49\u0E32\u0E46 \u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E25\u0E49\u0E32\u0E07\u0E22\u0E48\u0E32\u0E19","\u2600",26)]);Ji.push([ft(8,"g2","Vine Lash","\u0E41\u0E2A\u0E49\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E1F\u0E32\u0E14\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2766",0),ft(8,"roots","Colossal Roots","\u0E23\u0E32\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E09\u0E35\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u{1F33F}",12),ft(8,"worldtree","World Tree","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E07\u0E2D\u0E01\u0E14\u0E31\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E21\u0E25\u0E47\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F333}",18),ft(8,"sink","Gaia Sinkhole","\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E38\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E25\u0E37\u0E19\u0E15\u0E36\u0E01","\u2B58",13),ft(8,"stampede","Mammoth Stampede","\u0E1D\u0E39\u0E07\u0E41\u0E21\u0E21\u0E21\u0E2D\u0E18\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13 3 \u0E15\u0E31\u0E27\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F418}",15),ft(8,"thorns","Thorn Eruption","\u0E2B\u0E19\u0E32\u0E21\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E27\u0E41\u0E17\u0E07\u0E15\u0E36\u0E01","\u25B2",10),ft(8,"earthwave","Earthwave","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E21\u0E49\u0E27\u0E19\u0E15\u0E31\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u3030",11),ft(8,"lens","Solar Lens","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E1F\u0E49\u0E32\u0E42\u0E1F\u0E01\u0E31\u0E2A\u0E41\u0E2A\u0E07\u0E40\u0E1C\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E22\u0E32\u0E27","\u25CE",14),ft(8,"bloom","Bloom Nova","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1A\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E35\u0E1A\u0E21\u0E35\u0E14\u0E1E\u0E38\u0E48\u0E07\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28","\u273F",16),ft(8,"overgrowth","Overgrowth","\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19\u0E23\u0E31\u0E14\u0E1A\u0E35\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E41\u0E16\u0E1A","\u{1F578}",24)]);Ji.push([ft(9,"g3","Emerald Ribbons","\u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E40\u0E27\u0E17\u0E21\u0E23\u0E01\u0E15 5 \u0E40\u0E2A\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E21\u0E37\u0E2D\u0E44\u0E1B\u0E17\u0E31\u0E48\u0E27\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u3030",0),ft(9,"blink","Blink Barrage","\u0E27\u0E32\u0E23\u0E4C\u0E1B 6 \u0E08\u0E38\u0E14\u0E23\u0E2D\u0E1A\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E22\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u2727",12),ft(9,"daggers","Phantom Daggers","\u0E01\u0E23\u0E34\u0E0A\u0E1C\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27 44 \u0E40\u0E25\u0E48\u0E21\u0E25\u0E2D\u0E22\u0E27\u0E19\u0E41\u0E25\u0E49\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E40\u0E1B\u0E49\u0E32","\u{1F5E1}",11),ft(9,"spear","Scepter Spear","\u0E2B\u0E2D\u0E01\u0E40\u0E27\u0E17\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E01\u0E25\u0E17\u0E30\u0E25\u0E27\u0E07\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u27B3",10),ft(9,"throne","Throne of Mischief","\u0E19\u0E31\u0E48\u0E07\u0E1A\u0E31\u0E25\u0E25\u0E31\u0E07\u0E01\u0E4C \u0E23\u0E34\u0E1A\u0E1A\u0E34\u0E49\u0E19\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u265B",18),ft(9,"echo","Echo Strike","\u0E17\u0E38\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E19 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E08\u0E30\u0E01\u0E49\u0E2D\u0E07\u0E0B\u0E49\u0E33\u0E43\u0E2B\u0E0D\u0E48\u0E02\u0E36\u0E49\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","\u21BB",16),ft(9,"serpents","Serpent Swarm","\u0E07\u0E39\u0E40\u0E27\u0E17 16 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E49\u0E2D\u0E22\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E15\u0E36\u0E01","\u{1F40D}",10),ft(9,"shell","Shell Game","\u0E42\u0E14\u0E21 3 \u0E2D\u0E31\u0E19\u0E2A\u0E25\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E31\u0E19 \u0E21\u0E35\u0E41\u0E04\u0E48 1 \u0E2D\u0E31\u0E19\u0E17\u0E35\u0E48\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E08\u0E23\u0E34\u0E07","\u25D4",13),ft(9,"timedoor","Time Door","\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E27\u0E25\u0E32\u0E1E\u0E48\u0E19\u0E2B\u0E48\u0E27\u0E07\u0E1E\u0E25\u0E31\u0E07 16 \u0E2B\u0E48\u0E27\u0E07\u0E16\u0E25\u0E48\u0E21\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u26E9",14),ft(9,"apocalypse","False Apocalypse","\u0E20\u0E32\u0E1E\u0E25\u0E27\u0E07\u0E27\u0E31\u0E19\u0E2A\u0E34\u0E49\u0E19\u0E42\u0E25\u0E01 \u0E41\u0E25\u0E49\u0E27\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2604",28)]);Ji.push([ft(10,"g4","Orbiting Icicles","\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E41\u0E2B\u0E25\u0E21\u0E42\u0E04\u0E08\u0E23\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E41\u0E25\u0E49\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2744",0),ft(10,"glacier","Glacier Crash","\u0E18\u0E32\u0E23\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E01\u0E49\u0E2D\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E15\u0E01\u0E41\u0E25\u0E49\u0E27\u0E44\u0E16\u0E25\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25B0",13),ft(10,"flash","Flash Freeze","\u0E41\u0E0A\u0E48\u0E41\u0E02\u0E47\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22","\u2745",12),ft(10,"skate","Frost Skate","\u0E44\u0E16\u0E25\u0E1A\u0E19\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07 \u0E17\u0E34\u0E49\u0E07\u0E2B\u0E19\u0E32\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E32\u0E07","\u26F8",12),ft(10,"hail","Hailstorm","\u0E25\u0E39\u0E01\u0E40\u0E2B\u0E47\u0E1A\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E16\u0E25\u0E48\u0E21\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2601",11),ft(10,"forest","Crystal Forest","\u0E1B\u0E48\u0E32\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E07\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2666",12),ft(10,"bowling","Ice Bowling","\u0E25\u0E39\u0E01\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07 5 \u0E25\u0E39\u0E01\u0E01\u0E25\u0E34\u0E49\u0E07\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u26AA",11),ft(10,"prism","Prism Burst","\u0E1B\u0E23\u0E34\u0E0B\u0E36\u0E21\u0E41\u0E22\u0E01\u0E41\u0E2A\u0E07\u0E40\u0E1B\u0E47\u0E19 7 \u0E2A\u0E35 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C8",15),ft(10,"iceage","Ice Age","\u0E22\u0E38\u0E04\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E41\u0E1C\u0E48 400 \u0E21. (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2603",24),ft(10,"shard","Celestial Shard","\u0E2B\u0E2D\u0E01\u0E19\u0E49\u0E33\u0E41\u0E02\u0E47\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E08\u0E32\u0E01\u0E2D\u0E27\u0E01\u0E32\u0E28\u0E1E\u0E38\u0E48\u0E07\u0E1B\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07","\u273A",26)]);Ji.push([ft(11,"g5","Glitch Stream","\u0E1A\u0E25\u0E47\u0E2D\u0E01\u0E01\u0E25\u0E34\u0E15\u0E0A\u0E4C\u0E40\u0E14\u0E49\u0E07\u0E15\u0E32\u0E21\u0E01\u0E23\u0E34\u0E14\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25A6",0),ft(11,"wipe","Pixel Wipe","\u0E41\u0E16\u0E1A\u0E2A\u0E41\u0E01\u0E19\u0E01\u0E27\u0E32\u0E14\u0E02\u0E49\u0E32\u0E21\u0E1F\u0E49\u0E32 \u0E25\u0E1A\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19","\u25AE",10),ft(11,"fork","Fork Bomb","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E41\u0E15\u0E01\u0E25\u0E39\u0E01\u0E0B\u0E49\u0E2D\u0E19 5 \u0E0A\u0E31\u0E49\u0E19","\u2442",12),ft(11,"grid","Grid Lock","\u0E15\u0E32\u0E23\u0E32\u0E07\u0E19\u0E35\u0E2D\u0E2D\u0E19\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19 \u0E17\u0E38\u0E01\u0E08\u0E38\u0E14\u0E15\u0E31\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u25A9",13),ft(11,"cubedel","Cube Delete","\u0E01\u0E23\u0E2D\u0E1A\u0E25\u0E39\u0E01\u0E1A\u0E32\u0E28\u0E01\u0E4C\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E25\u0E1A\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19","\u25A3",15),ft(11,"rubber","Rubber Dash","\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 330 \u0E21. \u0E41\u0E25\u0E49\u0E27\u0E14\u0E35\u0E14\u0E01\u0E25\u0E31\u0E1A \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E2A\u0E2D\u0E07\u0E17\u0E32\u0E07","\u21CB",9),ft(11,"blockdrop","Block Drop","\u0E1A\u0E25\u0E47\u0E2D\u0E01\u0E40\u0E15\u0E15\u0E23\u0E34\u0E2A 6 \u0E0A\u0E34\u0E49\u0E19\u0E15\u0E01\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u25A4",12),ft(11,"overflow","Buffer Overflow","\u0E25\u0E39\u0E01\u0E1A\u0E32\u0E28\u0E01\u0E4C\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E02\u0E22\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19 2 \u0E40\u0E17\u0E48\u0E32\u0E0B\u0E49\u0E33\u0E46","\u25EB",14),ft(11,"aimbot","Aimbot","\u0E25\u0E47\u0E2D\u0E01 14 \u0E40\u0E1B\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E22\u0E34\u0E07\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u2316",12),ft(11,"crash","System Crash","\u0E08\u0E2D\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E1A\u0E01\u0E25\u0E34\u0E15\u0E0A\u0E4C","\u2612",26)]);Ji.push([ft(12,"g6","Bubble Stream","\u0E1F\u0E2D\u0E07\u0E19\u0E49\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E44\u0E1B\u0E41\u0E15\u0E01\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25EF",0),ft(12,"tsunami","Tsunami","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E2A\u0E39\u0E07 95 \u0E21. \u0E16\u0E32\u0E42\u0E16\u0E21\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u{1F30A}",14),ft(12,"whirl","Whirlpool","\u0E19\u0E49\u0E33\u0E27\u0E19\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u{1F300}",13),ft(12,"flood","Flood","\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E2A\u0E39\u0E07\u0E02\u0E36\u0E49\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E16\u0E2D\u0E22","\u2248",15),ft(12,"whale","Whale Breach","\u0E27\u0E32\u0E2C\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E17\u0E34\u0E49\u0E07\u0E15\u0E31\u0E27\u0E17\u0E31\u0E1A","\u{1F40B}",17),ft(12,"steam","Steam Burst","\u0E44\u0E2D\u0E19\u0E49\u0E33\u0E23\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E42\u0E14\u0E21\u0E02\u0E22\u0E32\u0E22","\u2668",10),ft(12,"torpedo","Torpedo Run","\u0E15\u0E2D\u0E23\u0E4C\u0E1B\u0E34\u0E42\u0E14 10 \u0E25\u0E39\u0E01\u0E27\u0E34\u0E48\u0E07\u0E15\u0E48\u0E33\u0E15\u0E32\u0E21\u0E1E\u0E37\u0E49\u0E19","\u27A4",10),ft(12,"drill","Torrent Drill","\u0E2A\u0E27\u0E48\u0E32\u0E19\u0E19\u0E49\u0E33\u0E40\u0E08\u0E32\u0E30\u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27","\u27C1",10),ft(12,"slice","Waterjet Slice","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E19\u0E49\u0E33\u0E15\u0E31\u0E14\u0E22\u0E2D\u0E14\u0E15\u0E36\u0E01\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14","\u2312",11),ft(12,"deluge","Deluge","\u0E1D\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E32\u0E15\u0E20\u0E31\u0E22\u0E40\u0E2A\u0E32\u0E19\u0E49\u0E33\u0E16\u0E25\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2614",24)]);Ji.push([ft(13,"g7","Scrap Cannon","\u0E14\u0E39\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E15\u0E36\u0E01\u0E22\u0E34\u0E07\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u26D3",0),ft(13,"press","Crusher Press","\u0E41\u0E1C\u0E48\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C 2 \u0E02\u0E49\u0E32\u0E07\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u2590\u258C",12),ft(13,"rail","Railgun","\u0E0A\u0E32\u0E23\u0E4C\u0E08\u0E02\u0E14\u0E25\u0E27\u0E14\u0E41\u0E25\u0E49\u0E27\u0E22\u0E34\u0E07\u0E25\u0E33\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E17\u0E30\u0E25\u0E38\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2550",11),ft(13,"carrain","Car Rain","\u0E40\u0E2B\u0E27\u0E35\u0E48\u0E22\u0E07\u0E23\u0E16\u0E17\u0E38\u0E01\u0E04\u0E31\u0E19\u0E43\u0E01\u0E25\u0E49\u0E15\u0E31\u0E27\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F697}",12),ft(13,"polarity","Polarity Flip","\u0E14\u0E39\u0E14\u0E40\u0E02\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E1C\u0E25\u0E31\u0E01\u0E2D\u0E2D\u0E01\u0E2A\u0E38\u0E14\u0E41\u0E23\u0E07","\u21C4",14),ft(13,"anvil","Anvil Rain","\u0E17\u0E31\u0E48\u0E07\u0E40\u0E2B\u0E25\u0E47\u0E01 8 \u0E2D\u0E31\u0E19\u0E15\u0E01\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u2692",11),ft(13,"wreck","Wrecking Ball","\u0E25\u0E39\u0E01\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E42\u0E0B\u0E48\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E2B\u0E27\u0E14\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25CF",13),ft(13,"pylons","Tesla Pylons","\u0E40\u0E2A\u0E32\u0E40\u0E17\u0E2A\u0E25\u0E32 4 \u0E15\u0E49\u0E19\u0E01\u0E31\u0E01\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E01\u0E25\u0E32\u0E07\u0E25\u0E32\u0E19","\u26A1",14),ft(13,"train","Bullet Train","\u0E23\u0E16\u0E44\u0E1F\u0E41\u0E21\u0E48\u0E40\u0E2B\u0E25\u0E47\u0E01 14 \u0E15\u0E39\u0E49\u0E1E\u0E38\u0E48\u0E07\u0E17\u0E30\u0E25\u0E38\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F684}",15),ft(13,"magnetar","Magnetar","\u0E14\u0E32\u0E27\u0E41\u0E21\u0E48\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E01\u0E0B\u0E32\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E34\u0E49\u0E07","\u2739",26)]);Ji.push([ft(14,"g8","Bass Cannon","\u0E27\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E1A\u0E2A\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E21\u0E37\u0E2D\u0E44\u0E1B\u0E17\u0E30\u0E25\u0E27\u0E07\u0E40\u0E1B\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u25CE",0),ft(14,"resonance","Resonance Shatter","\u0E2A\u0E31\u0E48\u0E19\u0E1E\u0E49\u0E2D\u0E07\u0E15\u0E36\u0E01\u0E08\u0E19\u0E41\u0E15\u0E01\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14","\u224B",12),ft(14,"mach","Sonic Boom Dash","\u0E1E\u0E38\u0E48\u0E07\u0E17\u0E30\u0E25\u0E38\u0E01\u0E33\u0E41\u0E1E\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","\u27B3",9),ft(14,"speakers","Speaker Wall","\u0E01\u0E33\u0E41\u0E1E\u0E07\u0E25\u0E33\u0E42\u0E1E\u0E07 9 \u0E15\u0E39\u0E49\u0E22\u0E34\u0E07\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u{1F50A}",14),ft(14,"tuning","Tuning Fork","\u0E2A\u0E49\u0E2D\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E2A\u0E31\u0E48\u0E19\u0E2A\u0E30\u0E40\u0E17\u0E37\u0E2D\u0E19","\u03A8",14),ft(14,"bassdrop","Bass Drop","\u0E40\u0E1A\u0E2A\u0E14\u0E23\u0E2D\u0E1B 4 \u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30 \u0E22\u0E34\u0E48\u0E07\u0E41\u0E23\u0E07","\u266C",13),ft(14,"drums","Drum Circle","\u0E01\u0E25\u0E2D\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C 6 \u0E43\u0E1A\u0E23\u0E31\u0E27\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F941}",14),ft(14,"glassbreak","Glass Break","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E41\u0E2B\u0E25\u0E21\u0E17\u0E33\u0E25\u0E32\u0E22\u0E15\u0E36\u0E01\u0E0A\u0E31\u0E49\u0E19\u0E1A\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2727",11),ft(14,"sonar","Sonar Ping","\u0E42\u0E0B\u0E19\u0E32\u0E23\u0E4C\u0E15\u0E34\u0E14\u0E40\u0E1B\u0E49\u0E32\u0E15\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E25\u0E30\u0E2B\u0E25\u0E31\u0E07","\u25C9",13),ft(14,"symphony","Symphony of Ruin","\u0E0B\u0E34\u0E21\u0E42\u0E1F\u0E19\u0E35 4 \u0E17\u0E48\u0E2D\u0E19 \u0E08\u0E1A\u0E14\u0E49\u0E27\u0E22\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E21\u0E2B\u0E36\u0E21\u0E32","\u266A",28)]);Ji.forEach((s,t)=>{Fn[t].powers=s.map(e=>e.p),xu[t]=[null,...s.slice(1).map(e=>e.c)]});Fn[7].powers[0].hold=!0;Fn[8].powers[0].hold=!0;Fn[9].powers[0].hold=!0;for(let s=10;s<=14;s++)Fn[s].powers[0].hold=!0;Fn[7].powers[0].icon="\u2668";var $0={7:Wi.g1,8:Wi.g2,9:Wi.g3,10:Wi.g4,11:Wi.g5,12:Wi.g6,13:Wi.g7,14:Wi.g8};ei=Fn[Hn].powers;mu();qi(0);addEventListener("keydown",s=>{Qe[s.code]=!0,s.code>="Digit1"&&s.code<="Digit9"&&qi(+s.code.slice(5)-1),s.code==="Digit0"&&qi(9),s.code==="KeyF"&&(Us=Us<1?1:.25,de("slowmo").style.opacity=Us<1?1:0),s.code==="KeyR"&&location.reload(),s.code==="KeyN"&&vh((gu+1)%3),s.code==="KeyB"&&Fs(0),s.code==="KeyV"&&Fs(1),s.code==="KeyC"&&Fs(2),s.code==="KeyG"&&Ce&&Sh(6),s.code==="KeyH"&&Ce&&Eh((Hn+1)%Fn.length),s.code==="KeyQ"&&qi((qn+ei.length-1)%ei.length),s.code==="KeyE"&&qi((qn+1)%ei.length),["Space","ControlLeft"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{Qe[s.code]=!1});addEventListener("wheel",s=>{gt.dist=gn.clamp(gt.dist+s.deltaY*.01,3,60)});rn.domElement.addEventListener("mousedown",s=>{Ce&&(Os||rn.domElement.requestPointerLock?.(),s.button===0&&(gs=!0,qn!==0&&_h(qn)),s.button===2&&_h((qn+1)%6===0?0:qn))});addEventListener("mouseup",s=>{s.button===0&&(gs=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("mousemove",s=>{!Ce||!Os||(gt.yaw-=s.movementX*.0022,gt.pitch=gn.clamp(gt.pitch-s.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Os=document.pointerLockElement===rn.domElement,Ce&&(de("pause").style.display=Os?"none":"flex")});function dp(){if(W0(),Eh(K0),Ce=!0,fh){Os=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}de("intro").style.display="none",de("hud").style.display="block",fh||rn.domElement.requestPointerLock?.()}de("startBtn").onclick=dp;de("resume").onclick=()=>rn.domElement.requestPointerLock?.();var En={x:0,y:0,id:null,cx:0,cy:0},fi={id:null,x:0,y:0};{let s=de("joy"),t=de("knob"),e={passive:!1},n=l=>{let c=l.clientX-En.cx,h=l.clientY-En.cy,f=52,x=Math.hypot(c,h);x>f&&(c*=f/x,h*=f/x),En.x=c/f,En.y=h/f,t.style.transform=`translate(${c}px,${h}px)`,Qe.ShiftLeft=Qe.ShiftLeft&&!1,x>f*1.25&&(Qe.ShiftLeft=!0)};s.addEventListener("touchstart",l=>{l.preventDefault();let c=l.changedTouches[0];En.id=c.identifier;let h=s.getBoundingClientRect();En.cx=h.left+h.width/2,En.cy=h.top+h.height/2,n(c)},e),rn.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!Ce)return;let c=l.changedTouches[0];fi.id===null&&(fi.id=c.identifier,fi.x=c.clientX,fi.y=c.clientY)},e),addEventListener("touchmove",l=>{for(let c of l.changedTouches)c.identifier===En.id?(l.preventDefault(),n(c)):c.identifier===fi.id&&(l.preventDefault(),gt.yaw-=(c.clientX-fi.x)*.0055,gt.pitch=gn.clamp(gt.pitch-(c.clientY-fi.y)*.0055,-1.3,1.3),fi.x=c.clientX,fi.y=c.clientY)},e);let o=l=>{for(let c of l.changedTouches)c.identifier===En.id&&(En.id=null,En.x=En.y=0,t.style.transform="",Qe.ShiftLeft=!1),c.identifier===fi.id&&(fi.id=null)};addEventListener("touchend",o),addEventListener("touchcancel",o);let r=(l,c,h)=>{let f=de(l);f.addEventListener("touchstart",y=>{y.preventDefault(),f.classList.add("down"),c()},e);let x=y=>{y.preventDefault(),f.classList.remove("down"),h()};f.addEventListener("touchend",x,e),f.addEventListener("touchcancel",x,e)};r("bFire",()=>{gs=!0,qn!==0&&_h(qn)},()=>{gs=!1}),r("bUp",()=>{Qe.Space=!0},()=>{Qe.Space=!1}),r("bDown",()=>{Qe.KeyC=!0},()=>{Qe.KeyC=!1}),r("bHero",()=>{Ce&&Eh((Hn+1)%Fn.length)},()=>{}),r("bBoss",()=>Fs(0),()=>{}),r("bBoss2",()=>Fs(1),()=>{}),r("bBoss3",()=>Fs(2),()=>{}),r("bDum",()=>{Ce&&Sh(6)},()=>{}),r("bTime",()=>vh((gu+1)%3),()=>{});let a=!1;r("bSlow",()=>{a=!a,Us=a?.25:1,de("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Fe=de("mini").getContext("2d");function dE(){Fe.fillStyle="#0d2a40",Fe.fillRect(0,0,180,180);let t=180/1800,e=900,n=i=>(i+e)*t;Fe.fillStyle="#3a3b40";for(let[i,o]of bt.cells)Fe.fillRect(n(i-32),n(o-32),64*t+.6,64*t+.6);Fe.fillStyle="#2d5a28",Fe.fillRect(n(-96),n(-416),192*t,384*t),Fe.fillStyle="#1b4a66";for(let i of bt.ponds)Fe.beginPath(),Fe.ellipse(n(i.x),n(i.z),i.rx*t,i.rz*t,0,0,7),Fe.fill();for(let i of bt.buildings){let o=i.alive/i.count;Fe.fillStyle=o>.95?"#7c8492":o>.5?"#c0603a":o>.05?"#e03a2a":"#2a1c1a",Fe.fillRect(n(i.x0),n(i.z0),Math.max(1.3,i.w*t),Math.max(1.3,i.d*t))}Z&&Z.alive&&(Fe.fillStyle="#f0f",Fe.beginPath(),Fe.arc(n(Z.pos.x),n(Z.pos.z),5,0,7),Fe.fill()),Fe.save(),Fe.translate(n(gt.pos.x),n(gt.pos.z)),Fe.rotate(-gt.yaw),Fe.fillStyle="#6ff",Fe.beginPath(),Fe.moveTo(0,-6),Fe.lineTo(4,4),Fe.lineTo(-4,4),Fe.fill(),Fe.restore()}var uE=new Tr,cu=0,hu=60,du=0;function up(){requestAnimationFrame(up);let s=uE.getDelta(),t=Math.min(s,.05),e=t*(Ce||window.__demo?Us:.3);if(tp=14,Ce){let l=new z(-Math.sin(gt.yaw),0,-Math.cos(gt.yaw)),c=new z(Math.cos(gt.yaw),0,-Math.sin(gt.yaw)),h=new z;if(Qe.KeyW&&h.add(l),Qe.KeyS&&h.sub(l),Qe.KeyD&&h.add(c),Qe.KeyA&&h.sub(c),h.lengthSq()>0&&h.normalize(),En.id!==null){let _=Math.min(1,Math.hypot(En.x,En.y)),w=l.clone().multiplyScalar(-En.y).addScaledVector(c,En.x);w.lengthSq()>0&&h.copy(w.normalize().multiplyScalar(_))}let f=Qe.ShiftLeft||Qe.ShiftRight;Y0=f?Y0+t:0,jr=1;let x=f?120*jr:42;h.multiplyScalar(x),Qe.Space&&(h.y+=46),(Qe.ControlLeft||Qe.KeyC)&&(h.y-=46),gt.vel.lerp(h,Math.min(1,t*5));let y=gt.pos.clone();for(let _ of["x","y","z"]){let w=gt.pos.clone();w[_]+=gt.vel[_]*t,Oo>0||jr>4||bt.solidAt(w.x,w.y+2,w.z)===null&&bt.solidAt(w.x,w.y+6,w.z)===null?y[_]=w[_]:gt.vel[_]=0}y.y=Math.max(3,Math.min(600,y.y)),y.x=Math.max(-Fo,Math.min(Fo,y.x)),y.z=Math.max(-Fo,Math.min(Fo,y.z)),gt.pos.copy(y)}if(Xi.update(gt.pos,t),Ce){let l=de("coord");if(l){let c=Math.hypot(gt.pos.x,gt.pos.z)/1e3;l.textContent=`X ${(gt.pos.x/1e3).toFixed(2)} km \xB7 Z ${(gt.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${c.toFixed(1)} km`+(jr>1.5?` \xB7 WARP ${Math.round(120*jr)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(gt.pos.x)>Fo-50||Math.abs(gt.pos.z)>Fo-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(gt.pitch);Cn.set(-Math.sin(gt.yaw)*n,Math.sin(gt.pitch),-Math.cos(gt.yaw)*n);let i=new z(Math.cos(gt.yaw),0,-Math.sin(gt.yaw));Bc.copy(gt.pos).add(new z(0,5.2,0)).addScaledVector(i,2.2);let o=Ce?gt.dist:60,r=Bc.clone().addScaledVector(Cn,-o);if(Ce){let l=Cn.clone().multiplyScalar(-1),c=bt.raycast(Bc,l,o,1.5);c&&!c.ground&&r.copy(Bc).addScaledVector(l,Math.max(3,c.dist-1.5)),r.y=Math.max(1.5,r.y),sn.position.copy(r);let h=Y.shake;sn.position.x+=(Math.random()-.5)*h,sn.position.y+=(Math.random()-.5)*h,sn.position.z+=(Math.random()-.5)*h,sn.lookAt(sn.position.clone().add(Cn))}else{let l=performance.now()*6e-5;r.set(Math.sin(l)*130,70,120+Math.cos(l)*40),sn.position.copy(r),sn.lookAt(0,30,-20)}if(du-=t,Ce&&du<=0){du=0;let l=bt.raycast(sn.position.clone().addScaledVector(Cn,o*.8),Cn,1800,3),c=sn.position.clone().addScaledVector(Cn,o*.8),h=Z&&Z.alive?Z.rayHit(c,Cn):null;Mn=!1,h!==null&&(!l||h<l.dist)?(me=c.clone().addScaledVector(Cn,h),fu=!0,Mn=!0):(fu=!!l,me=l?l.point:sn.position.clone().addScaledVector(Cn,500))}if(Mh>0&&(Mh-=t),Ce){Go.forEach((c,h)=>{c>0&&(Go[h]=Math.max(0,c-e))});let l=gs&&ei[qn].hold&&Os!==!1;on.on=l&&Hn===0,np=l&&Hn===1,ip=l&&Hn===2,sp=l&&Hn===3,op=l&&Hn===4,lp=l&&Hn===5,cp=l&&Hn===6,window.__demo&&window.__demo.beam&&(on.on=!0),l&&$0[Hn]&&$0[Hn](e),na>0&&(na-=t),Te.castTarget=na>0||l?1:0,!l&&na<=0&&Te.setCasting(!1),l&&Te.setCasting(!0,ei[qn].col)}if(Te.root.scale.setScalar(.3),Te.root.position.copy(gt.pos).add(new z(0,-.96,0)),Te.update(e||1e-4,gt.yaw+Math.PI,gt.vel,me),Te.root.updateMatrixWorld(!0),Ce||window.__demo){Uy(e),Ky(e),l_(e),h_(e),u_(e),p_(e),g_(e),M_(e),y_(e),E_(e),b_(e),A_(e),C_(e),I_(e),z_(e),V_(e),tE(e),X_(e),Y_(e),J_(e),Q_(e),j_(e),iE(e),oE(e),aE(e),cE(e),O_(e),jy(e),e_(e),i_(e),o_(e),a_(e),Vy(e),Xy(e),Zy(e),$y(e);for(let l=uh.length-1;l>=0;l--)uh[l](e)&&uh.splice(l,1);for(let l=ea.length-1;l>=0;l--)if(ea[l].t-=e,ea[l].t<=0){let c=ea.splice(l,1)[0].fn;c()}}for(let l of bt.fountains)if(Math.hypot(l.x-sn.position.x,l.z-sn.position.z)<350)for(let c=0;c<5;c++)Y.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(Ce){for(let l=ms.length-1;l>=0;l--){let c=ms[l];c.alive?c.update(e):(c.dispose(),ms.splice(l,1))}j0(),Z||(de("bossbar").style.display="none")}Ce&&!pu&&Yn<Vo&&(Yn=Math.min(Vo,Yn+6*t)),bt.update(e),Y.update(e),ei.forEach((l,c)=>{let h=de("slot"+c).firstChild;h.style.height=(l.cd?Go[c]/l.cd*100:0)+"%"}),hu+=(1/Math.max(s,1e-4)-hu)*.05;let a=bt.stats();de("pct").textContent=(a.pct*100).toFixed(1)+"%",de("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",de("dest").textContent=a.destroyed.toLocaleString(),de("fps").textContent=hu.toFixed(0),de("hpbar").style.width=Yn/Vo*100+"%";{let l=de("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}Z&&Z.alive&&(de("bhp").style.width=Z.hp/Z.maxHp*100+"%",de("bwarn").textContent=Z.warn),cu-=t,cu<=0&&(cu=.4,dE()),uu.position.copy(sn.position),uu.frustumCulled=!1,ks.render()}up();window.__g={far:Xi,hold(s){gs=s},bosses:ms,spawnDummies:Sh,dummies:Yi,setHero:Eh,get hero(){return Te},get shield(){return pi},summonBoss:Fs,get boss(){return Z},hurtPlayer:Q0,applyTime:vh,P:gt,city:bt,fx:Y,cast:_h,select:qi,explode:Je,setView(s,t,e){gt.yaw=s,gt.pitch=t,e&&(gt.dist=e)},start:dp,get aim(){return me},demo(s){window.__demo=s||{},Ce=!0,de("intro").style.display="none",de("hud").style.display="block",Os=!0}};function fp(s,t){ps=s;let e=ph[s];localStorage.setItem("hk_q",s),rn.setPixelRatio(e.pr),rn.setSize(innerWidth,innerHeight),ks.setPixelRatio?.(e.pr),ks.setSize(innerWidth,innerHeight),Y.resize(rn),Ho.keep=e.keep,Ho.glow=.8,xh.enabled=e.bloom>0,At.fog.far=e.fog,document.querySelectorAll(".qb").forEach(n=>n.classList.toggle("on",+n.dataset.q===s)),t&&e.F!==bt.F0&&(document.querySelectorAll(".qnote").forEach(n=>n.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E23\u0E35\u0E42\u0E2B\u0E25\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E04\u0E27\u0E32\u0E21\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E1A\u0E25\u0E47\u0E2D\u0E01\u2026"),setTimeout(()=>location.reload(),350))}bt.F0=mh.F;document.querySelectorAll(".qb").forEach(s=>s.addEventListener("click",t=>{t.stopPropagation(),fp(+s.dataset.q,!0)}));fp(ps,!1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
