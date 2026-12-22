(()=>{var ef=0,Zh=1,nf=2;var Eo=1,sf=2,xr=3,as=0,Ge=1,jt=2,Hi=0,Si=1,te=2,Jh=3,$h=4,rf=5;var Cs=100,of=101,af=102,lf=103,cf=104,hf=200,uf=201,df=202,ff=203,Kh=204,Qh=205,pf=206,mf=207,gf=208,xf=209,_f=210,yf=211,Mf=212,vf=213,Ef=214,Na=0,Ua=1,Fa=2,ir=3,Ba=4,za=5,Oa=6,Ha=7,So=0,Sf=1,bf=2,bi=0,bo=1,To=2,wo=3,Is=4,Ro=5,Ao=6,Co=7;var jh=300,ki=301,ls=302,Io=303,Po=304,Ts=1e3,Yn=1001,ka=1002,He=1003,xl=1004;var tu=1005;var bn=1006,Tf=1007;var Ps=1008;var Pn=1009,eu=1010,nu=1011,_r=1012,_l=1013,ci=1014,An=1015,ln=1016,yl=1017,Ml=1018,Ls=1020,iu=35902,su=35899,ru=1021,ou=1022,hi=1023,_i=1026,Ti=1027,vl=1028,El=1029,cs=1030,Sl=1031;var bl=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Tl=35840,wl=35841,Rl=35842,Al=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Fo=37490,Nl=37491,Ul=37808,Fl=37809,Bl=37810,zl=37811,Ol=37812,Hl=37813,kl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Jl=36492,$l=36494,Kl=36495,Ql=36283,jl=36284,Bo=36285,tc=36286;var Kr=2300,Ga=2301,La=2302,Oh=2303,Hh=2400,kh=2401,Gh=2402;var wf=3200;var yr=0,Rf=1,Gi="",Be="srgb",Qr="srgb-linear",jr="linear",xe="srgb";var Da=7680;var Af=519,Cf=512,If=513,Pf=514,au=515,Lf=516,Df=517,lu=518,cu=519,Nf=35044,hs=35048;var hu="300 es",Zn=2e3,sr=2001;function r0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function a0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function to(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uf(){let s=to("canvas");return s.style.display="block",s}var xd={},rr=null;function uu(...s){let t="THREE."+s.shift();rr?rr("log",t,...s):console.log(t,...s)}function Ff(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=Ff(s);let t="THREE."+s.shift();if(rr)rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Zt(...s){s=Ff(s);let t="THREE."+s.shift();if(rr)rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function xi(...s){let t=s.join(" ");t in xd||(xd[t]=!0,Gt(...s))}function Bf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[Na]:Na,[Fa]:Oa,[Ba]:Ba,[ir]:za,[Ua]:Ua,[Oa]:Fa,[Ha]:Ha,[za]:ir},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,Yr=Math.PI/180,or=180/Math.PI;function Mr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function du(s,t){return(s%t+t)%t}function l0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function c0(s,t,e){return s!==t?(e-s)/(t-s):0}function Zr(s,t,e){return(1-e)*s+e*t}function h0(s,t,e,n){return Zr(s,t,1-Math.exp(-e*n))}function u0(s,t=1){return t-Math.abs(du(s,t*2)-t)}function d0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function f0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function p0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function m0(s,t){return s+Math.random()*(t-s)}function g0(s){return s*(.5-Math.random())}function x0(s){s!==void 0&&(_d=s);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(s){return s*Yr}function y0(s){return s*or}function M0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function v0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function zo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function E0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*c,l*u,l*d,a*h);break;case"YZY":s.set(l*d,a*c,l*u,a*h);break;case"ZXZ":s.set(l*u,l*d,a*c,a*h);break;case"XZX":s.set(a*c,l*p,l*f,a*h);break;case"YXY":s.set(l*f,a*c,l*p,a*h);break;case"ZYZ":s.set(l*p,l*f,a*c,a*h);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var xn={DEG2RAD:Yr,RAD2DEG:or,generateUUID:Mr,clamp:re,euclideanModulo:du,mapLinear:l0,inverseLerp:c0,lerp:Zr,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:_0,radToDeg:y0,isPowerOfTwo:M0,ceilPowerOfTwo:v0,floorPowerOfTwo:zo,setQuaternionFromProperEuler:E0,normalize:Hf,denormalize:Of},yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||h!==f||c!==p){let m=l*d+h*f+c*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),C=Math.sin(M);g=Math.sin(g*M)/C,a=Math.sin(a*M)/C,l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+x*a}else{l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*i-a*n),c=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=i+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new v,yd=new Ke,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h)}set(t,e,n,i,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],C=i[4],S=i[7],L=i[2],E=i[5],_=i[8];return r[0]=o*x+a*M+l*L,r[3]=o*m+a*C+l*E,r[6]=o*g+a*S+l*_,r[1]=h*x+c*M+u*L,r[4]=h*m+c*C+u*E,r[7]=h*g+c*S+u*_,r[2]=d*x+f*M+p*L,r[5]=d*m+f*C+p*E,r[8]=d*g+f*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*h-c*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(c*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-i*h,i*l,-i*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new $t,Md=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let s={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Md,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Md,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var de=S0();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=to("canvas")),Gs.width=t.width,Gs.height=t.height;let i=Gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(mh(i[o].image)):r.push(mh(i[o]))}else r=mh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var T0=0,gh=new v,Tn=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Yn,i=Yn,r=bn,o=Ps,a=hi,l=Pn,h=s.DEFAULT_ANISOTROPY,c=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Mr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=jh;Tn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,S=(f+1)/2,L=(g+1)/2,E=(c+d)/4,_=(u+x)/4,y=(p+m)/4;return C>S&&C>L?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=E/n,r=_/n):S>L?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=E/i,r=y/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=_/r,i=y/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-c)/M,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,h,c,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,x,m)}set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w0,t,R0)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ki.crossVectors(n,Nn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ki.crossVectors(n,Nn)),Ki.normalize(),na.crossVectors(Nn,Ki),i[0]=Ki.x,i[4]=na.x,i[8]=Nn.x,i[1]=Ki.y,i[5]=na.y,i[9]=Nn.y,i[2]=Ki.z,i[6]=na.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],C=n[7],S=n[11],L=n[15],E=i[0],_=i[4],y=i[8],P=i[12],D=i[1],O=i[5],q=i[9],G=i[13],V=i[2],Q=i[6],st=i[10],Y=i[14],ot=i[3],nt=i[7],lt=i[11],ct=i[15];return r[0]=o*E+a*D+l*V+h*ot,r[4]=o*_+a*O+l*Q+h*nt,r[8]=o*y+a*q+l*st+h*lt,r[12]=o*P+a*G+l*Y+h*ct,r[1]=c*E+u*D+d*V+f*ot,r[5]=c*_+u*O+d*Q+f*nt,r[9]=c*y+u*q+d*st+f*lt,r[13]=c*P+u*G+d*Y+f*ct,r[2]=p*E+x*D+m*V+g*ot,r[6]=p*_+x*O+m*Q+g*nt,r[10]=p*y+x*q+m*st+g*lt,r[14]=p*P+x*G+m*Y+g*ct,r[3]=M*E+C*D+S*V+L*ot,r[7]=M*_+C*O+S*Q+L*nt,r[11]=M*y+C*q+S*st+L*lt,r[15]=M*P+C*G+S*Y+L*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*f-h*d,C=a*f-h*u,S=a*d-l*u,L=o*f-h*c,E=o*d-l*c,_=o*u-a*c;return e*(x*M-m*C+g*S)-n*(p*M-m*L+g*E)+i*(p*C-x*L+g*_)-r*(p*S-x*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+i*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*a-n*o,C=e*l-i*o,S=e*h-r*o,L=n*l-i*a,E=n*h-r*a,_=i*h-r*l,y=c*x-u*p,P=c*m-d*p,D=c*g-f*p,O=u*m-d*x,q=u*g-f*x,G=d*g-f*m,V=M*G-C*q+S*O+L*D-E*P+_*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/V;return t[0]=(a*G-l*q+h*O)*Q,t[1]=(i*q-n*G-r*O)*Q,t[2]=(x*_-m*E+g*L)*Q,t[3]=(d*E-u*_-f*L)*Q,t[4]=(l*D-o*G-h*P)*Q,t[5]=(e*G-i*D+r*P)*Q,t[6]=(m*S-p*_-g*C)*Q,t[7]=(c*_-d*S+f*C)*Q,t[8]=(o*q-a*D+h*y)*Q,t[9]=(n*D-e*q-r*y)*Q,t[10]=(p*E-x*S+g*M)*Q,t[11]=(u*S-c*E-f*M)*Q,t[12]=(a*P-o*O-l*y)*Q,t[13]=(e*O-n*P+i*y)*Q,t[14]=(x*C-p*L-m*M)*Q,t[15]=(c*L-u*C+d*M)*Q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,x=o*c,m=o*u,g=a*u,M=l*h,C=l*c,S=l*u,L=n.x,E=n.y,_=n.z;return i[0]=(1-(x+g))*L,i[1]=(f+S)*L,i[2]=(p-C)*L,i[3]=0,i[4]=(f-S)*E,i[5]=(1-(d+g))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(p+C)*_,i[9]=(m-M)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vs.set(i[0],i[1],i[2]).length(),a=Vs.set(i[4],i[5],i[6]).length(),l=Vs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ii.copy(this);let h=1/o,c=1/a,u=1/l;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Zn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new v,ii=new pe,w0=new v(0,0,0),R0=new v(1,1,1),Ki=new v,na=new v,Nn=new v,Ed=new pe,Sd=new Ke,wn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,bd=new v,Ws=new Ke,Pi=new pe,ia=new v,Hr=new v,C0=new v,I0=new Ke,Td=new v(1,0,0),wd=new v(0,1,0),Rd=new v(0,0,1),Ad={type:"added"},P0={type:"removed"},Xs={type:"childadded",child:null},xh={type:"childremoved",child:null},_h=!0,yh=!0,nn=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new v,e=new wn,n=new Ke,i=new v(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new $t}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=_h,this.matrixWorldAutoUpdate=yh,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Hr,ia,this.up):Pi.lookAt(ia,Hr,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P0),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,C0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,I0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh=t}};nn.DEFAULT_UP=new v(0,1,0);var ce=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Mh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=du(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return de.colorSpaceToWorking(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return de.workingToColorSpace(pn.copy(this),t),Math.round(re(pn.r*255,0,255))*65536+Math.round(re(pn.g*255,0,255))*256+Math.round(re(pn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(pn.copy(this),e);let n=pn.r,i=pn.g,r=pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Be){de.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,i=pn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ms),si.s===0&&(si.h=Ms.h),Ms.s===0&&(Ms.h=si.h);let n=Zr(si.h,Ms.h,e),i=Zr(si.s,Ms.s,e),r=Zr(si.l,Ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ut;ut.NAMES=kf;var io=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new v,Li=new v,vh=new v,Di=new v,qs=new v,Ys=new v,Cd=new v,Eh=new v,Sh=new v,bh=new v,Th=new Re,wh=new Re,Rh=new Re,so=class s{constructor(t=new v,e=new v,n=new v){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ri.subVectors(t,e),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ri.subVectors(i,e),Li.subVectors(n,e),vh.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Li),l=ri.dot(vh),h=Li.dot(Li),c=Li.dot(vh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Th.setScalar(0),wh.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(wh,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(t,e,n,i){return ri.subVectors(n,e),Li.subVectors(t,e),ri.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;qs.subVectors(i,n),Ys.subVectors(r,n),Eh.subVectors(t,n);let l=qs.dot(Eh),h=Ys.dot(Eh);if(l<=0&&h<=0)return e.copy(n);Sh.subVectors(t,i);let c=qs.dot(Sh),u=Ys.dot(Sh);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(qs,o);bh.subVectors(t,r);let f=qs.dot(bh),p=Ys.dot(bh);if(p>=0&&f<=p)return e.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Ys,a);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Cd.subVectors(r,i),a=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(Cd,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),ra.subVectors(this.max,kr),Zs.subVectors(t.a,kr),Js.subVectors(t.b,kr),$s.subVectors(t.c,kr),!Ah(D0,Zs,Js,$s,ra)))return!1;Qi.subVectors(Js,Zs),ji.subVectors($s,Js),vs.subVectors(Zs,$s);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return Ah(e,Zs,Js,$s,ra)?(oa.crossVectors(Qi,ji),e=[oa.x,oa.y,oa.z],Ah(e,Zs,Js,$s,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new v,new v,new v,new v,new v,new v,new v,new v],oi=new v,sa=new Mi,Zs=new v,Js=new v,$s=new v,Qi=new v,ji=new v,vs=new v,kr=new v,ra=new v,oa=new v,Es=new v,D0=[1,0,0,0,1,0,0,0,1];function Ah(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Es.fromArray(s,r);let a=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=t.dot(Es),h=e.dot(Es),c=n.dot(Es);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var qe=new v,aa=new yt,N0=0,Oe=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.array)}};var cr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},U0=new Mi,Gr=new v,Ch=new v,vi=class{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):U0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Ch)),this.expandByPoint(Gr.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},F0=0,qn=new pe,Ih=new nn,Ks=new v,Un=new Mi,Vr=new Mi,mi=new v,la=new v,ca=new v,_e=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r0(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Un.min),ca.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(la.addVectors(Un.min,Vr.min),ca.addVectors(Un.max,Vr.max),Un.expandByPoint(la),Un.expandByPoint(ca)):(Un.expandByPoint(Vr.min),Un.expandByPoint(Vr.max))}Un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)mi.fromBufferAttribute(a,h),l&&(Ks.fromBufferAttribute(t,h),mi.add(Ks)),i=Math.max(i,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new v,l[P]=new v;let c=new v,u=new v,d=new v,f=new yt,p=new yt,x=new yt,m=new v,g=new v;function M(P,D,O){h[P]=h[D]=h[O]=1,c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,D),x.fromBufferAttribute(r,O),u.sub(c),d.sub(c),p.sub(f),x.sub(f);let q=1/(p.x*x.y-x.x*p.y);isFinite(q)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(q),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(q),a[P].add(m),a[D].add(m),a[O].add(m),l[P].add(g),l[D].add(g),l[O].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let P=0,D=C.length;P<D;++P){let O=C[P],q=O.start,G=O.count;for(let V=q,Q=Math.min(t.count,q+G);V<Q;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new v,L=new v,E=new v,_=new v;function y(P){E.fromBufferAttribute(i,P),_.copy(E);let D=a[P];S.copy(D),S.sub(E.multiplyScalar(E.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),L.crossVectors(_,D);let q=L.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,q)}for(let P=0,D=n.count;P<D;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new v,r=new v,o=new v,a=new v,l=new v,h=new v,c=new v,u=new v;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new Oe(d,c,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ph=new v,B0=new v,z0=new $t,ai=class{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ph.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ph),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||z0.getNormalMatrix(t),i=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},O0=0,Jn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Si,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Qh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new v,Lh=new v,ha=new v,ua=new v,ur=class{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lh.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),l=-ua.dot(ha),h=ua.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lh).addScaledVector(ha,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,M=n.y-o.y,C=n.z-o.z,S=Math.abs(l),L=Math.abs(h),E=Math.abs(c),_,y,P,D,O,q,G,V,Q,st,Y,ot;if(S>=L&&S>=E?(P=l,q=u,Q=p,ot=g,l>=0?(_=h,y=c,D=d,O=f,G=x,V=m,st=M,Y=C):(_=c,y=h,D=f,O=d,G=m,V=x,st=C,Y=M)):L>=E?(P=h,q=d,Q=x,ot=M,h>=0?(_=c,y=l,D=f,O=u,G=m,V=p,st=C,Y=g):(_=l,y=c,D=u,O=f,G=p,V=m,st=g,Y=C)):(P=c,q=f,Q=m,ot=C,c>=0?(_=l,y=h,D=u,O=d,G=p,V=x,st=g,Y=M):(_=h,y=l,D=d,O=u,G=x,V=p,st=M,Y=g)),P===0)return null;let nt=_/P,lt=y/P,ct=1/P,wt=D-nt*q,w=O-lt*q,A=G-nt*Q,N=V-lt*Q,U=st-nt*ot,I=Y-lt*ot,T=U*N-I*A,B=wt*I-w*U,Z=A*w-N*wt;if(i){if(T<0||B<0||Z<0)return null}else if((T<0||B<0||Z<0)&&(T>0||B>0||Z>0))return null;let tt=T+B+Z;if(tt===0)return null;let At=ct*(T*q+B*Q+Z*ot);return(tt>0?At<0:At>0)?null:this.at(At/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Id=new pe,Ss=new ur,da=new vi,Pd=new v,fa=new v,pa=new v,ma=new v,Ld=new v,Dd=new v,Nd=new v,ga=new yt,xa=new yt,_a=new yt,Dh=new Re,ya=new Re,Ud=new v,Ma=new v,K=class extends nn{constructor(t=new _e,e=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ya.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=l[h];u!==0&&(Dh.fromBufferAttribute(o[h],e),a?ya.addScaledVector(Dh,u):ya.addScaledVector(Dh.sub(n),u))}n.add(ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(da.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(da,Pd)===null||Ss.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Id.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,L=C;S<L;S+=3){let E=a.getX(S),_=a.getX(S+1),y=a.getX(S+2);i=va(this,g,t,n,h,c,u,E,_,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),C=a.getX(m+1),S=a.getX(m+2);i=va(this,o,t,n,h,c,u,M,C,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,L=C;S<L;S+=3){let E=S,_=S+1,y=S+2;i=va(this,g,t,n,h,c,u,E,_,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,C=m+1,S=m+2;i=va(this,o,t,n,h,c,u,M,C,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function H0(s,t,e,n,i,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===as,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Ma);return h<e.near||h>e.far?null:{distance:h,point:Ma.clone(),object:s}}function va(s,t,e,n,i,r,o,a,l,h){s.getVertexAttribute("position",a,fa),s.getVertexAttribute("position",l,pa),s.getVertexAttribute("position",h,ma);let c=H0(s,t,e,n,fa,pa,ma,Ud);if(c){let u=new v;so.getBarycoord(Ud,fa,pa,ma,u),i&&(s.getVertexAttribute("uv",a,ga),s.getVertexAttribute("uv",l,xa),s.getVertexAttribute("uv",h,_a),c.uv=new yt().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(_a,u.z)),r&&(s.getVertexAttribute("uv1",a,ga),s.getVertexAttribute("uv1",l,xa),s.getVertexAttribute("uv1",h,_a),c.uv1=new yt().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(_a,u.z)),o&&(s.getVertexAttribute("normal",a,Ld),s.getVertexAttribute("normal",l,Dd),s.getVertexAttribute("normal",h,Nd),c.normal=new v().addScaledVector(Ld,u.x).addScaledVector(Dd,u.y).addScaledVector(Nd,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new v,materialIndex:0};so.getNormal(fa,pa,ma,d.normal),c.face=d,c.barycoord=u}return c}var ro=class extends Tn{constructor(t=null,e=1,n=1,i,r,o,a,l,h=He,c=He,u,d){super(null,o,a,l,h,c,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new pe,Fd=new pe,Ea=[],Bd=new Mi,k0=new pe,Wr=new K,Xr=new vi,Rn=class extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,k0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Bd.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Xr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),Fd.multiplyMatrices(n,Qs),Wr.matrixWorld=Fd,Wr.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(i*this.count),i,this.count,vl,An));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new vi,G0=new yt(.5,.5),Sa=new v,es=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],C=r[13],S=r[14],L=r[15];if(i[0].setComponents(h-o,f-c,g-p,L-M).normalize(),i[1].setComponents(h+o,f+c,g+p,L+M).normalize(),i[2].setComponents(h+a,f+u,g+x,L+C).normalize(),i[3].setComponents(h-a,f-u,g-x,L-C).normalize(),n)i[4].setComponents(l,d,m,S).normalize(),i[5].setComponents(h-l,f-d,g-m,L-S).normalize();else if(i[4].setComponents(h-l,f-d,g-m,L-S).normalize(),e===Zn)i[5].setComponents(h+l,f+d,g+m,L+S).normalize();else if(e===sr)i[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=G0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new pe,qa=class s{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ei=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ya=new v,Za=new v,Od=new pe,qr=new ur,ba=new vi,Nh=new v,Hd=new v,ns=class extends nn{constructor(t=new _e,e=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ya.fromBufferAttribute(e,i-1),Za.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new Xt(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Od.copy(i).invert(),qr.copy(t.ray).applyMatrix4(Od);let a=r/i.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=c.getX(x),M=c.getX(x+1),C=Ta(this,t,qr,l,g,M,x);C&&e.push(C)}if(this.isLineLoop){let x=c.getX(p-1),m=c.getX(f),g=Ta(this,t,qr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=h){let g=Ta(this,t,qr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ta(this,t,qr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Ya.fromBufferAttribute(a,i),Za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ya,Za,Nh,Hd)>n)return;Nh.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Nh);if(!(h<t.near||h>t.far))return{distance:h,point:Hd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var kd=new v,Gd=new v,oo=class extends ns{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)kd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kd.distanceTo(Gd);t.setAttribute("lineDistance",new Xt(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ja=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new pe,Vh=new ur,wa=new vi,Ra=new v,dr=class extends nn{constructor(t=new _e,e=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(i),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Vd.copy(i).invert(),Vh.copy(t.ray).applyMatrix4(Vd);let a=r/i.getMaxScaleOnAxis(),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=h.getX(p);Ra.fromBufferAttribute(u,m),Wd(Ra,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ra.fromBufferAttribute(u,p),Wd(Ra,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(s,t,e,n,i,r,o){let a=Vh.distanceSqToPoint(s);if(a<e){let l=new v;Vh.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends Tn{constructor(t=[],e=ki,n,i,r,o,a,l,h,c){super(t,e,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends Tn{constructor(t,e,n,i,r,o,a,l,h){super(t,e,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Tn{constructor(t,e,n=ci,i,r,o,a=He,l=He,h,c=_i,u=1){if(c!==_i&&c!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends zi{constructor(t,e=ci,n=ki,i,r,o=He,a=He,l,h=_i){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zt=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2));function p(x,m,g,M,C,S,L,E,_,y,P){let D=S/_,O=L/y,q=S/2,G=L/2,V=E/2,Q=_+1,st=y+1,Y=0,ot=0,nt=new v;for(let lt=0;lt<st;lt++){let ct=lt*O-G;for(let wt=0;wt<Q;wt++){let w=wt*D-q;nt[x]=w*M,nt[m]=ct*C,nt[g]=V,h.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[g]=E>0?1:-1,c.push(nt.x,nt.y,nt.z),u.push(wt/_),u.push(1-lt/y),Y+=1}}for(let lt=0;lt<y;lt++)for(let ct=0;ct<_;ct++){let wt=d+ct+Q*lt,w=d+ct+Q*(lt+1),A=d+(ct+1)+Q*(lt+1),N=d+(ct+1)+Q*lt;l.push(wt,w,N),l.push(w,A,N),ot+=6}a.addGroup(f,ot,P),f+=ot,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class s extends _e{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],c=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,x=i+1,m=new v,g=new v;for(let M=0;M<=p;M++){let C=0,S=0,L=0,E=0;if(M<=n){let P=M/n,D=P*Math.PI/2;S=-c-t*Math.cos(D),L=t*Math.sin(D),E=-t*Math.cos(D),C=P*u}else if(M<=n+r){let P=(M-n)/r;S=-c+P*e,L=t,E=0,C=u+P*d}else{let P=(M-n-r)/n,D=P*Math.PI/2;S=c+t*Math.sin(D),L=t*Math.cos(D),E=t*Math.sin(D),C=u+d+P*u}let _=Math.max(0,Math.min(1,C/f)),y=0;M===0?y=-.5/i:M===p&&(y=.5/i);for(let P=0;P<=i;P++){let D=P/i,O=D*Math.PI*2,q=Math.sin(O),G=Math.cos(O);g.x=-L*G,g.y=S,g.z=L*q,a.push(g.x,g.y,g.z),m.set(-L*G,E,L*q),m.normalize(),l.push(m.x,m.y,m.z),h.push(D+y,_)}if(M>0){let P=(M-1)*x;for(let D=0;D<i;D++){let O=P+D,q=P+D+1,G=M*x+D,V=M*x+D+1;o.push(O,q,G),o.push(q,V,G)}}}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sn=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new v,c=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},he=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(c),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function M(){let S=new v,L=new v,E=0,_=(e-t)/n;for(let y=0;y<=r;y++){let P=[],D=y/r,O=D*(e-t)+t;for(let q=0;q<=i;q++){let G=q/i,V=G*l+a,Q=Math.sin(V),st=Math.cos(V);L.x=O*Q,L.y=-D*n+m,L.z=O*st,u.push(L.x,L.y,L.z),S.set(Q,_,st).normalize(),d.push(S.x,S.y,S.z),f.push(G,1-D),P.push(p++)}x.push(P)}for(let y=0;y<i;y++)for(let P=0;P<r;P++){let D=x[P][y],O=x[P+1][y],q=x[P+1][y+1],G=x[P][y+1];(t>0||P!==0)&&(c.push(D,O,G),E+=3),(e>0||P!==r-1)&&(c.push(O,q,G),E+=3)}h.addGroup(g,E,0),g+=E}function C(S){let L=p,E=new yt,_=new v,y=0,P=S===!0?t:e,D=S===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,m*D,0),d.push(0,D,0),f.push(.5,.5),p++;let O=p;for(let q=0;q<=i;q++){let V=q/i*l+a,Q=Math.cos(V),st=Math.sin(V);_.x=P*st,_.y=m*D,_.z=P*Q,u.push(_.x,_.y,_.z),d.push(0,D,0),E.x=Q*.5+.5,E.y=st*.5*D+.5,f.push(E.x,E.y),p++}for(let q=0;q<i;q++){let G=L+q,V=O+q;S===!0?c.push(V,V+1,G):c.push(V+1,V,G),y+=3}h.addGroup(g,y,S===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ze=class s extends he{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),h(n),c(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let C=new v,S=new v,L=new v;for(let E=0;E<e.length;E+=3)f(e[E+0],C),f(e[E+1],S),f(e[E+2],L),l(C,S,L,M)}function l(M,C,S,L){let E=L+1,_=[];for(let y=0;y<=E;y++){_[y]=[];let P=M.clone().lerp(S,y/E),D=C.clone().lerp(S,y/E),O=E-y;for(let q=0;q<=O;q++)q===0&&y===E?_[y][q]=P:_[y][q]=P.clone().lerp(D,q/O)}for(let y=0;y<E;y++)for(let P=0;P<2*(E-y)-1;P++){let D=Math.floor(P/2);P%2===0?(d(_[y][D+1]),d(_[y+1][D]),d(_[y][D])):(d(_[y][D+1]),d(_[y+1][D+1]),d(_[y+1][D]))}}function h(M){let C=new v;for(let S=0;S<r.length;S+=3)C.x=r[S+0],C.y=r[S+1],C.z=r[S+2],C.normalize().multiplyScalar(M),r[S+0]=C.x,r[S+1]=C.y,r[S+2]=C.z}function c(){let M=new v;for(let C=0;C<r.length;C+=3){M.x=r[C+0],M.y=r[C+1],M.z=r[C+2];let S=m(M)/2/Math.PI+.5,L=g(M)/Math.PI+.5;o.push(S,1-L)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let C=o[M+0],S=o[M+2],L=o[M+4],E=Math.max(C,S,L),_=Math.min(C,S,L);E>.9&&_<.1&&(C<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,C){let S=M*3;C.x=t[S+0],C.y=t[S+1],C.z=t[S+2]}function p(){let M=new v,C=new v,S=new v,L=new v,E=new yt,_=new yt,y=new yt;for(let P=0,D=0;P<r.length;P+=9,D+=6){M.set(r[P+0],r[P+1],r[P+2]),C.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),E.set(o[D+0],o[D+1]),_.set(o[D+2],o[D+3]),y.set(o[D+4],o[D+5]),L.copy(M).add(C).add(S).divideScalar(3);let O=m(L);x(E,D+0,M,O),x(_,D+2,C,O),x(y,D+4,S,O)}}function x(M,C,S,L){L<0&&M.x===1&&(o[C]=M.x-1),S.x===0&&S.z===0&&(o[C]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new yt:new v);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new v,i=[],r=[],o=[],a=new v,l=new pe;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new v)}r[0]=new v,o[0]=new v;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends $n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends ho{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){i(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Xd=new v,qd=new v,Uh=new pu,Fh=new pu,Bh=new pu,Oi=class extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new v){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%r]:(qd.subVectors(i[0],i[1]).add(i[0]),h=qd);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Xd.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Uh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,x,m),Fh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,x,m),Bh.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,x,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Fh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Bh.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Bh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new v().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function V0(s,t){let e=1-s;return e*e*t}function W0(s,t){return 2*(1-s)*s*t}function X0(s,t){return s*s*t}function Jr(s,t,e,n){return V0(s,t)+W0(s,e)+X0(s,n)}function q0(s,t){let e=1-s;return e*e*e*t}function Y0(s,t){let e=1-s;return 3*e*e*s*t}function Z0(s,t){return 3*(1-s)*s*s*t}function J0(s,t){return s*s*s*t}function $r(s,t,e,n,i){return q0(s,t)+Y0(s,e)+Z0(s,n)+J0(s,i)}var Qa=class extends $n{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends $n{constructor(t=new v,e=new v,n=new v,i=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new v){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y),$r(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends $n{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends $n{constructor(t=new v,e=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new v){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new v){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends $n{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,i.x,r.x,o.x),Jr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends $n{constructor(t=new v,e=new v,n=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new v){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,i.x,r.x,o.x),Jr(t,i.y,r.y,o.y),Jr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],h=i[o],c=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Yd(a,l.x,h.x,c.x,u.x),Yd(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},$0=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Oi,CubicBezierCurve:Qa,CubicBezierCurve3:ja,EllipseCurve:ho,LineCurve:tl,LineCurve3:el,QuadraticBezierCurve:nl,QuadraticBezierCurve3:uo,SplineCurve:il});var In=class s extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fo=class s extends _e{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=re(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new v,d=new yt,f=new v,p=new v,x=new v,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let M=0;M<=e;M++){let C=n+M*c*i,S=Math.sin(C),L=Math.cos(C);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*L,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let _=l[3*E+0]*S,y=l[3*E+1],P=l[3*E+0]*L;h.push(_,y,P)}}for(let M=0;M<e;M++)for(let C=0;C<t.length-1;C++){let S=C+M*t.length,L=S,E=S+t.length,_=S+t.length+1,y=S+1;r.push(L,E,y),r.push(_,y,E)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ae=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<c;g++){let M=g*d-o;for(let C=0;C<h;C++){let S=C*u-r;p.push(S,-M,0),x.push(0,0,1),m.push(C/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let C=M+h*g,S=M+h*(g+1),L=M+1+h*(g+1),E=M+1+h*g;f.push(C,S,E),f.push(S,L,E)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},gn=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/i,f=new v,p=new yt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,C=M,S=M+n+1,L=M+n+2,E=M+1;a.push(C,S,E),a.push(S,L,E)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qt=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new v,d=new v,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],C=g/n,S=o+C*a,L=t*Math.cos(S),E=Math.sqrt(t*t-L*L),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let P=y/e,D=i+P*r;u.x=-E*Math.cos(D),u.y=L,u.z=E*Math.sin(D),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+_,1-C),M.push(h++)}c.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let C=c[g][M+1],S=c[g][M],L=c[g+1][M],E=c[g+1][M+1];(g!==0||o>0)&&f.push(C,S,E),(g!==n-1||l<Math.PI)&&f.push(S,L,E)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var be=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],c=[],u=[],d=new v,f=new v,p=new v;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let M=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,C=(i+1)*(x-1)+m,S=(i+1)*x+m;l.push(g,M,S),l.push(M,C,S)}this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var is=class s extends _e{constructor(t=new uo(new v(-1,-1,0),new v(-1,1,0),new v(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new v,l=new v,h=new yt,c=new v,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function x(){for(let C=0;C<e;C++)m(C);m(r===!1?e:0),M(),g()}function m(C){c=t.getPointAt(C/e,c);let S=o.normals[C],L=o.binormals[C];for(let E=0;E<=i;E++){let _=E/i*Math.PI*2,y=Math.sin(_),P=-Math.cos(_);l.x=P*S.x+y*L.x,l.y=P*S.y+y*L.y,l.z=P*S.z+y*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let C=1;C<=e;C++)for(let S=1;S<=i;S++){let L=(i+1)*(C-1)+(S-1),E=(i+1)*C+(S-1),_=(i+1)*C+S,y=(i+1)*(C-1)+S;p.push(L,E,y),p.push(E,_,y)}}function M(){for(let C=0;C<=e;C++)for(let S=0;S<=i;S++)h.x=C/e,h.y=S/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new $0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Zd(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function _n(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Zd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function K0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Vi={clone:Ds,merge:_n},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new v().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pr=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rs=class extends Jn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ut(16777215),this.specular=new ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var po=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Aa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:r=t,a=2*e-n;break;case Gh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=t,l=2*n-e;break;case Gh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,C=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let L=0;L!==a;++L)r[L]=g*o[c+L]+M*o[h+L]+C*o[l+L]+S*o[u+L];return r}},al=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},ll=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[h+p],m=o[l+p],g=f*d+p*2,M=u[g],C=u[g+1],S=t*d+p*2,L=c[S],E=c[S+1],_=em(n,e,M,L,i);r[p]=Gf(_,x,C,E,m)}return r}};function Gf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function tm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function em(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Gf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=tm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Aa(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Aa(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Aa(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&a0(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){Zt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Aa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function $d(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ga;var rs=class extends Bn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Kr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};hl.prototype.ValueTypeName="color";var ul=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="number";var dl=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)Ke.slerpFlat(r,0,o,h-a,o,h,l);return r}},mo=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Bn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Kr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},go=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zh=new pe,Kd=new v,Qd=new v,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new v,Ia=new Ke,gi=new v,_o=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ia,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ia,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,gi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new v,jd=new yt,tf=new yt,mn=class extends _o{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,jd,tf),e.subVectors(tf,jd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wh=class extends xo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},li=class extends mr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends _o{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends xo{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,gr=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(tr,er,t,e);i.layers=this.layers,this.add(i);let r=new mn(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new mn(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new mn(tr,er,t,e);a.layers=this.layers,this.add(a);let l=new mn(tr,er,t,e);l.layers=this.layers,this.add(l);let h=new mn(tr,er,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nm(){this._document.hidden===!1&&this.reset()}var gu="\\[\\]\\.:\\/",im=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",sm="[^"+gu.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",xu),om=/(WCOD+)?/.source.replace("WCOD",sm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),cm=new RegExp("^"+rm+om+am+lm+"$"),hm=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],qh=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(n)||Pa.includes(e.objectIndex)||Pa.includes(i)||Pa.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=qh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Gt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function _u(s,t,e,n){let i=um(n);switch(e){case ru:return s*t;case vl:return s*t/i.components*i.byteLength;case El:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case Sl:return s*t*2/i.components*i.byteLength;case ou:return s*t*3/i.components*i.byteLength;case hi:return s*t*4/i.components*i.byteLength;case bl:return s*t*4/i.components*i.byteLength;case Lo:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wl:case Al:return Math.max(s,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Fo:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case $l:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Bo:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(s){switch(s){case Pn:case eu:return{byteLength:1,components:1};case _r:case nu:case ln:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case ci:case _l:case An:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function up(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _m(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let u=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ANISOTROPY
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`uniform sampler2D dfgLUT;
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
}`,xg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,yx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,$x=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:ym,alphahash_pars_fragment:Mm,alphamap_fragment:vm,alphamap_pars_fragment:Em,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:Tm,aomap_pars_fragment:wm,batching_pars_vertex:Rm,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:Om,color_pars_vertex:Hm,color_vertex:km,common:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:Qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:_g,lights_fragment_end:yg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:bg,map_fragment:Tg,map_pars_fragment:wg,map_particle_fragment:Rg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:Og,normal_vertex:Hg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:Zg,project_vertex:Jg,dithering_fragment:$g,dithering_pars_fragment:Kg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:ex,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ox,skinnormal_vertex:ax,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:_x,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:vx,cube_vert:Ex,cube_frag:Sx,depth_vert:bx,depth_frag:Tx,distance_vert:wx,distance_frag:Rx,equirect_vert:Ax,equirect_frag:Cx,linedashed_vert:Ix,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:Fx,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:Ox,meshphong_vert:Hx,meshphong_frag:kx,meshphysical_vert:Gx,meshphysical_frag:Vx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:$x,sprite_frag:Kx},ko=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ao(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zt(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Hi});r.uniforms.tEquirect.value=e;let o=new K(i,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=bn),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gr(1,10,null),this._boxMesh=new K(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(s,t,e){return new ko(s,{minFilter:Ps,generateMipmaps:t,type:ln,colorSpace:Qr,depthBuffer:e})}function Sr(s,t,e){return new De({name:s,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Ge,blending:Hi,depthTest:!1,depthWrite:!1})}function Wf(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qx=256,qf=256,jx=512,vu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(zo(6/r),16),Qx),a=Math.min(2*o,qf),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sc(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ki||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zo(i),qf),jx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t_(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ri={basic:{uniforms:_n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:_n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:_n([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:_n([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:_n([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ut(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:_n([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:_n([Lt.points,Lt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:_n([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:_n([Lt.common,Lt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:_n([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:_n([Lt.sprite,Lt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:_n([Lt.common,Lt.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:_n([Lt.lights,Lt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ri.physical={uniforms:_n([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ec={r:0,b:0,g:0},e_=new pe,dp=new $t;dp.set(-1,0,0,0,1,0,0,0,1);function n_(s,t,e,n,i,r){let o=new ut(0),a=i===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function x(L){let E=L.isScene===!0?L.background:null;if(E&&E.isTexture){let _=E.mapping;(_===ki||_===ls||_===Io||_===Po)&&L.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(L):E=t.get(E)}return E}function m(L){let E=L.background,_=f.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(L,_));let y=L.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==y){let P=E.image;if(!(P&&(E.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new vu(s)),_.renderTarget=p.fromTexture(E,y,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function g(L){let E=!1,_=x(L);_===null?C(o,a):_&&_.isColor&&(C(_,1),E=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(L,E){let _=x(E);_&&_.isCubeTexture?(h===void 0&&(h=new K(new zt(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Ds(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(dp),h.material.toneMapped=de.getTransfer(_.colorSpace)!==xe,(c!==_||u!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,d=s.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new K(new Ae(2,2),new De({name:"BackgroundMaterial",uniforms:Ds(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function C(L,E){L.getRGB(ec,mu(s)),e.buffers.color.setClear(ec.r,ec.g,ec.b,E,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(L,E=1){o.set(L),a=E,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,C(o,a)},render:g,addToRenderList:M,dispose:S}}function i_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(O,q,G,V,Q){let st=!1,Y=u(O,V,G,q);r!==Y&&(r=Y,h(r.object)),st=f(O,V,G,Q),st&&p(O,V,G,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,S(O,q,G,V),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return s.createVertexArray()}function h(O){return s.bindVertexArray(O)}function c(O){return s.deleteVertexArray(O)}function u(O,q,G,V){let Q=V.wireframe===!0,st=n[q.id];st===void 0&&(st={},n[q.id]=st);let Y=O.isInstancedMesh===!0?O.id:0,ot=st[Y];ot===void 0&&(ot={},st[Y]=ot);let nt=ot[G.id];nt===void 0&&(nt={},ot[G.id]=nt);let lt=nt[Q];return lt===void 0&&(lt=d(l()),nt[Q]=lt),lt}function d(O){let q=[],G=[],V=[];for(let Q=0;Q<e;Q++)q[Q]=0,G[Q]=0,V[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:G,attributeDivisors:V,object:O,attributes:{},index:null}}function f(O,q,G,V){let Q=r.attributes,st=q.attributes,Y=0,ot=G.getAttributes();for(let nt in ot)if(ot[nt].location>=0){let ct=Q[nt],wt=st[nt];if(wt===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(wt=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(wt=O.instanceColor)),ct===void 0||ct.attribute!==wt||wt&&ct.data!==wt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function p(O,q,G,V){let Q={},st=q.attributes,Y=0,ot=G.getAttributes();for(let nt in ot)if(ot[nt].location>=0){let ct=st[nt];ct===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor));let wt={};wt.attribute=ct,ct&&ct.data&&(wt.data=ct.data),Q[nt]=wt,Y++}r.attributes=Q,r.attributesNum=Y,r.index=V}function x(){let O=r.newAttributes;for(let q=0,G=O.length;q<G;q++)O[q]=0}function m(O){g(O,0)}function g(O,q){let G=r.newAttributes,V=r.enabledAttributes,Q=r.attributeDivisors;G[O]=1,V[O]===0&&(s.enableVertexAttribArray(O),V[O]=1),Q[O]!==q&&(s.vertexAttribDivisor(O,q),Q[O]=q)}function M(){let O=r.newAttributes,q=r.enabledAttributes;for(let G=0,V=q.length;G<V;G++)q[G]!==O[G]&&(s.disableVertexAttribArray(G),q[G]=0)}function C(O,q,G,V,Q,st,Y){Y===!0?s.vertexAttribIPointer(O,q,G,Q,st):s.vertexAttribPointer(O,q,G,V,Q,st)}function S(O,q,G,V){x();let Q=V.attributes,st=G.getAttributes(),Y=q.defaultAttributeValues;for(let ot in st){let nt=st[ot];if(nt.location>=0){let lt=Q[ot];if(lt===void 0&&(ot==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),ot==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),lt!==void 0){let ct=lt.normalized,wt=lt.itemSize,w=t.get(lt);if(w===void 0)continue;let A=w.buffer,N=w.type,U=w.bytesPerElement,I=N===s.INT||N===s.UNSIGNED_INT||lt.gpuType===_l;if(lt.isInterleavedBufferAttribute){let T=lt.data,B=T.isInterleavedBuffer===!0?T.stride:T.itemSize,Z=lt.offset;if(T.isInstancedInterleavedBuffer||T.isInstancedBufferAttribute){for(let tt=0;tt<nt.locationSize;tt++)g(nt.location+tt,T.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let tt=0;tt<nt.locationSize;tt++)m(nt.location+tt);s.bindBuffer(s.ARRAY_BUFFER,A);for(let tt=0;tt<nt.locationSize;tt++)C(nt.location+tt,wt/nt.locationSize,N,ct,B*U,(Z+wt/nt.locationSize*tt)*U,I)}else{if(lt.isInstancedBufferAttribute){for(let T=0;T<nt.locationSize;T++)g(nt.location+T,lt.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let T=0;T<nt.locationSize;T++)m(nt.location+T);s.bindBuffer(s.ARRAY_BUFFER,A);for(let T=0;T<nt.locationSize;T++)C(nt.location+T,wt/nt.locationSize,N,ct,wt*U,wt/nt.locationSize*T*U,I)}}else if(Y!==void 0){let ct=Y[ot];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(nt.location,ct);break;case 3:s.vertexAttrib3fv(nt.location,ct);break;case 4:s.vertexAttrib4fv(nt.location,ct);break;default:s.vertexAttrib1fv(nt.location,ct)}}}}M()}function L(){P();for(let O in n){let q=n[O];for(let G in q){let V=q[G];for(let Q in V){let st=V[Q];for(let Y in st)c(st[Y].object),delete st[Y];delete V[Q]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let q=n[O.id];for(let G in q){let V=q[G];for(let Q in V){let st=V[Q];for(let Y in st)c(st[Y].object),delete st[Y];delete V[Q]}}delete n[O.id]}function _(O){for(let q in n){let G=n[q];for(let V in G){let Q=G[V];if(Q[O.id]===void 0)continue;let st=Q[O.id];for(let Y in st)c(st[Y].object),delete st[Y];delete Q[O.id]}}}function y(O){for(let q in n){let G=n[q],V=O.isInstancedMesh===!0?O.id:0,Q=G[V];if(Q!==void 0){for(let st in Q){let Y=Q[st];for(let ot in Y)c(Y[ot].object),delete Y[ot];delete Q[st]}delete G[V],Object.keys(G).length===0&&delete n[q]}}}function P(){D(),o=!0,r!==i&&(r=i,h(r.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:D,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function s_(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function r_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==hi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let y=_===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==An&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Gt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:L,samples:E}}function o_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ai,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?c(null):h();else{let M=r?0:n,C=M*4,S=g.clippingState||null;l.value=S,S=c(p,d,C,f);for(let L=0;L!==C;++L)S[L]=e[L];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,S=f;C!==x;++C,S+=4)o.copy(u[C]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Yf=256,a_=3,l_=20,fp=256,pp=16,c_=3,h_=new v,u_=new ut,Er=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=h_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(u_));let m=new gr(n,i,c);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,zo(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===ls?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-a_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=f_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-c_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(fp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function f_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function p_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function m_(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Io||f===Po)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Io||f===Po,x=f===ki||f===ls;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Er(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Er(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function a(d,f){return f===Io?d.mapping=ki:f===Po&&(d.mapping=ls),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function g_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&xi("WebGLRenderer: "+n+" extension not supported."),i}}}function x_(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function c(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,C=m.count>=65535?hr:cr,S=new C(Math.ceil(M/3)*6,1),L=S.array;if(x!==null){let _=x.array;g=x.version;for(let y=0,P=0;y<M;y+=3){let D=_[y+0],O=_[y+1],q=_[y+2];L[P++]=D,L[P++]=O,L[P++]=O,L[P++]=q,L[P++]=q,L[P++]=D}}else{g=m.version;for(let _=0,y=0;_<M;_+=3){let P=_+0,D=_+1,O=_+2;L[y++]=P,L[y++]=D,L[y++]=D,L[y++]=O,L[y++]=O,L[y++]=P}}S.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function __(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function y_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function M_(s,t,e){let n=new WeakMap,i=new Re;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let S=a.attributes.position.count*C,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*u),_=new eo(E,S,L,u);_.type=An,_.needsUpdate=!0;let y=C*4;for(let D=0;D<u;D++){let O=m[D],q=g[D],G=M[D],V=S*L*4*D;for(let Q=0;Q<O.count;Q++){let st=Q*y;f===!0&&(i.fromBufferAttribute(O,Q),E[V+st+0]=i.x,E[V+st+1]=i.y,E[V+st+2]=i.z,E[V+st+3]=0),p===!0&&(i.fromBufferAttribute(q,Q),E[V+st+4]=i.x,E[V+st+5]=i.y,E[V+st+6]=i.z,E[V+st+7]=0),x===!0&&(i.fromBufferAttribute(G,Q),E[V+st+8]=i.x,E[V+st+9]=i.y,E[V+st+10]=i.z,E[V+st+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new yt(S,L)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function v_(s,t,e,n,i){let r=new WeakMap;function o(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var E_={[bo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Is]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function S_(s,t,e,n,i,r){let o=new Qe(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new _e;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new K(c,u),f=new As(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,C=[],S=!1,L=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let y=0;y<C.length;y++){let P=C[y];P.setSize&&P.setSize(E,_)}},this.setEffects=function(E){C=E,S=C.length>0&&C[0].isRenderPass===!0;let _=o.width,y=o.height;C.length>0&&a===null&&(a=new Qe(_,y,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(_,y,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&C.some(D=>D.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new zi(_,y),r===!0&&(h.format=Ti,h.type=Ls)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let D=0;D<C.length;D++){let O=C[D];O.setSize&&O.setSize(_,y),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(E,_){if(m||E.toneMapping===bi&&C.length===0)return!1;if(M=_,_!==null){let y=_.width,P=_.height;(o.width!==y||o.height!==P)&&this.setSize(y,P)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),y=(_-L)/1e3;L=_;let P=o,D=a;for(let O=0;O<C.length;O++){let q=C[O];q.enabled!==!1&&(q.render(E,D,P,y),q.needsSwap!==!1&&(P=D,D=D===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},de.getTransfer(p)===xe&&(u.defines.SRGB_TRANSFER="");let O=E_[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,E.setRenderTarget(M),E.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var mp=new Tn,gp=new zi(1,1),xp=new lo(1),_p=new eo,yp=new Xa,Mp=new ao,Zf=[],Jf=[],$f=new Float32Array(16),Kf=new Float32Array(9),Qf=new Float32Array(4);function br(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Zf[i];if(r===void 0&&(r=new Float32Array(i),Zf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oc(s,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function b_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function w_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function R_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function A_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Qf.set(n),s.uniformMatrix2fv(this.addr,!1,Qf),tn(e,n)}}function C_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;Kf.set(n),s.uniformMatrix3fv(this.addr,!1,Kf),tn(e,n)}}function I_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(je(e,n))return;$f.set(n),s.uniformMatrix4fv(this.addr,!1,$f),tn(e,n)}}function P_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function D_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function N_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function U_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function F_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function B_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function ac(s){return s.version===0&&(s.compareFunction=cu,s.needsUpdate=!0),s}function O_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ac(gp):r=mp,e.setTexture2D(t||r,i)}function H_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yp,i)}function k_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ac(xp):r=Mp,e.setTextureCube(t||r,i)}function G_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_p,i)}function V_(s){switch(s){case 5126:return b_;case 35664:return T_;case 35665:return w_;case 35666:return R_;case 35674:return A_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(s,t){s.uniform1fv(this.addr,t)}function X_(s,t){let e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function q_(s,t){let e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function Y_(s,t){let e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function Z_(s,t){let e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function J_(s,t){let e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $_(s,t){let e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function K_(s,t){s.uniform1iv(this.addr,t)}function Q_(s,t){s.uniform2iv(this.addr,t)}function j_(s,t){s.uniform3iv(this.addr,t)}function ty(s,t){s.uniform4iv(this.addr,t)}function ey(s,t){s.uniform1uiv(this.addr,t)}function ny(s,t){s.uniform2uiv(this.addr,t)}function iy(s,t){s.uniform3uiv(this.addr,t)}function sy(s,t){s.uniform4uiv(this.addr,t)}function ry(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ac(gp):o=mp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function oy(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||yp,r[o])}function ay(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ac(xp):o=Mp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function ly(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);je(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_p,r[o])}function cy(s){switch(s){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return j_;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V_(e.type)}},Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function jf(s,t){s.seq.push(t),s.map[t.id]=t}function hy(s,t,e){let n=s.name,i=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),o=yu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){jf(e,h===void 0?new Eu(a,s,t):new Su(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new bu(a),jf(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);hy(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function tp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var uy=37297,dy=0;function fy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ep=new $t;function py(s){de._getMatrix(ep,de.workingColorSpace,s);let t=`mat3( ${ep.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case jr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function np(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fy(s.getShaderSource(t),a)}else return r}function my(s,t){let e=py(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[bo]:"Linear",[To]:"Reinhard",[wo]:"Cineon",[Is]:"ACESFilmic",[Ao]:"AgX",[Co]:"Neutral",[Ro]:"Custom"};function xy(s,t){let e=gy[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new v;function _y(){de.getLuminanceCoefficients(nc);let s=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function My(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ho(s){return s!==""}function ip(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(s){return s.replace(Ey,Sy)}function Sy(s,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(s){return s.replace(by,Ty)}function Ty(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function op(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var wy={[Eo]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Ry(s){return wy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[ls]:"ENVMAP_MODE_REFRACTION"};function Cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[So]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function Py(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[s.combine]||"ENVMAP_BLENDING_NONE"}function Ly(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ry(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Cy(e),u=Py(e),d=yy(e),f=My(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(x=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?oe.tonemapping_pars_fragment:"",e.toneMapping!==bi?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Tu(o),o=ip(o,e),o=sp(o,e),a=Tu(a),a=ip(a,e),a=sp(a,e),o=rp(o),a=rp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,C=g+m+a,S=tp(i,i.VERTEX_SHADER,M),L=tp(i,i.FRAGMENT_SHADER,C);i.attachShader(p,S),i.attachShader(p,L),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(D){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(p)||"",q=i.getShaderInfoLog(S)||"",G=i.getShaderInfoLog(L)||"",V=O.trim(),Q=q.trim(),st=G.trim(),Y=!0,ot=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,L);else{let nt=np(i,S,"vertex"),lt=np(i,L,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+nt+`
`+lt)}else V!==""?Gt("WebGLProgram: Program Info Log:",V):(Q===""||st==="")&&(ot=!1);ot&&(D.diagnostics={runnable:Y,programLog:V,vertexShader:{log:Q,prefix:x},fragmentShader:{log:st,prefix:m}})}i.deleteShader(S),i.deleteShader(L),_=new vr(i,p),y=vy(i,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,uy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=L,this}var Dy=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Ny(s){return s===cs||s===Fo||s===Bo}function Uy(s,t,e,n,i,r){let o=new no,a=new wu,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,P,D,O,q){let G=D.fog,V=O.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||Q,st),ot=d[_.type],nt=n.precision;_.precision!==null&&(nt=n.getMaxPrecision(_.precision),nt!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",nt,"instead."));let lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ct=lt!==void 0?lt.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let w,A,N,U;if(ot){let Pt=Ri[ot];w=Pt.vertexShader,A=Pt.fragmentShader}else{w=_.vertexShader,A=_.fragmentShader;let Pt=a.getVertexShaderStage(_),se=a.getFragmentShaderStage(_);a.update(_,Pt,se),N=Pt.id,U=se.id}let I=s.getRenderTarget(),T=s.state.buffers.depth.getReversed(),B=O.isInstancedMesh===!0,Z=O.isBatchedMesh===!0,tt=!!_.map,At=!!_.matcap,Wt=!!Y,ee=Wt&&Y.isPMREMTexture===!0,Te=!!_.aoMap,ge=!!_.lightMap,En=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,ti=!!_.displacementMap,an=!!_.emissiveMap,Dn=!!_.metalnessMap,Vn=!!_.roughnessMap,Wn=_.anisotropy>0,X=_.clearcoat>0,Xn=_.diffuseRoughness>0,Ue=_.dispersion>0,Fe=_.retroreflectivity>0,Et=_.iridescence>0,Je=_.sheen>0,qt=_.transmission>0,Kt=Wn&&!!_.anisotropyMap,F=X&&!!_.clearcoatMap,b=X&&!!_.clearcoatNormalMap,J=X&&!!_.clearcoatRoughnessMap,ft=Xn&&!!_.diffuseRoughnessMap,ht=Et&&!!_.iridescenceMap,Mt=Et&&!!_.iridescenceThicknessMap,St=Je&&!!_.sheenColorMap,rt=Je&&!!_.sheenRoughnessMap,at=!!_.specularMap,vt=!!_.specularColorMap,Nt=!!_.specularIntensityMap,k=qt&&!!_.transmissionMap,it=qt&&!!_.thicknessMap,pt=!!_.gradientMap,xt=!!_.alphaMap,Rt=_.alphaTest>0,It=!!_.alphaHash,Yt=!!_.extensions,mt=bi;_.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(mt=s.toneMapping);let ne=ee?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ht={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:w,fragmentShader:A,defines:_.defines,customVertexShaderID:N,customFragmentShaderID:U,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:nt,batching:Z,batchingColor:Z&&O._colorsTexture!==null,instancing:B,instancingColor:B&&O.instanceColor!==null,instancingMorph:B&&O.morphTexture!==null,outputColorSpace:I===null?s.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:At,envMap:Wt,envMapMode:Wt&&Y.mapping,envMapPMREM:ee,envMapMaxLod:ee?ne.length-1:null,envMapSize:ee?ne[0].width:null,aoMap:Te,lightMap:ge,bumpMap:En,normalMap:Se,displacementMap:ti,emissiveMap:an,normalMapObjectSpace:Se&&_.normalMapType===Rf,normalMapTangentSpace:Se&&_.normalMapType===yr,packedNormalMap:Se&&_.normalMapType===yr&&Ny(_.normalMap.format),metalnessMap:Dn,roughnessMap:Vn,anisotropy:Wn,anisotropyMap:Kt,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:Xn,diffuseRoughnessMap:ft,dispersion:Ue,retroreflection:Fe,iridescence:Et,iridescenceMap:ht,iridescenceThicknessMap:Mt,sheen:Je,sheenColorMap:St,sheenRoughnessMap:rt,specularMap:at,specularColorMap:vt,specularIntensityMap:Nt,transmission:qt,transmissionMap:k,thicknessMap:it,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Si&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Rt,alphaHash:It,combine:_.combine,mapUv:tt&&f(_.map.channel),aoMapUv:Te&&f(_.aoMap.channel),lightMapUv:ge&&f(_.lightMap.channel),bumpMapUv:En&&f(_.bumpMap.channel),normalMapUv:Se&&f(_.normalMap.channel),displacementMapUv:ti&&f(_.displacementMap.channel),emissiveMapUv:an&&f(_.emissiveMap.channel),metalnessMapUv:Dn&&f(_.metalnessMap.channel),roughnessMapUv:Vn&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:F&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(_.sheenRoughnessMap.channel),specularMapUv:at&&f(_.specularMap.channel),specularColorMapUv:vt&&f(_.specularColorMap.channel),specularIntensityMapUv:Nt&&f(_.specularIntensityMap.channel),transmissionMapUv:k&&f(_.transmissionMap.channel),thicknessMapUv:it&&f(_.thicknessMap.channel),alphaMapUv:xt&&f(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Se||Wn),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(tt||xt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:T,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:an&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(y,_),g(y,_)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let y=d[_.type],P;if(y){let D=Ri[y];P=Vi.clone(D.uniforms)}else P=_.uniforms;return P}function C(_,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new Ly(s,y,_,i),h.push(P),c.set(y,P)),P}function S(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function L(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:C,releaseProgram:S,releaseShaderCache:L,programs:h,dispose:E}}function Fy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function By(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ap(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),t++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let C=a(d,f,p,x,m,g);p.transmission>0?n.push(C):p.transparent===!0?i.push(C):e.push(C)}function h(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function c(d,f){e.length>1&&e.sort(d||By),n.length>1&&n.sort(f||ap),i.length>1&&i.sort(f||ap)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:u,sort:c}}function zy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new lp,s.set(n,[o])):i>=r.length?(o=new lp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Oy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new v,color:new ut};break;case"SpotLight":e={position:new v,direction:new v,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new v,halfWidth:new v,halfHeight:new v};break}return s[t.id]=e,e}}}function Hy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ky=0;function Gy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vy(s){let t=new Oy,e=Hy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new v,r=new pe,o=new pe;function a(h){let c=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,M=0,C=0,S=0,L=0,E=0,_=0,y=0,P=0;h.sort(Gy);for(let O=0,q=h.length;O<q;O++){let G=h[O],V=G.color,Q=G.intensity,st=G.distance,Y=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===cs?Y=G.shadow.map.texture:Y=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)c+=V.r*Q,u+=V.g*Q,d+=V.b*Q;else if(G.isSunLight){let ot=t.get(G);if(ot.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let nt=G.shadow,lt=e.get(G);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=Y;let ct=nt.getViewportCount();for(let wt=0;wt<ct;wt++)n.sunShadowMatrix[x+wt]=nt.getMatrix(wt),n.sunShadowCascade[x+wt]=nt._cascadeData[wt];x+=ct,p++}n.sun[f]=ot,f++}else if(G.isDirectionalLight){let ot=t.get(G);if(ot.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let nt=G.shadow,lt=e.get(G);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=G.shadow.matrix,L++}n.directional[m]=ot,m++}else if(G.isSpotLight){let ot=t.get(G);ot.position.setFromMatrixPosition(G.matrixWorld),ot.color.copy(V).multiplyScalar(Q),ot.distance=st,ot.coneCos=Math.cos(G.angle),ot.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ot.decay=G.decay,n.spot[M]=ot;let nt=G.shadow;if(G.map&&(n.spotLightMap[y]=G.map,y++,nt.updateMatrices(G),G.castShadow&&P++),n.spotLightMatrix[M]=nt.matrix,G.castShadow){let lt=e.get(G);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,n.spotShadow[M]=lt,n.spotShadowMap[M]=Y,_++}M++}else if(G.isRectAreaLight){let ot=t.get(G);ot.color.copy(V).multiplyScalar(Q),ot.halfWidth.set(G.width*.5,0,0),ot.halfHeight.set(0,G.height*.5,0),n.rectArea[C]=ot,C++}else if(G.isPointLight){let ot=t.get(G);if(ot.color.copy(G.color).multiplyScalar(G.intensity),ot.distance=G.distance,ot.decay=G.decay,G.castShadow){let nt=G.shadow,lt=e.get(G);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,lt.shadowCameraNear=nt.camera.near,lt.shadowCameraFar=nt.camera.far,n.pointShadow[g]=lt,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=G.shadow.matrix,E++}n.point[g]=ot,g++}else if(G.isHemisphereLight){let ot=t.get(G);ot.skyColor.copy(G.color).multiplyScalar(Q),ot.groundColor.copy(G.groundColor).multiplyScalar(Q),n.hemi[S]=ot,S++}}C>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==C||D.hemiLength!==S||D.numSunShadows!==p||D.numDirectionalShadows!==L||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=C,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=M,D.rectAreaLength=C,D.hemiLength=S,D.numSunShadows=p,D.numDirectionalShadows=L,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=y,n.version=ky++)}function l(h,c){let u=0,d=0,f=0,p=0,x=0,m=0,g=c.matrixWorldInverse;for(let M=0,C=h.length;M<C;M++){let S=h[M];if(S.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),d++}else if(S.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(i),L.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let L=n.rectArea[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function cp(s){let t=new Vy(s),e=[],n=[],i=[];function r(u){c.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Wy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new cp(s),t.set(i,[a])):r>=o.length?(a=new cp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`,Yy=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],Zy=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],hp=new pe,Oo=new v,Mu=new v;function Jy(s,t,e){let n=new es,i=new yt,r=new yt,o=new Re,a=new sl,l=new rl,h={},c=e.maxTextureSize,u={[as]:Ge,[Ge]:as,[jt]:jt},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new K(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let g=this.type;this.render=function(E,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===sf&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let P=s.getRenderTarget(),D=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),q=s.state;q.setBlending(Hi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Q=>Q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Q=E.length;V<Q;V++){let st=E[V],Y=st.shadow;if(Y===void 0){Gt("WebGLShadowMap:",st,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let ot=Y.getFrameExtents();i.multiply(ot),r.copy(Y.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/ot.x),i.x=r.x*ot.x,Y.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/ot.y),i.y=r.y*ot.y,Y.mapSize.y=r.y));let nt=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=nt,Y.map===null||G===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===xr){if(st.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Qe(i.x,i.y,{format:cs,type:ln,minFilter:bn,magFilter:bn,generateMipmaps:!1}),Y.map.texture.name=st.name+".shadowMap",Y.map.depthTexture=new zi(i.x,i.y,An),Y.map.depthTexture.name=st.name+".shadowMapDepth",Y.map.depthTexture.format=_i,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=He,Y.map.depthTexture.magFilter=He}else st.isPointLight?(Y.map=new ko(i.x),Y.map.depthTexture=new lo(i.x,ci)):(Y.map=new Qe(i.x,i.y),Y.map.depthTexture=new zi(i.x,i.y,ci)),Y.map.depthTexture.name=st.name+".shadowMap",Y.map.depthTexture.format=_i,this.type===Eo?(Y.map.depthTexture.compareFunction=nt?lu:au,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=He,Y.map.depthTexture.magFilter=He);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();st.isPointLight!==!0&&Y.updateMatrices(st,y);let ct=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:y.layers;for(let wt=0;wt<lt;wt++){let w=Y.getCamera(wt);if(st.isPointLight){let A=Y.camera,N=Y.matrix,U=st.distance||A.far;U!==A.far&&(A.far=U,A.updateProjectionMatrix()),Oo.setFromMatrixPosition(st.matrixWorld),A.position.copy(Oo),Mu.copy(A.position),Mu.add(Yy[wt]),A.up.copy(Zy[wt]),A.lookAt(Mu),A.updateMatrixWorld(),N.makeTranslation(-Oo.x,-Oo.y,-Oo.z),hp.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(hp,A.coordinateSystem,A.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(Y.map),s.clear());let A=Y.getViewport(wt);o.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),q.viewport(o)}n=Y.getFrustum(wt),S(_,y,w,st,ct,this.type)}Y.isPointLightShadow!==!0&&this.type===xr&&M(Y,y),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,D,O)};function M(E,_){let y=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Qe(i.x,i.y,{format:cs,type:ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,y,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,y,f,x,null)}function C(E,_,y,P){let D=null,O=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)D=O;else if(D=y.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let q=D.uuid,G=_.uuid,V=h[q];V===void 0&&(V={},h[q]=V);let Q=V[G];Q===void 0&&(Q=D.clone(),V[G]=Q,_.addEventListener("dispose",L)),D=Q}if(D.visible=_.visible,D.wireframe=_.wireframe,P===xr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:u[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let q=s.properties.get(D);q.light=y}return D}function S(E,_,y,P,D,O){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===xr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let V=t.update(E),Q=E.material;if(Array.isArray(Q)){let st=V.groups;for(let Y=0,ot=st.length;Y<ot;Y++){let nt=st[Y],lt=Q[nt.materialIndex];if(lt&&lt.visible){let ct=C(E,lt,P,O);E.onBeforeShadow(s,E,_,y,V,ct,nt),s.renderBufferDirect(y,null,V,ct,E,nt),E.onAfterShadow(s,E,_,y,V,ct,nt)}}}else if(Q.visible){let st=C(E,Q,P,O);E.onBeforeShadow(s,E,_,y,V,st,null),s.renderBufferDirect(y,null,V,st,E,null),E.onAfterShadow(s,E,_,y,V,st,null)}}let G=E.children;for(let V=0,Q=G.length;V<Q;V++)S(G[V],_,y,P,D,O)}function L(E){E.target.removeEventListener("dispose",L);for(let y in h){let P=h[y],D=E.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}}function $y(s,t){function e(){let k=!1,it=new Re,pt=null,xt=new Re(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!k&&(s.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,It,Yt,mt,ne){ne===!0&&(Rt*=mt,It*=mt,Yt*=mt),it.set(Rt,It,Yt,mt),xt.equals(it)===!1&&(s.clearColor(Rt,It,Yt,mt),xt.copy(it))},reset:function(){k=!1,pt=null,xt.set(-1,0,0,0)}}}function n(){let k=!1,it=!1,pt=null,xt=null,Rt=null;return{setReversed:function(It){if(it!==It){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),it=It;let mt=Rt;Rt=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(It){It?T(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(It){pt!==It&&!k&&(s.depthMask(It),pt=It)},setFunc:function(It){if(it&&(It=zf[It]),xt!==It){switch(It){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case Ba:s.depthFunc(s.EQUAL);break;case za:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=It}},setLocked:function(It){k=It},setClear:function(It){Rt!==It&&(Rt=It,it&&(It=1-It),s.clearDepth(It))},reset:function(){k=!1,pt=null,xt=null,Rt=null,it=!1}}}function i(){let k=!1,it=null,pt=null,xt=null,Rt=null,It=null,Yt=null,mt=null,ne=null;return{setTest:function(Ht){k||(Ht?T(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!k&&(s.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Pt,se){(pt!==Ht||xt!==Pt||Rt!==se)&&(s.stencilFunc(Ht,Pt,se),pt=Ht,xt=Pt,Rt=se)},setOp:function(Ht,Pt,se){(It!==Ht||Yt!==Pt||mt!==se)&&(s.stencilOp(Ht,Pt,se),It=Ht,Yt=Pt,mt=se)},setLocked:function(Ht){k=Ht},setClear:function(Ht){ne!==Ht&&(s.clearStencil(Ht),ne=Ht)},reset:function(){k=!1,it=null,pt=null,xt=null,Rt=null,It=null,Yt=null,mt=null,ne=null}}}let r=new e,o=new n,a=new i,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,C=null,S=null,L=null,E=null,_=null,y=new ut(0,0,0),P=0,D=!1,O=null,q=null,G=null,V=null,Q=null,st=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ot=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Y=ot>=1):nt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Y=ot>=2);let lt=null,ct={},wt=s.getParameter(s.SCISSOR_BOX),w=s.getParameter(s.VIEWPORT),A=new Re().fromArray(wt),N=new Re().fromArray(w);function U(k,it,pt,xt){let Rt=new Uint8Array(4),It=s.createTexture();s.bindTexture(k,It),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<pt;Yt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(it+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return It}let I={};I[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),I[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),I[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),T(s.DEPTH_TEST),o.setFunc(ir),Se(!1),ti(Zh),T(s.CULL_FACE),ge(Hi);function T(k){c[k]!==!0&&(s.enable(k),c[k]=!0)}function B(k){c[k]!==!1&&(s.disable(k),c[k]=!1)}function Z(k,it){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===it&&d[s.READ_FRAMEBUFFER]===it?!1:(s.bindFramebuffer(s.FRAMEBUFFER,it),d[s.DRAW_FRAMEBUFFER]=it,d[s.READ_FRAMEBUFFER]=it,!0):d[k]===it?!1:(s.bindFramebuffer(k,it),d[k]=it,!0)}function tt(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function At(k,it){let pt=p,xt=!1;if(k){pt=f.get(it),pt===void 0&&(pt=[],f.set(it,pt));let Rt=k.textures;if(pt.length!==Rt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let It=0,Yt=Rt.length;It<Yt;It++)pt[It]=s.COLOR_ATTACHMENT0+It;pt.length=Rt.length,xt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,xt=!0);xt&&s.drawBuffers(pt)}function Wt(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let ee={[Cs]:s.FUNC_ADD,[of]:s.FUNC_SUBTRACT,[af]:s.FUNC_REVERSE_SUBTRACT};ee[lf]=s.MIN,ee[cf]=s.MAX;let Te={[hf]:s.ZERO,[uf]:s.ONE,[df]:s.SRC_COLOR,[Kh]:s.SRC_ALPHA,[_f]:s.SRC_ALPHA_SATURATE,[gf]:s.DST_COLOR,[pf]:s.DST_ALPHA,[ff]:s.ONE_MINUS_SRC_COLOR,[Qh]:s.ONE_MINUS_SRC_ALPHA,[xf]:s.ONE_MINUS_DST_COLOR,[mf]:s.ONE_MINUS_DST_ALPHA,[yf]:s.CONSTANT_COLOR,[Mf]:s.ONE_MINUS_CONSTANT_COLOR,[vf]:s.CONSTANT_ALPHA,[Ef]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(k,it,pt,xt,Rt,It,Yt,mt,ne,Ht){if(k===Hi){m===!0&&(B(s.BLEND),m=!1);return}if(m===!1&&(T(s.BLEND),m=!0),k!==rf){if(k!==g||Ht!==D){if((M!==Cs||L!==Cs)&&(s.blendEquation(s.FUNC_ADD),M=Cs,L=Cs),Ht)switch(k){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case te:s.blendFunc(s.ONE,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Zt("WebGLState: Invalid blending: ",k);break}else switch(k){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case te:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",k);break}C=null,S=null,E=null,_=null,y.set(0,0,0),P=0,g=k,D=Ht}return}Rt=Rt||it,It=It||pt,Yt=Yt||xt,(it!==M||Rt!==L)&&(s.blendEquationSeparate(ee[it],ee[Rt]),M=it,L=Rt),(pt!==C||xt!==S||It!==E||Yt!==_)&&(s.blendFuncSeparate(Te[pt],Te[xt],Te[It],Te[Yt]),C=pt,S=xt,E=It,_=Yt),(mt.equals(y)===!1||ne!==P)&&(s.blendColor(mt.r,mt.g,mt.b,ne),y.copy(mt),P=ne),g=k,D=!1}function En(k,it){k.side===jt?B(s.CULL_FACE):T(s.CULL_FACE);let pt=k.side===Ge;it&&(pt=!pt),Se(pt),k.blending===Si&&k.transparent===!1?ge(Hi):ge(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let xt=k.stencilWrite;a.setTest(xt),xt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?T(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(k){O!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),O=k)}function ti(k){k!==ef?(T(s.CULL_FACE),k!==q&&(k===Zh?s.cullFace(s.BACK):k===nf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),q=k}function an(k){k!==G&&(Y&&s.lineWidth(k),G=k)}function Dn(k,it,pt){k?(T(s.POLYGON_OFFSET_FILL),(V!==it||Q!==pt)&&(V=it,Q=pt,o.getReversed()&&(it=-it,pt=-pt),s.polygonOffset(it,pt))):B(s.POLYGON_OFFSET_FILL)}function Vn(k){k?T(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function Wn(k){k===void 0&&(k=s.TEXTURE0+st-1),lt!==k&&(s.activeTexture(k),lt=k)}function X(k,it,pt){pt===void 0&&(lt===null?pt=s.TEXTURE0+st-1:pt=lt);let xt=ct[pt];xt===void 0&&(xt={type:void 0,texture:void 0},ct[pt]=xt),(xt.type!==k||xt.texture!==it)&&(lt!==pt&&(s.activeTexture(pt),lt=pt),s.bindTexture(k,it||I[k]),xt.type=k,xt.texture=it)}function Xn(){let k=ct[lt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ue(){try{s.compressedTexImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Fe(){try{s.compressedTexImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Et(){try{s.texSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Je(){try{s.texSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function F(){try{s.texStorage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function b(){try{s.texStorage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function J(){try{s.texImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ft(){try{s.texImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ht(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function Mt(k,it){u[k]!==it&&(s.pixelStorei(k,it),u[k]=it)}function St(k){A.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),A.copy(k))}function rt(k){N.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),N.copy(k))}function at(k,it){let pt=h.get(it);pt===void 0&&(pt=new WeakMap,h.set(it,pt));let xt=pt.get(k);xt===void 0&&(xt=s.getUniformBlockIndex(it,k.name),s.uniformBlockBinding(it,xt,xt),pt.set(k,xt))}function vt(k,it,pt){let Rt=h.get(it).get(k);l[Rt]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,pt),l[Rt]=pt)}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},lt=null,ct={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,C=null,S=null,L=null,E=null,_=null,y=new ut(0,0,0),P=0,D=!1,O=null,q=null,G=null,V=null,Q=null,A.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:T,disable:B,bindFramebuffer:Z,getBoundFramebuffer:tt,drawBuffers:At,useProgram:Wt,setBlending:ge,setMaterial:En,setFlipSided:Se,setCullFace:ti,setLineWidth:an,setPolygonOffset:Dn,setScissorTest:Vn,activeTexture:Wn,bindTexture:X,unbindTexture:Xn,compressedTexImage2D:Ue,compressedTexImage3D:Fe,texImage2D:J,texImage3D:ft,pixelStorei:Mt,getParameter:ht,updateUBOMapping:at,uniformBlockBinding:vt,texStorage2D:F,texStorage3D:b,texSubImage2D:Et,texSubImage3D:Je,compressedTexSubImage2D:qt,compressedTexSubImage3D:Kt,scissor:St,viewport:rt,reset:Nt}}function Ky(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,b){return m?new OffscreenCanvas(F,b):to("canvas")}function M(F,b,J){let ft=1,ht=Kt(F);if((ht.width>J||ht.height>J)&&(ft=J/Math.max(ht.width,ht.height)),ft<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Mt=Math.floor(ft*ht.width),St=Math.floor(ft*ht.height);d===void 0&&(d=g(Mt,St));let rt=b?g(Mt,St):d;return rt.width=Mt,rt.height=St,rt.getContext("2d").drawImage(F,0,0,Mt,St),Gt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Mt+"x"+St+")."),rt}else return"data"in F&&Gt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function C(F){return F.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){s.generateMipmap(F)}function L(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(F,b,J,ft,ht,Mt=!1){if(F!==null){if(s[F]!==void 0)return s[F];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let St;ft&&(St=t.get("EXT_texture_norm16"),St||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=b;if(b===s.RED&&(J===s.FLOAT&&(rt=s.R32F),J===s.HALF_FLOAT&&(rt=s.R16F),J===s.UNSIGNED_BYTE&&(rt=s.R8),J===s.UNSIGNED_SHORT&&St&&(rt=St.R16_EXT),J===s.SHORT&&St&&(rt=St.R16_SNORM_EXT)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(rt=s.R8UI),J===s.UNSIGNED_SHORT&&(rt=s.R16UI),J===s.UNSIGNED_INT&&(rt=s.R32UI),J===s.BYTE&&(rt=s.R8I),J===s.SHORT&&(rt=s.R16I),J===s.INT&&(rt=s.R32I)),b===s.RG&&(J===s.FLOAT&&(rt=s.RG32F),J===s.HALF_FLOAT&&(rt=s.RG16F),J===s.UNSIGNED_BYTE&&(rt=s.RG8),J===s.UNSIGNED_SHORT&&St&&(rt=St.RG16_EXT),J===s.SHORT&&St&&(rt=St.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(rt=s.RG8UI),J===s.UNSIGNED_SHORT&&(rt=s.RG16UI),J===s.UNSIGNED_INT&&(rt=s.RG32UI),J===s.BYTE&&(rt=s.RG8I),J===s.SHORT&&(rt=s.RG16I),J===s.INT&&(rt=s.RG32I)),b===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),J===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),J===s.UNSIGNED_INT&&(rt=s.RGB32UI),J===s.BYTE&&(rt=s.RGB8I),J===s.SHORT&&(rt=s.RGB16I),J===s.INT&&(rt=s.RGB32I)),b===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),J===s.UNSIGNED_INT&&(rt=s.RGBA32UI),J===s.BYTE&&(rt=s.RGBA8I),J===s.SHORT&&(rt=s.RGBA16I),J===s.INT&&(rt=s.RGBA32I)),b===s.RGB&&(J===s.UNSIGNED_SHORT&&St&&(rt=St.RGB16_EXT),J===s.SHORT&&St&&(rt=St.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),b===s.RGBA){let at=Mt?jr:de.getTransfer(ht);J===s.FLOAT&&(rt=s.RGBA32F),J===s.HALF_FLOAT&&(rt=s.RGBA16F),J===s.UNSIGNED_BYTE&&(rt=at===xe?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&St&&(rt=St.RGBA16_EXT),J===s.SHORT&&St&&(rt=St.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(F,b){let J;return F?b===null||b===ci||b===Ls?J=s.DEPTH24_STENCIL8:b===An?J=s.DEPTH32F_STENCIL8:b===_r&&(J=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===Ls?J=s.DEPTH_COMPONENT24:b===An?J=s.DEPTH_COMPONENT32F:b===_r&&(J=s.DEPTH_COMPONENT16),J}function y(F,b){return C(F)===!0||F.isFramebufferTexture&&F.minFilter!==He&&F.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function P(F){let b=new WeakRef(F);n.get(F).__ref=b,p.add(b),x.register(F,b,b)}function D(F){let b=n.get(F).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function O(F){G(F.target)}function q(F){V(F.target)}function G(F){F.removeEventListener("dispose",O),D(F),st(F),F.isVideoTexture&&c.delete(F),F.isHTMLTexture&&u.delete(F)}function V(F){F.removeEventListener("dispose",q),D(F),ot(F)}function Q(){for(let F of p){let b=F.deref();b!==void 0&&(b.isRenderTarget===!0?V(b):G(b))}p.clear(),u.clear()}function st(F){let b=n.get(F);if(b.__webglInit===void 0)return;let J=F.source,ft=f.get(J);if(ft){let ht=ft[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&Y(F),Object.keys(ft).length===0&&f.delete(J)}n.remove(F)}function Y(F){let b=n.get(F);s.deleteTexture(b.__webglTexture);let J=F.source,ft=f.get(J);delete ft[b.__cacheKey],o.memory.textures--}function ot(F){let b=n.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=F.depthTexture;if(J&&J.renderTarget===F&&G(J),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let Mt=0;Mt<b.__webglFramebuffer[ht].length;Mt++)s.deleteFramebuffer(b.__webglFramebuffer[ht][Mt]);else s.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)s.deleteFramebuffer(b.__webglFramebuffer[ht]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ft=F.textures;for(let ht=0,Mt=ft.length;ht<Mt;ht++){let St=n.get(ft[ht]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ft[ht])}n.remove(F)}let nt=0;function lt(){nt=0}function ct(){return nt}function wt(F){nt=F}function w(){let F=nt;return F>=i.maxTextures&&Gt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),nt+=1,F}function A(F){let b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function N(F,b){let J=n.get(F);if(F.isVideoTexture&&Je(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){let ft=F.image;if(ft===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(J,F,b);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function U(F,b){let J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){ge(J,F,b);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function I(F,b){let J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){ge(J,F,b);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function T(F,b){let J=n.get(F);if(F.version>0&&J.__version!==F.version){En(J,F,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}let B={[Ts]:s.REPEAT,[Yn]:s.CLAMP_TO_EDGE,[ka]:s.MIRRORED_REPEAT},Z={[He]:s.NEAREST,[xl]:s.NEAREST_MIPMAP_NEAREST,[tu]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Tf]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},tt={[Cf]:s.NEVER,[cu]:s.ALWAYS,[If]:s.LESS,[au]:s.LEQUAL,[Pf]:s.EQUAL,[lu]:s.GEQUAL,[Lf]:s.GREATER,[Df]:s.NOTEQUAL};function At(F,b){let J=b.magFilter,ft=b.minFilter;if(b.type===An&&b.format!==_i&&b.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((J!==He||ft!==He&&ft!==xl)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=He,ft=ft!==He&&ft!==bn&&b.mipmaps.length>0?xl:He),s.texParameteri(F,s.TEXTURE_WRAP_S,B[b.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,B[b.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,B[b.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Z[J]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Z[ft]),b.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===He||b.minFilter!==tu&&b.minFilter!==Ps||b.type===An&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(F,b){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",O),P(b));let ft=b.source,ht=f.get(ft);ht===void 0&&(ht={},f.set(ft,ht));let Mt=A(b);if(Mt!==F.__cacheKey){ht[Mt]===void 0&&(ht[Mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ht[Mt].usedTimes++;let St=ht[F.__cacheKey];St!==void 0&&(ht[F.__cacheKey].usedTimes--,St.usedTimes===0&&Y(b)),F.__cacheKey=Mt,F.__webglTexture=ht[Mt].texture}return J}function ee(F,b,J){return Math.floor(Math.floor(F/J)/b)}function Te(F,b,J,ft){let Mt=F.updateRanges;if(Mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,J,ft,b.data);else{Mt.sort((Nt,k)=>Nt.start-k.start);let St=0;for(let Nt=1;Nt<Mt.length;Nt++){let k=Mt[St],it=Mt[Nt],pt=k.start+k.count,xt=ee(it.start,b.width,4),Rt=ee(k.start,b.width,4);it.start<=pt+1&&xt===Rt&&ee(it.start+it.count-1,b.width,4)===xt?k.count=Math.max(k.count,it.start+it.count-k.start):(++St,Mt[St]=it)}Mt.length=St+1;let rt=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,k=Mt.length;Nt<k;Nt++){let it=Mt[Nt],pt=Math.floor(it.start/4),xt=Math.ceil(it.count/4),Rt=pt%b.width,It=Math.floor(pt/b.width),Yt=xt,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,Rt,It,Yt,mt,J,ft,b.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,rt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function ge(F,b,J){let ft=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=s.TEXTURE_3D);let ht=Wt(F,b),Mt=b.source;e.bindTexture(ft,F.__webglTexture,s.TEXTURE0+J);let St=n.get(Mt);if(Mt.version!==St.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let mt=de.getPrimaries(de.workingColorSpace),ne=b.colorSpace===Gi?null:de.getPrimaries(b.colorSpace),Ht=b.colorSpace===Gi||mt===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let at=M(b.image,!1,i.maxTextureSize);at=qt(b,at);let vt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),k=E(b.internalFormat,vt,Nt,b.normalized,b.colorSpace,b.isVideoTexture);At(ft,b);let it,pt=b.mipmaps,xt=b.isVideoTexture!==!0,Rt=St.__version===void 0||ht===!0,It=Mt.dataReady,Yt=y(b,at);if(b.isDepthTexture)k=_(b.format===Ti,b.type),Rt&&(xt?e.texStorage2D(s.TEXTURE_2D,1,k,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,k,at.width,at.height,0,vt,Nt,null));else if(b.isDataTexture)if(pt.length>0){xt&&Rt&&e.texStorage2D(s.TEXTURE_2D,Yt,k,pt[0].width,pt[0].height);for(let mt=0,ne=pt.length;mt<ne;mt++)it=pt[mt],xt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,it.width,it.height,vt,Nt,it.data):e.texImage2D(s.TEXTURE_2D,mt,k,it.width,it.height,0,vt,Nt,it.data);b.generateMipmaps=!1}else xt?(Rt&&e.texStorage2D(s.TEXTURE_2D,Yt,k,at.width,at.height),It&&Te(b,at,vt,Nt)):e.texImage2D(s.TEXTURE_2D,0,k,at.width,at.height,0,vt,Nt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xt&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,k,pt[0].width,pt[0].height,at.depth);for(let mt=0,ne=pt.length;mt<ne;mt++)if(it=pt[mt],b.format!==hi)if(vt!==null)if(xt){if(It)if(b.layerUpdates.size>0){let Ht=_u(it.width,it.height,b.format,b.type);for(let Pt of b.layerUpdates){let se=it.data.subarray(Pt*Ht/it.data.BYTES_PER_ELEMENT,(Pt+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Pt,it.width,it.height,1,vt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,at.depth,vt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,k,it.width,it.height,at.depth,0,it.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,at.depth,vt,Nt,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,k,it.width,it.height,at.depth,0,vt,Nt,it.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xt&&Rt&&e.texStorage2D(s.TEXTURE_2D,Yt,k,pt[0].width,pt[0].height);for(let mt=0,ne=pt.length;mt<ne;mt++)it=pt[mt],b.format!==hi?vt!==null?xt?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,k,it.width,it.height,0,it.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,it.width,it.height,vt,Nt,it.data):e.texImage2D(s.TEXTURE_2D,mt,k,it.width,it.height,0,vt,Nt,it.data)}else if(b.isDataArrayTexture)if(xt){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,k,at.width,at.height,at.depth),It)if(b.layerUpdates.size>0){let mt=_u(at.width,at.height,b.format,b.type);for(let ne of b.layerUpdates){let Ht=at.data.subarray(ne*mt/at.data.BYTES_PER_ELEMENT,(ne+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,at.width,at.height,1,vt,Nt,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Nt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,at.width,at.height,at.depth,0,vt,Nt,at.data);else if(b.isData3DTexture)xt?(Rt&&e.texStorage3D(s.TEXTURE_3D,Yt,k,at.width,at.height,at.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Nt,at.data)):e.texImage3D(s.TEXTURE_3D,0,k,at.width,at.height,at.depth,0,vt,Nt,at.data);else if(b.isFramebufferTexture){if(Rt)if(xt)e.texStorage2D(s.TEXTURE_2D,Yt,k,at.width,at.height);else{let mt=at.width,ne=at.height;for(let Ht=0;Ht<Yt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,k,mt,ne,0,vt,Nt,null),mt>>=1,ne>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let mt=s.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==mt){mt.appendChild(at),u.add(b),mt.onpaint=se=>{let Xe=se.changedElements;for(let ei of u)Xe.includes(ei.image)&&(ei.needsUpdate=!0)},mt.requestPaint();return}let ne;try{ne=mt.getElementImageDefaultSize(at)}catch(se){if(se.name!=="InvalidStateError")throw se;mt.requestPaint();return}let Ht=Math.ceil(ne.width),Pt=Math.ceil(ne.height);if(Ht===0||Pt===0)return;(Rt||F.__width!==Ht||F.__height!==Pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ht,Pt,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Ht,F.__height=Pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Ht,height:Pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(xt&&Rt){let mt=Kt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Yt,k,mt.width,mt.height)}for(let mt=0,ne=pt.length;mt<ne;mt++)it=pt[mt],xt?It&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,vt,Nt,it):e.texImage2D(s.TEXTURE_2D,mt,k,vt,Nt,it);b.generateMipmaps=!1}else if(xt){if(Rt){let mt=Kt(at);e.texStorage2D(s.TEXTURE_2D,Yt,k,mt.width,mt.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Nt,at)}else e.texImage2D(s.TEXTURE_2D,0,k,vt,Nt,at);C(b)&&b.mipmapsAutoUpdate===!0&&S(ft),St.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function En(F,b,J){if(b.image.length!==6)return;let ft=Wt(F,b),ht=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+J);let Mt=n.get(ht);if(ht.version!==Mt.__version||ft===!0){e.activeTexture(s.TEXTURE0+J);let St=de.getPrimaries(de.workingColorSpace),rt=b.colorSpace===Gi?null:de.getPrimaries(b.colorSpace),at=b.colorSpace===Gi||St===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,k=[];for(let Pt=0;Pt<6;Pt++)!vt&&!Nt?k[Pt]=M(b.image[Pt],!0,i.maxCubemapSize):k[Pt]=Nt?b.image[Pt].image:b.image[Pt],k[Pt]=qt(b,k[Pt]);let it=k[0],pt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Rt=E(b.internalFormat,pt,xt,b.normalized,b.colorSpace),It=b.isVideoTexture!==!0,Yt=Mt.__version===void 0||ft===!0,mt=ht.dataReady,ne=y(b,it);At(s.TEXTURE_CUBE_MAP,b);let Ht;if(b.isDepthTexture){if(Rt=_(b.format===Ti,b.type),Yt)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,it.width,it.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,it.width,it.height,0,pt,xt,null)}else if(vt){It&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Rt,it.width,it.height);for(let Pt=0;Pt<6;Pt++){Ht=k[Pt].mipmaps;for(let se=0;se<Ht.length;se++){let Xe=Ht[se];b.format!==hi?pt!==null?It?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se,0,0,Xe.width,Xe.height,pt,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se,Rt,Xe.width,Xe.height,0,Xe.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se,0,0,Xe.width,Xe.height,pt,xt,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se,Rt,Xe.width,Xe.height,0,pt,xt,Xe.data)}}}else{if(Ht=b.mipmaps,It&&Yt){Ht.length>0&&ne++;let Pt=Kt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Rt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Nt){It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,k[Pt].width,k[Pt].height,pt,xt,k[Pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,k[Pt].width,k[Pt].height,0,pt,xt,k[Pt].data);for(let se=0;se<Ht.length;se++){let ei=Ht[se].image[Pt].image;It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se+1,0,0,ei.width,ei.height,pt,xt,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se+1,Rt,ei.width,ei.height,0,pt,xt,ei.data)}}else{It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,pt,xt,k[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,pt,xt,k[Pt]);for(let se=0;se<Ht.length;se++){let Xe=Ht[se];It?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se+1,0,0,pt,xt,Xe.image[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,se+1,Rt,pt,xt,Xe.image[Pt])}}}C(b)&&b.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),Mt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Se(F,b,J,ft,ht,Mt){let St=r.convert(J.format,J.colorSpace),rt=r.convert(J.type),at=E(J.internalFormat,St,rt,J.normalized,J.colorSpace),vt=n.get(b),Nt=n.get(J);if(Nt.__renderTarget=b,!vt.__hasExternalTextures){let k=Math.max(1,b.width>>Mt),it=Math.max(1,b.height>>Mt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,Mt,at,k,it,b.depth,0,St,rt,null):e.texImage2D(ht,Mt,at,k,it,0,St,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,ht,Nt.__webglTexture,0,Fe(b)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,ht,Nt.__webglTexture,Mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(F,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,F),b.depthBuffer){let ft=b.depthTexture,ht=ft&&ft.isDepthTexture?ft.type:null,Mt=_(b.stencilBuffer,ht),St=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(b),Mt,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(b),Mt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,F)}else{let ft=b.textures;for(let ht=0;ht<ft.length;ht++){let Mt=ft[ht],St=r.convert(Mt.format,Mt.colorSpace),rt=r.convert(Mt.type),at=E(Mt.internalFormat,St,rt,Mt.normalized,Mt.colorSpace);Et(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(b),at,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(b),at,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,at,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function an(F,b,J){let ft=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(b.depthTexture);ht.__renderTarget=b;let Mt=ft?b.depthTexture.image[0]:b.depthTexture.image;(!ht.__webglTexture||Mt.width!==b.width||Mt.height!==b.height)&&(Mt.width=b.width,Mt.height=b.height,b.depthTexture.needsUpdate=!0),ft?T(b.depthTexture,0):N(b.depthTexture,0);let St=ht.__webglTexture,rt=Fe(b),at=ft?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,vt=b.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===_i)Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,at,St,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,vt,at,St,0);else if(b.depthTexture.format===Ti)Et(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,at,St,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,vt,at,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(F){let b=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){let ft=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",ht)};ft.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=ft}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let ft=0;ft<6;ft++)an(b.__webglFramebuffer[ft],F,ft);else F.texture.mipmaps.length>0?an(b.__webglFramebuffer[0],F,0):an(b.__webglFramebuffer,F,0);else if(J){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=s.createRenderbuffer(),ti(b.__webglDepthbuffer[ft],F,!1);else{let ht=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Mt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ti(b.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vn(F,b,J){let ft=n.get(F);b!==void 0&&Se(ft.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Dn(F)}function Wn(F){let b=F.texture,J=n.get(F),ft=n.get(b);F.addEventListener("dispose",q),P(F);let ht=F.textures,Mt=F.isWebGLCubeRenderTarget===!0,St=ht.length>1;if(St||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=b.version,o.memory.textures++),Mt){J.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0){J.__webglFramebuffer[rt]=[];for(let at=0;at<b.mipmaps.length;at++)J.__webglFramebuffer[rt][at]=s.createFramebuffer()}else J.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)J.__webglFramebuffer[rt]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(St)for(let rt=0,at=ht.length;rt<at;rt++){let vt=n.get(ht[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Et(F)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let at=ht[rt];J.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[rt]);let vt=r.convert(at.format,at.colorSpace),Nt=r.convert(at.type),k=E(at.internalFormat,vt,Nt,at.normalized,at.colorSpace,F.isXRRenderTarget===!0),it=Fe(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,k,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,J.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),ti(J.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),At(s.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Se(J.__webglFramebuffer[rt][at],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Se(J.__webglFramebuffer[rt],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);C(b)?S(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let rt=0,at=ht.length;rt<at;rt++){let vt=ht[rt],Nt=n.get(vt),k=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(k=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Nt.__webglTexture),At(k,vt),Se(J.__webglFramebuffer,F,vt,s.COLOR_ATTACHMENT0+rt,k,0),C(vt)&&S(k)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(rt=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,ft.__webglTexture),At(rt,b),b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Se(J.__webglFramebuffer[at],F,b,s.COLOR_ATTACHMENT0,rt,at);else Se(J.__webglFramebuffer,F,b,s.COLOR_ATTACHMENT0,rt,0);C(b)?S(rt):b.mipmaps.length>0&&s.texParameteri(rt,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Dn(F)}function X(F){let b=F.textures;for(let J=0,ft=b.length;J<ft;J++){let ht=b[J];if(C(ht)&&ht.mipmapsAutoUpdate===!0){let Mt=L(F),St=n.get(ht).__webglTexture;e.bindTexture(Mt,St),S(Mt),e.unbindTexture()}}}let Xn=[];function Ue(F){if(F.samples>0){if(Et(F)===!1){let b=F.textures,J=F.width,ft=F.height,ht=s.COLOR_BUFFER_BIT,Mt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(F),rt=b.length>1;if(rt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Nt=n.get(b[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Nt,0)}s.blitFramebuffer(0,0,J,ft,0,0,J,ft,ht,s.NEAREST),l===!0&&(Xn.length=0,Xn.push(s.COLOR_ATTACHMENT0+vt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Xn.push(Mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Nt=n.get(b[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let b=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Fe(F){return Math.min(i.maxSamples,F.samples)}function Et(F){let b=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(F){let b=o.render.frame;c.get(F)!==b&&(c.set(F,b),F.update())}function qt(F,b){let J=F.colorSpace,ft=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Qr&&J!==Gi&&(de.getTransfer(J)===xe?(ft!==hi||ht!==Pn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",J)),b}function Kt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=w,this.resetTextureUnits=lt,this.getTextureUnits=ct,this.setTextureUnits=wt,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=I,this.setTextureCube=T,this.rebindTextures=Vn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Et,this.dispose=Q}function Qy(s,t){function e(n,i=Gi){let r,o=de.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return s.BYTE;if(n===nu)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===ln)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===ou)return s.RGB;if(n===hi)return s.RGBA;if(n===_i)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===vl)return s.RED;if(n===El)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===bl)return s.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===wl||n===Rl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Fo||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Bl||n===zl||n===Ol||n===Hl||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Bo||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:jy,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Au,g={},M=e.getContextAttributes(),C=null,S=null,L=[],E=[],_=new yt,y=null,P=null,D=new mn;D.viewport=new Re;let O=new mn;O.viewport=new Re;let q=[D,O],G=new gl,V=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let N=L[A];return N===void 0&&(N=new lr,L[A]=N),N.getTargetRaySpace()},this.getControllerGrip=function(A){let N=L[A];return N===void 0&&(N=new lr,L[A]=N),N.getGripSpace()},this.getHand=function(A){let N=L[A];return N===void 0&&(N=new lr,L[A]=N),N.getHandSpace()};function st(A){let N=E.indexOf(A.inputSource);if(N===-1)return;let U=L[N];U!==void 0&&(U.update(A.inputSource,A.frame,h||o),U.dispatchEvent({type:A.type,data:A.inputSource}))}function Y(){i.removeEventListener("select",st),i.removeEventListener("selectstart",st),i.removeEventListener("selectend",st),i.removeEventListener("squeeze",st),i.removeEventListener("squeezestart",st),i.removeEventListener("squeezeend",st),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ot);for(let A=0;A<L.length;A++){let N=E[A];N!==null&&(E[A]=null,L[A].disconnect(N))}V=null,Q=null,m.reset();for(let A in g)delete g[A];if(t.setRenderTarget(C),f=null,d=null,u=null,i=null,S=null,w.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),P!==null){let A=P.camera;A.fov=P.fov,A.zoom=P.zoom,A.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(A){if(i=A,i!==null){if(C=t.getRenderTarget(),i.addEventListener("select",st),i.addEventListener("selectstart",st),i.addEventListener("selectend",st),i.addEventListener("squeeze",st),i.addEventListener("squeezestart",st),i.addEventListener("squeezeend",st),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,I=null,T=null;M.depth&&(T=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=M.stencil?Ti:_i,I=M.stencil?Ls:ci);let B={colorFormat:e.RGBA8,depthFormat:T,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(B),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Qe(d.textureWidth,d.textureHeight,{format:hi,type:Pn,depthTexture:new zi(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let U={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,U),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Qe(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),w.setContext(i),w.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(A){for(let N=0;N<A.removed.length;N++){let U=A.removed[N],I=E.indexOf(U);I>=0&&(E[I]=null,L[I].disconnect(U))}for(let N=0;N<A.added.length;N++){let U=A.added[N],I=E.indexOf(U);if(I===-1){for(let B=0;B<L.length;B++)if(B>=E.length){E.push(U),I=B;break}else if(E[B]===null){E[B]=U,I=B;break}if(I===-1)break}let T=L[I];T&&T.connect(U)}}function nt(A,N){N===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(N.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(i===null)return;let N=A.near,U=A.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(U=m.depthFar)),G.near=O.near=D.near=N,G.far=O.far=D.far=U,(V!==G.near||Q!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),V=G.near,Q=G.far),G.layers.mask=A.layers.mask|6,D.layers.mask=G.layers.mask&-5,O.layers.mask=G.layers.mask&-3;let I=A.parent,T=G.cameras;nt(G,I);for(let B=0;B<T.length;B++)nt(T[B],I);G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),P===null&&A.isPerspectiveCamera&&(P={camera:A,fov:A.fov,zoom:A.zoom}),lt(A,G,I)};function lt(A,N,U){U===null?A.matrix.copy(N.matrixWorld):(A.matrix.copy(U.matrixWorld),A.matrix.invert(),A.matrix.multiply(N.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(N.projectionMatrix),A.projectionMatrixInverse.copy(N.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=or*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=A)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(A){return g[A]};let ct=null;function wt(A,N){if(c=N.getViewerPose(h||o),p=N,c!==null){let U=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let I=!1;U.length!==G.cameras.length&&(G.cameras.length=0,I=!0);for(let tt=0;tt<U.length;tt++){let At=U[tt],Wt=null;if(f!==null)Wt=f.getViewport(At);else{let Te=u.getViewSubImage(d,At);Wt=Te.viewport,tt===0&&(t.setRenderTargetTextures(S,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(S))}let ee=q[tt];ee===void 0&&(ee=new mn,ee.layers.enable(tt),ee.viewport=new Re,q[tt]=ee),ee.matrix.fromArray(At.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(At.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),tt===0&&(G.matrix.copy(ee.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),I===!0&&G.cameras.push(ee)}let T=i.enabledFeatures;if(T&&T.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let tt=u.getDepthInformation(U[0]);tt&&tt.isValid&&tt.texture&&m.init(tt,i.renderState)}if(T&&T.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let tt=0;tt<U.length;tt++){let At=U[tt].camera;if(At){let Wt=g[At];Wt||(Wt=new co,g[At]=Wt);let ee=u.getCameraImage(At);Wt.sourceTexture=ee}}}}for(let U=0;U<L.length;U++){let I=E[U],T=L[U];I!==null&&T!==void 0&&T.update(I,N,h||o)}ct&&ct(A,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}let w=new up;w.setAnimationLoop(wt),this.setAnimationLoop=function(A){ct=A},this.dispose=function(){}}},eM=new pe,vp=new $t;vp.set(-1,0,0,0,1,0,0,0,1);function nM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,mu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,C,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,C):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),C=M.envMap,S=M.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=C*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iM(s,t,e,n){let i={},r={};function o(M,C){let S=C.program;n.uniformBlockBinding(M,S,i[M.id])}function a(M,C){let S=i[M.id];S===void 0&&(p(M),S=l(M),i[M.id]=S,M.addEventListener("dispose",m));let L=C.program;n.updateUBOMapping(M,L);let E=t.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function l(M){let C=s.createBuffer(),S=M.__size,L=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,S,L),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function h(M){let C=i[M.id],S=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let E=0,_=S.length;E<_;E++){let y=S[E];if(Array.isArray(y))for(let P=0,D=y.length;P<D;P++)c(y[P],E,P,L);else c(y,E,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(M,C,S,L){if(d(M,C,S,L)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){let D=_[P],O=x(D,!0);u(D,M.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,M.__data)}}function u(M,C,S){typeof M=="number"||typeof M=="boolean"?C[S]=M:M.isMatrix3?(C[S]=M.elements[0],C[S+1]=M.elements[1],C[S+2]=M.elements[2],C[S+3]=0,C[S+4]=M.elements[3],C[S+5]=M.elements[4],C[S+6]=M.elements[5],C[S+7]=0,C[S+8]=M.elements[6],C[S+9]=M.elements[7],C[S+10]=M.elements[8],C[S+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-S),S):M.toArray(C,S)}function d(M,C,S,L){let E=M.value,_=C+"_"+S;if(Array.isArray(E)){L[_]===void 0&&(L[_]=[]);let y=L[_],P=!1;for(let D=0;D<E.length;D++)f(E[D],y,D)===!0&&(P=!0);return P}return f(E,L,_)}function f(M,C,S){if(C[S]===void 0)return typeof M=="number"||typeof M=="boolean"?C[S]=M:ArrayBuffer.isView(M)?C[S]=M.slice():C[S]=M.clone(),!0;{let L=C[S];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return C[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function p(M){let C=M.uniforms,S=0,L=16;for(let _=0,y=C.length;_<y;_++){let P=Array.isArray(C[_])?C[_]:[C[_]];for(let D=0,O=P.length;D<O;D++){let q=P[D],G=Array.isArray(q.value)?q.value:[q.value],V=Array.isArray(C[_])||Array.isArray(q.value),Q=S;for(let Y=0,ot=G.length;Y<ot;Y++){let nt=G[Y],lt=x(nt,V),ct=S%L,wt=ct%lt.boundary,w=ct+wt;S+=wt,w!==0&&L-w<lt.storage&&(S+=L-w),Y===0&&(Q=S),S+=lt.storage}let st=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new st((S-Q)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Q}}let E=S%L;return E>0&&(S+=L-E),M.__size=S,M.__cache={},this}function x(M,C){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let C=M.target;C.removeEventListener("dispose",m),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:a,dispose:g}}var sM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function rM(){return wi===null&&(wi=new ro(sM,16,16,cs,ln),wi.name="DFG_LUT",wi.minFilter=bn,wi.magFilter=bn,wi.wrapS=Yn,wi.wrapT=Yn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var rc=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([bl,Sl,El]),g=new Set([Pn,ci,_r,Ls,yl,Ml]),M=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,E=null,_=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,q=null,G=null,V=null,Q=null;this._outputColorSpace=Be;let st=0,Y=0,ot=null,nt=-1,lt=null,ct=new Re,wt=new Re,w=null,A=new ut(0),N=0,U=e.width,I=e.height,T=1,B=null,Z=null,tt=new Re(0,0,U,I),At=new Re(0,0,U,I),Wt=!1,ee=new es,Te=new qa,ge=!1,En=!1,Se=new pe,ti=new v,an=new Re,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function Wn(){return ot===null?T:1}let X=n;function Xn(R,W){return e.getContext(R,W)}let Ue,Fe,Et,Je,qt,Kt,F,b,J,ft,ht,Mt,St,rt,at,vt,Nt,k,it,pt,xt,Rt,It;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),X===null){let W="webgl2";if(X=Xn(W,R),X===null)throw Xn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Zt("WebGLRenderer: "+R.message),R}function Yt(){Ue=new g_(X),Ue.init(),xt=new Qy(X,Ue),Fe=new r_(X,Ue,t,xt),Et=new $y(X,Ue),Fe.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),G=X.createFramebuffer(),V=X.createFramebuffer(),Q=X.createFramebuffer(),Je=new y_(X),qt=new Fy,Kt=new Ky(X,Ue,Et,qt,Fe,xt,Je),F=new m_(D),b=new _m(X),Rt=new i_(X,b),J=new x_(X,b,Je,Rt),ft=new v_(X,J,b,Rt,Je),k=new M_(X,Fe,Kt),at=new o_(qt),ht=new Uy(D,F,Ue,Fe,Rt,at),Mt=new nM(D,qt),St=new zy,rt=new Wy(Ue),Nt=new n_(D,F,Et,ft,p,l),vt=new Jy(D,ft,Fe),It=new iM(X,Je,Fe,Et),it=new s_(X,Ue,Je),pt=new __(X,Ue,Je),Je.programs=ht.programs,D.capabilities=Fe,D.extensions=Ue,D.properties=qt,D.renderLists=St,D.shadowMap=vt,D.state=Et,D.info=Je}x!==Pn&&(P=new S_(x,e.width,e.height,a,i,r));let mt=new Cu(D,X);this.xr=mt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(R){R===void 0||R===T||(T=R,this.setSize(U,I,!1))},this.getSize=function(R){return R.set(U,I)},this.setSize=function(R,W,et=!0){if(mt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,I=W,e.width=Math.floor(R*T),e.height=Math.floor(W*T),et===!0&&(e.style.width=R+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(U*T,I*T).floor()},this.setDrawingBufferSize=function(R,W,et){U=R,I=W,T=et,e.width=Math.floor(R*et),e.height=Math.floor(W*et),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===Pn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ct)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,W,et,$){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,W,et,$),Et.viewport(ct.copy(tt).multiplyScalar(Wn()).round())},this.getScissor=function(R){return R.copy(At)},this.setScissor=function(R,W,et,$){R.isVector4?At.set(R.x,R.y,R.z,R.w):At.set(R,W,et,$),Et.scissor(wt.copy(At).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){Et.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,et=!0){let $=0;if(R){let j=!1;if(ot!==null){let bt=ot.texture.format;j=m.has(bt)}if(j){let bt=ot.texture.type,Ut=g.has(bt),Tt=Nt.getClearColor(),Dt=Nt.getClearAlpha(),kt=Tt.r,Jt=Tt.g,fe=Tt.b;Ut?(M[0]=kt,M[1]=Jt,M[2]=fe,M[3]=Dt,X.clearBufferuiv(X.COLOR,0,M)):(C[0]=kt,C[1]=Jt,C[2]=fe,C[3]=Dt,X.clearBufferiv(X.COLOR,0,C))}else $|=X.COLOR_BUFFER_BIT}W&&($|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),q=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),P!==null&&P.dispose(),Nt.dispose(),St.dispose(),rt.dispose(),Kt.dispose(),qt.dispose(),F.dispose(),ft.dispose(),J.dispose(),Rt.dispose(),It.dispose(),ht.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ad),mt.removeEventListener("sessionend",ld),xs.stop()};function ne(R){R.preventDefault(),uu("WebGLRenderer: Context Lost."),O=!0}function Ht(){uu("WebGLRenderer: Context Restored."),O=!1;let R=Je.autoReset,W=vt.enabled,et=vt.autoUpdate,$=vt.needsUpdate,j=vt.type;Yt(),Je.autoReset=R,vt.enabled=W,vt.autoUpdate=et,vt.needsUpdate=$,vt.type=j}function Pt(R){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let W=R.target;W.removeEventListener("dispose",se),Xe(W)}function Xe(R){ei(R),qt.remove(R)}function ei(R){let W=qt.get(R).programs;W!==void 0&&(W.forEach(function(et){ht.releaseProgram(et)}),(R.isShaderMaterial||R.isNodeMaterial)&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,et,$,j,bt){W===null&&(W=Dn);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=n0(R,W,et,$,j);Et.setMaterial($,Ut);let Dt=et.index,kt=1;if($.wireframe===!0){if(Dt=J.getWireframeAttribute(et),Dt===void 0)return;kt=2}let Jt=et.drawRange,fe=et.attributes.position,Ot=Jt.start*kt,ue=(Jt.start+Jt.count)*kt;bt!==null&&(Ot=Math.max(Ot,bt.start*kt),ue=Math.min(ue,(bt.start+bt.count)*kt)),Dt!==null?(Ot=Math.max(Ot,0),ue=Math.min(ue,Dt.count)):fe!=null&&(Ot=Math.max(Ot,0),ue=Math.min(ue,fe.count));let ke=ue-Ot;if(ke<0||ke===1/0)return;Rt.setup(j,$,Tt,et,Dt);let Ce,we=it;if(Dt!==null&&(Ce=b.get(Dt),we=pt,we.setIndex(Ce)),j.isMesh)$.wireframe===!0?(Et.setLineWidth($.wireframeLinewidth*Wn()),we.setMode(X.LINES)):we.setMode(X.TRIANGLES);else if(j.isLine){let un=$.linewidth;un===void 0&&(un=1),Et.setLineWidth(un*Wn()),j.isLineSegments?we.setMode(X.LINES):j.isLineLoop?we.setMode(X.LINE_LOOP):we.setMode(X.LINE_STRIP)}else j.isPoints?we.setMode(X.POINTS):j.isSprite&&we.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))we.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let un=j._multiDrawStarts,Ft=j._multiDrawCounts,Sn=j._multiDrawCount,ye=Dt?b.get(Dt).bytesPerElement:1,_s=qt.get($).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)_s.setValue(X,"_gl_DrawID",dn),we.render(un[dn]/ye,Ft[dn])}else if(j.isInstancedMesh)we.renderInstances(Ot,ke,j.count);else if(et.isInstancedBufferGeometry){let un=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ft=Math.min(et.instanceCount,un);we.renderInstances(Ot,ke,Ft)}else we.render(Ot,ke)};function od(R,W,et,$){q!==null&&R.isNodeMaterial&&q.setObject($,R),ge===!0&&at.setState(R,et,!1),R.transparent===!0&&R.side===jt&&R.forceSinglePass===!1?(R.side=Ge,R.needsUpdate=!0,Or(R,W,$),R.side=as,R.needsUpdate=!0,Or(R,W,$),R.side=jt):Or(R,W,$)}this.compile=function(R,W,et=null){et===null&&(et=R),q!==null&&q.renderStart(R,W,et),E=rt.get(et),E.init(W),y.push(E),et.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),R!==et&&R.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),q!==null&&q.updateLights(E.state.lightsArray),En=this.localClippingEnabled,ge=at.init(this.clippingPlanes,En),ge===!0&&at.setGlobalState(this.clippingPlanes,W),q!==null&&vt.render(E.state.shadowsArray,et,W);let $=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let bt=j.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let Tt=bt[Ut];od(Tt,et,W,j),$.add(Tt)}else od(bt,et,W,j),$.add(bt)}),E=y.pop(),q!==null&&q.renderEnd(),$},this.compileAsync=function(R,W,et=null){let $=this.compile(R,W,et);return new Promise(j=>{function bt(){if($.forEach(function(Ut){let Dt=qt.get(Ut).currentProgram;(Dt===void 0||Dt.isReady())&&$.delete(Ut)}),$.size===0){j(R);return}setTimeout(bt,10)}Ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let uh=null;function t0(R){uh&&uh(R)}function ad(){xs.stop()}function ld(){xs.start()}let xs=new up;xs.setAnimationLoop(t0),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(R){uh=R,mt.setAnimationLoop(R),R===null?xs.stop():xs.start()},mt.addEventListener("sessionstart",ad),mt.addEventListener("sessionend",ld),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(R,W);let et=mt.enabled===!0&&mt.isPresenting===!0,$=P!==null&&(ot===null||et)&&P.begin(D,ot);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,W,ot),E=rt.get(R,y.length),E.init(W),E.state.textureUnits=Kt.getTextureUnits(),y.push(E),Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Te.setFromArrayCamera(W):ee.setFromProjectionMatrix(Se,Zn,W.reversedDepth),En=this.localClippingEnabled,ge=at.init(this.clippingPlanes,En),L=St.get(R,_.length),L.init(),_.push(L),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ut=D.xr.getDepthSensingMesh();Ut!==null&&dh(Ut,W,-1/0,D.sortObjects)}dh(R,W,0,D.sortObjects),L.finish(),q!==null&&q.updateLights(E.state.lightsArray),D.sortObjects===!0&&L.sort(B,Z),Vn=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Vn&&Nt.addToRenderList(L,R),this.info.autoReset===!0&&this.info.reset(),ge===!0&&at.beginShadows();let j=E.state.shadowsArray;if(vt.render(j,R,W),ge===!0&&at.endShadows(),($&&P.hasRenderPass())===!1){let Ut=L.opaque,Tt=L.transmissive;if(E.setupLights(),W.isArrayCamera){let Dt=W.cameras;if(Tt.length>0)for(let kt=0,Jt=Dt.length;kt<Jt;kt++){let fe=Dt[kt];hd(Ut,Tt,R,fe)}Vn&&Nt.render(R);for(let kt=0,Jt=Dt.length;kt<Jt;kt++){let fe=Dt[kt];cd(L,R,fe,fe.viewport)}}else Tt.length>0&&hd(Ut,Tt,R,W),Vn&&Nt.render(R),cd(L,R,W)}ot!==null&&Y===0&&(Kt.updateMultisampleRenderTarget(ot),Kt.updateRenderTargetMipmap(ot)),$&&P.end(D),R.isScene===!0&&R.onAfterRender(D,R,W),Rt.resetDefaultState(),nt=-1,lt=null,y.pop(),y.length>0?(E=y[y.length-1],Kt.setTextureUnits(E.state.textureUnits),ge===!0&&at.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,q!==null&&q.renderEnd()};function dh(R,W,et,$){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ut=W.isArrayCamera?Te:ee;if(!R.frustumCulled||R.intersectsFrustum(Ut)){$&&an.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Se);let Tt=ft.update(R),Dt=R.material;Dt.visible&&L.push(R,Tt,Dt,et,an.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=W.isArrayCamera?Te:ee;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Tt=ft.update(R),Dt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),an.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),an.copy(Tt.boundingSphere.center)),an.applyMatrix4(R.matrixWorld).applyMatrix4(Se)),Array.isArray(Dt)){let kt=Tt.groups;for(let Jt=0,fe=kt.length;Jt<fe;Jt++){let Ot=kt[Jt],ue=Dt[Ot.materialIndex];ue&&ue.visible&&L.push(R,Tt,ue,et,an.z,Ot,W)}}else Dt.visible&&L.push(R,Tt,Dt,et,an.z,null,W)}}}let bt=R.children;for(let Ut=0,Tt=bt.length;Ut<Tt;Ut++)dh(bt[Ut],W,et,$)}function cd(R,W,et,$){let{opaque:j,transmissive:bt,transparent:Ut}=R;E.setupLightsView(et),ge===!0&&at.setGlobalState(D.clippingPlanes,et),$&&Et.viewport(ct.copy($)),j.length>0&&ta(j,W,et),bt.length>0&&ta(bt,W,et),Ut.length>0&&ta(Ut,W,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function hd(R,W,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Ot=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Qe(1,1,{generateMipmaps:!0,type:Ot?ln:Pn,minFilter:Ps,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let bt=E.state.transmissionRenderTarget[$.id],Ut=$.viewport||ct;bt.setSize(Ut.z*D.transmissionResolutionScale,Ut.w*D.transmissionResolutionScale);let Tt=D.getRenderTarget(),Dt=D.getActiveCubeFace(),kt=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(A),N=D.getClearAlpha(),N<1&&D.setClearColor(16777215,.5),D.clear(),Vn&&Nt.render(et);let Jt=D.toneMapping;D.toneMapping=bi;let fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),ge===!0&&at.setGlobalState(D.clippingPlanes,$),ta(R,et,$),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ue=0,ke=W.length;ue<ke;ue++){let Ce=W[ue],{object:we,geometry:un,material:Ft,group:Sn}=Ce;if(Ft.side===jt&&we.layers.test($.layers)){let ye=Ft.side;Ft.side=Ge,Ft.needsUpdate=!0,ud(we,et,$,un,Ft,Sn),Ft.side=ye,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt))}D.setRenderTarget(Tt,Dt,kt),D.setClearColor(A,N),fe!==void 0&&($.viewport=fe),D.toneMapping=Jt}function ta(R,W,et){let $=W.isScene===!0?W.overrideMaterial:null;for(let j=0,bt=R.length;j<bt;j++){let Ut=R[j],{object:Tt,geometry:Dt,group:kt}=Ut,Jt=Ut.material;Jt.allowOverride===!0&&$!==null&&(Jt=$),Tt.layers.test(et.layers)&&ud(Tt,W,et,Dt,Jt,kt)}}function ud(R,W,et,$,j,bt){q!==null&&j.isNodeMaterial&&q.setObject(R,j),R.onBeforeRender(D,W,et,$,j,bt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(D,W,et,$,R,bt),j.transparent===!0&&j.side===jt&&j.forceSinglePass===!1?(j.side=Ge,j.needsUpdate=!0,D.renderBufferDirect(et,W,$,j,R,bt),j.side=as,j.needsUpdate=!0,D.renderBufferDirect(et,W,$,j,R,bt),j.side=jt):D.renderBufferDirect(et,W,$,j,R,bt),R.onAfterRender(D,W,et,$,j,bt)}function dd(R){let W=0;for(let et of R)et.texture!==null&&W++;return W}function Or(R,W,et){W.isScene!==!0&&(W=Dn);let $=qt.get(R),j=E.state.lights,bt=E.state.shadowsArray,Ut=j.state.version,Tt=ht.getParameters(R,j.state,bt,W,et,E.state.lightProbeGridArray),Dt=ht.getProgramCacheKey(Tt),kt=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,$.fog=W.fog;let Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=F.get(R.envMap||$.environment,Jt),$.envMapRotation=$.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",se),kt=new Map,$.programs=kt,$.programVariants=new Map);let fe=kt.get(Dt);if(fe!==void 0){if($.currentProgram===fe&&$.lightsStateVersion===Ut)return pd(R,Tt),fe}else Tt.uniforms=ht.getUniforms(R),q!==null&&R.isNodeMaterial&&q.build(R,et,Tt),R.onBeforeCompile(Tt,D),fe=ht.acquireProgram(Tt,Dt),kt.set(Dt,fe),$.uniforms=Tt.uniforms;let Ot=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=at.uniform),pd(R,Tt),$.needsLights=s0(R),$.lightsStateVersion=Ut,$.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.sunLights.value=j.state.sun,Ot.sunLightShadows.value=j.state.sunShadow,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.sunShadowMatrix.value=j.state.sunShadowMatrix,Ot.sunShadowCascade.value=j.state.sunShadowCascade,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=dd(E.state.lightProbeGridArray),$.currentProgram=fe,$.uniformsList=null,fe}function e0(R,W,et,$,j){let bt=qt.get(R),Ut=bt.currentProgram.id+","+$+","+j,Tt=bt.programVariants.get(Ut);return Tt===void 0?(Tt=Or(R,W,et),bt.programVariants.set(Ut,Tt)):(bt.currentProgram=Tt,bt.uniformsList=null,bt.outputColorSpace=$,bt.toneMapping=j),Tt}function fd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=vr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function pd(R,W){let et=qt.get(R);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function n0(R,W,et,$,j){W.isScene!==!0&&(W=Dn),Kt.resetTextureUnits();let bt=W.fog,Ut=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?W.environment:null,Tt=ot===null?D.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:de.workingColorSpace,Dt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,kt=F.get($.envMap||Ut,Dt),Jt=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,fe=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,ke=!!et.morphAttributes.color,Ce=bi;$.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ce=D.toneMapping);let we=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,un=we!==void 0?we.length:0,Ft=qt.get($),Sn=E.state.lights;if(ge===!0&&(En===!0||R!==lt)){let Pe=R===lt&&$.id===nt;at.setState($,R,Pe)}let ye=!1,_s=!1;$.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Sn.state.version||j.isBatchedMesh&&Ft.batching===!1||!j.isBatchedMesh&&Ft.batching===!0||j.isBatchedMesh&&Ft.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ft.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ft.instancing===!1||!j.isInstancedMesh&&Ft.instancing===!0||j.isSkinnedMesh&&Ft.skinning===!1||!j.isSkinnedMesh&&Ft.skinning===!0||j.isInstancedMesh&&Ft.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ft.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ft.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ft.instancingMorph===!1&&j.morphTexture!==null||Ft.envMap!==kt||$.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==fe||Ft.morphTargets!==Ot||Ft.morphNormals!==ue||Ft.morphColors!==ke||Ft.morphTargetsCount!==un||Ft.numLightProbeGrids!==dd(E.state.lightProbeGridArray)?ye=!0:(Ft.outputColorSpace!==Tt||Ft.toneMapping!==Ce)&&(_s=!0):(ye=!0,Ft.__version=$.version);let dn=Ft.currentProgram;(ye===!0||_s===!0)&&(dn=_s===!0?e0($,W,j,Tt,Ce):Or($,W,j),q&&$.isNodeMaterial&&q.onUpdateProgram($,dn,Ft));let ea=!1,$i=!1,ys=!1,me=dn.getUniforms(),en=Ft.uniforms;if(Et.useProgram(dn.program)&&(ea=!0,$i=!0,ys=!0),$.id!==nt&&(nt=$.id,$i=!0),ea||lt!==R){Et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(X,"projectionMatrix",R.projectionMatrix),me.setValue(X,"viewMatrix",R.matrixWorldInverse);let $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(X,ti.setFromMatrixPosition(R.matrixWorld)),Fe.logarithmicDepthBuffer&&me.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&me.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,$i=!0,ys=!0)}if(Ft.needsLights&&(Sn.state.sunShadowMap.length>0&&me.setValue(X,"sunShadowMap",Sn.state.sunShadowMap,Kt),Sn.state.directionalShadowMap.length>0&&me.setValue(X,"directionalShadowMap",Sn.state.directionalShadowMap,Kt),Sn.state.spotShadowMap.length>0&&me.setValue(X,"spotShadowMap",Sn.state.spotShadowMap,Kt),Sn.state.pointShadowMap.length>0&&me.setValue(X,"pointShadowMap",Sn.state.pointShadowMap,Kt)),j.isSkinnedMesh){me.setOptional(X,j,"bindMatrix"),me.setOptional(X,j,"bindMatrixInverse");let Pe=j.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),me.setValue(X,"boneTexture",Pe.boneTexture,Kt))}j.isBatchedMesh&&(me.setOptional(X,j,"batchingTexture"),me.setValue(X,"batchingTexture",j._matricesTexture,Kt),me.setOptional(X,j,"batchingIdTexture"),me.setValue(X,"batchingIdTexture",j._indirectTexture,Kt),me.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&me.setValue(X,"batchingColorTexture",j._colorsTexture,Kt));let ni=et.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&k.update(j,et,dn),($i||Ft.receiveShadow!==j.receiveShadow)&&(Ft.receiveShadow=j.receiveShadow,me.setValue(X,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&W.environment!==null&&(en.envMapIntensity.value=W.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=rM()),$i){if(me.setValue(X,"toneMappingExposure",D.toneMappingExposure),Ft.needsLights&&i0(en,ys),bt&&$.fog===!0&&Mt.refreshFogUniforms(en,bt),Mt.refreshMaterialUniforms(en,$,T,I,E.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Pe=S,$e=0;for(let pi of E.state.lightProbeGridArray)pi.texture!==null&&(Pe.textures[$e]=pi.texture,Pe.min[$e]=pi.boundingBox.min,Pe.max[$e]=pi.boundingBox.max,Pe.resolution[$e]=pi.resolution,Pe.intensity[$e]=pi.intensity,$e++);for(let pi in Pe)Pe[pi].length=$e;en.probesSH.value=Pe.textures,en.probesMin.value=Pe.min,en.probesMax.value=Pe.max,en.probesResolution.value=Pe.resolution,en.probesIntensity.value=Pe.intensity}vr.upload(X,fd(Ft),en,Kt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(vr.upload(X,fd(Ft),en,Kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&me.setValue(X,"center",j.center),me.setValue(X,"modelViewMatrix",j.modelViewMatrix),me.setValue(X,"normalMatrix",j.normalMatrix),me.setValue(X,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Pe=$.uniformsGroups;for(let $e=0,pi=Pe.length;$e<pi;$e++){let gd=Pe[$e];It.update(gd,dn),It.bind(gd,dn)}}return dn}function i0(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function s0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(R,W,et){let $=qt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),qt.get(R.texture).__webglTexture=W,qt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let et=qt.get(R);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,et=0){ot=R,st=W,Y=et;let $=null,j=!1,bt=!1;if(R){let Tt=qt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(X.FRAMEBUFFER,Tt.__webglFramebuffer),ct.copy(R.viewport),wt.copy(R.scissor),w=R.scissorTest,Et.viewport(ct),Et.scissor(wt),Et.setScissorTest(w),nt=-1;return}else if(Tt.__webglFramebuffer===void 0)Kt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)Kt.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(Tt.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(R)}}let Dt=R.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(bt=!0);let kt=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[W])?$=kt[W][et]:$=kt[W],j=!0):R.samples>0&&Kt.useMultisampledRTT(R)===!1?$=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?$=kt[et]:$=kt,ct.copy(R.viewport),wt.copy(R.scissor),w=R.scissorTest}else ct.copy(tt).multiplyScalar(T).round(),wt.copy(At).multiplyScalar(T).round(),w=Wt;if(et!==0&&($=G),Et.bindFramebuffer(X.FRAMEBUFFER,$)&&Et.drawBuffers(R,$),Et.viewport(ct),Et.scissor(wt),Et.setScissorTest(w),j){let Tt=qt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,et)}else if(bt){let Tt=W;for(let Dt=0;Dt<R.textures.length;Dt++){let kt=qt.get(R.textures[Dt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Dt,kt.__webglTexture,et,Tt)}}else if(R!==null&&et!==0){let Tt=qt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Tt.__webglTexture,et)}nt=-1};function md(R){let W=qt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Fe.textureFormatReadable(R.format),W.__typeReadable=Fe.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,et,$,j,bt,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let kt=Et.getBoundFramebuffer(X.READ_FRAMEBUFFER);Et.bindFramebuffer(X.READ_FRAMEBUFFER,Dt);try{let Jt=R.textures[Tt],fe=Jt.format,Ot=Jt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Tt);let ue=md(Jt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-$&&et>=0&&et<=R.height-j&&X.readPixels(W,et,$,j,xt.convert(fe),xt.convert(Ot),bt)}finally{Et.bindFramebuffer(X.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,W,et,$,j,bt,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(W>=0&&W<=R.width-$&&et>=0&&et<=R.height-j){let kt=Et.getBoundFramebuffer(X.READ_FRAMEBUFFER);Et.bindFramebuffer(X.READ_FRAMEBUFFER,Dt);let Jt=R.textures[Tt],fe=Jt.format,Ot=Jt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Tt);let ue=md(Jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ke),X.bufferData(X.PIXEL_PACK_BUFFER,bt.byteLength,X.STREAM_READ),X.readPixels(W,et,$,j,xt.convert(fe),xt.convert(Ot),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(X.READ_FRAMEBUFFER,kt);let Ce=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Bf(X,Ce,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ke),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,bt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ke),X.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,et=0){let $=Math.pow(2,-et),j=Math.floor(R.image.width*$),bt=Math.floor(R.image.height*$),Ut=W!==null?W.x:0,Tt=W!==null?W.y:0;Kt.setTexture2D(R,0),Et.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ut,Tt,j,bt),Et.unbindTexture()},this.copyTextureToTexture=function(R,W,et=null,$=null,j=0,bt=0){let Ut,Tt,Dt,kt,Jt,fe,Ot,ue,ke,Ce=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(et!==null)Ut=et.max.x-et.min.x,Tt=et.max.y-et.min.y,Dt=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,Jt=et.min.y,fe=et.isBox3?et.min.z:0;else{let me=Math.pow(2,-j);Ut=Math.floor(R.width*me),Tt=Math.floor(R.height*me),R.isDataArrayTexture?Dt=Ce.depth:R.isData3DTexture?Dt=Math.floor(Ce.depth*me):Dt=1,kt=0,Jt=0,fe=0}$!==null?(Ot=$.x,ue=$.y,ke=$.z):(Ot=0,ue=0,ke=0);let we=xt.convert(W.format),un=xt.convert(W.type),Ft;W.isData3DTexture?(Kt.setTexture3D(W,0),Ft=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Kt.setTexture2DArray(W,0),Ft=X.TEXTURE_2D_ARRAY):(Kt.setTexture2D(W,0),Ft=X.TEXTURE_2D),Et.activeTexture(X.TEXTURE0),Et.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Et.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Et.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Sn=Et.getParameter(X.UNPACK_ROW_LENGTH),ye=Et.getParameter(X.UNPACK_IMAGE_HEIGHT),_s=Et.getParameter(X.UNPACK_SKIP_PIXELS),dn=Et.getParameter(X.UNPACK_SKIP_ROWS),ea=Et.getParameter(X.UNPACK_SKIP_IMAGES);Et.pixelStorei(X.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(X.UNPACK_SKIP_PIXELS,kt),Et.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),Et.pixelStorei(X.UNPACK_SKIP_IMAGES,fe);let $i=R.isDataArrayTexture||R.isData3DTexture,ys=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let me=qt.get(R),en=qt.get(W),ni=qt.get(me.__renderTarget),Pe=qt.get(en.__renderTarget);Et.bindFramebuffer(X.READ_FRAMEBUFFER,ni.__webglFramebuffer),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Dt;$e++)$i&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,j,fe+$e),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,bt,ke+$e)),X.blitFramebuffer(kt,Jt,kt+Ut,Jt+Tt,Ot,ue,Ot+Ut,ue+Tt,X.DEPTH_BUFFER_BIT,X.NEAREST);Et.bindFramebuffer(X.READ_FRAMEBUFFER,null),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||qt.has(R)){let me=qt.get(R),en=qt.get(W);Et.bindFramebuffer(X.READ_FRAMEBUFFER,V),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,Q);for(let ni=0;ni<Dt;ni++)$i?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,me.__webglTexture,j,fe+ni):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,me.__webglTexture,j),ys?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,en.__webglTexture,bt,ke+ni):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,en.__webglTexture,bt),j!==0?X.blitFramebuffer(kt,Jt,kt+Ut,Jt+Tt,Ot,ue,Ot+Ut,ue+Tt,X.COLOR_BUFFER_BIT,X.NEAREST):ys?X.copyTexSubImage3D(Ft,bt,Ot,ue,ke+ni,kt,Jt,Ut,Tt):X.copyTexSubImage2D(Ft,bt,Ot,ue,kt,Jt,Ut,Tt);Et.bindFramebuffer(X.READ_FRAMEBUFFER,null),Et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ys?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ft,bt,Ot,ue,ke,Ut,Tt,Dt,we,un,Ce.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ft,bt,Ot,ue,ke,Ce.width,Ce.height,Dt,we,Ce.data):X.texSubImage3D(Ft,bt,Ot,ue,ke,Ut,Tt,Dt,we,un,Ce):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,bt,Ot,ue,Ut,Tt,we,un,Ce.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,bt,Ot,ue,Ce.width,Ce.height,we,Ce.data):X.texSubImage2D(X.TEXTURE_2D,bt,Ot,ue,Ut,Tt,we,un,Ce);Et.pixelStorei(X.UNPACK_ROW_LENGTH,Sn),Et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ye),Et.pixelStorei(X.UNPACK_SKIP_PIXELS,_s),Et.pixelStorei(X.UNPACK_SKIP_ROWS,dn),Et.pixelStorei(X.UNPACK_SKIP_IMAGES,ea),bt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ft),Et.unbindTexture()},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&Kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Kt.setTextureCube(R,0):R.isData3DTexture?Kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Kt.setTexture2DArray(R,0):Kt.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){st=0,Y=0,ot=null,Et.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},oM=new As(-1,1,1,-1,0,1),Iu=class extends _e{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},aM=new Iu,us=class{constructor(t){this._mesh=new K(aM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,oM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lc=class extends zn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vi.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lc(Tr),this.copyPass.material.blending=Hi,this.timer=new Mo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(o instanceof Go?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends zn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wr=class s extends zn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Qe(r,o,{type:ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Qe(r,o,{type:ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Ep;this.highPassUniforms=Vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new yt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(Tr.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader,premultipliedAlpha:!0,blending:te,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new Bt,this._fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;i.push((o*a+(o+1)*l)/h),r.push(h)}return new De({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};wr.BlurDirectionX=new yt(1,0);wr.BlurDirectionY=new yt(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dc=class extends zn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vi.clone(Vo.uniforms),this.material=new pr({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===To?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Is?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fc=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new zt;t.deleteAttribute("uv");let e=new Vt({side:Ge}),n=new Vt,i=new li(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new K(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Rn(t,n,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new K(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new K(t,Rr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new K(t,Rr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new K(t,Rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(t,Rr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(s){return new po({color:0,emissive:16777215,emissiveIntensity:s})}function Pu(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Sp(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let p=Sp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Sp(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?An:c.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let x=c.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var lM=new Float64Array(1),Ab=new Int32Array(lM.buffer);var yn=5.5,Us=4.2,bp=32,pc=Math.PI/2;function mc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ds=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new pe,this.q=new Ke,this.e=new wn,this.vp=new v,this.vs=new v,this.onImpact=null,this.onStep=null}set(t,e,n,i,r,o,a,l,h,c){let u=t*3;this.p[u]=e,this.p[u+1]=n,this.p[u+2]=i,this.r[u]=r,this.r[u+1]=o,this.r[u+2]=a,this.s[u]=l,this.s[u+1]=h,this.s[u+2]=c,this.o[u]=e,this.o[u+1]=n,this.o[u+2]=i,this.s0[u]=l,this.s0[u+1]=h,this.s0[u+2]=c,this.write(t)}write(t){let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,i,r=1){if(this.state[t]!==0)return!1;this.state[t]=1;let o=t*3;return this.v[o]=e,this.v[o+1]=n,this.v[o+2]=i,this.w[o]=(Math.random()-.5)*6*r,this.w[o+1]=(Math.random()-.5)*6*r,this.w[o+2]=(Math.random()-.5)*6*r,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],i=e*e;for(let r=0;r<this.n;r++){if(this.state[r]===0||this.state[r]===4)continue;let o=r*3,a=this.o[o]-t.x,l=this.o[o+2]-t.z;a*a+l*l>i||(this.ps[o]=this.p[o],this.ps[o+1]=this.p[o+1],this.ps[o+2]=this.p[o+2],this.rs[o]=this.r[o],this.rs[o+1]=this.r[o+1],this.rs[o+2]=this.r[o+2],this.state[r]===3&&(this.ps[o]=this.o[o],this.ps[o+1]=this.o[o+1]+60,this.ps[o+2]=this.o[o+2]),this.s[o]=this.s0[o],this.s[o+1]=this.s0[o+1],this.s[o+2]=this.s0[o+2],this.state[r]=4,this.age[r]=0,this.rew.push(r),n.push(r))}return n}update(t){let{p:e,v:n,r:i,w:r,active:o}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let h=this.rew[l],c=h*3;this.age[h]+=t/1.5,a=!0;let u=Math.min(1,this.age[h]),d=u*u*(3-2*u);e[c]=this.ps[c]+(this.o[c]-this.ps[c])*d,e[c+1]=this.ps[c+1]+(this.o[c+1]-this.ps[c+1])*d,e[c+2]=this.ps[c+2]+(this.o[c+2]-this.ps[c+2])*d,i[c]=this.rs[c]*(1-d),i[c+1]=this.rs[c+1]*(1-d),i[c+2]=this.rs[c+2]*(1-d),u>=1&&(i[c]=i[c+1]=i[c+2]=0,this.state[h]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(h)),this.write(h)}for(let l=o.length-1;l>=0;l--){let h=o[l];if(this.state[h]!==1){o[l]=o[o.length-1],o.pop();continue}let c=h*3;if(a=!0,n[c+1]-=bp*t,e[c]+=n[c]*t,e[c+1]+=n[c+1]*t,e[c+2]+=n[c+2]*t,i[c]+=r[c]*t,i[c+1]+=r[c+1]*t,i[c+2]+=r[c+2]*t,this.age[h]+=t,this.onStep&&this.onStep(h),this.state[h]!==1){this.write(h);continue}let u=this.hr?this.hr[h]:this.rad;if(e[c+1]<u){let d=Math.hypot(n[c],n[c+1],n[c+2]);this.onImpact&&-n[c+1]>5&&this.onImpact(h,-n[c+1]),e[c+1]=u,n[c+1]=-n[c+1]*.22,n[c]*=.62,n[c+2]*=.62,r[c]*=.5,r[c+1]*=.5,r[c+2]*=.5,(d<6||this.age[h]>18)&&(this.state[h]=2,this.rubble.push(h),i[c]=Math.round(i[c]/pc)*pc,i[c+2]=Math.round(i[c+2]/pc)*pc,n[c]=n[c+1]=n[c+2]=0,o[l]=o[o.length-1],o.pop())}e[c+1]<-60&&this.kill(h),this.write(h)}(a||this.dirty)&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirty=!1)}slam(t,e,n){let i=0;for(let r of this.active){let o=r*3,a=t.x-this.p[o],l=t.z-this.p[o+2];Math.hypot(a,l)>e||(this.v[o]=a*.6,this.v[o+2]=l*.6,this.v[o+1]=-n,i++)}return i}attract(t,e,n,i,r,o,a){let{p:l,v:h}=this,c=0;for(let u=this.active.length-1;u>=0;u--){let d=this.active[u],f=d*3,p=t.x-l[f],x=t.y-l[f+1],m=t.z-l[f+2],g=Math.hypot(p,x,m);if(g>e)continue;if(g<r){a&&a(l[f],l[f+1],l[f+2]),this.kill(d),c++;continue}let M=n*(1.2-g/e)*i/g;h[f]+=p*M+-m*M*o,h[f+1]+=x*M+bp*i*.9,h[f+2]+=m*M+p*M*o;let C=1-.6*i;h[f]*=C,h[f+2]*=C}return c}};function cM(){let t=mc(7),e=()=>{let h=document.createElement("canvas");return h.width=h.height=128,h},n=e(),i=e(),r=n.getContext("2d"),o=i.getContext("2d");r.fillStyle="#d9d4cb",r.fillRect(0,0,128,128);for(let h=0;h<600;h++)r.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,r.fillRect(t()*128,t()*128,3,3);o.fillStyle="#000",o.fillRect(0,0,128,128),r.fillStyle="rgba(0,0,0,0.18)",r.fillRect(0,0,128,4),r.fillRect(0,0,3,128);for(let h=0;h<2;h++)for(let c=0;c<2;c++){let u=12+h*60,d=12+c*58,f=44,p=42;r.fillStyle="#222",r.fillRect(u-3,d-3,f+6,p+6);let x=t()<.42;r.fillStyle=x?"#ffd68a":t()<.5?"#1c2a40":"#27384f",r.fillRect(u,d,f,p);let m=r.createLinearGradient(u,d,u+f,d+p);m.addColorStop(0,"rgba(255,255,255,0.28)"),m.addColorStop(.5,"rgba(255,255,255,0)"),r.fillStyle=m,r.fillRect(u,d,f,p),r.fillStyle="#1a1a1a",r.fillRect(u+f/2-1,d,2,p),x&&(o.fillStyle="#ff9a3a",o.fillRect(u,d,f,p))}let a=new Fn(n),l=new Fn(i);return a.colorSpace=Be,l.colorSpace=Be,a.anisotropy=8,[a,l]}var Cr=25,Kn=12,Cn=64,gc=12,Ar=(s,t)=>{let e=s-Kn,n=t-Kn;return s>=0&&t>=0&&s<Cr&&t<Cr&&Math.abs(e)<=gc&&Math.abs(n)<=gc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},Mn={x0:-96,x1:96,z0:-416,z1:-32};var Wo=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Lu=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],Fs=(s,t,e)=>Lu.some(([n,i])=>Math.hypot(s-n,t-i)<e);function hM(s,t){return Math.abs(s)<=1&&t>=-6&&t<=-1?"park":s>=5&&t>=7||s<=-8&&t>=-9&&t<=-3?"indus":Math.abs(s)<=3&&t>=-7&&t<=3||Math.abs(s)<=2&&t>=6&&t<=8?"downtown":Math.hypot(s,t*.9)<8.2?"mid":"resid"}var Tp={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},uM=(s,t)=>Math.floor((s+1024)/32)*128+Math.floor((t+1024)/32),xc=class{constructor(t,e=mc(1337),n={}){this.scene=t,this.rng=e,gc=n.lite?7:12,this.lite=!!n.lite,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=Wo,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return Ar(t,e)}onLand(t,e){return Ar(Math.floor((t+32)/Cn)+Kn,Math.floor((e+32)/Cn)+Kn)}tileTexture(){let e=512/Cn,n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=mc(5),o=l=>(l+32)*e;i.fillStyle="#2b2c30",i.fillRect(0,0,512,512);for(let l=0;l<1800;l++)i.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${r()*.06})`,i.fillRect(r()*512,r()*512,4,4);i.fillStyle="#a2a19b",i.fillRect(o(-25),o(-25),50*e,50*e),i.fillStyle="#6f6e6a",i.fillRect(o(-23),o(-23),46*e,46*e),i.fillStyle="#c9c8c2",i.fillRect(o(-25),o(-25),50*e,.4*e),i.fillRect(o(-25),o(24.6),50*e,.4*e),i.fillRect(o(-25),o(-25),.4*e,50*e),i.fillRect(o(24.6),o(-25),.4*e,50*e),i.fillStyle="#d6a92a",i.fillRect(0,o(-25),.4*e,50*e),i.fillRect(512-.4*e,o(-25),.4*e,50*e),i.fillRect(o(-25),0,50*e,.4*e),i.fillRect(o(-25),512-.4*e,50*e,.4*e),i.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let h=-22;h<22;h+=8)i.fillRect(o(l-.12),o(h),.25*e,3.5*e),i.fillRect(o(h),o(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let h of[-1,1])for(let c=0;c<4;c++){let u=28.8+c*1;i.fillRect(o(l>0?u:-u-.6),o(h>0?25.8:-28),.6*e,2.2*e),i.fillRect(o(l>0?25.8:-28),o(h>0?u:-u-.6),2.2*e,.6*e)}let a=new Fn(n);return a.colorSpace=Be,a.anisotropy=8,a.wrapS=a.wrapT=Yn,a}buildGround(){let t=[],e=[],n=[],i=[],r=0;this.cells=[];for(let h=0;h<Cr;h++)for(let c=0;c<Cr;c++){if(!Ar(h,c))continue;let u=(h-Kn)*Cn,d=(c-Kn)*Cn,f=Cn/2;this.cells.push([u,d]),t.push(u-f,0,d-f,u+f,0,d-f,u+f,0,d+f,u-f,0,d+f),e.push(0,1,1,1,1,0,0,0);for(let p=0;p<4;p++)i.push(0,1,0);n.push(r,r+2,r+1,r,r+3,r+2),r+=4}let o=new _e;o.setAttribute("position",new Xt(t,3)),o.setAttribute("uv",new Xt(e,2)),o.setAttribute("normal",new Xt(i,3)),o.setIndex(n),this.ground=new K(o,new Vt({map:this.tileTexture(),roughness:.93,side:jt})),this.scene.add(this.ground);let a=new Rn(new zt(Cn,6,Cn),new Vt({color:7829103,roughness:1}),this.cells.length),l=new pe;this.cells.forEach(([h,c],u)=>{l.makeTranslation(h,-3.05,c),a.setMatrixAt(u,l)}),this.scene.add(a),this.ocean=new K(new Ae(14e3,14e3).rotateX(-Math.PI/2),new Rs({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,i,r,o=.06){this.overlay.push({x:t,z:e,sx:n,sz:i,color:r,y:o})}buildBlocks(){let t=this.rng;for(let e=0;e<Cr;e++)for(let n=0;n<Cr;n++){if(!Ar(e,n))continue;let i=e-Kn,r=n-Kn,o=i*Cn,a=r*Cn,l=hM(i,r);if(this.blocks.push({bx:o,bz:a,kind:l,u:i,v:r}),l!=="park")if(l==="resid"){this.ov(o,a,46,46,new ut().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let h of[-8.4,8.4])this.ov(o,a+h,46,3.4,3158068,.08),this.ov(o+h,a,3.4,46,3158068,.08)}else if(l==="indus"){if(this.ov(o,a,46,46,8092277),r===9){this.ov(o,a,Cn,9,5722956,.09);for(let h of[-1.7,1.7])this.ov(o,a+h,Cn,.35,10132122,.11)}}else this.ov(o,a+0,46,6,3026482,.08),this.ov(o,a,6,46,3026482,.08)}}buildOverlays(){let t=new Ae(1,1).rotateX(-Math.PI/2),e=new Vt({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new Rn(t,e,this.overlay.length),i=new pe,r=new ut;this.overlay.forEach((o,a)=>{i.compose(new v(o.x,o.y,o.z),new Ke,new v(o.sx,1,o.sz)),n.setMatrixAt(a,i),n.setColorAt(a,r.set(o.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=Mn.x1-Mn.x0,e=Mn.z1-Mn.z0,n=5.3,i=document.createElement("canvas");i.width=Math.round(t*n),i.height=Math.round(e*n);let r=i.getContext("2d"),o=mc(21),a=f=>(f-Mn.x0)*n,l=f=>(f-Mn.z0)*n;r.fillStyle="#3d6a2c",r.fillRect(0,0,i.width,i.height);for(let f=0;f<2600;f++)r.fillStyle=`rgba(${o()<.5?"70,120,50":"30,80,30"},0.2)`,r.beginPath(),r.arc(o()*i.width,o()*i.height,(3+o()*14)*n*.5,0,7),r.fill();r.fillStyle="rgba(130,170,80,0.35)";for(let[f,p,x,m]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])r.beginPath(),r.ellipse(a(f),l(p),x*n,m*n,.3,0,7),r.fill();let h=f=>{this.paths.push(f),r.strokeStyle="#cdbd97",r.lineWidth=3.4*n,r.lineCap=r.lineJoin="round",r.beginPath(),f.forEach(([p,x],m)=>m?r.lineTo(a(p),l(x)):r.moveTo(a(p),l(x))),r.stroke()};for(let f of Wo){let p=[];for(let x=0;x<=6.4;x+=.25)p.push([f.x+Math.cos(x)*(f.rx+6),f.z+Math.sin(x)*(f.rz+6)]);h(p)}h([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),h([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),h([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),h([[94,-36],[60,-100],[40,-160],[30,-190]]),h([[0,-412],[0,-330],[0,-260],[0,-215]]),h([[0,-36],[0,-100],[0,-150]]),h([[-94,-190],[-60,-190],[-42,-190]]),h([[94,-190],[60,-190],[42,-190]]);for(let f of Wo)r.fillStyle="#2a4f66",r.beginPath(),r.ellipse(a(f.x),l(f.z),f.rx*n,f.rz*n,0,0,7),r.fill(),r.strokeStyle="#8a8a7c",r.lineWidth=n,r.stroke();let c=new Fn(i);c.colorSpace=Be,c.anisotropy=8;let u=new Ae(t,e).rotateX(-Math.PI/2),d=new K(u,new Vt({map:c,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));d.position.set((Mn.x0+Mn.x1)/2,.1,(Mn.z0+Mn.z1)/2),this.scene.add(d);for(let f of Wo){let p=new K(new sn(1,48).rotateX(-Math.PI/2),new Rs({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));p.scale.set(f.rx,1,f.rz),p.position.set(f.x,.2,f.z),this.scene.add(p)}}distToPath(t,e){let n=1e9;for(let i of this.paths)for(let r=0;r<i.length-1;r++){let[o,a]=i[r],[l,h]=i[r+1],c=l-o,u=h-a,d=Math.max(0,Math.min(1,((t-o)*c+(e-a)*u)/(c*c+u*u||1)));n=Math.min(n,Math.hypot(t-o-c*d,e-a-u*d))}return n}buildRoundabouts(){let t=new Vt({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new Vt({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new Bt({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Lu.forEach(([i,r],o)=>{if(!this.onLand(i,r)||!this.onLand(i+20,r+20)||!this.onLand(i-20,r-20))return;let a=new K(new sn(23,48).rotateX(-Math.PI/2),t);a.position.set(i,.12,r);let l=new K(new gn(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(i,.14,r);let h=new K(new sn(9.5,40).rotateX(-Math.PI/2),e);if(h.position.set(i,.16,r),this.scene.add(a,l,h),o===0||o===2){let c=new K(new he(6.5,7,1.3,24),new Vt({color:12104614,roughness:.8}));c.position.set(i,.7,r);let u=new K(new sn(5.8,24).rotateX(-Math.PI/2),new Rs({color:3837112,shininess:120,specular:16777215}));u.position.set(i,1.3,r);let d=new K(new he(.6,1.1,5,10),c.material);d.position.set(i,3.4,r),this.scene.add(c,u,d),this.fountains.push({x:i,z:r})}})}buildBridges(){this.bridges=[];let r=new Vt({color:3487291,roughness:.85}),o=new Vt({color:12172482,roughness:.6,metalness:.4}),a=new Vt({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let h=l*Cn+32,c=p=>Ar(l+Kn,p+Kn)||Ar(l+1+Kn,p+Kn);if(!c(3)||!c(6))continue;let u=l===0;if(!u&&(l+13)%3!==0)continue;let d=new K(new zt(14,1.4,134),r);d.position.set(h,.4,288),this.scene.add(d);let f=new K(new zt(.4,.05,134),new Bt({color:14068010}));f.position.set(h,1.12,288),this.scene.add(f);for(let p of[-1,1]){let x=new K(new zt(.6,1.4,134),o);x.position.set(h+p*6.8,1.6,288),this.scene.add(x)}for(let p=0;p<4;p++){let x=new K(new zt(5,8,3),o);x.position.set(h,-3,224+(p+.5)*128/4),this.scene.add(x)}if(this.bridges.push(h),u){for(let S of[-1,1])for(let L of[250,326]){for(let E of[-1,1]){let _=new K(new zt(3,84,3),a);_.position.set(h+S*10,84/2,L+E*2.5),this.scene.add(_)}for(let E of[30,58,82]){let _=new K(new zt(2.6,2.4,8),a);_.position.set(h+S*10,E,L),this.scene.add(_)}}for(let S of[80])for(let L of[250,326]){let E=new K(new zt(23,2.6,2.6),a);E.position.set(h,S,L),this.scene.add(E)}let g=new Vt({color:14211292,metalness:.6,roughness:.4}),M=[];for(let S of[-1,1]){let L=[];for(let E=0;E<=24;E++){let _=E/24;L.push(new v(h+S*10,6+74*(2*_-1)**2,250+76*_))}this.scene.add(new K(new is(new Oi(L),60,.5,6),g));for(let E=1;E<24;E++)M.push(L[E].x,L[E].y,L[E].z,L[E].x,1.8,L[E].z);for(let[E,_]of[[250,-1],[326,1]]){let y=[];for(let P=0;P<=8;P++){let D=P/8;y.push(new v(h+S*10,80-78*D,E+_*40*D))}this.scene.add(new K(new is(new Oi(y),20,.4,5),g))}}let C=new _e;C.setAttribute("position",new Xt(M,3)),this.scene.add(new oo(C,new Ei({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=(c,u,d,f,p,x)=>e.push({x0:u,z0:d,nx:f,nz:p,nf:x,kind:c,col:Tp[c][t()*Tp[c].length|0]});for(let c of this.blocks){let{bx:u,bz:d,kind:f,u:p,v:x}=c;if(f==="park")continue;let m=Math.hypot(p,x+2),g=Math.max(0,1-m/9);if(f==="downtown"||f==="mid")for(let[M,C]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let S=u+M,L=d+C;if(Fs(S,L,38))continue;let E=t()<.7?3:4,_=t()<.7?3:4,y;f==="downtown"?(y=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(g,1.1))),g>.5&&t()<.16&&(y=42+(t()*14|0),E=_=4)):(y=3+Math.floor(t()*9),t()<.2&&(y=2+(t()*2|0),E=3,_=3));let P=E*yn,D=_*yn;n(f,S-P/2+(t()-.5)*(22-P),L-D/2+(t()-.5)*(22-D),E,_,y)}else if(f==="resid")for(let M of[-16.7,0,16.7])for(let C of[-16.7,0,16.7]){if(t()<.22)continue;let S=u+M+(t()-.5)*2,L=d+C+(t()-.5)*2;Fs(S,L,34)||n("resid",S-yn,L-yn,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let M of[-13,13]){if(t()<.1)continue;let C=t()<.5?3:4,S=u+(t()-.5)*10,L=d+M;Fs(S,L,40)||x===9&&Math.abs(M)<8||(n("indus",S-3*yn,L-C*yn/2,6,C,2+(t()*2|0)),t()<.35&&n("indus",u+(t()<.5?-20:20),L+(M>0?9:-9)*0,1,1,10+(t()*8|0)))}}let i=0;for(let c of e){c.f1=c.nf,c.f2=c.nf,c.nf>13&&c.nx>=3&&c.nz>=3&&(c.f1=Math.floor(c.nf*(.55+t()*.15)),c.nf>26&&(c.f2=Math.floor(c.nf*.86))),c.mx=c.nx-1>>1,c.mz=c.nz-1>>1,c.idx=new Int32Array(c.nx*c.nz*c.nf).fill(-1),c.base=i;let u=0;for(let d=0;d<c.nx;d++)for(let f=0;f<c.nz;f++)for(let p=0;p<c.nf;p++){let x=p<c.f1?0:p<c.f2?1:2,m=!0;x===1&&(m=d>=1&&d<=c.nx-2&&f>=1&&f<=c.nz-2),x===2&&(m=d===c.mx&&f===c.mz),m&&(c.idx[(d*c.nz+f)*c.nf+p]=i+u,u++)}c.count=u,i+=u,c.alive=u}this.total=i;let[r,o]=cM();this.sideMat=new Vt({map:r,emissiveMap:o,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let a=new Vt({color:12434877,roughness:.9}),l=new Rn(new zt(1,1,1),[this.sideMat,this.sideMat,a,a,this.sideMat,this.sideMat],i);l.frustumCulled=!1,this.chunkMesh=l,this.chunks=new ds(l,i,Us*.5),this.cb=new Int32Array(i),this.cix=new Int16Array(i),this.ciz=new Int16Array(i),this.ciy=new Int16Array(i);let h=new ut;e.forEach((c,u)=>{c.id=u,c.w=c.nx*yn,c.d=c.nz*yn,c.h=c.nf*Us,c.cx=c.x0+c.w/2,c.cz=c.z0+c.d/2,c.r=Math.hypot(c.w,c.d)/2;let d=new ut(c.col);for(let f=0;f<c.nx;f++)for(let p=0;p<c.nz;p++)for(let x=0;x<c.nf;x++){let m=c.idx[(f*c.nz+p)*c.nf+x];m<0||(this.cb[m]=u,this.cix[m]=f,this.ciz[m]=p,this.ciy[m]=x,this.chunks.set(m,c.x0+(f+.5)*yn,(x+.5)*Us,c.z0+(p+.5)*yn,0,0,0,yn,Us,yn),h.copy(d).multiplyScalar(.9+t()*.2),l.setColorAt(m,h))}for(let f=Math.floor((c.x0+1024)/32);f<=Math.floor((c.x0+c.w+1024)/32);f++)for(let p=Math.floor((c.z0+1024)/32);p<=Math.floor((c.z0+c.d+1024)/32);p++){let x=f*128+p,m=this.hash.get(x);m||this.hash.set(x,m=[]),m.push(c)}}),this.buildings=e,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.scene.add(l),this.chunks.onImpact=(c,u)=>{let d=c*3;this.dustCb&&this.dustCb(this.chunks.p[d],1,this.chunks.p[d+2],u)},this.chunks.onStep=c=>this.crush(c),this.chunks.onRestore=c=>{this.destroyed--,this.buildings[this.cb[c]].alive++}}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}alive(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.chunks.state[r]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],i=this.ciz[t],r=this.ciy[t],o=.1+Math.random()*.15;for(let[a,l,h]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let c=this.cell(e,n+a,i+l,r+h);c>=0&&this.chunks.state[c]===0&&this.queueCheck(c,o)}}detachChunk(t,e,n,i,r=1){return this.chunks.detach(t,e,n,i,r)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],i=this.ciz[t],r=this.ciy[t];if(r===0||this.alive(e,n,i,r-1))return!0;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+o,i+a,r)&&this.alive(e,n+o,i+a,r-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let i=this.buildings[this.cb[t]],r=this.cell(i,Math.floor((e.p[n]-i.x0)/yn),Math.floor((e.p[n+2]-i.z0)/yn),Math.floor((e.p[n+1]-Us*.5-.2)/Us));r>=0&&e.state[r]===0&&(this.detachChunk(r,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(!n||(n.t-=t,n.t>0))continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let i=n.c;if(this.chunks.state[i]===0&&!this.supported(i)){let r=i*3,o=this.chunks;this.detachChunk(i,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(o.p[r],o.p[r+1],o.p[r+2],5)}}this.pending.length>8e3&&(this.pending.length=8e3),this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let i=this.hash.get(uM(t,n));if(!i)return null;for(let r of i){if(t<r.x0||n<r.z0||t>r.x0+r.w||n>r.z0+r.d||e>r.h||e<0)continue;let o=this.cell(r,Math.floor((t-r.x0)/yn),Math.floor((n-r.z0)/yn),Math.floor(e/Us));if(o>=0&&this.chunks.state[o]===0)return o}return null}raycast(t,e,n=700,i=2.2){let r=new v,o=0;for(let a=i;a<=n;a+=i){if(r.copy(t).addScaledVector(e,a),r.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(r.x,r.y,r.z)!==null){let l=o,h=a;for(let c=0;c<4;c++){let u=(l+h)/2;r.copy(t).addScaledVector(e,u),this.solidAt(r.x,r.y,r.z)!==null?h=u:l=u}return{point:t.clone().addScaledVector(e,h),dist:h,ground:!1}}o=a}return null}randomTarget(t,e){let n=[];for(let o of this.buildings)o.alive>0&&Math.hypot(o.cx-t.x,o.cz-t.z)<e+o.r&&n.push(o);if(!n.length)return null;let i=n[Math.random()*n.length|0],r=null;for(let o=0;o<10;o++){let a=i.base+(Math.random()*i.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==i.id)continue;let l=this.chunks.p[a*3+1];(!r||l>r.y)&&(r=new v(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return r}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let i=this.chunks,r=0,o=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),h=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),c=Math.max(0,t.y-a.h);if(l*l+h*h+c*c>o)continue;let u=a.base+a.count;for(let d=a.base;d<u;d++){if(i.state[d]!==0)continue;let f=d*3,p=i.p[f]-t.x,x=i.p[f+1]-t.y,m=i.p[f+2]-t.z,g=p*p+x*x+m*m;if(g>o)continue;let M=Math.sqrt(g);if(M>e*.7&&Math.random()>1-(M/e-.7)/.3*.95)continue;let C=1-M/e,S=1/(M+.001),L=n*(.3+.7*C)*(.55+Math.random()*.9);this.detachChunk(d,p*S*L,x*S*L*.8+n*.25*C+Math.random()*6,m*S*L,1.4)&&r++}}for(let a of this.sets){let l=a.p;for(let h=0;h<a.n;h++){if(a.state[h]!==0)continue;let c=h*3,u=l[c]-t.x,d=l[c+1]-t.y,f=l[c+2]-t.z,p=Math.hypot(u,d,f);if(p>e*1.25)continue;let x=1/(p+.01),m=n*.6*(1.2-p/(e*1.25));a.detach(h,u*x*m,Math.max(d*x,.3)*m+8,f*x*m,1.5)}}return r}shockBand(t,e,n,i,r){let o=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let h=Math.hypot(l.cx-t.x,l.cz-t.z);if(h+l.r<e||h-l.r>n)continue;let c=l.base+l.count;for(let u=l.base;u<c;u++){if(o.state[u]!==0)continue;let d=u*3;if(o.p[d+1]>i)continue;let f=o.p[d]-t.x,p=o.p[d+2]-t.z,x=Math.hypot(f,p);if(x<e||x>n)continue;let m=1/(x+.01),g=.6+Math.random()*.8;this.detachChunk(u,f*m*r*.6,r*g*(1.2-o.p[d+1]/i*.6),p*m*r*.6,1.4)&&a++}}for(let l of this.sets)for(let h=0;h<l.n;h++){if(l.state[h]!==0)continue;let c=h*3,u=l.p[c]-t.x,d=l.p[c+2]-t.z,f=Math.hypot(u,d);if(f<e||f>n)continue;let p=1/(f+.01);l.detach(h,u*p*r*.7,r*.9,d*p*r*.7,2)}return a}pull(t,e,n,i,r,o){let a=this.chunks,l=0;for(let h of this.buildings){if(h.alive<=0||Math.hypot(h.cx-t.x,h.cz-t.z)-h.r>e)continue;let c=h.base+h.count;for(let u=h.base;u<c;u++){if(a.state[u]!==0)continue;let d=u*3,f=t.x-a.p[d],p=t.y-a.p[d+1],x=t.z-a.p[d+2],m=Math.hypot(f,p,x);if(!(m>e)&&Math.random()<n*(1.2+5*(1-m/e))*i){let g=1/(m+.01);this.detachChunk(u,f*g*12+(Math.random()-.5)*6,8+Math.random()*10,x*g*12+(Math.random()-.5)*6,1.5)}}}for(let h of this.sets){for(let c=0;c<h.n;c++){if(h.state[c]!==0)continue;let u=c*3,d=t.x-h.p[u],f=t.z-h.p[u+2];Math.hypot(d,f)<e&&Math.random()<n*3*i&&h.detach(c,d*.1,12,f*.1,2)}for(let c of h.rubble)if(h.state[c]===2){let u=c*3;Math.hypot(t.x-h.p[u],t.z-h.p[u+2])<e*.8&&Math.random()<n*2&&(h.wake(c),h.v[u+1]=6)}l+=h.attract(t,e,260*i,n,r,.55,o)}for(let h of a.rubble)if(a.state[h]===2){let c=h*3;Math.hypot(t.x-a.p[c],t.z-a.p[c+2])<e*.8&&Math.random()<n*2.5&&(a.wake(h),a.v[c+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(h=>a.state[h]===2)),l+=a.attract(t,e,300*i,n,r,.55,o),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let c=0;c<6e3&&e.length<n;c++){let u=Mn.x0+4+t()*(Mn.x1-Mn.x0-8),d=Mn.z0+4+t()*(Mn.z1-Mn.z0-8);Wo.some(p=>((u-p.x)/(p.rx+5))**2+((d-p.z)/(p.rz+5))**2<1)||Math.sin(u*.045)*Math.cos(d*.05)+Math.sin(u*.11+d*.07)*.5<-.25&&t()<.8||this.distToPath(u,d)<3.4||e.push([u,d])}for(let c of this.blocks)if(c.kind!=="park"){if(c.kind==="resid"){for(let u of[-16.7,0,16.7])for(let d of[-16.7,0,16.7])for(let[f,p]of[[1,1],[-1,-1]])if(t()<.3){let x=c.bx+u+f*8.3,m=c.bz+d+p*8.3;Fs(x,m,26)||e.push([x,m])}}else for(let u=-22;u<=22;u+=11)for(let d of[-1,1])if(!(t()<.5))for(let[f,p]of[[c.bx+u,c.bz+d*26.4],[c.bx+d*26.4,c.bz+u]])Fs(f,p,24)||e.push([f,p])}Lu.forEach(([c,u])=>{if(!(!this.onLand(c,u)||!this.onLand(c+20,u+20)))for(let d=0;d<6;d++)e.push([c+Math.cos(d*1.05)*6.5,u+Math.sin(d*1.05)*6.5])});let i=new he(.35,.5,4,6).toNonIndexed();i.translate(0,2,0);let r=new In(3.2,1);r.scale(1,1.25,1),r.translate(0,6.4,0);let o=(c,u)=>{let d=new ut(u),f=new Float32Array(c.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f[p]=d.r,f[p+1]=d.g,f[p+2]=d.b;c.setAttribute("color",new Oe(f,3))};o(i,5913894),o(r,5212730);let a=new Rn(Pu([i,r]),new Vt({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new ds(a,e.length,2.5),h=new ut;e.forEach(([c,u],d)=>{let f=.8+t()*.9;l.set(d,c,.1,u,0,t()*6,0,f,f*(.9+t()*.4),f),h.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(d,h.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(g,M)=>{let C=new ut(M),S=new Float32Array(g.attributes.position.count*3);for(let L=0;L<S.length;L+=3)S[L]=C.r,S[L+1]=C.g,S[L+2]=C.b;g.setAttribute("color",new Oe(S,3))},i=new zt(4.4,.9,2).toNonIndexed();i.translate(0,.75,0);let r=new zt(2.3,.75,1.75).toNonIndexed();r.translate(-.2,1.55,0),n(i,16777215),n(r,3160648);let o=this.lite?300:900,a=new Rn(Pu([i,r]),new Vt({vertexColors:!0,roughness:.4,metalness:.5}),o);a.frustumCulled=!1;let l=new ds(a,o,.8),h=new ut,c=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],u=(gc+.5)*Cn;for(let g=0;g<o;g++){let M=0,C=0,S=0;for(let L=0;L<40;L++){let E=(Math.floor(t()*26)-13)*Cn+32,_=(t()*2-1)*u,y=(t()<.5?-1:1)*(2+t()*3.2),P=t()<.5;if(M=P?_:E+y,C=P?E+y:_,S=(P?0:e)+(y>0?0:Math.PI),this.onLand(M,C)&&!Fs(M,C,24))break;M=99999}M===99999&&(M=0,C=99999),l.set(g,M,.1,C,0,S,0,1,1,1),h.setHex(c[t()*c.length|0]),a.setColorAt(g,h)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let d=new zt(12,3.2,3).toNonIndexed();d.translate(0,2.4,0);let f=new Rn(d,new Vt({roughness:.6,metalness:.3}),40);f.frustumCulled=!1;let p=new ds(f,40,1.6),x=this.blocks.filter(g=>g.kind==="indus"&&g.v===9);for(let g=0;g<40;g++){if(!x.length){p.set(g,0,.1,99999,0,0,0,1,1,1);continue}let M=x[g/4|0%x.length]||x[0];p.set(g,M.bx-28+g%4*15,.5,M.bz+(g%2?1.7:-1.7)*0,0,0,0,1,1,1),f.setColorAt(g,h.setHex([11680298,3824266,6974042,13144618][g%4]))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f),this.trains=p;let m=[];for(let g of this.blocks)for(let[M,C]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])Fs(g.bx+M,g.bz+C,24)||m.push(g.bx+M,3.6,g.bz+C);this.lamps=new Float32Array(m)}fold(t,e){let n=0,i=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let o=r.base+r.count;for(let a=r.base;a<o;a++){if(i.state[a]!==0)continue;let l=a*3,h=i.p[l]-t.x,c=i.p[l+2]-t.z,u=Math.hypot(h,c);if(u>e)continue;let d=1/(u+1);this.detachChunk(a,-c*d*14+(Math.random()-.5)*8,26+Math.random()*22,h*d*14+(Math.random()-.5)*8,2)&&n++}}for(let r of this.sets)for(let o=0;o<r.n;o++){if(r.state[o]!==0)continue;let a=o*3;Math.hypot(r.p[a]-t.x,r.p[a+2]-t.z)<e&&r.detach(o,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let i of[this.chunks,...this.sets])i.slam(t,e,n)}snap(t,e,n){let i=[],r=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let a=o.base+o.count;for(let l=o.base;l<a;l++){if(r.state[l]!==0||Math.random()>n)continue;let h=l*3;Math.hypot(r.p[h]-t.x,r.p[h+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&i.push([r,l])}}for(let o of this.sets)for(let a=0;a<o.n;a++){if(o.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(o.p[l]-t.x,o.p[l+2]-t.z)<e&&o.detach(a,0,1.5,0,.2)&&i.push([o,a])}return i}rewind(t,e){let n=[];for(let i of[this.chunks,...this.sets])for(let r of i.rewind(t,e))n.push([i,r]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function wp(s){let t={sun:{value:new v(.5,.2,-.85)},horizon:{value:new v(1,.62,.36)},mid:{value:new v(.55,.38,.58)},top:{value:new v(.08,.12,.3)},cloudA:{value:new v(.95,.5,.35)},cloudB:{value:new v(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new De({side:Ge,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`}),n=new K(new Qt(6e3,32,24),e);return n.renderOrder=-10,s.add(n),n.set=i=>{t.sun.value.copy(i.sun),t.horizon.value.set(...i.horizon),t.mid.value.set(...i.mid),t.top.value.set(...i.top),t.cloudA.value.set(...i.cloudA),t.cloudB.value.set(...i.cloudB),t.stars.value=i.stars,t.sunGlow.value=i.sunGlow},n}var Rp=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,Ap=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,dM=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,yc=class{constructor(t,e,n,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let r=new _e;this.gp=new Oe(this.pos,3).setUsage(hs),this.gc=new Oe(this.col,4).setUsage(hs),this.gs=new Oe(this.size,1).setUsage(hs),r.setAttribute("position",this.gp),r.setAttribute("col",this.gc),r.setAttribute("size",this.gs),this.uniforms={uScale:{value:i}};let o=new De({uniforms:this.uniforms,vertexShader:Rp,fragmentShader:n?Ap:dM,transparent:!0,depthWrite:!1,blending:n?te:Si});this.points=new dr(r,o),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,i,r,o,a,l,h,c,u,d,f=.5,p=0){let x=this.i;this.i=(x+1)%this.n;let m=x*3;this.pos[m]=t,this.pos[m+1]=e,this.pos[m+2]=n,this.vel[m]=i,this.vel[m+1]=r,this.vel[m+2]=o,this.life[x]=a,this.max[x]=a,this.s0[x]=l,this.s1[x]=h,this.c0[m]=c[0],this.c0[m+1]=c[1],this.c0[m+2]=c[2],this.c1[m]=u[0],this.c1[m+1]=u[1],this.c1[m+2]=u[2],this.a0[x]=d,this.drag[x]=f,this.grav[x]=p}update(t){let{pos:e,vel:n,life:i,max:r,col:o,size:a,s0:l,s1:h,c0:c,c1:u,a0:d,drag:f,grav:p}=this;for(let x=0;x<this.n;x++){if(i[x]<=0){a[x]=0;continue}i[x]-=t;let m=1-Math.max(i[x],0)/r[x],g=x*3,M=x*4,C=Math.max(0,1-f[x]*t);n[g]*=C,n[g+1]=n[g+1]*C-p[x]*t,n[g+2]*=C,e[g]+=n[g]*t,e[g+1]+=n[g+1]*t,e[g+2]+=n[g+2]*t,e[g+1]<.2&&p[x]>0&&(e[g+1]=.2,n[g+1]*=-.3,n[g]*=.8,n[g+2]*=.8),a[x]=l[x]+(h[x]-l[x])*m,o[M]=c[g]+(u[g]-c[g])*m,o[M+1]=c[g+1]+(u[g+1]-c[g+1])*m,o[M+2]=c[g+2]+(u[g+2]-c[g+2])*m,o[M+3]=d[x]*Math.min(1,m*12)*(1-m)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},ui={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},Mc=class{constructor(t,e,n){this.scene=t,this.camera=e;let r=n.domElement.height/2/Math.tan(xn.degToRad(e.fov)/2);this.add=new yc(t,14e3,!0,r),this.smoke=new yc(t,5e3,!1,r),this.uScale=r,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new li(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new gn(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let o=new sn(1,24);o.rotateX(-Math.PI/2),this._decalGeo=o,this._decalMat=new Bt({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(xn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,i=.9){let r=t.length/3,o=new _e,a=new Float32Array(r*4),l=new Float32Array(r).fill(n);for(let u=0;u<r;u++)a[u*4]=e[0],a[u*4+1]=e[1],a[u*4+2]=e[2],a[u*4+3]=i;o.setAttribute("position",new Oe(t,3)),o.setAttribute("col",new Oe(a,4)),o.setAttribute("size",new Oe(l,1));let h=new De({uniforms:{uScale:{value:this.uScale}},vertexShader:Rp,fragmentShader:Ap,transparent:!0,depthWrite:!1,blending:te}),c=new dr(o,h);return c.frustumCulled=!1,c.visible=!1,this.scene.add(c),this.glows.push(c),c}flashLight(t,e,n,i){let r=this.lights[0];for(let o of this.lights)if(o.t<=0){r=o;break}else o.t<r.t&&(r=o);r.l.position.copy(t),r.l.color.set(e),r.peak=n,r.dur=i,r.t=i}addRing(t,e,n,i,r=!1,o=1){let a=new Bt({color:e,transparent:!0,opacity:1,blending:te,depthWrite:!1,side:jt});a.color.multiplyScalar(2.2);let l=new K(this._ringGeo,a);l.position.copy(t),r&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:i,maxR:n,thick:o})}addDecal(t,e,n){if(this.decals.length>90){let r=this.decals.shift();this.scene.remove(r)}let i=new K(this._decalGeo,this._decalMat);i.position.set(t,.12,e),i.scale.setScalar(n),i.rotation.y=Math.random()*6,this.scene.add(i),this.decals.push(i)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",i={}){let r=ui[n]||ui.fire,{add:o,smoke:a}=this,l=e,h=Math.min(90,14+l*2.2)|0;for(let f=0;f<h;f++){let p=_c(),x=l*(.5+Math.random()*1.6);o.emit(t.x+p[0]*l*.15,t.y+p[1]*l*.15,t.z+p[2]*l*.15,p[0]*x,p[1]*x*.9+l*.4,p[2]*x,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?r.core:r.mid,r.end,.95,2.4,-2)}o.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],r.core,1,0,0);let c=Math.min(150,20+l*4)|0;for(let f=0;f<c;f++){let p=_c(),x=l*(2+Math.random()*4);o.emit(t.x,t.y,t.z,p[0]*x,Math.abs(p[1])*x+l,p[2]*x,.6+Math.random()*1.2,.5+l*.04,.05,r.spark,r.mid,1,.8,30)}let u=Math.min(50,8+l*1.2)|0;for(let f=0;f<u;f++){let p=_c(),x=l*(.2+Math.random()*.6),m=.06+Math.random()*.08;a.emit(t.x+p[0]*l*.3,t.y+Math.abs(p[1])*l*.3,t.z+p[2]*l*.3,p[0]*x,Math.abs(p[1])*x+l*.5+Math.random()*l*.4,p[2]*x,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[m*1.6,m*1.4,m*1.3],[m,m,m],.8,.9,-1.2)}this.flashLight(t,r.light,40+l*14,.5+l*.02),t.y<l*2.2&&!i.noRing&&(this.addRing(new v(t.x,Math.max(.5,t.y*.2),t.z),r.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let d=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+d*.01)))),l>30&&this.flash(.55,"#fff"),r}burst(t,e,n,i,r=1){let o=ui[i]||ui.fire;for(let a=0;a<e;a++){let l=_c(),h=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*h,l[1]*h,l[2]*h,.3+Math.random()*.6,r*(.6+Math.random()),.05,o.spark,o.mid,1,1.2,10)}}dust(t,e,n,i=4,r=5){for(let o=0;o<i;o++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,r*.5,r*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],i=.28,r=0,o=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),h=[],c=new v().subVectors(e,t),u=c.length();for(let f=0;f<=l;f++){let p=f/l,x=t.clone().addScaledVector(c,p);if(f>0&&f<l){let m=u*o*Math.sin(p*Math.PI)*.6+.3;x.x+=(Math.random()-.5)*m*2,x.y+=(Math.random()-.5)*m*2,x.z+=(Math.random()-.5)*m*2}h.push(x)}let d=[];for(let f=0;f<3;f++){let p=new _e().setFromPoints(h.map(g=>f===0?g:g.clone().add(new v((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),x=new Ei({color:new ut(n[0],n[1],n[2]).multiplyScalar(f===0?1.6:.8),transparent:!0,blending:te,depthWrite:!1}),m=new ns(p,x);m.visible=r<=0,m.frustumCulled=!1,this.scene.add(m),d.push(m)}return this.bolts.push({lines:d,t:i,life:i,delay:r,pts:h,color:n}),h}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let i=n.t/n.dur;if(i>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let r=1-(1-i)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*r)),n.m.material.opacity=(1-i)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let i=n.s,r=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*i,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*i,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*i*r,.6,ui.fire.mid,ui.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*i,10*i,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*r,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(o=>o.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(o=>{this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}),this.bolts.splice(e,1);continue}let i=n.t/n.life,r=.6+.4*Math.random();n.lines.forEach(o=>{o.material.opacity=i*r})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function _c(){let s=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-s*s);return[e*Math.cos(t),s,e*Math.sin(t)]}function Nu(){let s=new ce,t=new Vt({color:4870496,metalness:.6,roughness:.4}),e=new Bt({color:new ut(1.4,2.6,4.4)}),n=new K(new he(.09,.09,2.6,8),t);n.position.y=.4,s.add(n);let i=new K(new he(.55,.55,1.5,14),t);i.rotation.z=Math.PI/2,i.position.y=1.7,s.add(i);for(let o of[-1,1]){let a=new K(new ze(.4,.5,10),t);a.rotation.z=-o*Math.PI/2,a.position.set(o*1,1.7,0),s.add(a);let l=new K(new be(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(o*.5,1.7,0),s.add(l)}let r=new K(new Qt(.16,8,8),e);return r.position.y=-.95,s.add(r),s}var Ai=class{constructor(t,e="king"){let n=e==="mage",i=e==="storm",r=e==="witch",o=e==="titan",a=e==="tech",l=e==="void",h=n||i||r||o||a||l;this.root=new ce,t.add(this.root),this.body=new ce,this.root.add(this.body);let c=new Vt({color:2829622,metalness:.9,roughness:.32}),u=new Vt({color:4869980,metalness:.9,roughness:.28}),d=new Vt({color:3808368,roughness:.85,side:jt}),f=new Vt({color:1904445,roughness:.9,side:jt}),p=new Vt({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new Bt({color:new ut(2.5,.8,3.6)});let x=r?new Vt({color:2754320,roughness:.8}):o?c:i?new Vt({color:14672874,roughness:.9}):d;i&&(c.color.set(5858426),u.color.set(9082026),d.color.set(2371662),f.color.set(1383474),p.color.set(6737151),p.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),r&&(c.color.set(5902108),u.color.set(10099760),d.color.set(11538480),f.color.set(4851220),p.color.set(16734842),p.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),o&&(c.color.set(6965910),u.color.set(13214266),d.color.set(3811930),f.color.set(2364736),p.color.set(16765514),p.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(c.color.set(2767442),u.color.set(14673906),u.metalness=1,u.roughness=.18,d.color.set(1920922),f.color.set(1189962),p.color.set(7268607),p.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(c.color.set(328968),u.color.set(1447454),c.metalness=.3,u.metalness=.4,d.color.set(460555),f.color.set(197381),p.color.set(16777215),p.emissive.set(13156607),p.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),n&&(c.color.set(13482112),u.color.set(15852733),d.color.set(15722194),f.color.set(2915462),p.color.set(16762960),p.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let m=(_,y,P,D=0,O=0,q=0)=>{let G=new K(y,P);return G.position.set(D,O,q),_.add(G),G},g=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([_,y])=>new yt(_,y)),M=m(this.body,new fo(g,14),d,0,.1,0);M.scale.set(1,1,.8),m(this.body,new he(.62,.55,.28,12),c,0,2.55,0).scale.z=.8,m(this.body,new zt(.34,.3,.12),p,0,2.55,.5);let C=m(this.body,new he(.78,.6,1.5,10),u,0,3.3,0);C.scale.z=.7,m(this.body,new zt(.5,1,.12),p,0,3.35,.5).material=p,m(this.body,new be(.72,.06,6,18),c,0,3.95,0).rotation.x=Du();for(let _ of[-1,1]){let y=new ce;if(y.position.set(_*.98,3.95,0),this.body.add(y),m(y,new Qt(.5,12,8,0,Math.PI*2,0,Math.PI*.6),c).scale.set(1.15,1,1),i&&m(y,new Qt(.62,10,8),new Vt({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!h){let P=m(y,new ze(.16,.9,6),u,_*.25,.45,0);P.rotation.z=-_*.5}m(y,new be(.42,.045,6,16),p,0,.05,0).rotation.x=Du()}this.head=new ce,this.head.position.set(0,4.55,0),this.body.add(this.head);let S=m(this.head,new Qt(.62,16,12),x,0,.1,-.05);S.scale.set(1.05,1.15,1.05),!i&&!r&&!o&&!a&&(m(this.head,new ze(.55,.9,12),d,0,.9,-.2).rotation.x=-.35);let L=m(this.head,new Qt(.42,16,12),r?new Vt({color:15320754,roughness:.7}):c,0,.05,.22);L.scale.set(.9,1.1,.9),m(this.head,new zt(.5,.28,.2),u,0,-.22,.43),m(this.head,new zt(.08,.5,.1),u,0,.05,.6);for(let _ of[-1,1]){let y=m(this.head,new zt(.2,.055,.06),this.glow,_*.17,.12,.6);if(y.rotation.z=-_*.28,!h){let P=m(this.head,new ze(.1,.9,6),u,_*.46,.65,.05);P.rotation.z=-_*.7,P.rotation.x=-.2}}m(this.head,new be(.46,.04,6,16),p,0,.5,.2).rotation.x=Du()-.2,this.arms=[];for(let _ of[-1,1]){let y=new ce;y.position.set(_*1,3.9,0),this.body.add(y);let P=m(y,new he(.2,.17,.95,8),d,0,-.45,0),D=new ce;D.position.set(0,-.95,0),y.add(D),m(D,new he(.2,.15,.9,8),u,0,-.42,0),m(D,new Qt(.2,8,6),c,0,0,0);let O=new ce;O.position.set(0,-.95,0),D.add(O),m(O,new zt(.3,.34,.2),c,0,-.12,0);for(let G=0;G<4;G++)m(O,new zt(.055,.26,.06),u,-.1+G*.067,-.38,0);let q=m(O,new Qt(.14,8,8),this.glow,0,-.2,.14);q.name="orb",this.arms.push({sh:y,el:D,hand:O,s:_,up:P})}let E=new Ae(2.2,3.7,8,12);if(E.translate(0,-1.85,0),this.cape=new K(E,f),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=E.attributes.position.array.slice(),i){let _=m(this.head,new ze(.36,.95,8),x,0,-.6,.38);_.rotation.x=Math.PI-.15;for(let P of[-1,1]){let D=m(this.head,new ze(.2,1.5,6),x,P*.25,-.85,-.5);D.rotation.x=Math.PI}m(this.head,new be(.5,.05,6,20),p,0,.45,.15).rotation.x=Math.PI/2,this.hammer=Nu(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){M.visible=!1,this.cape.visible=!1,S.visible=!1,L.visible=!1;for(let y of[-1,1]){m(this.body,new he(.34,.26,1.3,10),u,y*.38,1.85,0),m(this.body,new he(.26,.22,1.2,10),c,y*.38,.65,0),m(this.body,new zt(.5,.3,.85),u,y*.38,.1,.12),m(this.body,new Qt(.27,8,8),p,y*.38,1.2,.1);let P=m(this.body,new ze(.12,.5,8),this.glow,y*.38,-.2,0);P.rotation.x=Math.PI}let _=m(this.body,new he(.34,.34,.12,20),this.glow,0,3.55,.5);_.rotation.x=Math.PI/2,_.scale.set(1,1,1),m(this.body,new be(.4,.06,8,24),u,0,3.55,.52);for(let y=0;y<3;y++)m(this.body,new zt(.14,.7,.1),u,(y-1)*.3,3,.52).rotation.z=(y-1)*.2;m(this.head,new zt(.86,.9,.9),u,0,.05,.05),m(this.head,new zt(.62,.62,.1),c,0,.12,.52),m(this.head,new zt(.4,.5,.1),u,0,-.15,.55);for(let y of[-1,1])m(this.head,new zt(.2,.07,.06),this.glow,y*.17,.2,.585),m(this.head,new zt(.09,.8,.85),u,y*.47,.05,.05);for(let y of this.arms){let P=y.hand.getObjectByName("orb");P&&P.scale.setScalar(2.2),m(y.hand,new he(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new ce,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let _=new Vt({color:197382,roughness:.3,metalness:.6});for(let y=0;y<14;y++){let P=y/14*Math.PI*2,D=2.3+y%3*.5,O=m(this.halo,new ze(.22,1.5+y%4*.35,5),_,Math.cos(P)*D,Math.sin(P)*D,y%2*.4);O.rotation.z=P-Math.PI/2}m(this.halo,new be(2,.05,6,64),this.glow),m(this.head,new Qt(.2,8,8),this.glow,0,.42,.52),m(this.body,new be(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(r){for(let P of[-1,1]){let D=m(this.head,new ze(.1,1.1,6),p,P*.4,.8,.05);D.rotation.z=-P*.55;let O=m(this.head,new ze(.08,.7,6),p,P*.18,.9,.1);O.rotation.z=-P*.25}m(this.head,new ze(.1,.9,6),p,0,.95,.1),m(this.head,new Qt(.6,12,10),x,0,0,-.25).scale.set(1.05,1.4,1);for(let P of[-1,1]){let D=m(this.head,new ze(.22,1.7,6),x,P*.45,-.6,-.1);D.rotation.x=Math.PI}let y=m(this.head,new Qt(.09,8,8),this.glow,0,.45,.5);for(let P of this.arms){let D=P.hand.getObjectByName("orb");D&&D.scale.setScalar(1.8)}}if(o){m(this.head,new zt(.75,.55,.5),c,0,-.25,.3);for(let P of[-1,1]){let D=m(this.head,new zt(.12,.5,.1),u,P*.3,.45,.45);D.rotation.z=P*.4}m(this.head,new he(.55,.62,.35,12),u,0,.55,-.05);let _=this.arms[0].hand;m(_,new zt(.46,.5,.34),u,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((P,D)=>m(_,new Qt(.07,8,8),new Bt({color:new ut(P).multiplyScalar(2.2)}),-.17+D%3*.17,-.05-Math.floor(D/3)*.17,.19))}if(n){m(this.head,new Qt(.09,10,8),this.glow,0,.42,.58),this.halo=new ce,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[_,y]of[[2.7,.08],[2.05,.05]])m(this.halo,new be(_,y,8,64),p);for(let _=0;_<12;_++){let y=_/12*Math.PI*2,P=m(this.halo,new zt(.26,.5,.08),this.glow,Math.cos(y)*2.4,Math.sin(y)*2.4,0);P.rotation.z=y}m(this.body,new be(.66,.1,6,18),p,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new yt,this.vel=new v,this.aimDir=new v(0,0,-1),this._v=new v,this.light=new li(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),i=this.handPos(1);return n.add(i).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new v).add(new v(0,0,0))}update(t,e,n,i){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let r=e-this.root.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.root.rotation.y+=r*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let o=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*o-n.z*a,h=n.x*a+n.z*o;this.lean.x+=(-h/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let c=this.cast;for(let p of this.arms){let x=Math.sin(this.t*2+p.s)*.06;p.sh.rotation.z=xn.lerp(p.s*.25+x,p.s*.12,c),p.sh.rotation.x=xn.lerp(.1,-1.45,c),p.el.rotation.x=xn.lerp(-.25,-.15,c)}let u=this.cape.geometry.attributes.position,d=this.capeBase,f=Math.min(1,n.length()/60);for(let p=0;p<u.count;p++){let x=d[p*3],m=d[p*3+1],g=Math.min(1,-m/3.7);u.array[p*3+2]=d[p*3+2]+g*(.35+f*1.4)+Math.sin(this.t*3+m*1.6+x)*.16*g,u.array[p*3]=x+Math.sin(this.t*2+m)*.08*g}u.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function Du(){return Math.PI/2}var fM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",pM=`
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
}`,Xo=xn.lerp,Uu=xn.clamp;function mM(s,t,e,n){let i=s.clone().sub(e),r=i.dot(t),o=i.dot(i)-n*n,a=r*r-o;if(a<0)return null;let l=-r-Math.sqrt(a);return l>0?l:-r+Math.sqrt(a)>0?.01:null}var vc=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new v,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new ce;this.scene.add(t);let e=new Vt({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new Vt({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),i=new Vt({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),r=new In(70,4),o=r.attributes.position,a=new v;for(let d=0;d<o.count;d++){a.fromBufferAttribute(o,d);let f=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(f),o.setXYZ(d,a.x,a.y,a.z)}r.computeVertexNormals(),this.core=new K(r,e),t.add(this.core),this.veinMat=new Bt({color:new ut(3,.8,.5)}),this.veinBase=new ut(3,.8,.5);for(let d=0;d<22;d++){let f=new v(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),p=new v(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),x=[];for(let m=0;m<=26;m++){let g=m/26,M=f.clone().lerp(p,g).normalize();M.x+=Math.sin(g*19+d)*.04,M.y+=Math.cos(g*23+d)*.04,M.normalize().multiplyScalar(71.2),M.z>52&&Math.hypot(M.x,M.y)<55&&(M.z=52),x.push(M)}t.add(new K(new is(new Oi(x),26,.7,4),this.veinMat))}for(let d=0;d<60;d++){let f=new v(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(f.z>.5&&Math.hypot(f.x,f.y)<.8)continue;let p=10+Math.random()*22,x=new K(new ze(3+Math.random()*4,p,5),n);x.geometry.rotateX(Math.PI/2),x.position.copy(f).multiplyScalar(68),x.lookAt(f.clone().multiplyScalar(200)),t.add(x)}let l=new K(new he(56,50,26,40,1,!0).rotateX(Math.PI/2),new Vt({color:1182746,roughness:.5,metalness:.6,side:jt}));l.position.z=58,t.add(l);let h=new K(new be(56,9,12,56),n);h.position.z=71,t.add(h),this.mawU={time:{value:0},glow:{value:.35}};let c=new K(new sn(50,48),new De({uniforms:this.mawU,vertexShader:fM,fragmentShader:pM}));c.position.z=52,t.add(c),this.rings=[];for(let[d,f,p,x,m]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let g=new ce;g.position.z=p,t.add(g);for(let M=0;M<d;M++){let C=M/d*Math.PI*2,S=new K(new ze(3.8,x,6).rotateX(Math.PI/2),i);S.position.set(Math.cos(C)*f,Math.sin(C)*f,0),S.lookAt(0,0,p-0+x*2.2+30),g.add(S)}this.rings.push({g,dir:m,spd:.25+.1*Math.abs(m)})}this.eyes=[];let u=new Bt({color:new ut(3.4,.4,2.2)});for(let d of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let f=new v(...d).normalize().multiplyScalar(69),p=new K(new Qt(6,14,10),u);p.position.copy(f),p.scale.set(1,.7,1),p.lookAt(f.clone().multiplyScalar(2)),t.add(p),this.eyes.push(p)}this.tent=[];for(let d=0;d<6;d++){let f=d/6*Math.PI*2+.3,p=new v(Math.cos(f),Math.sin(f),-.55).normalize(),x=[];for(let M=0;M<18;M++){let C=new K(new Qt(1,10,8),M%3===2?n:e),S=Xo(11,2.2,M/17);C.scale.setScalar(S),t.add(C),x.push(C)}let m=new v().crossVectors(p,new v(0,1,.2)).normalize(),g=new v().crossVectors(p,m).normalize();this.tent.push({base:p,side:m,up:g,segs:x,ph:d*1.3})}this.rocks=[];for(let d=0;d<30;d++){let f=new K(new In(2+Math.random()*6,0),e);t.add(f),this.rocks.push({m:f,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new li(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new v(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:mM(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new v(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,i=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let r=i.pos.x-this.pos.x,o=i.pos.z-this.pos.z,a=Math.hypot(r,o),h=Math.atan2(r,o)-this.yaw;if(h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*Math.min(1,t*1.6),this.state!=="dying"){let x=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,m=230+Math.sin(this.time*.6)*14,g=Math.min(1,t*.5),M=a>1?-r/a:0,C=a>1?-o/a:1,S=i.pos.x+M*x,L=i.pos.z+C*x,E=this.state==="intro"?.9:.35;this.pos.x=Xo(this.pos.x,S,Math.min(1,t*E*.6)),this.pos.z=Xo(this.pos.z,L,Math.min(1,t*E*.6)),this.pos.y=Xo(this.pos.y,m,g)}let c=this.state==="dying"?1:0;this.group.position.copy(this.pos),c&&this.group.position.add(new v((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let u=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(x=>{x.g.rotation.z+=t*x.dir*x.spd*u*(1+this.glow*2)}),this.tent.forEach(x=>{let m=x.base.clone().multiplyScalar(60);for(let g=0;g<x.segs.length;g++){let M=g/(x.segs.length-1),C=22*M*M+4*M,S=x.base.clone().addScaledVector(x.side,Math.sin(this.time*1.4+x.ph+g*.35)*.55*M).addScaledVector(x.up,Math.cos(this.time*1.1+x.ph*.7+g*.3)*.45*M).normalize();m.addScaledVector(S,11.5-4*M),x.segs[g].position.copy(m)}}),this.rocks.forEach(x=>{x.a+=t*x.s,x.m.position.set(Math.cos(x.a)*x.r,x.y,Math.sin(x.a)*x.r*.7),x.m.rotation.x+=t,x.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let d=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+d*.5+Math.sin(this.time*3)*.15);for(let x of this.eyes)x.material.color.setRGB(3.4+d*2,.4,2.2-d*1.2);let f=this.attack?this.attack.glow??1:.35;this.glow=Xo(this.glow,f,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let p=this.mouth();if(Math.random()<.7&&n.add.emit(p.x+(Math.random()-.5)*40,p.y+(Math.random()-.5)*40,p.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,p,i):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let x=this.orbs.length-1;x>=0;x--){let m=this.orbs[x];m.m.position.addScaledVector(m.v,t),m.life-=t;let g=m.m.position;n.add.emit(g.x,g.y,g.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let M=g.distanceTo(i.pos)<12,C=g.y<=1||e.city.solidAt(g.x,g.y,g.z)!==null;(M||C||m.life<=0)&&(this.scene.remove(m.m),this.orbs.splice(x,1),e.explode(g.clone(),26,75,"crimson",!0,!0),g.distanceTo(i.pos)<38&&e.hurt(170))}for(let x of this.marks)x.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,i=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(i,r)||1,a=-r/o,l=i/o,h=150;this.attack.T0=new v(n.x-a*h,0,n.z-l*h),this.attack.T1=new v(n.x+a*h,0,n.z+l*h);for(let d of[this.attack.T0,this.attack.T1]){let f=new K(new gn(12,16,32).rotateX(-Math.PI/2),new Bt({color:new ut(3,.3,.3),transparent:!0,blending:te,depthWrite:!1}));f.position.set(d.x,1,d.z),this.scene.add(f),this.marks.push(f)}let c=new _e().setFromPoints([this.attack.T0,this.attack.T1]),u=new ns(c,new Ei({color:new ut(3,.3,.3),transparent:!0}));u.position.y=1,u.material.opacity=.8,this.scene.add(u),this.marks.push(u),this.beam=this.beam||{core:new K(new he(1,1,1,16,1,!0),new Bt({color:new ut(5,3.5,4),transparent:!0,blending:te,depthWrite:!1})),glow:new K(new he(1,1,1,16,1,!0),new Bt({color:new ut(3,.35,1.2),transparent:!0,opacity:.5,blending:te,depthWrite:!1}))};for(let d of[this.beam.core,this.beam.glow])d.frustumCulled=!1,d.visible=!1,this.scene.add(d)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let i=this.attack,r=this.ctx,o=r.fx;if(i.t+=t,i.kind===0){if(i.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,h=60+Math.random()*80,c=new v(e.x+Math.cos(l)*h,e.y+Math.sin(l)*h,e.z+(Math.random()-.5)*h),u=e.clone().sub(c).multiplyScalar(2.2);o.add.emit(c.x,c.y,c.z,u.x,u.y,u.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}o.doShake(.3+i.t*.25),o.flashLight(e,16726688,400*i.t,.12),i.t>2.4&&(i.phase=1,i.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),r.sfx.boom(5,1),r.sfx.rumble(3.4,1),o.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(i.phase===1){let a=Uu(i.t/3.4,0,1),l=a*a*(3-2*a),h=i.T0.clone().lerp(i.T1,l),c=h.clone().sub(e).normalize(),u=r.city.raycast(e,c,2200,3),d=u?u.point:h.clone(),f=e.distanceTo(d),p=e.clone().add(d).multiplyScalar(.5),x=new Ke().setFromUnitVectors(new v(0,1,0),c.clone()),m=1+Math.sin(this.time*40)*.12;for(let[S,L]of[[this.beam.core,3.2*m],[this.beam.glow,9*m]])S.position.copy(p),S.quaternion.copy(x),S.scale.set(L,f,L);i.tick-=t,o.doShake(1),o.flashLight(d,16726656,600,.12);for(let S=0;S<36;S++){let L=Math.random()*f,E=e.clone().addScaledVector(c,L);o.add.emit(E.x+(Math.random()-.5)*8,E.y+(Math.random()-.5)*8,E.z+(Math.random()-.5)*8,c.x*120,c.y*120,c.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let S=0;S<6;S++)o.add.emit(d.x,d.y,d.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);i.tick<=0&&(i.tick=.09,r.city.blast(d,20,52),o.explosion(d,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&o.addFire(new v(d.x,Math.max(0,d.y-3),d.z),14));let g=d.clone().sub(e),M=Uu(n.pos.clone().sub(e).dot(g)/g.lengthSq(),0,1);e.clone().addScaledVector(g,M).distanceTo(n.pos)<20&&r.hurt(260*t),i.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(i.kind===1)if(i.phase===0)i.glow=1,i.t>1&&(i.phase=1,i.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",r.sfx.rumble(5,1),r.sfx.charge(4.5,1));else{let l=Uu(i.t/1.2,0,1);r.city.pull(e,520,t,1.3*l,45,(u,d,f)=>{Math.random()<.2&&o.add.emit(u,d,f,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let u=0;u<90;u++){let d=Math.random()*6.28,f=(Math.random()-.3)*1.2,p=120+Math.random()*380,x=new v(e.x+Math.cos(d)*Math.cos(f)*p,e.y+Math.sin(f)*p*.8,e.z+Math.sin(d)*Math.cos(f)*p),m=e.clone().sub(x).multiplyScalar(.9);o.add.emit(x.x,Math.max(2,x.y),x.z,m.x,m.y,m.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}o.doShake(.6),o.flashLight(e,16726688,500,.1);let h=e.clone().sub(n.pos),c=h.length();if(c<640){let u=150*Math.pow(1-c/640,.75)*l;r.push(h.normalize().multiplyScalar(u*t))}c<55&&r.hurt(420*t),i.t>5.2&&(r.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(i.glow=.9,i.tick-=t,i.tick<=0&&i.shots<9){i.tick=.3,i.shots++,r.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,i.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),h=new K(new Qt(8,14,10),new Bt({color:new ut(3.6,.8,1.8)}));h.position.copy(e),this.scene.add(h),this.orbs.push({m:h,v:l.multiplyScalar(190),life:9}),o.burst(e,20,60,"crimson",3)}i.shots>=9&&i.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(new v((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"crimson",!0,!0),n.addRing(i,16736320,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};var Wi=5e5,On=256,Ec=128,Ip=3900,Sc=Math.ceil(Ip/On),bc=1340,Ln=9e3;function Qn(s,t,e){let n=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296}function Fu(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),l=o*o*(3-2*o),h=Qn(n,i,e),c=Qn(n+1,i,e),u=Qn(n,i+1,e),d=Qn(n+1,i+1,e);return h+(c-h)*a+(u-h)*l+(h-c-u+d)*a*l}function gM(s,t){return .55*Fu(s/14e3,t/14e3,7)+.3*Fu(s/4200,t/4200,11)+.15*Fu(s/1300,t/1300,13)}function Cp(s){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle=s?"#000":"#d8d4cc",e.fillRect(0,0,64,64),[[6,6],[38,6],[6,38],[38,38]].forEach(([r,o],a)=>{e.fillStyle=s?a===2?"#000":"#ffc070":"#24313f",e.fillRect(r,o,20,20)});let i=new Fn(t);return i.wrapS=i.wrapT=Ts,i.anisotropy=4,s?i.colorSpace=Be:i.colorSpace=Be,i}function xM(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#7d7f7a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){let r=105+Math.random()*40;e.fillStyle=`rgb(${r},${r+2},${r-4})`,e.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*10,3+Math.random()*10)}e.fillStyle="#2b2d31";for(let i of[0,256])e.fillRect(i-14,0,28,512),e.fillRect(0,i-14,512,28),e.fillRect(i-14+512,0,28,512),e.fillRect(0,i-14+512,512,28);e.fillStyle="#d8c060";for(let i of[0,256])for(let r=0;r<512;r+=32)e.fillRect(i-1,r,2,16),e.fillRect(r,i-1,16,2);e.fillStyle="#5a5c60";for(let i of[0,256])e.fillRect(i-18,0,4,512),e.fillRect(i+14,0,4,512),e.fillRect(0,i-18,512,4),e.fillRect(0,i+14,512,4);let n=new Fn(t);return n.wrapS=n.wrapT=Ts,n.colorSpace=Be,n.anisotropy=8,n.repeat.set(36,36),n}var Tc=class{constructor(t,e){this.scene=t,this.fx=e,this.dead=new Set,this.falling=[],this.cx=1e9,this.cz=1e9,this.n=0,this.killed=0,this.bx=new Float32Array(Ln),this.bz=new Float32Array(Ln),this.bw=new Float32Array(Ln),this.bd=new Float32Array(Ln),this.bh=new Float32Array(Ln),this.by=new Float32Array(Ln),this.cg=new Array(6e3),this.cc=new Int16Array(6e3*3),this.cb=new Uint8Array(6e3),this.key=new Float64Array(Ln),this.top=new Int32Array(Ln),this.col=new Float32Array(Ln*3),this.gone=new Uint8Array(Ln);let n=Cp(!1),i=Cp(!0);this.mat=new Vt({map:n,emissiveMap:i,emissive:16777215,emissiveIntensity:.6,roughness:.7,metalness:.25}),this.mat.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`)},this.mesh=new Rn(new zt(1,1,1).translate(0,.5,0),this.mat,Ln),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceColor=new Bi(new Float32Array(Ln*3),3),this.mesh.instanceMatrix.setUsage(hs),t.add(this.mesh);let r=xM();this.land=new K(new Ae(9216,9216).rotateX(-Math.PI/2),new Vt({map:r,roughness:.95,metalness:0})),this.land.material.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("void main() {",`void main() { if (abs(vWp.x) < ${bc.toFixed(1)} && abs(vWp.z) < ${bc.toFixed(1)}) discard;`)},this.land.position.y=-.05,this.land.receiveShadow=!1,t.add(this.land),this.m=new pe,this.q=new Ke,this.s=new v,this.p=new v,this.c=new ut;let o=6e3;this.MC=o,this.cmesh=new Rn(new zt(1,1,1),this.mat,o),this.cmesh.frustumCulled=!1,this.cmesh.count=o,this.cmesh.instanceColor=new Bi(new Float32Array(o*3),3),this.cmesh.instanceMatrix.setUsage(hs),this.bs=new ds(this.cmesh,o,4),this.bs.hr=new Float32Array(o);for(let a=0;a<o;a++)this.bs.state[a]=3,this.bs.set(a,0,-9999,0,0,0,0,0,0,0);this.free=[];for(let a=o-1;a>=0;a--)this.free.push(a);this.groups=[],this.pend=[],this.ax=0,this.az=0,this.cmesh.position.set(0,0,0),t.add(this.cmesh),this.bs.onImpact=(a,l)=>{if(l>22&&this.dustBudget>0&&Math.random()<.12){this.dustBudget--;let h=a*3;this.fx.dust(this.bs.p[h]+this.ax,2,this.bs.p[h+2]+this.az,5,12)}},this.dustBudget=0,this.hit=null}shatter(t){let e=this.bw[t],n=this.bd[t],i=this.bh[t],r=this.top[t],o=r>=0?this.bh[r]:0,a=Math.max(2,Math.min(4,Math.round(e/16))),l=Math.max(2,Math.min(4,Math.round(n/16))),h=Math.max(3,Math.min(11,Math.ceil(i/13))),c=o>0?2:0,u=h+c,d=a*l*h+c;if(d>this.free.length){let G=this.groups.shift();if(G)for(let V of G.ids)this.bs.kill(V),this.free.push(V),G.alive=!1}if(d>this.free.length)return!1;let f=this.bx[t],p=this.bz[t];if(this.groups.length===0&&Math.hypot(f-this.ax,p-this.az)>3e3)this.ax=f,this.az=p,this.cmesh.position.set(this.ax,0,this.az);else if(Math.hypot(f-this.ax,p-this.az)>3e4)return!1;let x={nx:a,nz:l,nf:u,nfm:h,ids:[],idx:new Int32Array(a*l*u).fill(-1),alive:!0,nxt:0,hit:this.hit},m=e/a,g=n/l,M=i/h,C=o/Math.max(1,c),S=this.bs,L=this.c.setRGB(this.col[t*3],this.col[t*3+1],this.col[t*3+2]),E=(G,V,Q,st,Y,ot,nt,lt,ct)=>{let wt=this.free.pop();x.idx[(G*l+V)*u+Q]=wt,x.ids.push(wt),S.state[wt]=0,S.hr[wt]=lt/2,S.set(wt,st-this.ax,Y,ot-this.az,0,0,0,nt,lt,ct),this.cmesh.setColorAt(wt,L.clone().multiplyScalar(.92+Math.random()*.16)),this.cb[wt]=0,this.cg[wt]=x,this.cc[wt*3]=G,this.cc[wt*3+1]=V,this.cc[wt*3+2]=Q};for(let G=0;G<a;G++)for(let V=0;V<l;V++)for(let Q=0;Q<h;Q++)E(G,V,Q,f-e/2+(G+.5)*m,(Q+.5)*M,p-n/2+(V+.5)*g,m,M,g);let _=a-1>>1,y=l-1>>1;for(let G=0;G<c;G++)E(_,y,h+G,f,i+(G+.5)*C,p,e*.62,C,n*.62);this.cmesh.instanceMatrix.needsUpdate=!0,this.cmesh.instanceColor.needsUpdate=!0,this.groups.push(x);let P=this.hit,D=this.bs,O=0,q=(G,V)=>{let Q=G*3,st=D.p[Q]+this.ax-(P?P.c.x:f),Y=D.p[Q+2]+this.az-(P?P.c.z:p),ot=Math.hypot(st,Y)+.01,nt=(P?P.f:30)*V*(.5+Math.random()*.8);this.detach(x,G,st/ot*nt,6+Math.random()*14+nt*.25,Y/ot*nt,1.2)};for(let G of x.ids){let V=G*3;P&&P.c.distanceTo(this.p.set(D.p[V]+this.ax,D.p[V+1],D.p[V+2]+this.az))<P.R*.55&&(q(G,1),O++)}if(!O)for(let G of x.ids)this.cc[G*3+2]===0&&Math.random()<.6&&(q(G,.25),O++);return!0}detach(t,e,n,i,r,o){if(!this.bs.detach(e,n,i,r,o))return!1;let a=this.cc[e*3],l=this.cc[e*3+1],h=this.cc[e*3+2];for(let[c,u,d]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let f=this.cell(t,a+c,l+u,h+d);f>=0&&this.bs.state[f]===0&&this.pend.push({c:f,t:.12+Math.random()*.2})}return!0}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}live(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.bs.state[r]===0}supportedBlock(t){let e=this.cg[t],n=this.cc[t*3],i=this.cc[t*3+1],r=this.cc[t*3+2];if(r===0||this.live(e,n,i,r-1))return!0;if(r>=e.nfm)return!1;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.live(e,n+o,i+a,r)&&this.live(e,n+o,i+a,r-1))return!0;return!1}setWin(t){this.mat.emissiveIntensity=t*.55}gen(t,e){let n=Math.floor(t/On),i=Math.floor(e/On);this.cx=n,this.cz=i;let r=0;this.baseX=n*On,this.baseZ=i*On,this.mesh.position.set(this.baseX,0,this.baseZ);let o=[[.78,.76,.72],[.62,.66,.72],[.7,.62,.5],[.5,.56,.66],[.82,.8,.76],[.46,.5,.56],[.72,.5,.42]];for(let a=n-Sc;a<=n+Sc;a++)for(let l=i-Sc;l<=i+Sc;l++)for(let h=0;h<4;h++){let c=a*On+(h&1)*Ec+Ec/2,u=l*On+(h>>1)*Ec+Ec/2;if(Math.abs(c)<bc+40&&Math.abs(u)<bc+40||Math.abs(c)>Wi||Math.abs(u)>Wi||Math.hypot(c-t,u-e)>Ip)continue;let d=((a+4096)*8192+(l+4096))*4+h;if(this.dead.has(d))continue;let f=gM(c,u),p=Qn(a,l,h*3+1),x=Qn(a,l,h*3+2),m=Qn(a,l,h*3+3);if(p<.1-f*.08)continue;if(r>=Ln-2)break;let g=40+x*54,M=40+m*54,C=14+Math.pow(Qn(a,l,h+40),2)*(30+f*f*520),S=(Qn(a,l,h+50)-.5)*10,L=(Qn(a,l,h+60)-.5)*10,E=o[Qn(a,l,h+70)*o.length|0],_=.85+Qn(a,l,h+80)*.3,y=-1,P=r++;this.bx[P]=c+S,this.bz[P]=u+L,this.bw[P]=g,this.bd[P]=M,this.bh[P]=C,this.by[P]=0,this.key[P]=d,this.gone[P]=0,this.top[P]=-1,this.col.set([E[0]*_,E[1]*_,E[2]*_],P*3),C>90&&r<Ln-2&&(y=r++,this.bx[y]=c+S,this.bz[y]=u+L,this.bw[y]=g*.62,this.bd[y]=M*.62,this.bh[y]=C*.35,this.by[y]=C,this.key[y]=d,this.gone[y]=0,this.top[y]=-2,this.col.set([E[0]*_*.9,E[1]*_*.9,E[2]*_],y*3),this.top[P]=y)}this.n=r,this.mesh.count=r,this.falling.length=0;for(let a=0;a<r;a++)this.write(a,1,0),this.mesh.setColorAt(a,this.c.setRGB(this.col[a*3],this.col[a*3+1],this.col[a*3+2]));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}write(t,e,n){this.p.set(this.bx[t]-this.baseX,this.by[t]*(this.top[t]===-2,1),this.bz[t]-this.baseZ),this.s.set(this.bw[t],Math.max(.001,this.bh[t]*e),this.bd[t]),this.q.setFromAxisAngle(this.p.set(1,0,0),0),n&&this.q.setFromEuler(new wn(n*.12,0,n*.08)),this.p.set(this.bx[t]-this.baseX,this.by[t]*e,this.bz[t]-this.baseZ),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(t,this.m)}kill(t){if(this.gone[t])return;this.gone[t]=1,this.dead.add(this.key[t]),this.killed++;let e=this.top[t];e>=0&&!this.gone[e]&&(this.gone[e]=1),this.shatter(t)?(this.write(t,1e-4,0),e>=0&&this.write(e,1e-4,0),this.mesh.instanceMatrix.needsUpdate=!0):(this.falling.push({i:t,t:0}),e>=0&&this.falling.push({i:e,t:0})),this.fxBudget>0&&(this.fxBudget--,this.fx.dust(this.bx[t],Math.min(30,this.bh[t]*.4),this.bz[t],6,14),Math.random()<.3&&this.fx.addFire(new v(this.bx[t],3,this.bz[t]),7))}scan(t,e,n,i){this.fxBudget=40,this.dustBudget=30;let r=0;for(let o=0;o<this.n;o++){if(this.gone[o]||this.top[o]===-2)continue;let a=this.bx[o]-t,l=this.bz[o]-e;a*a+l*l>(n+70)*(n+70)||i(o,a,l)&&(this.kill(o),r++)}return r}blast(t,e){return this.hit={c:t.clone?t.clone():t,R:e,f:45},this.scan(t.x,t.z,e,(n,i,r)=>{let o=Math.max(0,Math.abs(i)-this.bw[n]/2),a=Math.max(0,Math.abs(r)-this.bd[n]/2),l=Math.max(0,t.y-this.bh[n]*1.2);return o*o+a*a+l*l<e*e*1.1})}band(t,e,n,i){return this.hit={c:t,R:0,f:55},this.scan(t.x,t.z,n,(r,o,a)=>{let l=Math.hypot(o,a);return l>=e-20&&l<=n+20&&this.by[r]<i})}disc(t,e,n){return this.hit={c:t,R:0,f:40},this.scan(t.x,t.z,e,(i,r,o)=>Math.hypot(r,o)<e&&Math.random()<n)}update(t,e){let n=Math.floor(t.x/On),i=Math.floor(t.z/On);this.land.position.set(Math.round(t.x/On)*On,-.05,Math.round(t.z/On)*On),(n!==this.cx||i!==this.cz)&&this.gen(t.x,t.z);for(let r=this.pend.length-1;r>=0;r--){let o=this.pend[r];if(o.t-=e,o.t>0)continue;this.pend[r]=this.pend[this.pend.length-1],this.pend.pop();let a=o.c;this.bs.state[a]!==0||!this.cg[a]||!this.cg[a].alive||this.supportedBlock(a)||this.detach(this.cg[a],a,(Math.random()-.5)*6,-1,(Math.random()-.5)*6,.6)}if(this.pend.length>6e3&&(this.pend.length=6e3),this.bs.update(e),this.falling.length){for(let r=this.falling.length-1;r>=0;r--){let o=this.falling[r];o.t+=e;let a=Math.min(1,o.t/.9);this.write(o.i,1-a*a,a),a>=1&&(this.write(o.i,1e-4,0),this.falling.splice(r,1))}this.mesh.instanceMatrix.needsUpdate=!0}}};function Pp(s){let{fx:t,city:e,sfx:n,P:i,look:r,scene:o,explode:a,later:l,vol:h,gaim:c,gboss:u,aimBoss:d,bossPoint:f,groundPoint:p,hand:x,setInv:m,ups:g,setSlow:M,heal:C,getHero:S,setDist:L,held:E}=s,_=(w,A)=>w>=A&&(!E()||w>=A*3),y=(w,A,N)=>new v(w,A,N),P=w=>g.push(w),D=()=>Math.random()*6.283,O=(w,A,N)=>{let U=u();U&&U.alive&&U.contains(w,A)&&U.damage(N,w)},q=()=>{let w=y(r.x,0,r.z);return w.lengthSq()<1e-4&&w.set(0,0,-1),w.normalize()},G=(w,A=1)=>new ut(w[0]*A,w[1]*A,w[2]*A),V=(w,A=1,N=!0)=>new Bt({color:G(w),transparent:A<1||N,opacity:A,blending:N?te:Si,depthWrite:!1,side:jt}),Q=(w,A,N=.5)=>new Vt({color:w,metalness:.7,roughness:.35,emissive:A,emissiveIntensity:N}),st=(w,A=.9)=>new K(new he(1,1,1,24,1,!0),V(w,A)),Y=(...w)=>w.forEach(A=>o.remove(A)),ot=(w,A,N,U=.04,I=[1,1,1])=>{for(let T=0;T<A;T++)t.smoke.emit(w.x+(Math.random()-.5)*8,w.y+(Math.random()-.5)*8,w.z+(Math.random()-.5)*8,(Math.random()-.5)*12,3+Math.random()*8,(Math.random()-.5)*12,2,N*.4,N,[U*I[0],U*I[1],U*I[2]],[0,0,0],.8,.5,0)},nt=(w,A,N,U=20,I=.5,T=3)=>{for(let B=0;B<A;B++)t.add.emit(w.x,w.y,w.z,(Math.random()-.5)*U,(Math.random()-.5)*U,(Math.random()-.5)*U,I,T,.2,N,[N[0]*.2,N[1]*.2,N[2]*.2],.9,1,0)},lt=(w,A)=>{for(let N in A)N==="position"?w.position.copy(A[N]):w[N]=A[N];return w},ct={};ct.legion=()=>{let w=q(),A=[],N=Q(3817290,4259728,.4);for(let I=0;I<5;I++){let T=new ce,B=new K(new zt(2.2,3,1.4),N),Z=new K(new zt(1.4,1.4,1.4),N),tt=new K(new zt(1,.2,.2),V([1.2,3.4,1.8]));Z.position.y=2.4,tt.position.set(0,2.5,.75),T.add(B,Z,tt),T.scale.setScalar(3.2);let At=y(-w.z,0,w.x),Wt=i.pos.clone().addScaledVector(w,25).addScaledVector(At,(I-2)*15);Wt.y=6,T.position.copy(Wt),o.add(T),A.push({g:T,tick:Math.random()*.4})}let U=0;n.charge(.8,.9),P(I=>{U+=I;for(let T of A)if(T.g.position.addScaledVector(w,40*I),T.g.position.y=6+Math.abs(Math.sin(U*7))*1.2,T.g.rotation.y=Math.atan2(w.x,w.z),T.tick-=I,T.tick<=0){T.tick=.4;let B=e.randomTarget(T.g.position,150)||p(T.g.position.x+w.x*90+(Math.random()-.5)*90,T.g.position.z+w.z*90+(Math.random()-.5)*90);t.addBolt(T.g.position.clone().add(y(0,8,0)),B,[1.2,3.4,1.8],.12,0,.04,1.6),a(B.clone(),12,48,"cyan",!1),O(B,12,120)}if(U>=6.5){for(let T of A)a(T.g.position.clone(),24,85,"fire",!1),Y(T.g);return!0}})},ct.gauntlet=()=>{let w=c().clone(),A=new ce,N=Q(2764088,8405247,.6),U=new K(new zt(22,9,24),N);A.add(U);for(let At=0;At<4;At++){let Wt=new K(new zt(4.6,5,17),N);Wt.position.set(-8.4+At*5.6,0,20),A.add(Wt)}let I=new K(new zt(5,5,14),N);I.position.set(14,0,4),I.rotation.y=.7,A.add(I);let T=new K(new be(13,.8,8,24),V([2.6,.8,3.6]));T.rotation.x=Math.PI/2,T.position.y=-5,A.add(T),A.scale.setScalar(1.8),A.position.set(w.x,Math.max(w.y,0)+420,w.z),o.add(A);let B=60,Z=0,tt=!1;n.rumble(2,.9),n.whoosh(1),P(At=>{if(!tt)B+=700*At,A.position.y-=B*At,ot(A.position,2,18,.03),A.position.y<=w.y+8&&(tt=!0,A.position.y=w.y+8,a(w.clone(),55,135,"violet",!0),t.addRing(y(w.x,2,w.z),11559167,220,1.1),t.addRing(y(w.x,2,w.z),16777215,120,.7),e.shockBand(w,0,130,60,75),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),O(w,70,3500));else if(Z+=At,A.position.y+=At*4,Z>1.2)return Y(A),!0})},ct.timeplat=()=>{let w=new K(new sn(1,48).rotateX(-Math.PI/2),V([.6,.3,1.4],.55));w.position.set(i.pos.x,1,i.pos.z),o.add(w);let A=0;M(!0),n.charge(.7,1),t.flash(.4,"#c8a0ff"),t.addRing(i.pos.clone(),11559167,180,1.2),P(N=>{if(A+=N/Math.max(.2,s.timeScale()),w.scale.setScalar(Math.min(150,A*400)),w.material.opacity=.55*Math.max(0,1-A/5)+.05,w.rotation.y+=N,A>5)return M(!1),Y(w),!0})},ct.prison=()=>{let w=c().clone(),A=[];for(let U=0;U<8;U++){let I=U/8*6.283,T=st([2.4,.8,3.6],.8);T.scale.set(4,1,4),T.userData.a=I,o.add(T),A.push(T)}let N=0;n.charge(1.4,1),P(U=>{N+=U;let I=Math.min(1,N/.8),T=N<1.4?0:Math.min(1,(N-1.4)/.5),B=90*(1-T*.95);for(let Z of A)Z.scale.y=260*I,Z.position.set(w.x+Math.cos(Z.userData.a)*B,w.y+130*I,w.z+Math.sin(Z.userData.a)*B);if(N<.9)for(let Z of A)e.blast(y(Z.position.x,5,Z.position.z),14,40);if(t.doShake(.3+T),N>=1.9)return a(w.clone(),72,135,"violet",!0),t.addRing(y(w.x,2,w.z),11559167,200,1),t.flash(.8,"#e0c8ff"),t.doShake(3.5),n.boom(5,1),O(w,80,3800),Y(...A),!0})},ct.mines=()=>{let w=c().clone(),A=[];for(let U=0;U<8;U++){let I=D(),T=22+Math.random()*75,B=p(w.x+Math.cos(I)*T,w.z+Math.sin(I)*T),Z=new K(new In(2.6,0),V([3.6,.6,.4],1,!1));Z.position.set(B.x,B.y+2.6,B.z),o.add(Z),A.push({m:Z,pt:B,at:1.3+U*.22})}let N=0;n.small(.6),P(U=>{N+=U;let I=0;for(let T of A)T.done||(I++,T.m.scale.setScalar(1+Math.sin(N*22)*.2),N>=T.at&&(T.done=!0,Y(T.m),a(T.pt.clone(),30,92,"fire",!1),t.addRing(y(T.pt.x,T.pt.y+2,T.pt.z),16736320,70,.6),O(T.pt,30,700)));return I===0})},ct.cannon=()=>{let w=x(2),A=c().clone(),N=A.clone().sub(w).normalize(),U=new K(new Qt(1,20,14),V([2.6,.8,3.6],.9));U.position.copy(w),o.add(U);let I=0;n.charge(.8,1),P(T=>{I+=T,U.position.addScaledVector(N,210*T),U.scale.setScalar(5+I*9);let B=U.position;for(let tt=0;tt<6;tt++)t.add.emit(B.x+(Math.random()-.5)*U.scale.x,B.y+(Math.random()-.5)*U.scale.x,B.z+(Math.random()-.5)*U.scale.x,0,0,0,.4,6,.5,[2.6,.8,3.6],[.3,.1,.5],.8,.5,0);t.flashLight(B,11559167,350,.1),t.doShake(.3);let Z=u();if(B.y<=4||e.solidAt(B.x,B.y,B.z)!==null||Z&&Z.alive&&Z.contains(B,4)||I>6){let tt=B.clone();return Y(U),a(tt,100,150,"violet",!0),t.addRing(y(tt.x,2,tt.z),11559167,300,1.4),t.addRing(y(tt.x,2,tt.z),16777215,170,1),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),e.shockBand(tt,0,180,120,80),!0}})},ct.hellfire=()=>{let w=c().clone();n.rumble(2,1),[[40,12,0],[90,20,.45],[150,28,.9]].forEach(([A,N,U])=>{for(let I=0;I<N;I++){let T=I/N*6.283+A,B=p(w.x+Math.cos(T)*A,w.z+Math.sin(T)*A);l(U+I*.01,()=>{let Z=st([4,1.4,.3],.85);Z.scale.set(6,1,6),Z.position.set(B.x,B.y,B.z),o.add(Z),a(B.clone(),15,58,"fire",!1),t.addFire(y(B.x,B.y,B.z),12),O(B,15,250);let tt=0;P(At=>{if(tt+=At,Z.scale.y=110*Math.min(1,tt*5),Z.position.y=B.y+Z.scale.y/2,Z.material.opacity=.85*Math.max(0,1-tt/.9),tt>.9)return Y(Z),!0})})}t.addRing(y(w.x,2,w.z),16736288,A,.5)})},ct.bands=()=>{let w=c().clone(),A=[];for(let U=0;U<5;U++){let I=new K(new be(1,.03,8,64),V([3.4,1.8,.4]));I.rotation.x=Math.PI/2,o.add(I),A.push(I)}let N=0;n.charge(1.5,1),P(U=>{N+=U;let I=Math.min(1,N/1.7),T=70*(1-I*.92);if(A.forEach((B,Z)=>{B.scale.set(T,T,T*.04+.1),B.scale.set(T,T,1),B.position.set(w.x,w.y+8+Z*16+Math.sin(N*4+Z)*3,w.z),B.rotation.z+=U*(Z%2?4:-4),B.geometry.dispose}),N<1.7&&Math.random()<.4&&e.blast(y(w.x,w.y+20,w.z),T*.9,40),t.doShake(.3+I),N>=1.9)return a(w.clone(),48,115,"gold",!0),t.addRing(y(w.x,2,w.z),16762960,160,.9),t.flash(.6,"#ffe0a0"),t.doShake(3),n.boom(4,1),O(w,60,3e3),Y(...A),!0})},ct.astral=()=>{let w=i.pos.clone().add(y(0,3,0)),A=c().clone().add(y(0,8,0)),N=A.clone().sub(w),U=N.length();N.normalize();let I=new ce;I.add(new K(new fr(1.1,3,4,10),V([2.4,2,.8],.5)),lt(new K(new Qt(1,12,10),V([3,2.6,1.2],.55)),{position:y(0,3.2,0)})),I.scale.setScalar(2.4),I.position.copy(w),o.add(I);let T=0;n.whoosh(1),n.charge(.6,.8),P(B=>{T+=330*B,I.position.copy(w).addScaledVector(N,T),I.rotation.y=Math.atan2(N.x,N.z);for(let Z=0;Z<6;Z++)t.add.emit(I.position.x+(Math.random()-.5)*4,I.position.y+Math.random()*6,I.position.z+(Math.random()-.5)*4,0,6,0,.7,4,.3,[3,2.2,.8],[.4,.2,.1],.7,.5,0);if(T>=U){Y(I);for(let Z=0;Z<3;Z++)l(Z*.18,()=>{a(A.clone(),26+Z*14,90+Z*15,"gold",Z===2),t.addRing(y(A.x,A.y,A.z),16765040,100+Z*40,.6)});return O(A,40,2200),!0}})},ct.cloak=()=>{let w=[];for(let N=0;N<6;N++){let U=new K(new be(4,.6,6,14,2.4),V([3.4,2.2,.6]));o.add(U),w.push({m:U,a:N/6*6.283})}let A=0;n.whoosh(1),P(N=>{A+=N;for(let U of w)U.a+=N*6,U.m.position.set(i.pos.x+Math.cos(U.a)*22,i.pos.y+Math.sin(A*3+U.a)*5,i.pos.z+Math.sin(U.a)*22),U.m.rotation.set(Math.PI/2,U.a,A*8),Math.random()<.5&&e.blast(U.m.position,9,55),Math.random()<.2&&t.explosion(U.m.position.clone(),4,"gold",{noRing:!0}),Math.random()<.2&&O(U.m.position,6,80);if(_(A,7))return Y(...w.map(U=>U.m)),!0})},ct.gale=()=>{let w=q(),A=0,N=0;n.whoosh(1),n.rumble(2.6,.7),P(U=>{A+=U,N-=U;let I=i.pos;for(let T=0;T<40;T++){let B=20+Math.random()*200,Z=(Math.random()-.5)*B*.9,tt=y(-w.z,0,w.x);t.add.emit(I.x+w.x*B+tt.x*Z,I.y+(Math.random()-.3)*30,I.z+w.z*B+tt.z*Z,w.x*220,10,w.z*220,.5,1.8,.2,[2.6,2.8,3],[.6,.7,.8],.6,.3,0)}if(N<=0){N=.07;let T=40+Math.random()*230,B=(Math.random()-.5)*T*.8,Z=y(-w.z,0,w.x),tt=y(I.x+w.x*T+Z.x*B,12,I.z+w.z*T+Z.z*B);e.blast(tt,24,48),O(tt,20,60)}if(t.doShake(.5),_(A,2.6))return!0})},ct.bifrost=()=>{let w=c().clone(),A=[[3,.4,.4],[3,2,.3],[.4,3,.4],[.4,1.6,3],[2,.5,3]].map((I,T)=>{let B=st(I,.8);return B.scale.set(8-T*1.4,1,8-T*1.4),B.position.set(w.x,w.y+350,w.z),B.visible=!0,o.add(B),B}),N=0,U=!1;n.charge(1,1),n.zap(1),P(I=>{N+=I;let T=Math.min(1,N/.5);if(A.forEach(B=>{B.scale.y=700*T,B.position.y=w.y+350*T,B.rotation.y+=I*3}),!U&&N>.95){U=!0,i.pos.set(w.x,w.y+12,w.z),i.vel.set(0,0,0),a(w.clone(),42,105,"bolt",!0);for(let B=0;B<5;B++)t.addRing(y(w.x,2+B*6,w.z),[16732240,16760896,6356832,6332671,11559167][B],90+B*18,.8);t.flash(.8,"#fff"),t.doShake(3),n.boom(4,1),O(w,50,2500)}if(N>1.8&&A.forEach(B=>B.material.opacity=Math.max(0,.8-(N-1.8)*2)),N>2.4)return Y(...A),!0})},ct.web=()=>{let w=c().clone();n.zap(1);let A=[{p:w,d:0}];for(let N=0;N<4;N++){let U=[];for(let I of A)for(let T=0;T<(N===0?3:2);T++){let B=e.randomTarget(I.p,110)||p(I.p.x+(Math.random()-.5)*150,I.p.z+(Math.random()-.5)*150),Z=I.p.clone(),tt=B.clone();l(N*.2+T*.03,()=>{t.addBolt(Z,tt,[1.6,2.6,4.4],.4,0,.18,1.4),a(tt.clone(),12,50,"bolt",!1),O(tt,12,160),n.zap(.3*h(tt))}),U.push({p:B,d:N+1})}A=U}},ct.twister=()=>{let w=q(),A=i.pos.clone().addScaledVector(w,40),N=[];for(let T=0;T<7;T++){let B=new K(new he(6+T*3,4+T*2.6,16,14,1,!0),V([1.4,1.6,1.9],.35));o.add(B),N.push(B)}let U=0,I=0;n.rumble(6,1),P(T=>{U+=T,A.addScaledVector(w,55*T);let B=p(A.x,A.z);N.forEach((Z,tt)=>{Z.position.set(A.x+Math.sin(U*3+tt*.7)*4,B.y+8+tt*15,A.z+Math.cos(U*3+tt*.7)*4),Z.rotation.y+=T*(8-tt)});for(let Z=0;Z<12;Z++){let tt=D(),At=Math.random()*100;t.add.emit(A.x+Math.cos(tt)*(8+At*.35),B.y+At,A.z+Math.sin(tt)*(8+At*.35),-Math.sin(tt)*70,18,Math.cos(tt)*70,.6,3,.3,[1.8,2,2.3],[.5,.5,.6],.6,.3,0)}if(I-=T,I<=0&&(I=.1,e.pull(y(A.x,B.y+10,A.z),80,.1,1.6,8),e.blast(y(A.x,B.y+14,A.z),28,62),O(A,30,160)),t.doShake(.4),_(U,6.5))return Y(...N),!0})},ct.flight=()=>{let w=0,A=0;m(6.2),n.zap(1),n.whoosh(1),P(N=>{w+=N,A-=N;let U=r.clone().normalize(),I=i.pos.clone();if(i.pos.addScaledVector(U,290*N),i.pos.y=Math.max(4,i.pos.y),i.vel.copy(U).multiplyScalar(90),t.addBolt(I,i.pos.clone().addScaledVector(U,-30),[1.6,2.6,4.4],.25,0,.3,1.2),nt(i.pos,4,[1.6,2.6,4.4],40,.4,3),A<=0){A=.06;let T=i.pos.clone().add(y(0,-8,0));e.blast(T,22,62),t.explosion(T,6,"bolt",{noRing:!0}),O(i.pos,20,140)}if(t.doShake(.5),_(w,6))return!0})},ct.field=()=>{let w=i.pos.clone(),A=85,N=new K(new gn(A-2,A,64).rotateX(-Math.PI/2),V([1.6,2.6,4.4],.8)),U=new K(new sn(A,48).rotateX(-Math.PI/2),V([.3,.6,1.2],.25));N.position.set(w.x,1.2,w.z),U.position.set(w.x,1,w.z),o.add(N,U);let I=0,T=0;n.rumble(8,.6),P(B=>{if(I+=B,T-=B,U.material.opacity=.2+Math.sin(I*20)*.08,T<=0){T=.07;for(let Z=0;Z<2;Z++){let tt=D(),At=Math.random()*A,Wt=D(),ee=Math.random()*A,Te=y(w.x+Math.cos(tt)*At,2,w.z+Math.sin(tt)*At),ge=y(w.x+Math.cos(Wt)*ee,22+Math.random()*20,w.z+Math.sin(Wt)*ee);t.addBolt(Te,ge,[1.6,2.6,4.4],.14,0,.2,1.1),e.blast(Te,11,44),a(Te.clone(),5,20,"bolt",!1)}O(w,A,90)}if(_(I,8))return Y(N,U),!0})},ct.curtain=()=>{let w=q(),A=y(-w.z,0,w.x),N=i.pos.clone().addScaledVector(w,30),U=new K(new Ae(520,240),V([.8,1.6,3.4],.4));U.rotation.y=Math.atan2(w.x,w.z),o.add(U);let I=0,T=0,B=!1;n.rumble(4,1),n.zap(1),P(Z=>{I+=Z,N.addScaledVector(w,115*Z),U.position.set(N.x,120+Math.max(0,i.pos.y-100)*0,N.z),U.material.opacity=.35+Math.sin(I*40)*.08,T-=Z;for(let tt=0;tt<4;tt++){let At=(Math.random()-.5)*500,Wt=y(N.x+A.x*At,0,N.z+A.z*At);t.addBolt(y(Wt.x,220,Wt.z),y(Wt.x,2,Wt.z),[1.8,3,4.6],.1,0,.12,1)}if(T<=0){T=.06;for(let At=-5;At<=5;At++){let Wt=y(N.x+A.x*At*46,14,N.z+A.z*At*46);e.blast(Wt,30,75),Math.random()<.15&&t.explosion(y(Wt.x,8,Wt.z),8,"bolt",{noRing:!0})}let tt=u();tt&&tt.alive&&!B&&Math.abs((tt.pos.x-N.x)*w.x+(tt.pos.z-N.z)*w.z)<tt.R&&(B=!0,tt.damage(3200,tt.pos))}if(t.doShake(.6),_(I,4))return Y(U),!0})};let wt=()=>e.chunks;return ct.flip=()=>{let w=c().clone();e.fold(w,150),t.addRing(y(w.x,2,w.z),16724064,150,1),n.charge(1,1);let A=0;P(N=>{A+=N;let U=wt();for(let I of U.active){if(U.state[I]!==1)continue;let T=I*3;Math.hypot(U.p[T]-w.x,U.p[T+2]-w.z)>170||A>.4&&(U.v[T+1]=Math.min(U.v[T+1]+260*N,120),U.p[T+1]>420&&U.kill(I))}for(let I=0;I<8;I++){let T=D(),B=Math.random()*150;t.add.emit(w.x+Math.cos(T)*B,5,w.z+Math.sin(T)*B,0,110,0,1.2,3,.3,[3.6,.5,1.1],[.4,0,.1],.8,.2,0)}if(t.doShake(.5),A>3.2)return!0})},ct.roulette=()=>{let w=c().clone(),A=0,N=0;n.charge(.6,.8),P(U=>{if(A+=U,N-=U,N<=0){N=.2;let I=D(),T=Math.random()*140,B=p(w.x+Math.cos(I)*T,w.z+Math.sin(I)*T),Z=Math.random()*6|0;if(Z===0)a(B.clone(),22,80,"crimson",!1);else if(Z===1)t.addBolt(y(B.x,260,B.z),B,[3.6,.5,1.1],.3,0,.1,2),a(B.clone(),16,70,"bolt",!1);else if(Z===2)t.addRing(y(B.x,3,B.z),16724064,90,.6),e.shockBand(B,0,60,90,50);else if(Z===3)t.addFire(y(B.x,B.y,B.z),12),e.blast(B,24,60);else if(Z===4)e.fold(B,50),t.burst(y(B.x,B.y+4,B.z),18,60,"violet",1.5);else for(let tt=0;tt<5;tt++)l(tt*.05,()=>a(y(B.x+(Math.random()-.5)*50,B.y,B.z+(Math.random()-.5)*50),9,50,"gold",!1));O(B,20,180),n.zap(.25)}if(t.flashLight(w.clone().setY(40),16724064,150,.1),A>6)return!0})},ct.hurl=()=>{let w=c().clone(),A=q();e.fold(w,115);for(let N=0;N<8;N++)t.addBolt(x(N%2),y(w.x+(Math.random()-.5)*90,w.y+30+Math.random()*40,w.z+(Math.random()-.5)*90),[3.6,.5,1.1],.8,N*.05,.2,1.2);n.charge(1,1),l(1,()=>{let N=wt(),U=0,I=d()&&u()&&u().alive?u().pos.clone():w.clone().addScaledVector(A,220);for(let T of N.active){if(N.state[T]!==1)continue;let B=T*3;if(Math.hypot(N.p[B]-w.x,N.p[B+2]-w.z)>190)continue;let Z=I.clone().sub(y(N.p[B],N.p[B+1],N.p[B+2])).normalize();N.v[B]=Z.x*300+(Math.random()-.5)*30,N.v[B+1]=Z.y*200+30,N.v[B+2]=Z.z*300+(Math.random()-.5)*30,U++}t.flash(.4,"#ffb0c0"),t.doShake(2),n.boom(3,1),t.addRing(y(w.x,w.y+20,w.z),16724064,120,.6),O(I,120,1500)})},ct.mist=()=>{let w=q(),A=c().clone(),N=0,U=0;n.rumble(7,.6),P(I=>{N+=I,U-=I,A.addScaledVector(w,34*I);let T=50+N*5;for(let B=0;B<16;B++){let Z=D(),tt=Math.sqrt(Math.random())*T;t.smoke.emit(A.x+Math.cos(Z)*tt,A.y+6+Math.random()*40,A.z+Math.sin(Z)*tt,w.x*10,5,w.z*10,2.4,22,48,[.45,.04,.1],[.1,0,.03],.55,.3,0)}if(U<=0){U=.1;let B=D(),Z=Math.sqrt(Math.random())*T,tt=p(A.x+Math.cos(B)*Z,A.z+Math.sin(B)*Z);e.blast(y(tt.x,tt.y+8,tt.z),13,42),Math.random()<.3&&t.explosion(tt,5,"crimson",{noRing:!0}),O(A,T,90)}if(_(N,7))return!0})},ct.shatter=()=>{let w=c().clone().add(y(0,55,0)),A=[],N=new Vt({color:16765144,metalness:1,roughness:.05,emissive:16719952,emissiveIntensity:.5,side:jt});for(let I=0;I<26;I++){let T=new K(new Ae(7,11),N);T.position.copy(w).add(y((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)),T.rotation.set(D(),D(),D()),o.add(T),A.push({m:T,v:T.position.clone().sub(w).normalize().multiplyScalar(240),alive:!0})}let U=0;n.charge(.8,.9),t.flashLight(w,16724064,500,.7),P(I=>{U+=I;let T=0;for(let B of A){if(!B.alive)continue;if(T++,U<.8){B.m.rotation.x+=I*5,B.m.rotation.y+=I*4;continue}B.v.y-=120*I,B.m.position.addScaledVector(B.v,I),B.m.rotation.x+=I*9;let Z=B.m.position;t.add.emit(Z.x,Z.y,Z.z,0,0,0,.2,2,.2,[3.6,.6,1.2],[.4,0,.1],.9,0,0),(Z.y<2||e.solidAt(Z.x,Z.y,Z.z)!==null)&&(B.alive=!1,Y(B.m),a(Z.clone(),11,55,"crimson",!1),O(Z,10,160))}return T===0||U>5})},ct.phoenix=()=>{let w=i.pos.clone().add(y(0,6,0)),A=c().clone(),N=A.clone().sub(w),U=N.length();N.normalize();let I=new ce,T=new Ae(14,6),B=V([4,1.4,.3],.8),Z=new K(T,B),tt=new K(T,B);Z.position.x=-8,tt.position.x=8,I.add(Z,tt,new K(new ze(2,9,8).rotateX(Math.PI/2),V([4,2,.5])),lt(new K(new ze(1.5,12,6).rotateX(-Math.PI/2),V([3,.5,.2],.7)),{position:y(0,0,-9)})),I.scale.setScalar(1.8),o.add(I);let At=0,Wt=0;n.whoosh(1),P(ee=>{Wt+=ee,At+=300*ee;let Te=w.clone().addScaledVector(N,At);Te.y+=Math.sin(At*.03)*14,I.position.copy(Te),I.rotation.y=Math.atan2(N.x,N.z),Z.rotation.z=Math.sin(Wt*18)*.7,tt.rotation.z=-Math.sin(Wt*18)*.7;for(let ge=0;ge<8;ge++)t.add.emit(Te.x+(Math.random()-.5)*10,Te.y+(Math.random()-.5)*6,Te.z+(Math.random()-.5)*10,0,-6,0,.8,4,.3,[4,1.5,.3],[.5,.1,0],.8,.3,0);if(At>=U){Y(I),a(A.clone(),80,140,"crimson",!0),t.addRing(y(A.x,2,A.z),16736304,220,1.1);for(let ge=0;ge<8;ge++){let En=ge/8*6.283;l(.1+ge*.04,()=>{let Se=p(A.x+Math.cos(En)*60,A.z+Math.sin(En)*60);a(Se,14,60,"fire",!1),t.addFire(y(Se.x,Se.y,Se.z),10)})}return t.flash(.8,"#ffd0a0"),t.doShake(3),n.boom(5,1),O(A,80,3400),!0}})},ct.spiral=()=>{let w=c().clone();n.rumble(2,.8);for(let A=0;A<3;A++)for(let N=0;N<16;N++){let U=A*2.094+N*.42,I=10+N*11,T=p(w.x+Math.cos(U)*I,w.z+Math.sin(U)*I);l(N*.07,()=>{a(T.clone(),14,60,"crimson",!1),t.addBolt(w.clone().setY(w.y+40),y(T.x,T.y+20,T.z),[3.6,.5,1.1],.2,0,.1,1),O(T,14,140)})}l(1.2,()=>{a(w.clone(),40,100,"crimson",!0),t.addRing(y(w.x,2,w.z),16724064,200,.9),t.doShake(2)})},ct.sentinels=()=>{let w=c().clone(),A=[];for(let U=0;U<4;U++){let I=new ce,T=U/4*6.283;I.add(new K(new Qt(3.2,14,12),V([3.4,.4,.9],.9,!1)),lt(new K(new Qt(1.5,10,8),V([.1,0,.05],1,!1)),{position:y(0,0,2.6)}),lt(new K(new be(5,.3,6,24),V([3.6,.8,1.2])),{})),I.position.set(w.x+Math.cos(T)*60,w.y+38,w.z+Math.sin(T)*60),o.add(I),A.push({g:I,tick:U*.12}),t.burst(I.position,14,50,"crimson",1.5)}let N=0;n.charge(.8,1),P(U=>{N+=U;for(let I of A)if(I.g.position.y+=Math.sin(N*3)*.05,I.g.children[2].rotation.x+=U*2,I.tick-=U,I.tick<=0&&N<8){I.tick=.45;let T=d()&&u()&&u().alive?f():p(w.x+(Math.random()-.5)*150,w.z+(Math.random()-.5)*150);t.addBolt(I.g.position.clone(),T,[3.6,.5,1.1],.18,0,.08,2),a(T.clone(),14,56,"crimson",!1),O(T,12,180)}if(N>=8.4){for(let I of A)Y(I.g),a(I.g.position.clone(),20,70,"crimson",!1);return!0}})},ct.scatter=()=>{let w=i.pos.clone();t.flash(.8,"#ff2050"),n.charge(1.2,1),n.rumble(3,1),t.addRing(y(w.x,2,w.z),16724064,340,1.2),l(1,()=>{let A=e.snap(w,340,.55);for(let[N,U]of A){let I=U*3;N.v[I]=(Math.random()-.5)*220,N.v[I+1]=Math.random()*160+20,N.v[I+2]=(Math.random()-.5)*220}t.flash(1,"#ff6080"),t.doShake(3.5),n.boom(6,1),t.explosion(w.clone().setY(w.y+5),30,"crimson"),O(w,340,4500)})},ct.fissure=()=>{let w=q(),A=y(i.pos.x,0,i.pos.z).addScaledVector(w,25),N=430,U=new K(new zt(7,.6,1),V([.05,.02,.06],1,!1)),I=new K(new zt(3,.7,1),V([3.4,1.2,.4],.9));o.add(U,I);let T=0;n.rumble(2.5,1),n.boom(3,1),P(B=>{T+=B;let Z=N*Math.min(1,T/.9);for(let At of[U,I])At.scale.z=Z,At.position.copy(A).addScaledVector(w,Z/2).setY(1.2),At.rotation.y=Math.atan2(w.x,w.z);let tt=A.clone().addScaledVector(w,Z);if(e.blast(y(tt.x,6,tt.z),30,75),t.explosion(y(tt.x,3,tt.z),8,"violet",{noRing:!0}),t.doShake(.8),O(tt,25,220),T>3&&(U.material.opacity=Math.max(0,1-(T-3)),T>4))return Y(U,I),!0})},ct.harvest=()=>{let w=[];for(let N=0;N<36;N++){let U=e.randomTarget(i.pos,190)||p(i.pos.x+(Math.random()-.5)*280,i.pos.z+(Math.random()-.5)*280);l(N*.05,()=>{e.blast(U,12,46),w.push({p:U.clone().setY(U.y+4),t:0,a:D()}),n.zap(.2*h(U))})}n.charge(2.2,.9),t.flash(.2,"#d8a8ff");let A=0;P(N=>{A+=N;for(let U=w.length-1;U>=0;U--){let I=w[U];I.t+=N;let T=i.pos.clone().add(y(0,5,0)).sub(I.p),B=T.length();T.normalize();let Z=y(-T.z,0,T.x).multiplyScalar(Math.sin(I.t*6+I.a)*30);I.p.addScaledVector(T,(120+I.t*160)*N).addScaledVector(Z,N);for(let tt=0;tt<3;tt++)t.add.emit(I.p.x,I.p.y,I.p.z,0,0,0,.5,2.6,.2,[3.2,1.2,3.6],[.5,.2,.6],.9,0,0);B<6&&(C(8),t.burst(i.pos,3,20,"violet",.8),w.splice(U,1))}return A>2.5&&w.length===0||A>6})},ct.swarm=()=>{let w=c().clone(),A=q(),N=[];n.whoosh(1);for(let I=0;I<34;I++)l(I*.05,()=>{let T=new ce;T.add(new K(new zt(2.6,.9,5),Q(2443858,4251856,.8)),lt(new K(new zt(5.4,.3,1.6),Q(1716792,4251856,.6)),{position:y(0,0,1)})),T.scale.setScalar(1.7),T.position.copy(i.pos).add(y((Math.random()-.5)*20,4+Math.random()*14,(Math.random()-.5)*20)),o.add(T),N.push({g:T,tgt:p(w.x+(Math.random()-.5)*190,w.z+(Math.random()-.5)*190),v:A.clone().multiplyScalar(90).add(y(0,40,0)),t:0})});let U=0;P(I=>{U+=I;for(let T=N.length-1;T>=0;T--){let B=N[T];B.t+=I;let Z=B.tgt.clone().add(y(0,6,0)).sub(B.g.position).normalize().multiplyScalar(250);B.v.lerp(Z,Math.min(1,I*1.6)),B.g.position.addScaledVector(B.v,I),B.g.lookAt(B.g.position.clone().add(B.v)),t.add.emit(B.g.position.x,B.g.position.y,B.g.position.z,0,0,0,.3,2.4,.3,[1,3.2,3],[.1,.4,.4],.9,0,0),(B.g.position.distanceTo(B.tgt)<10||B.t>5)&&(a(B.tgt.clone(),13,58,"cyan",!1),O(B.tgt,12,150),Y(B.g),N.splice(T,1))}return U>1.8&&N.length===0})},ct.gems=()=>{let w=c().clone(),A=[[3.6,.4,.4],[3.6,3,.4],[.4,3.4,.5],[.5,1.6,3.8],[3.6,1.6,.3],[2.6,.6,3.6]],N=A.map((I,T)=>{let B=new K(new Qt(2.4,12,10),V(I,1,!1)),Z=T/6*6.283;return B.userData={a:Z,col:I},o.add(B),B}),U=0;n.charge(1.6,1),P(I=>{U+=I;let T=Math.min(1,U/2.2);if(N.forEach(B=>{let Z=B.userData.a+T*3.2,tt=95*Math.sin(T*Math.PI)+4,At=20+T*40;B.position.set(w.x+Math.cos(Z)*tt,w.y+At,w.z+Math.sin(Z)*tt),t.add.emit(B.position.x,B.position.y,B.position.z,0,0,0,.6,4,.3,B.userData.col,[.2,.1,.3],.9,0,0),Math.random()<.2&&t.addBolt(B.position.clone(),w.clone().setY(w.y+30),B.userData.col,.1,0,.1,1)}),T>=1)return Y(...N),a(w.clone(),64,128,"gold",!0),A.forEach((B,Z)=>t.addRing(y(w.x,2+Z*3,w.z),new ut(Math.min(1,B[0]/3.6),Math.min(1,B[1]/3.6),Math.min(1,B[2]/3.6)).getHex(),90+Z*25,.8)),t.flash(.9,"#fff"),t.doShake(3.5),n.boom(5,1),O(w,70,3600),!0})},ct.spears=()=>{let w=c().clone(),A=[];for(let N=0;N<6;N++){let U=N/6*6.283,I=25+Math.random()*55,T=p(w.x+Math.cos(U)*I,w.z+Math.sin(U)*I),B=new ce;B.add(new K(new he(.5,.5,26,8),Q(3811930,10502399,.6)),lt(new K(new ze(1.6,7,8),Q(13214266,16760896,.8)),{position:y(0,-16,0)})),B.rotation.z=.35,B.position.set(T.x+90,T.y+400,T.z),o.add(B),A.push({g:B,pt:T,st:0,landed:!1,t:0,n:N})}n.whoosh(1),P(N=>{let U=0;for(let I of A){if(I.dead){U++;continue}I.t+=N,I.landed?(I.g.children[1].material.emissiveIntensity=.8+Math.sin(I.t*20)*.6,I.t>1.2+I.n*.15&&(I.dead=!0,Y(I.g),a(I.pt.clone(),32,98,"violet",!1),t.addRing(y(I.pt.x,I.pt.y+2,I.pt.z),12607743,80,.6),O(I.pt,30,800))):(I.g.position.y-=520*N,I.g.position.x-=120*N,I.g.position.y<=I.pt.y+10&&(I.landed=!0,I.g.position.set(I.pt.x,I.pt.y+10,I.pt.z),t.dust(I.pt.x,I.pt.y+3,I.pt.z,6,14),t.doShake(.6),I.t=0))}return U===A.length})},ct.lava=()=>{let w=c().clone(),A=90,N=new K(new sn(A,48).rotateX(-Math.PI/2),V([3,.7,.1],.75));N.position.set(w.x,Math.max(w.y,0)+.8,w.z),o.add(N),e.blast(w,A,55),t.addRing(y(w.x,2,w.z),16736288,A+20,.8),n.rumble(8,1);let U=0,I=0;P(T=>{if(U+=T,I-=T,N.material.opacity=.55+Math.sin(U*5)*.2,ot(y(w.x+(Math.random()-.5)*A,8,w.z+(Math.random()-.5)*A),2,24,.05,[1,.8,.7]),I<=0){I=.22;let B=D(),Z=Math.sqrt(Math.random())*A,tt=p(w.x+Math.cos(B)*Z,w.z+Math.sin(B)*Z);a(tt.clone(),13,58,"fire",!1),t.addFire(y(tt.x,tt.y,tt.z),10),t.add.emit(tt.x,tt.y,tt.z,0,90,0,1,5,.5,[4,1.4,.3],[.5,.1,0],.9,.2,-60),O(w,A,120)}if(_(U,8))return Y(N),!0})},ct.stasis=()=>{let w=i.pos.clone(),A=0;n.charge(1,1),t.addRing(y(w.x,2,w.z),4259712,400,1.2),t.flash(.4,"#b0ffd0"),P(N=>{A+=N;let U=wt();if(A<3.6){for(let I of U.active){if(U.state[I]!==1)continue;let T=I*3;Math.hypot(U.p[T]-w.x,U.p[T+2]-w.z)>420||(U.v[T]=U.v[T+1]=U.v[T+2]=0,U.w[T]=U.w[T+1]=U.w[T+2]=.2)}for(let I=0;I<3;I++){let T=D(),B=Math.random()*300;t.add.emit(w.x+Math.cos(T)*B,20+Math.random()*120,w.z+Math.sin(T)*B,0,0,0,1,3,.4,[.8,3.2,1.4],[.1,.5,.2],.7,0,0)}Math.random()<.2&&t.addRing(y(w.x,2,w.z),4259712,300,.5)}else{for(let I of U.active){if(U.state[I]!==1)continue;let T=I*3,B=U.p[T]-w.x,Z=U.p[T+2]-w.z,tt=Math.hypot(B,Z)+1;tt>420||(U.v[T]=B/tt*120+(Math.random()-.5)*20,U.v[T+1]=10+Math.random()*40,U.v[T+2]=Z/tt*120+(Math.random()-.5)*20)}return t.flash(.5,"#fff"),t.doShake(2.5),n.boom(4,1),O(w,420,1500),!0}})},ct.hulk=()=>{let w=S(),A=w.root.scale.x,N=0,U=0;m(8.5),L(46),n.charge(1,1),t.flash(.4,"#aef"),t.addRing(i.pos.clone(),6741503,120,.8),P(I=>{N+=I;let T=Math.min(1,N/.6);if(w.root.scale.setScalar(A*(1+2.4*T)),U-=I,U<=0&&N>.6){U=.75;let B=i.pos.clone();B.y=3,a(B,34,95,"cyan",!1),t.addRing(y(B.x,2,B.z),6741503,110,.5),e.shockBand(B,0,90,40,60),t.doShake(1.6),n.boom(3,.9),O(B,90,700)}if(N>=8)return w.root.scale.setScalar(A),L(17),!0})},ct.lockon=()=>{let w=c().clone(),A=[];for(let I=0;I<9;I++)A.push(I===0&&d()&&u()&&u().alive?f():e.randomTarget(w,210)||p(w.x+(Math.random()-.5)*300,w.z+(Math.random()-.5)*300));let N=A.map(I=>{let T=new K(new gn(.85,1,32).rotateX(-Math.PI/2),V([3.6,.4,.4],.9));return T.position.set(I.x,I.y+1.5,I.z),o.add(T),T}),U=0;n.charge(1.3,.9),P(I=>{if(U+=I,N.forEach((T,B)=>{let Z=30*Math.max(.3,1-U/1.4)+5;T.scale.set(Z,1,Z),T.rotation.y+=I*5,T.material.opacity=.5+Math.sin(U*30+B)*.4}),U>=1.4)return Y(...N),A.forEach((T,B)=>{t.addBolt(y(T.x,T.y+420,T.z),T,[1.5,3.4,4.6],.4,0,.02,3.2),a(T.clone(),24,82,"cyan",!1),O(T,14,650)}),n.boom(3,1),t.doShake(2),!0})},ct.plunge=()=>{let w=c().clone(),A=0,N=0;m(3),n.charge(.6,1),n.whoosh(1),P(U=>{if(N+=U,A===0)i.pos.y+=520*U,nt(i.pos,4,[1.5,3.4,4.6],30,.4,4),t.addBolt(i.pos.clone(),i.pos.clone().add(y(0,-40,0)),[1.5,3.4,4.6],.15,0,.1,2),N>.55&&(A=1,N=0);else if(A===1&&N<.25)i.vel.set(0,0,0);else{A=2;let I=w.clone().add(y(0,10,0)).sub(i.pos),T=I.length();if(I.normalize(),i.pos.addScaledVector(I,Math.min(T,900*U)),t.addBolt(i.pos.clone(),i.pos.clone().addScaledVector(I,-40),[1.5,3.4,4.6],.15,0,.1,2),t.doShake(.6),T<14||N>3)return a(w.clone(),58,135,"cyan",!0),t.addRing(y(w.x,2,w.z),6741503,200,1),e.shockBand(w,0,140,80,80),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),O(w,60,3300),!0}})},ct.flame=()=>{let w=0,A=0;n.rumble(2.8,1),P(N=>{w+=N,A-=N;let U=x(2),I=r.clone().normalize();for(let T=0;T<40;T++){let B=160+Math.random()*90;t.add.emit(U.x,U.y,U.z,I.x*B+(Math.random()-.5)*36,I.y*B+(Math.random()-.5)*36,I.z*B+(Math.random()-.5)*36,.6,3,9,[4,1.8,.4],[.6,.1,0],.8,.8,-8)}if(ot(U.clone().addScaledVector(I,90),2,24,.05),A<=0){A=.06;let T=U.clone().addScaledVector(I,60+Math.random()*100);T.y<4&&(T.y=4),e.blast(T,22,44),Math.random()<.25&&t.addFire(y(T.x,Math.max(0,T.y-3),T.z),9),O(T,20,90)}if(t.doShake(.3),_(w,2.8))return!0})},ct.nuke=()=>{let w=c().clone(),A=new K(new gn(40,44,48).rotateX(-Math.PI/2),V([3.6,.3,.3],.9));A.position.set(w.x,Math.max(w.y,0)+1,w.z),o.add(A);let N=0,U=!1,I,T;n.charge(1.6,1),P(B=>{if(N+=B,!U)A.material.opacity=.4+Math.sin(N*24)*.5,A.scale.setScalar(1+N%.4*2),N>=1.6&&(U=!0,N=0,Y(A),a(w.clone(),120,170,"fire",!0),e.shockBand(w,0,280,400,85),t.addRing(y(w.x,2,w.z),16777215,340,1.4),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),O(w,130,6e3),I=new K(new he(1,1.6,1,18,1,!0),V([3.4,1.4,.4],.7)),T=new K(new Qt(1,20,14),V([3.6,1.6,.5],.65)),o.add(I,T));else{let Z=Math.min(1,N/2.6);if(I.scale.set(22,220*Z,22),I.position.set(w.x,w.y+110*Z,w.z),T.scale.set(70*Z+8,40*Z+6,70*Z+8),T.position.set(w.x,w.y+220*Z+10,w.z),ot(y(w.x,w.y+220*Z,w.z),6,60,.12,[1,.8,.6]),I.material.opacity=T.material.opacity=.7*(1-Math.max(0,(N-2.2)/1.2)),N>3.4)return Y(I,T),!0}})},ct.tentacles=()=>{let w=c().clone(),A=[],N=Q(460553,6303936,.5);for(let I=0;I<7;I++){let T=I/7*6.283,B=10+Math.random()*40,Z=p(w.x+Math.cos(T)*B,w.z+Math.sin(T)*B),tt=[];for(let At=0;At<12;At++){let Wt=new K(new Qt(3.4-At*.2,8,6),N);o.add(Wt),tt.push(Wt)}A.push({pt:Z,segs:tt,ph:Math.random()*6,tick:.3+I*.1})}let U=0;n.rumble(5,1),n.charge(.8,.8),P(I=>{U+=I;let T=Math.min(1,U/.8)*(U>5?Math.max(0,1-(U-5)*2):1);for(let B of A){B.segs.forEach((tt,At)=>{let Wt=At*7*T;tt.position.set(B.pt.x+Math.sin(U*3+B.ph+At*.5)*(4+At*2.2),B.pt.y+Wt,B.pt.z+Math.cos(U*2.4+B.ph+At*.5)*(4+At*2.2)),tt.scale.setScalar(Math.max(.01,T))});let Z=B.segs[11].position;if(B.tick-=I,B.tick<=0&&U<5){B.tick=.3;let tt=p(Z.x,Z.z);t.addBolt(Z.clone(),tt,[1.2,.6,2.6],.12,0,.2,1.5),a(tt.clone(),14,55,"violet",!1),ot(tt,3,20,.02),O(tt,14,160)}}if(U>5.6){for(let B of A)Y(...B.segs);return!0}})},ct.rebirth=()=>{C(9999),m(3.5),t.flash(.7,"#1a0830"),t.addRing(i.pos.clone(),11575551,140,.9),t.addRing(i.pos.clone(),3149920,90,.7,!0),n.charge(1,1),n.boom(3,.9),t.burst(i.pos.clone().add(y(0,4,0)),40,80,"violet",2),e.shockBand(y(i.pos.x,2,i.pos.z),0,70,60,50),ot(i.pos,14,30,.02),O(i.pos,60,800);let w=0;P(A=>(w+=A,ot(i.pos.clone().add(y(0,3,0)),2,16,.02),nt(i.pos,2,[2.4,2,3.6],20,.5,2),w>3))},ct.hounds=()=>{let w=q(),A=[],N=Q(328967,8413439,.6);for(let I=0;I<5;I++){let T=new ce;T.add(new K(new zt(2,2,5),N),lt(new K(new zt(1.6,1.6,2.2),N),{position:y(0,.6,3.4)}),lt(new K(new ze(.5,3,5).rotateX(-Math.PI/2),N),{position:y(0,.8,-3.6)}),lt(new K(new zt(.9,.2,.2),V([3,3,4.6])),{position:y(0,1.1,4.4)})),T.scale.setScalar(2.2);let B=y(-w.z,0,w.x);T.position.copy(i.pos).addScaledVector(w,14).addScaledVector(B,(I-2)*12),T.position.y=Math.max(2.5,T.position.y-3),T.rotation.y=Math.atan2(w.x,w.z),o.add(T),A.push({g:T,d:0,bite:0,off:(Math.random()-.5)*.6})}let U=0;n.whoosh(1),n.rumble(2,.8),P(I=>{U+=I;for(let T of A){let B=115*I;if(T.g.position.addScaledVector(w,B),T.g.position.x+=Math.sin(U*5+T.off*9)*.6,T.d+=B,T.g.position.y=2.6+Math.abs(Math.sin(U*12+T.off*5))*1.6,ot(T.g.position,2,18,.02),T.bite-=B,T.bite<=0){T.bite=22;let Z=y(T.g.position.x,4,T.g.position.z);a(Z,13,55,"violet",!1),O(Z,14,150)}}if(U>=3.2){for(let T of A)t.burst(T.g.position,16,60,"violet",1.6),ot(T.g.position,8,26,.02),Y(T.g);return!0}})},ct.collapse=()=>{let w=c().clone(),A=new ce;A.add(new K(new he(260,260,14,48),new Bt({color:0})),lt(new K(new be(262,2.4,8,64).rotateX(Math.PI/2),V([2.6,2.2,4.2])),{position:y(0,7,0)})),A.position.set(w.x,Math.max(w.y,0)+520,w.z),o.add(A);let N=40,U=0,I=!1;n.rumble(3.5,1),n.charge(2,1),t.flash(.3,"#100020"),P(T=>{if(!I)N+=520*T,A.position.y-=N*T,t.doShake(.6),A.position.y<=w.y+10&&(I=!0,A.position.y=w.y+10,a(w.clone(),90,150,"violet",!0),e.shockBand(w,0,320,600,95),e.blast(w,160,120),t.addRing(y(w.x,2,w.z),11575551,380,1.3),t.addRing(y(w.x,2,w.z),16777215,220,.9),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),ot(w,30,80,.03),O(w,260,6e3));else if(U+=T,A.children[0].material.opacity=1,U>1.1)return Y(A),!0})},ct.clones=()=>{let w=[],A=V([3.2,2.4,.8],.6);for(let U=0;U<4;U++){let I=new ce;I.add(new K(new fr(1.2,3.4,4,10),A),lt(new K(new Qt(1.2,12,10),A),{position:y(0,3.3,0)}),lt(new K(new be(2.6,.12,6,28),V([3.6,2.8,1])),{position:y(0,1.5,1.2)})),I.scale.setScalar(2.6);let T=U/4*6.283+.78;I.position.set(i.pos.x+Math.cos(T)*34,i.pos.y+2,i.pos.z+Math.sin(T)*34),o.add(I),w.push({g:I,a:T,tick:.5+U*.25,k:U}),t.burst(I.position,14,40,"gold",1.4)}let N=0;n.charge(.8,1.1),P(U=>{N+=U;for(let I of w)if(I.a+=U*.7,I.g.position.set(i.pos.x+Math.cos(I.a)*34,i.pos.y+2+Math.sin(N*3+I.k)*1.5,i.pos.z+Math.sin(I.a)*34),I.g.rotation.y=-I.a,I.g.children[2].rotation.z+=U*3,I.tick-=U,I.tick<=0&&N<6.5){I.tick=.9;let T=e.randomTarget(i.pos,230)||p(i.pos.x+(Math.random()-.5)*300,i.pos.z+(Math.random()-.5)*300),B=I.g.position.clone().add(y(0,5,0));if(I.k%2===0)t.addBolt(B,T,[3.4,2.4,.7],.25,0,.06,2.2),a(T.clone(),20,72,"gold",!1);else{t.addRing(y(T.x,T.y+2,T.z),16762960,50,.5);for(let Z=0;Z<3;Z++)l(Z*.12,()=>a(y(T.x+(Math.random()-.5)*30,T.y,T.z+(Math.random()-.5)*30),12,55,"gold",!1))}O(T,20,260),n.zap(.3*h(T))}if(N>=7.2){for(let I of w)t.burst(I.g.position,20,50,"gold",1.5),Y(I.g);return!0}})},ct}var Ne=null,Ir=null,Bu=null;function Lp(){if(Ne){Ne.state==="suspended"&&Ne.resume();return}let s=window.AudioContext||window.webkitAudioContext;if(!s)return;Ne=new s,Ir=Ne.createGain(),Ir.gain.value=.55;let t=Ne.createDynamicsCompressor();Ir.connect(t),t.connect(Ne.destination),Bu=Ne.createBuffer(1,Ne.sampleRate*2,Ne.sampleRate);let e=Bu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Bs(s,t,e,n,i="lowpass",r=1){if(!Ne)return;let o=Math.max(2e-4,n||0),a=Ne.createBufferSource();a.buffer=Bu,a.loop=!0;let l=Ne.createBiquadFilter();l.type=i,l.Q.value=r;let h=Ne.createGain(),c=Ne.currentTime;l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+s),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(o,c+.015),h.gain.exponentialRampToValueAtTime(1e-4,c+s),a.connect(l),l.connect(h),h.connect(Ir),a.start(c,Math.random()),a.stop(c+s+.05)}function wc(s,t,e,n,i){if(!Ne)return;let r=Math.max(2e-4,i||0),o=Ne.createOscillator();o.type=s;let a=Ne.createGain(),l=Ne.currentTime;o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(r,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(a),a.connect(Ir),o.start(l),o.stop(l+n+.05)}var gt={boom(s=1,t=1){Bs(.5+s*.5,700+s*200,40,.9*t),wc("sine",90,25,.5+s*.4,.9*t)},small(s=.5){Bs(.25,1500,200,.5*s)},crash(s=.5){Bs(.5,2500,300,.3*s,"bandpass",.7)},zap(s=.6){Bs(.35,6e3,800,.6*s,"highpass",2),wc("sawtooth",1800,200,.25,.15*s)},whoosh(s=.5){Bs(.9,300,3e3,.5*s,"bandpass",1.5)},charge(s=2,t=.7){wc("sawtooth",50,400,s,.25*t),Bs(s,200,4e3,.4*t,"bandpass",2)},rumble(s=2,t=.8){Bs(s,200,30,t,"lowpass")},select(){wc("triangle",500,900,.12,.25)}},qo=null;function Dp(s){if(Ne){if(s&&!qo){let t=Ne.createOscillator(),e=Ne.createOscillator(),n=Ne.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,Ne.currentTime+.1),t.connect(n),e.connect(n),n.connect(Ir),t.start(),e.start(),qo={o:t,o2:e,g:n}}else if(!s&&qo){let t=qo;qo=null;let e=Ne.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var ie=s=>document.getElementById(s),hn=new rc({antialias:!1,powerPreference:"high-performance"}),Ko=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;Ko&&document.body.classList.add("touch");hn.setPixelRatio(Ko?1:Math.min(window.devicePixelRatio,1.5));hn.setSize(innerWidth,innerHeight);hn.toneMapping=Is;hn.toneMappingExposure=.95;ie("game").appendChild(hn.domElement);var Ct=new ws,_M=new v(.5,.2,-.85).normalize();Ct.fog=new io(15311475,300,4200);var Ye=new mn(66,innerWidth/innerHeight,1,9e3),yM=new Er(hn);Ct.environment=yM.fromScene(new fc,.04).texture;Ct.environmentIntensity=.35;var Qu=wp(Ct),$o=new yo(16756848,2.8);$o.position.copy(_M).multiplyScalar(600);Ct.add($o);var Ic=new go(9085144,4206636,1);Ct.add(Ic);var _t=new xc(Ct,void 0,{lite:Ko}),z=new Mc(Ct,Ye,hn),sh=[new Ai(Ct,"king"),new Ai(Ct,"mage"),new Ai(Ct,"storm"),new Ai(Ct,"witch"),new Ai(Ct,"titan"),new Ai(Ct,"tech"),new Ai(Ct,"void")];sh.forEach((s,t)=>{s.root.visible=t===0});var Ee=sh[0],Hn=0,Bp=0,jo=new hc(hn);jo.addPass(new uc(Ct,Ye));var zp=new wr(new yt(innerWidth/2,innerHeight/2),.85,.65,.92);jo.addPass(zp);jo.addPass(new dc);addEventListener("resize",()=>{hn.setSize(innerWidth,innerHeight),jo.setSize(innerWidth,innerHeight),Ye.aspect=innerWidth/innerHeight,Ye.updateProjectionMatrix(),z.resize(hn)});var dt={pos:new v(0,110,60),vel:new v,yaw:0,pitch:-.18,dist:17},Ve={},ms=!1,ve=!1,Hs=!1,Os=1,Kb=new v,vn=new v,Rc=new v,le=new v,ju=!1,H=null,Zo=[],rn=(s,t)=>Zo.push({t:s,fn:t}),Zi=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]}],jn=Zi[0].powers,kn=0,Nr=new Array(10).fill(0),Np=ie("powers");function nd(){Np.innerHTML="",jn.forEach((s,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${s.icon}</span><small>${s.name}</small>`,e.onclick=()=>qi(t),Np.appendChild(e)})}function qi(s){kn=s,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===s)),ie("ptip").textContent=jn[s].th,gt.select()}function ah(s){Hn=s,sh.forEach((t,e)=>{t.root.visible=e===s}),Ee=sh[s],jn=Zi[s].powers,Nr.fill(0),Ze.on=!1,ms=!1,nd(),qi(0),ie("heroName").textContent=Zi[s].name,fi=0}nd();qi(0);ie("dumBtn").onmousedown=s=>s.stopPropagation();ie("dumBtn").onclick=s=>{s.stopPropagation(),ve&&ch(6),ie("dumBtn").blur()};document.querySelectorAll(".hc").forEach(s=>{s.onclick=()=>{Bp=+s.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===s))}});var MM=z.makeGlow(_t.lamps,[2.4,1.6,.8],3.2,.8),vM=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],id=0,Xi=new Tc(Ct,z),zu=0,Pr=1;function lh(s){id=s;let t=vM[s],e=new v(...t.sun).normalize();$o.position.copy(e).multiplyScalar(600),$o.color.setHex(t.sunCol),$o.intensity=t.sunI,Ic.color.setHex(t.hs),Ic.groundColor.setHex(t.hg),Ic.intensity=t.hI,Ct.fog.color.setHex(t.fog),hn.toneMappingExposure=t.exp,_t.sideMat.emissiveIntensity=t.win,Xi.setWin(t.win),Ct.environmentIntensity=t.env,zp.strength=t.bloom,MM.visible=t.lamps,Qu.set({...t.sky,sun:e});let n=ie("timeName");n&&(n.textContent=t.name)}lh(0);var Gn=1e3,Ur=1e3,td=!1,on=!1,fi=0,Ji=0;function Op(s){if(!(td||Ji>0)){if(fi>0){z.burst(dt.pos,6,40,"gold",1.5);return}Gn-=s,ie("vign").style.opacity=Math.min(.85,.35+s/300),Gn<=0&&(Gn=0,td=!0,ie("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",ie("endT").style.color="#ff6a6a",ie("end").style.display="flex")}}var EM={fx:z,city:_t,sfx:gt,player:dt,hurt:Op,explode:(...s)=>We(...s),push:s=>{fi>0&&s.multiplyScalar(.25),dt.pos.add(s),dt.pos.y=Math.max(3,dt.pos.y)},onDeath:()=>{ed("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},ps=[];function ed(s){let t=ie("toast");t.textContent=s,t.style.opacity=1,clearTimeout(ed.h),ed.h=setTimeout(()=>{t.style.opacity=0},2500)}function Hp(){let s=null,t=1e12;for(let e of ps){if(!e.alive)continue;let n=e.pos.distanceTo(dt.pos)+(e.dead?5e3:0);n<t&&(t=n,s=e)}H=s}function sd(){if(!ve||ps.filter(t=>t.alive).length>=12)return;let s=new vc(Ct,EM);s.start(dt.pos,Math.random()*6.28),ps.push(s),Hp(),ie("bossbar").style.display="block",gt.boom(6,1)}ie("endB").onclick=()=>location.reload();var kp=0;_t.dustCb=(s,t,e,n)=>{kp-- >0&&(z.dust(s,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&gt.crash(Math.max(0,.4-Ye.position.distanceTo(new v(s,t,e))/500)))};function Ci(s){return Math.max(.05,1-Ye.position.distanceTo(s)/700)}function We(s,t,e,n="fire",i=!1,r=!1){let o=_t.blast(s,t,e);if(!r)for(let a of ps)a.alive&&!a.dead&&s.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,s),z.burst(s,14,50,"fire",3));return z.explosion(s,t,n),gt.boom(t/18,Ci(s)),o>3&&t>=7&&Math.random()<(i?1:.35)&&z.addFire(new v(s.x,Math.max(0,s.y-3),s.z),12+Math.random()*8),o}var SM=new v(0,1,0),Ze={on:!1,core:null,glow:null,tick:0,hit:new v};{let s=new Bt({color:new ut(4,4,4.5),transparent:!0,blending:te,depthWrite:!1}),t=new Bt({color:new ut(1.6,.4,2.8),transparent:!0,opacity:.55,blending:te,depthWrite:!1}),e=new he(1,1,1,12,1,!0);Ze.core=new K(e,s),Ze.glow=new K(e,t),Ze.core.visible=Ze.glow.visible=!1,Ze.core.frustumCulled=Ze.glow.frustumCulled=!1,Ct.add(Ze.core,Ze.glow)}function bM(s){let t=Ze.on&&ve;if(Ze.core.visible=Ze.glow.visible=t,Dp(t),!t)return;let e=Ee.handPos(2),n=le.clone().sub(e).normalize(),i=_t.raycast(e,n,1400,2.8),r=H&&H.alive?H.rayHit(e,n):null;r!==null&&(!i||r<i.dist)&&(i={point:e.clone().addScaledVector(n,r),dist:r,ground:!1,boss:!0});let o=i?i.point:e.clone().addScaledVector(n,900);Ze.hit.copy(o);let a=e.distanceTo(o),l=e.clone().add(o).multiplyScalar(.5),h=new Ke().setFromUnitVectors(SM,n),c=1+Math.sin(performance.now()*.06)*.15;for(let[u,d]of[[Ze.core,.55*c],[Ze.glow,1.7*c]])u.position.copy(l),u.quaternion.copy(h),u.scale.set(d,a,d);for(let u=0;u<40;u++){let d=Math.random()*a,f=e.clone().addScaledVector(n,d),p=Math.random()*6.28,x=1.2+Math.random()*1.4;z.add.emit(f.x+Math.cos(p)*x,f.y+Math.sin(p)*x,f.z+Math.cos(p*2)*x,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(i){Ze.tick-=s,z.burst(o,8,40,"violet",1.4);for(let u=0;u<3;u++)z.add.emit(o.x,o.y,o.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(z.flashLight(o,11559167,90,.15),Ze.tick<=0){Ze.tick=.1,i.boss&&H.damage(65,o);let u=_t.blast(o,8.5,34);z.explosion(o,5.5,"violet",{noRing:!0}),z.doShake(.35),u>4&&Math.random()<.15&&z.addFire(new v(o.x,Math.max(0,o.y-3),o.z),12),i.ground&&z.addDecal(o.x,o.z,5)}}}var Pc=[],Lc=[],Dc=[],Nc=[],Uc=[],TM=new In(1,1),wM=new Bt({color:new ut(3.4,1.4,.4)});function RM(){Lc.push({c:le.clone(),t:0,dur:3.4,acc:0,boss:on}),z.addRing(new v(le.x,.6,le.z),16733474,70,3.4),gt.whoosh(.7)}function AM(s,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,i=t&&H&&H.alive?H.pos.clone().add(new v((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new v(s.x+Math.cos(e)*n,0,s.z+Math.sin(e)*n),r=new v(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),o=i.clone().addScaledVector(r,-380),a=new K(TM,wM),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(o),Ct.add(a),Pc.push({m:a,v:r.multiplyScalar(170+Math.random()*40),s:l})}function CM(s){for(let t=Lc.length-1;t>=0;t--){let e=Lc[t];for(e.t+=s,e.acc+=s;e.acc>.17&&e.t<e.dur;)e.acc-=.17,AM(e.c,e.boss);e.t>e.dur&&Lc.splice(t,1)}for(let t=Pc.length-1;t>=0;t--){let e=Pc[t],n=2,i=!1;for(let o=0;o<n&&!i;o++){e.m.position.addScaledVector(e.v,s/n);let a=e.m.position;(a.y<=1||_t.solidAt(a.x,a.y,a.z)!==null||H&&H.alive&&!H.dead&&H.contains(a))&&(i=!0)}let r=e.m.position;for(let o=0;o<6;o++)z.add.emit(r.x+(Math.random()-.5)*2,r.y+(Math.random()-.5)*2,r.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,ui.fire.core,ui.fire.end,.9,0,0);Math.random()<.5&&z.smoke.emit(r.x,r.y,r.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),i&&(Ct.remove(e.m),Pc.splice(t,1),We(r.clone(),15+Math.random()*5,62,"fire",!0),z.flash(.2,"#ffb070"))}}function IM(){let s=new v(dt.pos.x,0,dt.pos.z);Dc.push({c:s,t:0,dur:2,R:0,maxR:240}),z.addRing(new v(s.x,1,s.z),7855615,240,2),z.addRing(new v(s.x,1,s.z),16777215,190,1.7),z.addRing(new v(dt.pos.x,dt.pos.y,dt.pos.z),7855615,40,.7,!0),z.explosion(new v(s.x,2,s.z),10,"cyan"),z.doShake(1.6),z.flash(.5,"#bff"),gt.boom(2.5,1),gt.rumble(2.2,.9)}function PM(s){for(let t=Dc.length-1;t>=0;t--){let e=Dc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),H&&H.alive&&!e.hitBoss&&Math.abs(Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)-e.R)<H.R&&(e.hitBoss=!0,H.damage(4e3,H.pos),z.explosion(H.pos.clone().setY(H.pos.y-60),30,"cyan"));let i=_t.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let r=0;r<90;r++){let o=Math.random()*6.28,a=e.c.x+Math.cos(o)*e.R,l=e.c.z+Math.sin(o)*e.R;z.add.emit(a,.6,l,Math.cos(o)*20,5+Math.random()*14,Math.sin(o)*20,.5,3.5,.4,ui.cyan.core,ui.cyan.end,.7,2,0),r%6===0&&z.smoke.emit(a,1,l,Math.cos(o)*8,4+Math.random()*6,Math.sin(o)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}z.doShake(.8*(1-e.t/e.dur)+.2),i>0&&Math.random()<.3&&z.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Dc.splice(t,1)}}function LM(){let s=Ee.handPos(2),t=le.clone(),e=_t.randomTarget(t,25);e&&ju&&!on&&(t=e);let n=15,i=s.clone();gt.zap(.9);for(let r=0;r<n;r++){let o=r*.07;z.addBolt(i,t,[1.6,2.4,4.2],.32,o,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,z.addBolt(a,t,[2,2.6,4.2],.35,o,.05,1.5);for(let c=0;c<2;c++)z.addBolt(t,t.clone().add(new v((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,o,.15);let l=t.clone();rn(o,()=>{H&&H.alive&&H.contains(l,14)&&H.damage(1100,l),_t.blast(l,10,40),z.explosion(l,8,"bolt"),gt.zap(.35*Ci(l)),gt.boom(.6,.5*Ci(l)),z.flashLight(l,8961023,140,.25),Math.random()<.3&&z.addFire(new v(l.x,Math.max(0,l.y-3),l.z),9)}),i=t.clone();let h=_t.randomTarget(t,75);if(on&&H&&H.alive&&r%5===4){let c=new v(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();h=H.pos.clone().addScaledVector(c,H.R*.95)}if(!h)break;t=h}z.doShake(.6)}function DM(){let s=le.clone();s.y=Math.max(s.y+10,24);let t=new K(new Qt(1,24,16),new Bt({color:0})),e=new Bt({color:new ut(3.2,1,3.8),transparent:!0,blending:te,depthWrite:!1,side:jt}),n=new K(new be(1.5,.12,8,64),e),i=new K(new be(2.1,.22,8,64),new Bt({color:new ut(2.4,.5,1.2),transparent:!0,opacity:.6,blending:te,depthWrite:!1})),r=new ce;r.add(t,n,i),r.position.copy(s),r.rotation.x=.35,Ct.add(r),Nc.push({pos:s,t:0,dur:7.5,g:r,sphere:t,ring:n,ring2:i,R:95}),gt.charge(1.5,.7),gt.rumble(6,.6)}function NM(s){for(let t=Nc.length-1;t>=0;t--){let e=Nc[t];e.t+=s;let n=e.t/e.dur,i=Math.min(1,e.t/1.2),r=7*i*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(r),e.ring.scale.setScalar(r*1.2),e.ring2.scale.setScalar(r*1.25),e.ring.rotation.z+=s*3,e.ring2.rotation.z-=s*1.6;let o=e.R*Math.min(1,.35+e.t/3),a=_t.pull(e.pos,o,s,1,r*.9,(l,h,c)=>{Math.random()<.3&&z.add.emit(l,h,c,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});H&&H.alive&&e.pos.distanceTo(H.pos)<H.R+90&&H.damage(520*s,e.pos);for(let l=0;l<70;l++){let h=Math.random()*6.28,c=8+Math.random()*o*.75,u=e.pos.x+Math.cos(h)*c,d=e.pos.z+Math.sin(h)*c,f=e.pos.y+(Math.random()-.5)*c*.25,p=25+3e3/(c+15);z.add.emit(u,f,d,-Math.sin(h)*p-Math.cos(h)*8,-2+(e.pos.y-f)*.3,Math.cos(h)*p-Math.sin(h)*8,.5+c*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}z.flashLight(e.pos,9453823,120,.1),z.doShake(.25+.5*i),e.t>=e.dur&&(Ct.remove(e.g),Nc.splice(t,1),We(e.pos.clone(),36,80,"violet",!0),z.addRing(e.pos.clone(),12615935,140,1.2),z.addRing(e.pos.clone(),16777215,90,.8),z.addRing(new v(e.pos.x,1,e.pos.z),12615935,110,1.2),z.flash(.8,"#e0c0ff"),z.doShake(3),gt.boom(4,1))}}var Ou=null;function Gp(s="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let i=(a,l,h)=>{n.beginPath();for(let c=0;c<=l;c++){let u=c*h/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(u)*a,Math.sin(u)*a)}n.stroke()};i(330,7,3),i(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(r[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let o=new Fn(e);return o.colorSpace=Be,o}function UM(){Ou=Ou||Gp();let s=70,t=new v(le.x,0,le.z),e=()=>new Bt({map:Ou,transparent:!0,blending:te,depthWrite:!1,side:jt,color:new ut(3,3,3),opacity:0}),n=new Ae(1,1).rotateX(-Math.PI/2),i=new K(n,e()),r=new K(n,e());i.position.set(t.x,.4,t.z),r.position.set(t.x,.7,t.z),r.scale.setScalar(.1),Ct.add(i,r);let o=[],a=new he(1.1,1.1,1,8,1,!0),l=new Bt({color:new ut(3,.8,.4),transparent:!0,opacity:.6,blending:te,depthWrite:!1,side:jt});for(let h=0;h<12;h++){let c=new K(a,l),u=h/12*6.283;c.position.set(t.x+Math.cos(u)*s*.88,0,t.z+Math.sin(u)*s*.88),c.userData.ang=u,Ct.add(c),o.push(c)}Uc.push({c:t,t:0,charge:2.6,R:s,a:i,b:r,pillars:o,done:!1,col:null}),gt.charge(2.6,1),z.doShake(.5)}function FM(s){for(let t=Uc.length-1;t>=0;t--){let e=Uc[t];if(e.t+=s,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let i=30*(1-n*.7);e.col.scale.set(Math.max(1,i),500,Math.max(1,i))}n>=1&&(Ct.remove(e.a,e.b),e.col&&Ct.remove(e.col),Uc.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),i=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*i+.1),e.b.scale.setScalar(e.R*1.5*i+.1),e.a.rotation.y+=s*.5,e.b.rotation.y-=s*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(r=>{let o=30+170*n*n;r.scale.set(1,o,1),r.position.y=o/2,r.scale.x=r.scale.z=1+n*2});for(let r=0;r<50;r++){let o=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;z.add.emit(e.c.x+Math.cos(o)*a,1,e.c.z+Math.sin(o)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(z.doShake(.15+n*.7),z.flashLight(new v(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let r=new v(e.c.x,6,e.c.z);H&&H.alive&&Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)<170&&H.damage(5500,H.pos),We(r,64,100,"crimson",!0),z.addRing(new v(e.c.x,1,e.c.z),16736320,200,1.4),z.addRing(new v(e.c.x,1,e.c.z),16765072,130,1),z.addRing(new v(e.c.x,40,e.c.z),16736320,150,1.1),z.flash(1,"#ffd0a0"),z.doShake(3.5),gt.boom(5,1),gt.rumble(3,1);let o=new K(new he(1,1,1,20,1,!0),new Bt({color:new ut(4,1.6,.8),transparent:!0,opacity:.9,blending:te,depthWrite:!1,side:jt}));o.position.set(e.c.x,250,e.c.z),o.scale.set(30,500,30),Ct.add(o),e.col=o;for(let a=0;a<9;a++){let l=Math.random()*6.283,h=Math.random()*e.R*1.2,c=new v(e.c.x+Math.cos(l)*h,4+Math.random()*20,e.c.z+Math.sin(l)*h);rn(.1+a*.13,()=>{We(c,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>Ct.remove(a))}}}}var Up={};function Br(s){return Up[s]||(Up[s]=Gp(s))}var Vp=!1,Hu=0,Yo=null;function BM(s){Yo||(Yo=new K(new Ae(14,14),new Bt({map:Br("#ffc850"),transparent:!0,blending:te,depthWrite:!1,side:jt,color:new ut(3.4,2.6,1.1)})),Yo.visible=!1,Ct.add(Yo));let t=Yo;if(t.visible=Vp&&ve&&Hn===1,!t.visible)return;let e=le.clone().sub(dt.pos).normalize(),n=dt.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),z.flashLight(n,16760912,60,.1),Hu-=s,Hu>0)return;Hu=.11;let i=Math.random()*6.28,r=Math.random()*4.5,o=new v().crossVectors(e,new v(0,1,0)).normalize(),a=new v().crossVectors(o,e),l=n.clone().addScaledVector(o,Math.cos(i)*r).addScaledVector(a,Math.sin(i)*r),h=le.clone().sub(l).normalize();Fr.push({kind:"orb",p:l,v:h.multiplyScalar(560),t:0,life:2.2}),gt.small(.2),z.burst(l,4,30,"gold",.8)}var Fc=[];function zM(){let s=le.clone(),t=new v(s.x,Math.max(s.y+190,230),s.z),e=Br("#ffc850"),n=new K(new Ae(1,1).rotateX(-Math.PI/2),new Bt({map:e,transparent:!0,blending:te,depthWrite:!1,side:jt,color:new ut(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),Ct.add(n);let i=new K(new he(1,1,1,24,1,!0),new Bt({color:new ut(4,3,1.2),transparent:!0,opacity:.8,blending:te,depthWrite:!1,side:jt})),r=t.y-s.y;i.position.set(s.x,s.y+r/2,s.z),i.scale.set(.1,r,.1),i.visible=!1,Ct.add(i);let o=Ee.handPos(2);z.addRing(o,16762960,14,.6,!0),Fc.push({tgt:s,top:t,ring:n,col:i,t:0,tick:0,len:r}),gt.charge(.9,.8)}function OM(s){for(let t=Fc.length-1;t>=0;t--){let e=Fc[t];e.t+=s;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=s*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,z.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let i=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(i,e.len,i),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=s,z.doShake(.8),z.flashLight(e.tgt,16760912,300,.1);for(let r=0;r<20;r++){let o=Math.random()*6.28,a=Math.random()*22;z.add.emit(e.tgt.x+Math.cos(o)*a,e.tgt.y+1,e.tgt.z+Math.sin(o)*a,Math.cos(o)*25,15+Math.random()*30,Math.sin(o)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,_t.blast(e.tgt,27,62),z.explosion(e.tgt,11,"gold"),Math.random()<.3&&z.addFire(new v(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),H&&H.alive&&H.contains(e.tgt,28)&&H.damage(1500*s,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(Ct.remove(e.ring,e.col),Fc.splice(t,1))}}var Bc=[];function HM(){let s=le.clone(),t=120,e=new Ae(10,26),n=new Bt({color:new ut(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:te,depthWrite:!1,side:jt}),i=[];for(let a=0;a<28;a++){let l=new K(e,n);l.visible=!1,Ct.add(l),i.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let r=Br("#9ae8ff"),o=new K(new Ae(1,1).rotateX(-Math.PI/2),new Bt({map:r,transparent:!0,blending:te,depthWrite:!1,color:new ut(2.4,3,3.4),opacity:0,side:jt}));o.position.set(s.x,Math.max(.6,.5),s.z),o.scale.setScalar(1),Ct.add(o),z.addRing(new v(s.x,1,s.z),10152191,t*1.6,1),z.addRing(new v(s.x,1,s.z),16765040,t*1.1,.8),Bc.push({c:s,R:t,t:0,lifted:!1,slammed:!1,shards:i,disc:o}),gt.charge(1.2,.9)}function kM(s){for(let t=Bc.length-1;t>=0;t--){let e=Bc[t];e.t+=s;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=s*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,_t.fold(e.c,e.R*.95),z.doShake(1.4),gt.boom(2,.8),z.flash(.3,"#bff"),e.shards.forEach(i=>{i.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(i=>{i.a+=s*i.s*2.2,i.y+=s*14;let r=i.r*(1-Math.max(0,e.t-1.5)*.9);i.m.position.set(e.c.x+Math.cos(i.a)*r,20+i.y,e.c.z+Math.sin(i.a)*r),i.m.rotation.set(.3,-i.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let i=0;i<40;i++){let r=Math.random()*6.28,o=Math.random()*e.R;z.add.emit(e.c.x+Math.cos(r)*o,10+Math.random()*80,e.c.z+Math.sin(r)*o,-Math.sin(r)*25,10,Math.cos(r)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,_t.slam(e.c,e.R*1.15,95),z.doShake(2.6),z.flash(.5,"#fff"),gt.boom(5,1),gt.rumble(2,1),z.explosion(new v(e.c.x,4,e.c.z),36,"gold"),z.addRing(new v(e.c.x,1,e.c.z),16777215,e.R*2,1),H&&H.alive&&Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)<e.R+60&&H.damage(2600,H.pos),e.shards.forEach(i=>Ct.remove(i.m))),e.t>3.4&&(Ct.remove(e.disc),Bc.splice(t,1))}}var zc=[];function GM(){let s=le.clone(),t=_t.rewind(s,150);z.addRing(new v(s.x,1,s.z),16765040,150,1.4),z.addRing(new v(s.x,1,s.z),16777215,110,1),z.flash(.35,"#ffe9a0"),gt.charge(1.4,.8),Gn=Math.min(Ur,Gn+300),zc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function VM(s){for(let t=zc.length-1;t>=0;t--){let e=zc[t];e.t+=s;for(let n=0;n<60&&e.list.length;n++){let[i,r]=e.list[Math.random()*e.list.length|0],o=r*3;i.state[r]===4&&z.add.emit(i.p[o],i.p[o+1],i.p[o+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&zc.splice(t,1)}}var fs=(()=>{let s=new ce,t=new K(new In(10,2),new Bt({color:new ut(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:te,depthWrite:!1})),e=new K(new Ae(26,26),new Bt({color:new ut(3,2.4,1.2),transparent:!0,opacity:.85,blending:te,depthWrite:!1,side:jt}));return s.add(t,e),s.userData={sph:t,man:e},s.visible=!1,Ct.add(s),s})(),ku=0;function WM(){fi=6.5,fs.userData.man.material.map=Br("#ffc850"),fs.userData.man.material.needsUpdate=!0,z.addRing(dt.pos.clone(),16762960,40,.6),z.flash(.25,"#ffe9a0"),gt.charge(.8,.8)}function XM(s){if(fi>0){fi-=s,fs.visible=!0,fs.position.copy(dt.pos);let t=fs.userData,e=new v(-Math.sin(dt.yaw),0,-Math.cos(dt.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,dt.yaw,performance.now()*.0015),t.sph.rotation.y+=s,t.sph.material.opacity=(fi<1?fi:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,fi)*.85,ku-=s,ku<=0&&(ku=.55,z.addRing(dt.pos.clone(),16762960,30,.5)),H&&H.alive)for(let n=H.orbs.length-1;n>=0;n--){let i=H.orbs[n];i.m.position.distanceTo(dt.pos)<34&&(z.explosion(i.m.position.clone(),8,"gold",{noRing:!0}),H.damage(700,H.pos),Ct.remove(i.m),H.orbs.splice(n,1),gt.zap(.5))}}else fs.visible=!1}var Oc=[];function qM(){let s=le.clone(),t=new v(s.x,Math.max(s.y+280,330),s.z),e=Br("#ffc850"),n=new K(new Ae(1,1).rotateX(-Math.PI/2),new Bt({map:e,transparent:!0,blending:te,depthWrite:!1,side:jt,color:new ut(3.2,2.6,1.2),opacity:0})),i=new K(new sn(1,40).rotateX(-Math.PI/2),new Bt({color:0,side:jt})),r=new K(new gn(1,1.35,48).rotateX(-Math.PI/2),new Bt({color:new ut(4.2,3,1.1),transparent:!0,blending:te,depthWrite:!1,side:jt}));[n,i,r].forEach(o=>{o.position.copy(t),Ct.add(o)}),i.position.y-=.5,Oc.push({c:s,top:t,ring:n,core:i,corona:r,t:0,next:1.2,n:0,onBoss:on}),gt.charge(1.4,1),gt.rumble(5,.8),z.doShake(.6)}function YM(s){for(let t=Oc.length-1;t>=0;t--){let e=Oc[t];e.t+=s;let n=Math.min(1,e.t/1.2),i=1-(1-n)**3;e.ring.scale.setScalar(250*i+1),e.ring.rotation.y+=s*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*i+1),e.corona.scale.setScalar(70*i+1),e.corona.rotation.y-=s*.4,e.corona.material.opacity=e.ring.material.opacity;for(let r=0;r<6;r++){let o=Math.random()*6.28;z.add.emit(e.top.x+Math.cos(o)*72*i,e.top.y,e.top.z+Math.sin(o)*72*i,Math.cos(o)*10,-10,Math.sin(o)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(z.flashLight(new v(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let r;if(e.onBoss&&H&&H.alive){let h=new v(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();r=H.pos.clone().addScaledVector(h,H.R*.9)}else{let h=Math.random()*6.28,c=Math.sqrt(Math.random())*105;r=new v(e.c.x+Math.cos(h)*c,0,e.c.z+Math.sin(h)*c);let u=_t.raycast(new v(r.x,400,r.z),new v(0,-1,0),450,3);u&&r.copy(u.point)}let o=e.top.y-r.y,a=new K(new he(7,7,o,14,1,!0),new Bt({color:new ut(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:te,depthWrite:!1,side:jt}));a.position.set(r.x,r.y+o/2,r.z),Ct.add(a),rn(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),We(r.clone(),23,70,"gold",!0)}if(e.cols)for(let r=e.cols.length-1;r>=0;r--){let o=e.cols[r];o.t+=s,o.m.material.opacity=Math.max(0,.9-o.t*2.8),o.t>.4&&(Ct.remove(o.m),e.cols.splice(r,1))}if(!e.done&&e.t>4.9){e.done=!0;let r=e.onBoss&&H&&H.alive?H.pos.clone():new v(e.c.x,8,e.c.z);We(r,60,110,"gold",!0),z.addRing(new v(e.c.x,1,e.c.z),16765040,200,1.4),z.addRing(new v(e.c.x,1,e.c.z),16777215,130,1),z.flash(.9,"#fff3c0"),z.doShake(3),gt.boom(5,1),e.onBoss&&H&&H.alive&&H.damage(4500,H.pos)}e.t>6.2&&(Ct.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(r=>Ct.remove(r.m)),Oc.splice(t,1))}}var Wp=!1,Gu=0,Ii=[2.4,3.2,4.6];function ZM(s){if(!Wp||!ve||(Gu-=s,Gu>0))return;Gu=.1;let t;if(on&&H&&H.alive){let n=new v(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=H.pos.clone().addScaledVector(n,H.R*.95)}else{t=le.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=_t.raycast(new v(t.x,500,t.z),new v(0,-1,0),520,3);n&&t.copy(n.point)}let e=new v(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);z.addBolt(e,t,Ii,.2,0,.06,1.1),z.addBolt(Ee.handPos(Math.random()<.5?0:1),Ee.handPos(2).add(new v((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Ii,.12,0,.2,.5),_t.blast(t,9,40),z.explosion(t,6,"bolt",{noRing:!0}),z.flashLight(t,8961023,120,.15),z.doShake(.25),H&&H.alive&&H.contains(t,14)&&H.damage(48,t),Math.random()<.4&&gt.zap(.35)}var Hc=[];function JM(){let s=Ee.handPos(1),t=le.clone(),e=t.clone().sub(s),n=e.length();e.normalize();let i=Nu();i.scale.setScalar(2.6),i.position.copy(s),Ct.add(i),Ee.hammer&&(Ee.hammer.visible=!1),Hc.push({m:i,dir:e,dist:n,travel:0,back:!1,t:0}),gt.whoosh(.8)}function $M(s){for(let t=Hc.length-1;t>=0;t--){let e=Hc[t],n=e.m.position;if(e.t+=s,e.back){let i=Ee.handPos(1).sub(n),r=i.length();n.addScaledVector(i.normalize(),Math.min(r,520*s)),e.m.rotateY(s*20),z.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),r<4&&(Ct.remove(e.m),Hc.splice(t,1),Ee.hammer&&(Ee.hammer.visible=!0),z.burst(Ee.handPos(1),12,40,"bolt",1.5))}else{let i=420*s,r=3,o=!1;for(let a=0;a<r&&!o;a++)n.addScaledVector(e.dir,i/r),e.travel+=i/r,(n.y<=1||_t.solidAt(n.x,n.y,n.z)!==null||H&&H.alive&&H.contains(n)||e.travel>=e.dist)&&(o=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new v(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)z.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&z.addBolt(n.clone(),n.clone().add(new v((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Ii,.1,0,.1,.4),o){let a=n.clone();We(a,30,90,"bolt",!0),z.addRing(new v(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),z.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let h=_t.randomTarget(a,70);h&&(z.addBolt(a,h,Ii,.3,l*.05,.1,1),rn(l*.05,()=>{_t.blast(h,11,45),z.explosion(h,7,"bolt")}))}e.back=!0,gt.zap(1)}}}}var kc=[];function KM(){kc.push({c:le.clone(),t:0,dur:6.5,tick:0,boss:on}),gt.rumble(6.5,.8),gt.whoosh(.8)}function QM(s){for(let t=kc.length-1;t>=0;t--){let e=kc[t];e.t+=s,e.tick-=s;let n=Math.max(e.c.y+230,260),i=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let r=0;r<30;r++){let o=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;z.smoke.emit(e.c.x+Math.cos(o)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(o)*a,-Math.sin(o)*18,0,Math.cos(o)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*i,.3,0)}if(Math.random()<.3&&z.flashLight(new v(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let r;if(e.boss&&H&&H.alive&&Math.random()<.6){let o=new v(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();r=H.pos.clone().addScaledVector(o,H.R*.95)}else{let o=Math.random()*6.28,a=Math.sqrt(Math.random())*125;r=new v(e.c.x+Math.cos(o)*a,0,e.c.z+Math.sin(o)*a);let l=_t.raycast(new v(r.x,480,r.z),new v(0,-1,0),500,3);l&&r.copy(l.point)}z.addBolt(new v(r.x+(Math.random()-.5)*40,n,r.z+(Math.random()-.5)*40),r,Ii,.25,0,.07,1.3),We(r,14,52,"bolt",!1),gt.zap(.5*Ci(r))}e.t>=e.dur&&kc.splice(t,1)}}var Gc=[];function jM(){let s=dt.pos.clone();Gc.push({c:s,t:0,dur:1.1,R:0,maxR:260,hit:!1}),z.addRing(new v(s.x,1,s.z),13625599,260,1.1),z.addRing(new v(s.x,1,s.z),7842559,200,.9),z.addRing(s.clone(),16777215,120,.7,!0),z.explosion(s.clone(),14,"bolt"),z.flash(.7,"#fff"),z.doShake(2.2),gt.boom(4,1),gt.zap(1)}function tv(s){for(let t=Gc.length-1;t>=0;t--){let e=Gc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),_t.shockBand(e.c,n-3,e.R+5,700,62);for(let i=0;i<80;i++){let r=Math.random()*6.28;z.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*140,e.c.z+Math.sin(r)*e.R,Math.cos(r)*30,6,Math.sin(r)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&z.addBolt(new v(e.c.x,e.c.y,e.c.z),new v(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Ii,.12,0,.12,.8),H&&H.alive&&!e.hit&&Math.abs(Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)-e.R)<H.R&&(e.hit=!0,H.damage(3500,H.pos),z.explosion(H.pos.clone().setY(H.pos.y-60),28,"bolt")),z.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&Gc.splice(t,1)}}var Vc=null;function ev(){Vc={t:0,dur:.38,dir:vn.clone().normalize(),bossHit:!1},Ji=.55,gt.zap(1),gt.whoosh(1),z.flash(.35,"#cfe8ff")}function nv(s){if(Ji=Math.max(0,Ji-s),!Vc)return;let t=Vc;t.t+=s;let e=dt.pos.clone();dt.pos.addScaledVector(t.dir,720*s),dt.pos.y=Math.max(3,dt.pos.y),dt.vel.copy(t.dir).multiplyScalar(60),z.addBolt(e,dt.pos.clone(),Ii,.35,0,.1,1.5),z.addBolt(e.clone().add(new v(0,2,0)),dt.pos.clone().add(new v((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Ii,.25,0,.2,1);let n=dt.pos.clone();n.y=Math.max(n.y-6,4),_t.blast(n,18,55),z.explosion(n,8,"bolt",{noRing:!0}),z.doShake(.9),H&&H.alive&&!t.bossHit&&H.contains(dt.pos,10)&&(t.bossHit=!0,H.damage(1800,dt.pos)),t.t>=t.dur&&(Vc=null)}var Wc=[];function iv(){let s=le.clone(),t=new K(new he(1,1,1,24,1,!0),new Bt({color:new ut(4,5,6),transparent:!0,opacity:.95,blending:te,depthWrite:!1,side:jt}));t.scale.set(1,700,1),t.position.set(s.x,s.y+350,s.z),t.visible=!1,Ct.add(t);let e=new K(new gn(48,54,48).rotateX(-Math.PI/2),new Bt({color:new ut(1.6,2.6,4.4),transparent:!0,blending:te,depthWrite:!1}));e.position.set(s.x,Math.max(s.y,0)+1,s.z),Ct.add(e),Wc.push({c:s,col:t,mark:e,t:0,done:!1,onBoss:on}),gt.charge(1.9,1),gt.rumble(3,1)}function sv(s){for(let t=Wc.length-1;t>=0;t--){let e=Wc[t];if(e.t+=s,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(Ct.remove(e.col),Wc.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=s;for(let i=0;i<3;i++){let r=Math.random()*6.28,o=Math.random()*120;z.addBolt(new v(e.c.x+Math.cos(r)*o,380,e.c.z+Math.sin(r)*o),new v(e.c.x+Math.cos(r)*o*.6,e.c.y+250,e.c.z+Math.sin(r)*o*.6),Ii,.12,0,.12,.8)}if(z.flashLight(new v(e.c.x,200,e.c.z),8961023,300*n,.1),z.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,Ct.remove(e.mark),We(e.c.clone(),72,125,"bolt",!0),z.addRing(new v(e.c.x,1,e.c.z),13625599,220,1.3),z.addRing(new v(e.c.x,1,e.c.z),16777215,140,.9),z.addRing(new v(e.c.x,60,e.c.z),10079487,160,1),z.flash(1,"#e8f4ff"),z.doShake(3.5),gt.boom(6,1),gt.zap(1),e.onBoss&&H&&H.alive&&H.damage(5e3,H.pos);for(let i=0;i<22;i++){let r=_t.randomTarget(e.c,170);r&&(z.addBolt(e.c.clone().setY(e.c.y+6),r,Ii,.4,i*.05,.12,1.4),rn(i*.05,()=>{We(r.clone(),12,45,"bolt",!1)}))}}}}}var Qo=[3.6,.5,1.1],Xp=!1,Vu=0,qp=!1,Wu=0;function zr(){let s=new v(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return H.pos.clone().addScaledVector(s,H.R*.95)}function gs(s,t){let e=new v(s,0,t),n=_t.raycast(new v(s,500,t),new v(0,-1,0),520,3);return n&&e.copy(n.point),e}function rv(s){if(!Xp||!ve||(Vu-=s,Vu>0))return;Vu=.3;let t=on&&H&&H.alive?H.pos.clone():le.clone();for(let e=0;e<3;e++){let n=Ee.handPos(e%2),i=t.clone().sub(n).normalize(),r=e*2.09+Math.random(),o=new v().crossVectors(i,new v(0,1,0)).normalize(),a=new v().crossVectors(o,i);Fr.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:i,side:o,up:a,ph:r,t:0,life:2.4,tgt:t})}gt.whoosh(.25)}var Xc=[];function ov(){let s=le.clone();s.y=Math.max(s.y,30)+25;let t=new K(new Qt(1,24,16),new Bt({color:new ut(3.6,.3,.9),transparent:!0,opacity:.7,blending:te,depthWrite:!1}));t.position.copy(s),Ct.add(t),Xc.push({c:s,m:t,t:0,dur:2.8}),gt.charge(2,.8),gt.rumble(3,.6)}function av(s){for(let t=Xc.length-1;t>=0;t--){let e=Xc[t];e.t+=s;let n=e.t/e.dur;lv(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),_t.pull(e.c,120,s,1.1,12);for(let i=0;i<4;i++){let r=Math.random()*6.28,o=40+Math.random()*70,a=(Math.random()-.5)*60;z.add.emit(e.c.x+Math.cos(r)*o,e.c.y+a,e.c.z+Math.sin(r)*o,-Math.cos(r)*60,-a*.5,-Math.sin(r)*60,.7,3,.3,Qo,[.5,0,.1],.9,.2,0)}z.doShake(.25+n*.5),z.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(Ct.remove(e.m),We(e.c.clone(),58,105,"crimson",!0),z.addRing(new v(e.c.x,2,e.c.z),16724064,190,1.1),z.addRing(e.c.clone(),16777215,120,.7,!0),z.flash(.8,"#ffb0c0"),z.doShake(3),gt.boom(5,1),H&&H.alive&&H.contains(e.c,70)&&H.damage(1500,e.c),Xc.splice(t,1))}}function lv(s,t){s.scale.setScalar(t)}var qc=[];function cv(){qc.push({t:0,tick:0,dur:4.5,c:le.clone(),onBoss:on}),gt.charge(1,.8)}var Ac=[];function hv(s){for(let t=qc.length-1;t>=0;t--){let e=qc[t];if(e.t+=s,e.tick-=s,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&H&&H.alive?zr():gs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),i=Math.random()*6.28,r=dt.pos.clone().add(new v(Math.cos(i)*6,8+Math.random()*5,Math.sin(i)*6));Ac.push({p:r,tgt:n,v:new v(Math.cos(i)*80,120,Math.sin(i)*80),t:0}),gt.zap(.3)}e.t>=e.dur+3&&qc.splice(t,1)}for(let t=Ac.length-1;t>=0;t--){let e=Ac[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,s*(2+e.t*4))),e.p.addScaledVector(e.v,s);for(let r=0;r<4;r++)z.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,Qo,[.5,0,.1],.9,1,0);(i<10||e.t>4)&&(We(e.tgt.clone(),18,65,"crimson",!1),H&&H.alive&&H.contains(e.tgt,12)&&H.damage(260,e.tgt),gt.zap(.4*Ci(e.tgt)),Ac.splice(t,1))}}function uv(){let s=le.clone();_t.fold(s,135),z.addRing(new v(s.x,2,s.z),16724064,135,.7),z.flash(.3,"#ffb0c0"),z.doShake(1.4),gt.boom(2,.8);for(let t=0;t<6;t++)z.addBolt(Ee.handPos(2),new v(s.x+(Math.random()-.5)*120,s.y+20+Math.random()*40,s.z+(Math.random()-.5)*120),Qo,.4,t*.05,.12,1.2);rn(.9,()=>{_t.slam(s,160,100),z.addRing(new v(s.x,2,s.z),16777215,190,1),z.explosion(new v(s.x,4,s.z),20,"crimson"),z.flash(.5,"#fff"),z.doShake(2.8),gt.boom(5,1),gt.rumble(2,1),H&&H.alive&&H.contains(s,100)&&H.damage(1500,s)})}function dv(){fi=5.5,fs.userData.man.material.map=Br("#ff3060"),fs.userData.man.material.needsUpdate=!0,z.addRing(dt.pos.clone(),16724064,40,.6),z.flash(.25,"#ffb0c0"),gt.charge(.8,.8)}var Yc=[];function fv(){let s=dt.pos.clone(),t=new K(new Qt(1,32,20),new Bt({color:new ut(3.2,.25,.7),transparent:!0,opacity:.45,blending:te,depthWrite:!1,side:jt}));t.position.copy(s),Ct.add(t),_t.blast(new v(s.x,4,s.z),90,110),Yc.push({c:s,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),z.addRing(new v(s.x,1,s.z),16724064,280,1.5),z.addRing(s.clone(),16777215,150,.8,!0),z.explosion(s.clone(),14,"crimson"),z.flash(.9,"#ff9ab0"),z.doShake(3),gt.boom(6,1),gt.charge(1.2,1)}function pv(s){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t];e.t+=s;let n=e.R,i=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-i)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-i),_t.shockBand(e.c,n-3,e.R+5,800,64),z.doShake(1.2*(1-i)+.1);for(let r=0;r<60;r++){let o=Math.random()*6.28;z.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*120,e.c.z+Math.sin(o)*e.R,Math.cos(o)*25,8,Math.sin(o)*25,.5,5,.3,Qo,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let r=Math.random()*6.28;z.addBolt(e.c.clone(),new v(e.c.x+Math.cos(r)*e.R,3,e.c.z+Math.sin(r)*e.R),Qo,.15,0,.12,1)}H&&H.alive&&!e.hit&&Math.abs(Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)-e.R)<H.R&&(e.hit=!0,H.damage(5e3,H.pos)),e.t>=e.dur&&(Ct.remove(e.m),Yc.splice(t,1))}}var Yp=[[3.4,1,3.8],[3.6,2.6,.6]];function mv(s){if(!qp||!ve||(Wu-=s,Wu>0))return;Wu=.38;let t=Ee.handPos(2).add(new v(0,1,0)),e=(on&&H&&H.alive?H.pos.clone():le.clone()).sub(t).normalize(),n=new v().crossVectors(e,new v(0,1,0)).normalize(),i=new v().crossVectors(n,e);for(let r=-3;r<=3;r++){let o=e.clone().addScaledVector(n,r*.07).addScaledVector(i,(Math.random()-.5)*.08).normalize();Fr.push({kind:"shard",p:t.clone(),v:o.multiplyScalar(620),t:0,life:1.6,c:r%2?0:1})}z.burst(t,10,60,"violet",1.2),gt.boom(.6,.5),z.doShake(.35)}var Zc=[];function gv(){let s=le.clone(),t=new K(new In(16,2),new Vt({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(s.x-160,Math.max(s.y,0)+520,s.z-90),Ct.add(t),Zc.push({m:t,c:s,v:s.clone().sub(t.position).normalize().multiplyScalar(340)}),gt.rumble(3,.8),gt.whoosh(1)}function xv(s){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t],n=e.m.position;n.addScaledVector(e.v,s),e.m.rotation.x+=s,e.m.rotation.y+=s*.6;for(let i=0;i<8;i++)z.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let i=0;i<2;i++)z.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(z.flashLight(n,16740400,400,.1),n.y<=5||_t.solidAt(n.x,n.y,n.z)!==null||H&&H.alive&&H.contains(n,4)){let i=n.clone();Ct.remove(e.m),Zc.splice(t,1),We(i,85,140,"fire",!0),z.addRing(new v(i.x,2,i.z),16752720,260,1.3),z.addRing(new v(i.x,2,i.z),16777215,150,.9),z.flash(1,"#ffe0b0"),z.doShake(4),gt.boom(6,1),gt.rumble(3,1)}}}var Jc=[];function _v(){let s=dt.pos.clone();s.y=2,Jc.push({c:s,t:0,dur:.8,R:0,maxR:190,hit:!1}),z.addRing(new v(s.x,1,s.z),12607743,190,.8),z.addRing(new v(s.x,1,s.z),16765024,130,.6),z.explosion(new v(s.x,3,s.z),16,"violet"),z.doShake(3),gt.boom(5,1),gt.rumble(2,1),_t.slam(s,120,60)}function yv(s){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t];e.t+=s;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),_t.shockBand(e.c,n-3,e.R+4,400,72);for(let i=0;i<40;i++){let r=Math.random()*6.28;z.dust(e.c.x+Math.cos(r)*e.R,2,e.c.z+Math.sin(r)*e.R,1,10)}H&&H.alive&&!e.hit&&Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)-e.R<H.R&&H.pos.y<260&&(e.hit=!0,H.damage(2500,H.pos)),z.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&Jc.splice(t,1)}}function Mv(){let s=0;for(let t=0;t<14;t++){let e=_t.randomTarget(dt.pos,140);e&&(s++,rn(t*.06,()=>{z.addBolt(e,dt.pos.clone().add(new v(0,4,0)),Yp[t%2],.4,0,.1,1.2),_t.blast(e,14,50),z.explosion(e,8,"violet"),gt.zap(.3)}))}Gn=Math.min(Ur,Gn+120+s*22),z.addRing(dt.pos.clone(),12607743,150,.9),z.flash(.35,"#e0b0ff"),gt.charge(.9,.9),H&&H.alive&&H.contains(dt.pos,160)&&H.damage(900,H.pos)}function vv(){let s=le.clone();for(let t=0;t<16;t++){let e=gs(s.x+(Math.random()-.5)*210,s.z+(Math.random()-.5)*210),n=new v(e.x+60,e.y+400,e.z+40);rn(t*.12,()=>{z.addBolt(n,e,Yp[t%2],.25,0,.03,2),gt.whoosh(.3)}),rn(t*.12+.25,()=>{We(e.clone(),24,78,"violet",!1),H&&H.alive&&H.contains(e,10)&&H.damage(350,e)})}}function Ev(){gt.charge(1.4,1),gt.rumble(2,1),z.flash(.4,"#ffe9a0"),z.addRing(dt.pos.clone(),16765514,60,1.2),rn(1.2,()=>{let s=dt.pos.clone(),t=_t.snap(s,420,.5);z.flash(1,"#fff"),z.doShake(3),gt.boom(6,1),z.addRing(new v(s.x,2,s.z),16765514,420,1.6),z.addRing(s.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,i]=t[e],r=i*3;z.dust(n.p[r],n.p[r+1],n.p[r+2],1,8),z.add.emit(n.p[r],n.p[r+1],n.p[r+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}rn(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);z.flash(.4,"#ffe9a0")}),H&&H.alive&&H.damage(H.hp*.3+1500,H.pos)})}var Yi=[],Zp=0,Xu=new Vt({color:15249482,roughness:.7}),qu=new Vt({color:3832789,roughness:.8}),Sv=new Vt({color:15782576,roughness:.7});function bv(){let s=new ce,t=(n,i,r,o,a,l=s)=>{let h=new K(n,i);return h.position.set(r,o,a),l.add(h),h};t(new zt(2,2.6,1.1),Xu,0,4.1,0),t(new Qt(.8,12,10),Sv,0,6,0),t(new zt(1.7,.3,.2),qu,0,4.6,.58);let e=(n,i,r,o,a)=>{let l=new ce;return l.position.set(n,i,0),s.add(l),t(new zt(r,o,r),a,0,-o/2,0,l),l};return t(new Qt(.35,8,8),new Bt({color:new ut(1,3,1.5)}),0,8.2,0),s.scale.setScalar(1.8),s.userData={armL:e(-1.35,5.2,.6,2.4,Xu),armR:e(1.35,5.2,.6,2.4,Xu),legL:e(-.5,2.8,.75,2.8,qu),legR:e(.5,2.8,.75,2.8,qu)},s}function Tv(s,t){for(let e of _t.sets){let n=e.p;for(let i=0;i<e.n;i++){if(e.state[i]!==0)continue;let r=i*3;if(Math.abs(n[r]-s)<9&&Math.abs(n[r+2]-t)<9&&n[r+1]>-5)return!0}}return!1}function ch(s=6){for(let t=0;t<s&&Yi.length<40;t++){let e=null;for(let i=0;i<30&&!e;i++){let r=Math.random()*6.28,o=35+Math.random()*70,a=dt.pos.x+Math.cos(r)*o,l=dt.pos.z+Math.sin(r)*o;(_t.onLand(a,l)||Math.hypot(dt.pos.x,dt.pos.z)>1400)&&_t.solidAt(a,3,l)===null&&_t.solidAt(a,9,l)===null&&!Tv(a,l)&&(e=new v(a,0,l))}if(!e)continue;let n=bv();n.position.copy(e),Ct.add(n),Yi.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new v,spin:new v,rest:0}),z.burst(e.clone().setY(4),14,30,"cyan",1.2),z.addRing(e.clone().setY(.5),6741503,10,.5)}gt.select(),rh()}function rh(){let s=ie("dum");s&&(s.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${Yi.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${Zp}`)}function wv(s,t,e=40){if(s.dead)return;s.dead=!0,Zp++;let n=s.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),s.v.set(n.x*e,25+e*.4,n.z*e),s.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),s.pos.y=Math.max(s.pos.y,1),z.burst(s.pos.clone().setY(s.pos.y+6),16,50,"fire",1.4),gt.small(.5),rh()}function Lr(s,t){for(let e of Yi)!e.dead&&s(e)&&wv(e,zs,t)}var zs=new v;{let s=_t.blast.bind(_t),t=_t.shockBand.bind(_t),e=_t.pull.bind(_t),n=_t.fold.bind(_t),i=_t.slam.bind(_t),r=_t.snap.bind(_t);_t.blast=(o,a,l)=>(zs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.y+3-o.y,h.pos.z-o.z)<a*1.1+4,l),Xi.blast(o,a),s(o,a,l)),_t.shockBand=(o,a,l,h,c)=>(zs=o,Lr(u=>{let d=Math.hypot(u.pos.x-o.x,u.pos.z-o.z);return d>=a-4&&d<=l+4},c*.6),Xi.band(o,a,l,h),t(o,a,l,h,c)),_t.pull=(o,a,l,h,c,u)=>(zs=o,Lr(d=>Math.hypot(d.pos.x-o.x,d.pos.z-o.z)<a*.8,20),Xi.disc(o,a*.8,Math.min(1,l*1.2)),e(o,a,l,h,c,u)),_t.fold=(o,a)=>(zs=o,Lr(l=>Math.hypot(l.pos.x-o.x,l.pos.z-o.z)<a,30),Xi.disc(o,a,.5),n(o,a)),_t.slam=(o,a,l)=>(zs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.z-o.z)<a,30),Xi.disc(o,a,.5),i(o,a,l)),_t.snap=(o,a,l)=>(zs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.z-o.z)<a&&Math.random()<l,6),Xi.disc(o,a,l),r(o,a,l))}function Rv(s){for(let t=Yi.length-1;t>=0;t--){let e=Yi[t],n=e.m.userData;if(e.t+=s,e.dead)e.v.y-=90*s,e.pos.addScaledVector(e.v,s),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*s,e.m.rotation.z+=e.spin.z*s,e.m.position.copy(e.pos),e.rest+=s,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(Ct.remove(e.m),Yi.splice(t,1),rh());else{e.turn-=s,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let i=9,r=e.pos.x+Math.sin(e.yaw)*i*s,o=e.pos.z+Math.cos(e.yaw)*i*s;(_t.onLand(r,o)||Math.hypot(r,o)>1400)&&_t.solidAt(r,3,o)===null&&_t.solidAt(r,9,o)===null?(e.pos.x=r,e.pos.z=o):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-dt.pos.x,e.pos.z-dt.pos.z)>900&&(Ct.remove(e.m),Yi.splice(t,1),rh())}}}var hh=[1.5,3.4,4.6],Av=[4,3,1],Jp=!1,Yu=0,Fp=0;function Cv(s){if(!Jp||!ve||(Yu-=s,Yu>0))return;Yu=.04,Fp^=1;let t=on&&H&&H.alive?zr():le.clone().add(new v((Math.random()-.5)*14,0,(Math.random()-.5)*14));z.addBolt(Ee.handPos(Fp),t,Av,.05,0,.004,.7),_t.blast(t,6.5,34),z.burst(t,3,40,"gold",.6),z.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),z.doShake(.08),H&&H.alive&&H.contains(t,14)&&H.damage(30,t),Math.random()<.35&&gt.small(.25)}var $c=[];function Iv(){let s=le.clone(),t=on;for(let e=0;e<14;e++)rn(e*.07,()=>{let n=t&&H&&H.alive?zr():gs(s.x+(Math.random()-.5)*150,s.z+(Math.random()-.5)*150),i=e%2?1:-1,r=Ee.handPos(e%2).add(new v(0,3,0));$c.push({p:r,tgt:n,v:new v(i*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),gt.whoosh(.3)})}function Pv(s){for(let t=$c.length-1;t>=0;t--){let e=$c[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,s*(1.5+e.t*5))),e.p.addScaledVector(e.v,s),z.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let r=.5;z.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[r,r,r],[r*.6,r*.6,r*.6],.5,.5,0),(i<9||e.t>4||_t.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&(We(e.p.clone(),17,64,"fire",!1),H&&H.alive&&H.contains(e.p,8)&&H.damage(230,e.p),gt.small(.5*Ci(e.p)),$c.splice(t,1))}}var Kc=[];function Lv(){let s=Math.random()*3.14,t=new v(Math.cos(s),0,Math.sin(s)),e=le.clone(),n=new K(new he(1,1,1,16,1,!0),new Bt({color:new ut(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:te,depthWrite:!1,side:jt}));n.scale.set(5,900,5),n.visible=!1,Ct.add(n);let i=new K(new Ae(1,1).rotateX(-Math.PI/2),new Bt({color:new ut(.4,1.2,1.8),transparent:!0,opacity:.6,blending:te,depthWrite:!1}));i.scale.set(280,1,10),i.position.set(e.x,Math.max(e.y,0)+1.5,e.z),i.rotation.y=-s,Ct.add(i),Kc.push({c:e,dir:t,col:n,warn:i,t:0,ph:0,hit:0}),gt.charge(1,.9)}function Dv(s){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];if(e.t+=s,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,Ct.remove(e.warn),z.flash(.3,"#cfeaff"),gt.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),i=gs(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(i.x,i.y+450,i.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,_t.blast(i,19,72),We(i.clone(),12,40,"cyan",!1),z.addBolt(new v(i.x,i.y+25,i.z),i,hh,.1,0,.3,1),z.doShake(.6),z.flashLight(i,6741503,300,.1);for(let r=0;r<6;r++)z.add.emit(i.x+(Math.random()-.5)*14,i.y+1,i.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);H&&H.alive&&H.contains(i,20)&&(e.hit-=s,e.hit<=0&&(e.hit=.1,H.damage(320,i))),e.t>3.4&&(Ct.remove(e.col),Kc.splice(t,1))}}var Qc=[];function Nv(){let s=[];for(let t=0;t<5;t++){let e=new ce,n=new K(new Qt(1.1,10,8),new Vt({color:14673906,metalness:1,roughness:.2})),i=new K(new Qt(.5,8,8),new Bt({color:new ut(1.5,3.4,4.6)}));i.position.z=.9,e.add(n,i);let r=new K(new be(1.7,.12,6,20),new Bt({color:new ut(1.5,3.4,4.6)}));r.rotation.x=Math.PI/2,e.add(r),Ct.add(e),s.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}Qc.push({group:s,t:0,dur:9,c:le.clone(),onB:on}),z.addRing(dt.pos.clone(),6741503,40,.6),gt.charge(.8,.8)}function Uv(s){for(let t=Qc.length-1;t>=0;t--){let e=Qc[t];e.t+=s;let n=e.t>e.dur-.6;for(let i of e.group)if(i.a+=s*1.8,i.g.position.set(dt.pos.x+Math.cos(i.a)*16,dt.pos.y+9+Math.sin(i.a*2)*3,dt.pos.z+Math.sin(i.a)*16),i.g.rotation.y+=s*4,i.tick-=s,i.tick<=0&&!n){i.tick=.3+Math.random()*.2;let r=e.onB&&H&&H.alive?zr():gs(le.x+(Math.random()-.5)*160,le.z+(Math.random()-.5)*160);z.addBolt(i.g.position.clone(),r,hh,.12,0,.03,1.2),_t.blast(r,10,42),z.explosion(r,6,"cyan",{noRing:!0}),H&&H.alive&&H.contains(r,12)&&H.damage(90,r),gt.zap(.2*Ci(r))}if(e.t>=e.dur){for(let i of e.group)Ct.remove(i.g),z.burst(i.g.position,10,30,"cyan",1);Qc.splice(t,1)}}}function Fv(){let s=new v(vn.x,0,vn.z).normalize(),t=le.clone();for(let e=0;e<14;e++){let n=gs(t.x+s.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+s.z*(e-6.5)*20+(Math.random()-.5)*8),i=new v(n.x-s.x*40,n.y+330,n.z-s.z*40);rn(e*.11,()=>{z.addBolt(i,n,[4,2.2,.6],.3,0,.01,1.6),gt.whoosh(.25)}),rn(e*.11+.3,()=>{We(n.clone(),28,88,"fire",e===13),H&&H.alive&&H.contains(n,14)&&H.damage(420,n)})}z.addBolt(new v(t.x-s.x*500,t.y+360,t.z-s.z*500),new v(t.x+s.x*500,t.y+360,t.z+s.z*500),hh,1.6,0,0,.8)}var jc=[];function Bv(){let s=(n,i)=>new K(new he(n,n,1,16,1,!0),new Bt({color:new ut(1.6,3.4,4.6),transparent:!0,opacity:i,blending:te,depthWrite:!1,side:jt})),t=s(2.6,.95),e=s(6,.35);t.visible=e.visible=!1,Ct.add(t,e),jc.push({a:t,b:e,t:0,tick:0,onB:on}),gt.charge(1.3,1),z.flash(.2,"#aef")}function zv(s){for(let t=jc.length-1;t>=0;t--){let e=jc[t];e.t+=s;let n=Ee.handPos(2).add(new v(0,1.2,0)),i=Math.min(1,e.t/1.3);if(e.t<1.3){z.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+i*3,.5,hh,[.2,.5,1],.9,0,0),z.flashLight(n,6741503,80*i,.1),z.doShake(.2*i);continue}let r=e.onB&&H&&H.alive?H.pos.clone():le.clone(),o=r.clone().sub(n),a=o.length();o.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(o,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new v(0,1,0),o);e.tick-=s,e.tick<=0&&(e.tick=.05,_t.blast(r,22,80),z.explosion(r,11,"cyan",{noRing:!0}),z.flashLight(r,8969727,400,.1),Math.random()<.4&&z.addRing(new v(r.x,r.y+1,r.z),8969727,40,.4),H&&H.alive&&H.contains(r,20)&&H.damage(150,r)),z.doShake(.9),Math.random()<.15&&gt.zap(.5),e.t>3.4&&(Ct.remove(e.a,e.b),jc.splice(t,1))}}var $p=!1,Zu=0,Dr=0;function ks(s,t=3,e=14){for(let n=0;n<t;n++)z.smoke.emit(s.x+(Math.random()-.5)*6,s.y+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Cc=[];function Ov(s){for(let e=Cc.length-1;e>=0;e--){let n=Cc[e];n.t+=s;let i=n.R;n.R=44*Math.min(1,n.t/.55),_t.shockBand(n.c,i-2,n.R+3,140,38);for(let r=0;r<6;r++){let o=Math.random()*6.28;ks(new v(n.c.x+Math.cos(o)*n.R,3,n.c.z+Math.sin(o)*n.R),1,12)}n.t>=.55&&Cc.splice(e,1)}if(!$p||!ve||(Zu-=s,Zu>0))return;Zu=.2;let t=le.clone();t.y=Math.max(t.y,1)+1,Cc.push({c:t,t:0,R:0}),z.addRing(t.clone(),13154559,44,.55),z.addRing(t.clone(),4202656,30,.45),z.doShake(.45),gt.small(.35),H&&H.alive&&H.contains(t,40)&&H.damage(70,t)}var Fr=[];function Hv(s){for(let t=Fr.length-1;t>=0;t--){let e=Fr[t];e.t+=s;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*s);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,s);let i=e.p;if(e.kind==="orb")z.add.emit(i.x,i.y,i.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),z.add.emit(i.x,i.y,i.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)z.add.emit(i.x,i.y,i.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else z.add.emit(i.x,i.y,i.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let r=i.y<=1,o=!r&&_t.solidAt(i.x,i.y,i.z)!==null,a=H&&H.alive&&H.contains(i,2);(r||o||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(_t.blast(i,10,44),z.explosion(i,6,"gold",{noRing:!0}),z.flashLight(i,16760912,90,.1),a&&H.damage(55,i)):e.kind==="wisp"?(_t.blast(i,11,46),z.explosion(i,6,"crimson",{noRing:!0}),z.flashLight(i,16719952,90,.1),a&&H.damage(60,i)):(_t.blast(i,9,52),z.explosion(i,5,"violet",{noRing:!0}),a&&H.damage(42,i)),Math.random()<.4&&gt.small(.3*Ci(i))),Fr.splice(t,1))}}function kv(){let s=new v(vn.x,0,vn.z).normalize(),t=new v(dt.pos.x,0,dt.pos.z).addScaledVector(s,30),e=380,n=Math.atan2(s.x,s.z),i=(c,u)=>{let d=new K(new Ae(e,c),new Bt({color:new ut(u,u*.9,u*1.4),transparent:!0,opacity:1,blending:te,depthWrite:!1,side:jt}));return d.position.copy(t).addScaledVector(s,e/2).setY(Math.max(dt.pos.y,60)),d.rotation.y=n+Math.PI/2,Ct.add(d),d},r=i(2.2,3.2),o=i(14,.7);gt.whoosh(1),z.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let c=(performance.now()-a)/900;if(c>=1){Ct.remove(r,o);return}r.material.opacity=1-c,o.material.opacity=1-c,o.scale.y=1+c*3,requestAnimationFrame(l)};l();let h=[];for(let c=0;c<=28;c++){let u=t.clone().addScaledVector(s,c*e/28);rn(.35+c*.015,()=>{let d=u.clone().setY(55);_t.blast(d,44,95),ks(new v(u.x,20,u.z),4,20),z.explosion(new v(u.x,10,u.z),9,"violet",{noRing:!0}),z.doShake(.6),H&&H.alive&&H.contains(d,20)&&!h.length&&(h.push(1),H.damage(3200,d))})}rn(.35,()=>{gt.boom(4,1),z.doShake(2)})}var th=[];function Gv(){th.push({c:dt.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),z.addRing(new v(dt.pos.x,1,dt.pos.z),9072895,320,4.5),gt.rumble(4.5,.9),z.flash(.3,"#b8a8ff")}function Vv(s){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=s,e.tick-=s;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,_t.snap(e.c,n,.045);for(let i=0;i<6;i++){let r=Math.random()*6.28,o=Math.random()*n;ks(new v(e.c.x+Math.cos(r)*o,8+Math.random()*40,e.c.z+Math.sin(r)*o),1,22)}z.doShake(.4)}H&&H.alive&&!e.hit&&Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)<n+H.R*.5&&(e.hit=!0,H.damage(1500,H.pos)),e.t>=e.dur&&th.splice(t,1)}}function Kp(s){Ee.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=s,t.material.opacity=s?.35:1,t.material.needsUpdate=!0)})}function Wv(){Dr=4.5,Ji=4.5,Kp(!0),z.flash(.3,"#201030"),z.burst(dt.pos,30,60,"violet",2),ks(dt.pos,12,28),gt.whoosh(1),gt.charge(.6,.7)}function Xv(s){Dr<=0||(Dr-=s,Ji=Math.max(Ji,Dr>0?.2:0),Math.random()<.8&&ks(dt.pos,1,14),Math.random()<.3&&z.add.emit(dt.pos.x,dt.pos.y,dt.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Dr<=0&&(Kp(!1),z.burst(dt.pos,20,50,"violet",1.6)))}var eh=[];function qv(){let s=le.clone(),t=new v(s.x,Math.max(s.y,0)+170,s.z),e=new ce;e.add(new K(new Qt(20,24,18),new Bt({color:0})));let n=new K(new be(24,1.6,8,48),new Bt({color:new ut(3.4,3,4.6)}));e.add(n);let i=new K(new be(31,.8,8,48),new Bt({color:new ut(1.6,1.2,3)}));i.rotation.x=1.2,e.add(i),e.position.copy(t),e.scale.setScalar(.1),Ct.add(e),eh.push({g:e,ring:n,ring2:i,pos:t,c:s,t:0,dur:6,tick:0,onB:on}),gt.charge(1.5,1),gt.rumble(5,.8)}function Yv(s){for(let t=eh.length-1;t>=0;t--){let e=eh[t];if(e.t+=s,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=s*2,e.ring2.rotation.z-=s*3,e.ring.rotation.x=Math.sin(e.t)*.3,z.flashLight(e.pos,11176191,200,.1),ks(e.pos,1,24),z.doShake(.3),e.tick-=s,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&H&&H.alive?zr():gs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);z.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),z.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),We(n.clone(),16,62,"violet",!1),ks(n,3,18),H&&H.alive&&H.contains(n,12)&&H.damage(380,n),gt.zap(.3*Ci(n))}e.t>=e.dur&&(Ct.remove(e.g),eh.splice(t,1))}}var nh=[];function Zv(){let s=dt.pos.clone(),t=new K(new Qt(1,36,24),new Bt({color:0,transparent:!0,opacity:.88,side:jt}));t.position.copy(s),Ct.add(t);let e=new K(new Qt(1,36,24),new Bt({color:new ut(1.2,1,2.4),transparent:!0,opacity:.35,blending:te,depthWrite:!1,side:Ge}));e.position.copy(s),Ct.add(e),nh.push({c:s,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),gt.charge(1.5,1),gt.rumble(4,1),z.flash(.5,"#150020"),z.doShake(2)}function Jv(s){for(let t=nh.length-1;t>=0;t--){let e=nh[t];e.t+=s;let n=Math.min(1,e.t/e.dur),i=e.maxR*(1-(1-n)**2),r=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,i*.97)),e.rim.scale.setScalar(Math.max(1,i*1.02)),e.m.material.opacity=.88*r,e.rim.material.opacity=.35*r,e.tick-=s,e.tick<=0&&e.t<=e.dur){e.tick=.07;let o=_t.snap(e.c,i,1);rn(.4,()=>{for(let[a,l]of o)a.state[l]===1&&a.kill(l)}),z.addRing(new v(e.c.x,1,e.c.z),11575551,i,.3)}z.doShake(1.2*(1-n)+.2),H&&H.alive&&!e.hit&&Math.hypot(H.pos.x-e.c.x,H.pos.z-e.c.z)<i+H.R*.5&&(e.hit=!0,H.damage(7e3,H.pos)),e.t>=e.dur+.8&&(Ct.remove(e.m,e.rim),nh.splice(t,1))}}function oh(s){ve&&(Nr[s]>0||(Nr[s]=jn[s].cd,Ee.setCasting(!0,jn[s].col),Jo=.7,rd[Hn][s]?.()))}var Jo=0,rd=[[null,RM,IM,LM,DM,UM],[null,zM,HM,GM,WM,qM],[null,JM,KM,jM,ev,iv],[null,ov,cv,uv,dv,fv],[null,gv,_v,Mv,vv,Ev],[null,Iv,Lv,Nv,Fv,Bv],[null,kv,Gv,Wv,qv,Zv]],ih=[],$v=Pp({fx:z,city:_t,sfx:gt,P:dt,look:vn,scene:Ct,explode:(...s)=>We(...s),later:rn,vol:Ci,gaim:()=>le,gboss:()=>H,aimBoss:()=>on,bossPoint:zr,groundPoint:gs,hand:s=>Ee.handPos(s),setInv:s=>{Ji=Math.max(Ji,s)},ups:ih,setSlow:s=>{Os=s?.25:1,ie("slowmo").style.opacity=s?1:0},timeScale:()=>Os,heal:s=>{Gn=Math.min(Ur,Gn+s)},getHero:()=>Ee,held:()=>ms||Ve["Digit"+(kn+1)]||kn===9&&Ve.Digit0,setDist:s=>{dt.dist=s}}),Kv=[{col:[2.6,.8,3.6]},{col:[3.4,2.4,.7]},{col:[1.6,2.6,4.4]},{col:[3.6,.5,1]},{col:[3.4,1,3.6]},{col:[1.5,3.4,4.6]},{col:[2.4,2.2,3.6]}],Me=(s,t)=>{let e=Zi[s].powers.findIndex(n=>n.name===t);return{p:Zi[s].powers[e],c:rd[s][e]}},ae=(s,t,e,n,i,r)=>({p:{name:e,th:n,icon:i,cd:r,col:Kv[s].col},c:$v[t]}),Qv=[[Me(0,"Void Lance"),ae(0,"legion","Doom Legion","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E2B\u0E38\u0E48\u0E19\u0E40\u0E01\u0E23\u0E32\u0E30 5 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u265C",14),ae(0,"gauntlet","Iron Gauntlet","\u0E01\u0E33\u0E1B\u0E31\u0E49\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E25\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u270A",12),ae(0,"timeplat","Time Dilation","\u0E25\u0E32\u0E19\u0E0A\u0E30\u0E25\u0E2D\u0E40\u0E27\u0E25\u0E32\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u29D7",16),ae(0,"prison","Light Prison","\u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07 8 \u0E15\u0E49\u0E19\u0E25\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u25A5",10),ae(0,"mines","Proximity Mines","\u0E1D\u0E31\u0E07\u0E17\u0E38\u0E48\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 8 \u0E25\u0E39\u0E01 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2731",9),ae(0,"cannon","Plasma Sphere","\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E0A\u0E49\u0E32\u0E46 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E0A\u0E19","\u25C9",13),ae(0,"hellfire","Hellfire Rings","\u0E40\u0E2A\u0E32\u0E44\u0E1F\u0E19\u0E23\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19 3 \u0E0A\u0E31\u0E49\u0E19","\u2668",12),Me(0,"Meteor Storm"),Me(0,"Cataclysm Rune")],[Me(1,"Sigil Barrage"),Me(1,"Gate Strike"),Me(1,"Mirror Fold"),Me(1,"Hourglass Rewind"),Me(1,"Aegis Mandala"),ae(1,"bands","Crimson Bands","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E19\u0E32\u0E01\u0E32\u0E23 5 \u0E0A\u0E31\u0E49\u0E19\u0E23\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u25CC",11),ae(1,"astral","Astral Projection","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E48\u0E32\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u262F",9),ae(1,"cloak","Cloak Crescents","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E2A\u0E35\u0E49\u0E22\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E42\u0E04\u0E08\u0E23\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u263D",13),ae(1,"gale","Gale Chant","\u0E21\u0E19\u0E15\u0E23\u0E4C\u0E1E\u0E32\u0E22\u0E38\u0E1E\u0E31\u0E14\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u224B",8),ae(1,"clones","Multiplicity","\u0E23\u0E48\u0E32\u0E07\u0E41\u0E22\u0E01\u0E17\u0E2D\u0E07 4 \u0E23\u0E48\u0E32\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E23\u0E48\u0E32\u0E22\u0E40\u0E27\u0E17","\u264A",16)],[Me(2,"Bolt Volley"),Me(2,"Hammer Throw"),Me(2,"Tempest"),Me(2,"Thunderclap"),ae(2,"bifrost","Rainbow Bridge","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E23\u0E38\u0E49\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F308}",12),ae(2,"web","Lightning Web","\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E41\u0E15\u0E01\u0E41\u0E02\u0E19\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E43\u0E22\u0E41\u0E21\u0E07\u0E21\u0E38\u0E21","\u{1F578}",8),ae(2,"twister","Thunder Twister","\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E2D\u0E23\u0E4C\u0E19\u0E32\u0E42\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F32A}",11),ae(2,"flight","Storm Flight","\u0E1A\u0E34\u0E19\u0E14\u0E49\u0E27\u0E22\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E2D\u0E21\u0E15\u0E30 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F54A}",14),ae(2,"field","Static Field","\u0E2A\u0E19\u0E32\u0E21\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E2A\u0E16\u0E34\u0E15\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E2A\u0E38\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u269B",13),ae(2,"curtain","Lightning Curtain","\u0E21\u0E48\u0E32\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25A4",12)],[Me(3,"Hex Wisps"),Me(3,"Scarlet Orbs"),Me(3,"Telekinetic Slam"),ae(3,"flip","Gravity Flip","\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E15\u0E36\u0E01\u0E25\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u21E7",12),ae(3,"roulette","Probability Roulette","\u0E17\u0E2D\u0E22\u0E25\u0E39\u0E01\u0E40\u0E15\u0E4B\u0E32\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 \u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E38\u0E48\u0E21 6 \u0E41\u0E1A\u0E1A","\u{1F3B2}",10),ae(3,"mist","Crimson Mist","\u0E2B\u0E21\u0E2D\u0E01\u0E41\u0E14\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E31\u0E14\u0E01\u0E23\u0E48\u0E2D\u0E19\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2601",11),ae(3,"shatter","Mirror Shards","\u0E40\u0E28\u0E29\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E14\u0E07 26 \u0E0A\u0E34\u0E49\u0E19\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E17\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C7",9),ae(3,"phoenix","Phoenix Dive","\u0E19\u0E01\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E41\u0E25\u0E49\u0E27\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07","\u{1F525}",15),ae(3,"sentinels","Hex Sentinels","\u0E14\u0E27\u0E07\u0E15\u0E32\u0E40\u0E27\u0E17 4 \u0E14\u0E27\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1F441}",14),ae(3,"scatter","Reality Scatter","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E23\u0E31\u0E28\u0E21\u0E35\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E1A\u0E1A\u0E2A\u0E38\u0E48\u0E21","\u2734",20)],[Me(4,"Crystal Shards"),Me(4,"The Snap"),Me(4,"Stone Barrage"),ae(4,"fissure","Titan Fissure","\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E27\u0E34\u0E48\u0E07\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u2307",8),ae(4,"harvest","Soul Harvest","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E15\u0E36\u0E01\u0E44\u0E2B\u0E25\u0E40\u0E02\u0E49\u0E32\u0E15\u0E31\u0E27 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E07","\u2625",12),ae(4,"swarm","Void Swarm","\u0E1D\u0E39\u0E07\u0E22\u0E32\u0E19\u0E23\u0E1A 34 \u0E25\u0E33\u0E42\u0E08\u0E21\u0E15\u0E35\u0E40\u0E1B\u0E49\u0E32","\u26F4",13),ae(4,"gems","Six Stones","\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35 6 \u0E2A\u0E35\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u25C8",17),ae(4,"spears","Titan Spears","\u0E2B\u0E2D\u0E01\u0E44\u0E17\u0E17\u0E31\u0E19\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2B\u0E25\u0E31\u0E07","\u21D3",10),ae(4,"lava","Molten Field","\u0E2A\u0E19\u0E32\u0E21\u0E25\u0E32\u0E27\u0E32\u0E2B\u0E25\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2668",14),ae(4,"stasis","Time Stasis","\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u23F8",16)],[Me(5,"Gatling Rounds"),Me(5,"Micro-Missiles"),Me(5,"Orbital Lance"),Me(5,"Drone Squad"),Me(5,"Carpet Bombs"),Me(5,"Proton Cannon"),ae(5,"hulk","Heavy Armor","\u0E0A\u0E38\u0E14\u0E40\u0E01\u0E23\u0E32\u0E30\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E40\u0E2B\u0E22\u0E35\u0E22\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E38\u0E01\u0E01\u0E49\u0E32\u0E27","\u26E8",20),ae(5,"plunge","Rocket Plunge","\u0E1E\u0E38\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E14\u0E34\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32","\u21E9",11),ae(5,"flame","Flame Jet","\u0E44\u0E1F\u0E1E\u0E48\u0E19\u0E08\u0E32\u0E01\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F525}",9),ae(5,"nuke","Tactical Nuke","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E19\u0E34\u0E27\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E22\u0E38\u0E17\u0E18\u0E27\u0E34\u0E18\u0E35 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E06\u0E40\u0E2B\u0E47\u0E14","\u2622",24)],[Me(6,"Void Ripples"),Me(6,"Reality Cut"),Me(6,"Entropy"),Me(6,"Phase Shift"),Me(6,"Black Sun"),Me(6,"Oblivion"),ae(6,"tentacles","Shadow Tendrils","\u0E2B\u0E19\u0E27\u0E14\u0E40\u0E07\u0E32 7 \u0E40\u0E2A\u0E49\u0E19\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1F\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2941",12),ae(6,"rebirth","Dark Rebirth","\u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21 \u0E2D\u0E21\u0E15\u0E30 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E25\u0E31\u0E01","\u267B",22),ae(6,"hounds","Shadow Hounds","\u0E2A\u0E38\u0E19\u0E31\u0E02\u0E40\u0E07\u0E32 5 \u0E15\u0E31\u0E27\u0E27\u0E34\u0E48\u0E07\u0E01\u0E31\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F43A}",10),ae(6,"collapse","Sky Collapse","\u0E08\u0E32\u0E19\u0E14\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E21\u0E32\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2B1B",20)]];Qv.forEach((s,t)=>{Zi[t].powers=s.map(e=>e.p),rd[t]=[null,...s.slice(1).map(e=>e.c)]});jn=Zi[Hn].powers;nd();qi(0);addEventListener("keydown",s=>{Ve[s.code]=!0,s.code>="Digit1"&&s.code<="Digit9"&&qi(+s.code.slice(5)-1),s.code==="Digit0"&&qi(9),s.code==="KeyF"&&(Os=Os<1?1:.25,ie("slowmo").style.opacity=Os<1?1:0),s.code==="KeyR"&&location.reload(),s.code==="KeyN"&&lh((id+1)%3),s.code==="KeyB"&&sd(),s.code==="KeyG"&&ve&&ch(6),s.code==="KeyH"&&ve&&ah((Hn+1)%Zi.length),s.code==="KeyQ"&&qi((kn+jn.length-1)%jn.length),s.code==="KeyE"&&qi((kn+1)%jn.length),["Space","ControlLeft"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{Ve[s.code]=!1});addEventListener("wheel",s=>{dt.dist=xn.clamp(dt.dist+s.deltaY*.02,8,60)});hn.domElement.addEventListener("mousedown",s=>{ve&&(Hs||hn.domElement.requestPointerLock?.(),s.button===0&&(ms=!0,kn!==0&&oh(kn)),s.button===2&&oh((kn+1)%6===0?0:kn))});addEventListener("mouseup",s=>{s.button===0&&(ms=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("mousemove",s=>{!ve||!Hs||(dt.yaw-=s.movementX*.0022,dt.pitch=xn.clamp(dt.pitch-s.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Hs=document.pointerLockElement===hn.domElement,ve&&(ie("pause").style.display=Hs?"none":"flex")});function Qp(){if(Lp(),ah(Bp),ve=!0,Ko){Hs=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}ie("intro").style.display="none",ie("hud").style.display="block",Ko||hn.domElement.requestPointerLock?.()}ie("startBtn").onclick=Qp;ie("resume").onclick=()=>hn.domElement.requestPointerLock?.();var cn={x:0,y:0,id:null,cx:0,cy:0},di={id:null,x:0,y:0};{let s=ie("joy"),t=ie("knob"),e={passive:!1},n=l=>{let h=l.clientX-cn.cx,c=l.clientY-cn.cy,u=52,d=Math.hypot(h,c);d>u&&(h*=u/d,c*=u/d),cn.x=h/u,cn.y=c/u,t.style.transform=`translate(${h}px,${c}px)`,Ve.ShiftLeft=Ve.ShiftLeft&&!1,d>u*1.25&&(Ve.ShiftLeft=!0)};s.addEventListener("touchstart",l=>{l.preventDefault();let h=l.changedTouches[0];cn.id=h.identifier;let c=s.getBoundingClientRect();cn.cx=c.left+c.width/2,cn.cy=c.top+c.height/2,n(h)},e),hn.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!ve)return;let h=l.changedTouches[0];di.id===null&&(di.id=h.identifier,di.x=h.clientX,di.y=h.clientY)},e),addEventListener("touchmove",l=>{for(let h of l.changedTouches)h.identifier===cn.id?(l.preventDefault(),n(h)):h.identifier===di.id&&(l.preventDefault(),dt.yaw-=(h.clientX-di.x)*.0055,dt.pitch=xn.clamp(dt.pitch-(h.clientY-di.y)*.0055,-1.3,1.3),di.x=h.clientX,di.y=h.clientY)},e);let r=l=>{for(let h of l.changedTouches)h.identifier===cn.id&&(cn.id=null,cn.x=cn.y=0,t.style.transform="",Ve.ShiftLeft=!1),h.identifier===di.id&&(di.id=null)};addEventListener("touchend",r),addEventListener("touchcancel",r);let o=(l,h,c)=>{let u=ie(l);u.addEventListener("touchstart",f=>{f.preventDefault(),u.classList.add("down"),h()},e);let d=f=>{f.preventDefault(),u.classList.remove("down"),c()};u.addEventListener("touchend",d,e),u.addEventListener("touchcancel",d,e)};o("bFire",()=>{ms=!0,kn!==0&&oh(kn)},()=>{ms=!1}),o("bUp",()=>{Ve.Space=!0},()=>{Ve.Space=!1}),o("bDown",()=>{Ve.KeyC=!0},()=>{Ve.KeyC=!1}),o("bHero",()=>{ve&&ah((Hn+1)%Zi.length)},()=>{}),o("bBoss",()=>sd(),()=>{}),o("bDum",()=>{ve&&ch(6)},()=>{}),o("bTime",()=>lh((id+1)%3),()=>{});let a=!1;o("bSlow",()=>{a=!a,Os=a?.25:1,ie("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Ie=ie("mini").getContext("2d");function jv(){Ie.fillStyle="#0d2a40",Ie.fillRect(0,0,180,180);let t=180/1800,e=900,n=i=>(i+e)*t;Ie.fillStyle="#3a3b40";for(let[i,r]of _t.cells)Ie.fillRect(n(i-32),n(r-32),64*t+.6,64*t+.6);Ie.fillStyle="#2d5a28",Ie.fillRect(n(-96),n(-416),192*t,384*t),Ie.fillStyle="#1b4a66";for(let i of _t.ponds)Ie.beginPath(),Ie.ellipse(n(i.x),n(i.z),i.rx*t,i.rz*t,0,0,7),Ie.fill();for(let i of _t.buildings){let r=i.alive/i.count;Ie.fillStyle=r>.95?"#7c8492":r>.5?"#c0603a":r>.05?"#e03a2a":"#2a1c1a",Ie.fillRect(n(i.x0),n(i.z0),Math.max(1.3,i.w*t),Math.max(1.3,i.d*t))}H&&H.alive&&(Ie.fillStyle="#f0f",Ie.beginPath(),Ie.arc(n(H.pos.x),n(H.pos.z),5,0,7),Ie.fill()),Ie.save(),Ie.translate(n(dt.pos.x),n(dt.pos.z)),Ie.rotate(-dt.yaw),Ie.fillStyle="#6ff",Ie.beginPath(),Ie.moveTo(0,-6),Ie.lineTo(4,4),Ie.lineTo(-4,4),Ie.fill(),Ie.restore()}var t1=new vo,Ju=0,$u=60,Ku=0;function jp(){requestAnimationFrame(jp);let s=t1.getDelta(),t=Math.min(s,.05),e=t*(ve||window.__demo?Os:.3);if(kp=14,ve){let l=new v(-Math.sin(dt.yaw),0,-Math.cos(dt.yaw)),h=new v(Math.cos(dt.yaw),0,-Math.sin(dt.yaw)),c=new v;if(Ve.KeyW&&c.add(l),Ve.KeyS&&c.sub(l),Ve.KeyD&&c.add(h),Ve.KeyA&&c.sub(h),c.lengthSq()>0&&c.normalize(),cn.id!==null){let p=Math.min(1,Math.hypot(cn.x,cn.y)),x=l.clone().multiplyScalar(-cn.y).addScaledVector(h,cn.x);x.lengthSq()>0&&c.copy(x.normalize().multiplyScalar(p))}let u=Ve.ShiftLeft||Ve.ShiftRight;zu=u?zu+t:0,Pr=1+Math.pow(Math.min(1,Math.max(0,zu-1.5)/5),2)*79;let d=u?120*Pr:42;c.multiplyScalar(d),Ve.Space&&(c.y+=46),(Ve.ControlLeft||Ve.KeyC)&&(c.y-=46),dt.vel.lerp(c,Math.min(1,t*5));let f=dt.pos.clone();for(let p of["x","y","z"]){let x=dt.pos.clone();x[p]+=dt.vel[p]*t,Dr>0||Pr>4||_t.solidAt(x.x,x.y+2,x.z)===null&&_t.solidAt(x.x,x.y+6,x.z)===null?f[p]=x[p]:dt.vel[p]=0}f.y=Math.max(3,Math.min(Pr>4?1500:600,f.y)),f.x=Math.max(-Wi,Math.min(Wi,f.x)),f.z=Math.max(-Wi,Math.min(Wi,f.z)),dt.pos.copy(f)}if(Xi.update(dt.pos,t),ve){let l=ie("coord");if(l){let h=Math.hypot(dt.pos.x,dt.pos.z)/1e3;l.textContent=`X ${(dt.pos.x/1e3).toFixed(2)} km \xB7 Z ${(dt.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${h.toFixed(1)} km`+(Pr>1.5?` \xB7 WARP ${Math.round(120*Pr)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(dt.pos.x)>Wi-50||Math.abs(dt.pos.z)>Wi-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(dt.pitch);vn.set(-Math.sin(dt.yaw)*n,Math.sin(dt.pitch),-Math.cos(dt.yaw)*n);let i=new v(Math.cos(dt.yaw),0,-Math.sin(dt.yaw));Rc.copy(dt.pos).add(new v(0,5.2,0)).addScaledVector(i,2.2);let r=ve?dt.dist:60,o=Rc.clone().addScaledVector(vn,-r);if(ve){let l=vn.clone().multiplyScalar(-1),h=_t.raycast(Rc,l,r,1.5);h&&!h.ground&&o.copy(Rc).addScaledVector(l,Math.max(3,h.dist-1.5)),o.y=Math.max(1.5,o.y),Ye.position.copy(o);let c=z.shake;Ye.position.x+=(Math.random()-.5)*c,Ye.position.y+=(Math.random()-.5)*c,Ye.position.z+=(Math.random()-.5)*c,Ye.lookAt(Ye.position.clone().add(vn))}else{let l=performance.now()*6e-5;o.set(Math.sin(l)*130,70,120+Math.cos(l)*40),Ye.position.copy(o),Ye.lookAt(0,30,-20)}if(Ku-=t,ve&&Ku<=0){Ku=0;let l=_t.raycast(Ye.position.clone().addScaledVector(vn,r*.8),vn,1800,3),h=Ye.position.clone().addScaledVector(vn,r*.8),c=H&&H.alive?H.rayHit(h,vn):null;on=!1,c!==null&&(!l||c<l.dist)?(le=h.clone().addScaledVector(vn,c),ju=!0,on=!0):(ju=!!l,le=l?l.point:Ye.position.clone().addScaledVector(vn,500))}if(ve){Nr.forEach((h,c)=>{h>0&&(Nr[c]=Math.max(0,h-e))});let l=ms&&jn[kn].hold&&Hs!==!1;Ze.on=l&&Hn===0,Vp=l&&Hn===1,Wp=l&&Hn===2,Xp=l&&Hn===3,qp=l&&Hn===4,Jp=l&&Hn===5,$p=l&&Hn===6,window.__demo&&window.__demo.beam&&(Ze.on=!0),Jo>0&&(Jo-=t),Ee.castTarget=Jo>0||l?1:0,!l&&Jo<=0&&Ee.setCasting(!1),l&&Ee.setCasting(!0,jn[kn].col)}if(Ee.root.position.copy(dt.pos).add(new v(0,-3.2,0)),Ee.update(e||1e-4,dt.yaw+Math.PI,dt.vel,le),Ee.root.updateMatrixWorld(!0),ve||window.__demo){bM(e),BM(e),ZM(e),$M(e),QM(e),tv(e),nv(e),sv(e),rv(e),av(e),hv(e),pv(e),mv(e),xv(e),yv(e),Cv(e),Hv(e),Pv(e),Dv(e),Uv(e),zv(e),Ov(e),Vv(e),Xv(e),Yv(e),Jv(e),Rv(e),OM(e),kM(e),VM(e),XM(e),YM(e),CM(e),PM(e),NM(e),FM(e);for(let l=ih.length-1;l>=0;l--)ih[l](e)&&ih.splice(l,1);for(let l=Zo.length-1;l>=0;l--)if(Zo[l].t-=e,Zo[l].t<=0){let h=Zo.splice(l,1)[0].fn;h()}}for(let l of _t.fountains)if(Math.hypot(l.x-Ye.position.x,l.z-Ye.position.z)<350)for(let h=0;h<5;h++)z.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(ve){for(let l=ps.length-1;l>=0;l--){let h=ps[l];h.alive?h.update(e):(h.dispose(),ps.splice(l,1))}Hp(),H||(ie("bossbar").style.display="none")}ve&&!td&&Gn<Ur&&(Gn=Math.min(Ur,Gn+6*t)),_t.update(e),z.update(e),jn.forEach((l,h)=>{let c=ie("slot"+h).firstChild;c.style.height=(l.cd?Nr[h]/l.cd*100:0)+"%"}),$u+=(1/Math.max(s,1e-4)-$u)*.05;let a=_t.stats();ie("pct").textContent=(a.pct*100).toFixed(1)+"%",ie("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",ie("dest").textContent=a.destroyed.toLocaleString(),ie("fps").textContent=$u.toFixed(0),ie("hpbar").style.width=Gn/Ur*100+"%";{let l=ie("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}H&&H.alive&&(ie("bhp").style.width=H.hp/H.maxHp*100+"%",ie("bwarn").textContent=H.warn),Ju-=t,Ju<=0&&(Ju=.4,jv()),Qu.position.copy(Ye.position),Qu.frustumCulled=!1,jo.render()}jp();window.__g={far:Xi,hold(s){ms=s},bosses:ps,spawnDummies:ch,dummies:Yi,setHero:ah,get hero(){return Ee},get shield(){return fi},summonBoss:sd,get boss(){return H},hurtPlayer:Op,applyTime:lh,P:dt,city:_t,fx:z,cast:oh,select:qi,explode:We,setView(s,t,e){dt.yaw=s,dt.pitch=t,e&&(dt.dist=e)},start:Qp,get aim(){return le},demo(s){window.__demo=s||{},ve=!0,ie("intro").style.display="none",ie("hud").style.display="block",Hs=!0}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
