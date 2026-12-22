(()=>{var sf=0,Zh=1,rf=2;var Eo=1,of=2,xr=3,as=0,Ye=1,oe=2,ki=0,wi=1,ae=2,Jh=3,$h=4,af=5;var Cs=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,Kh=204,Qh=205,gf=206,xf=207,yf=208,Mf=209,_f=210,vf=211,Ef=212,Sf=213,bf=214,Na=0,Ua=1,za=2,ir=3,Fa=4,Ba=5,Ha=6,Oa=7,So=0,wf=1,Tf=2,Ti=0,bo=1,wo=2,To=3,Ps=4,Ro=5,Ao=6,Co=7;var jh=300,Gi=301,ls=302,Po=303,Io=304,ws=1e3,Zn=1001,ka=1002,We=1003,xl=1004;var tu=1005;var Rn=1006,Rf=1007;var Is=1008;var Un=1009,eu=1010,nu=1011,yr=1012,yl=1013,ui=1014,In=1015,fn=1016,Ml=1017,_l=1018,Ls=1020,iu=35902,su=35899,ru=1021,ou=1022,di=1023,_i=1026,Ri=1027,vl=1028,El=1029,cs=1030,Sl=1031;var bl=1033,Lo=33776,Do=33777,No=33778,Uo=33779,wl=35840,Tl=35841,Rl=35842,Al=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,zo=37490,Nl=37491,Ul=37808,zl=37809,Fl=37810,Bl=37811,Hl=37812,Ol=37813,kl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Jl=36492,$l=36494,Kl=36495,Ql=36283,jl=36284,Fo=36285,tc=36286;var Kr=2300,Ga=2301,La=2302,Hh=2303,Oh=2400,kh=2401,Gh=2402;var Af=3200;var Mr=0,Cf=1,Vi="",Ge="srgb",Qr="srgb-linear",jr="linear",Ee="srgb";var Da=7680;var Pf=519,If=512,Lf=513,Df=514,au=515,Nf=516,Uf=517,lu=518,cu=519,zf=35044,hs=35048;var hu="300 es",Jn=2e3,sr=2001;function l0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var c0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c0.Float16Array=Float16Array);function h0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function to(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ff(){let s=to("canvas");return s.style.display="block",s}var Md={},rr=null;function uu(...s){let t="THREE."+s.shift();rr?rr("log",t,...s):console.log(t,...s)}function Bf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Jt(...s){s=Bf(s);let t="THREE."+s.shift();if(rr)rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function te(...s){s=Bf(s);let t="THREE."+s.shift();if(rr)rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Mi(...s){let t=s.join(" ");t in Md||(Md[t]=!0,Jt(...s))}function Hf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Of={[Na]:Na,[za]:Ha,[Fa]:Fa,[ir]:Ba,[Ua]:Ua,[Ha]:za,[Oa]:Oa,[Ba]:ir},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,Yr=Math.PI/180,or=180/Math.PI;function _r(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function du(s,t){return(s%t+t)%t}function u0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function d0(s,t,e){return s!==t?(e-s)/(t-s):0}function Zr(s,t,e){return(1-e)*s+e*t}function f0(s,t,e,n){return Zr(s,t,1-Math.exp(-e*n))}function p0(s,t=1){return t-Math.abs(du(s,t*2)-t)}function m0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function g0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function x0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function y0(s,t){return s+Math.random()*(t-s)}function M0(s){return s*(.5-Math.random())}function _0(s){s!==void 0&&(_d=s);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function v0(s){return s*Yr}function E0(s){return s*or}function S0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function b0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Bo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function w0(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*c,l*u,l*d,a*h);break;case"YZY":s.set(l*d,a*c,l*u,a*h);break;case"ZXZ":s.set(l*u,l*d,a*c,a*h);break;case"XZX":s.set(a*c,l*p,l*f,a*h);break;case"YXY":s.set(l*f,a*c,l*p,a*h);break;case"ZYZ":s.set(l*p,l*f,a*c,a*h);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Gf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var vn={DEG2RAD:Yr,RAD2DEG:or,generateUUID:_r,clamp:de,euclideanModulo:du,mapLinear:u0,inverseLerp:d0,lerp:Zr,damp:f0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:y0,randFloatSpread:M0,seededRandom:_0,degToRad:v0,radToDeg:E0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:w0,normalize:Gf,denormalize:kf},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==d||h!==f||c!==p){let m=l*d+h*f+c*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),U=Math.sin(v);g=Math.sin(g*v)/U,a=Math.sin(a*v)/U,l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+y*a}else{l=l*g+d*a,h=h*g+f*a,c=c*g+p*a,u=u*g+y*a;let v=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=v,h*=v,c*=v,u*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*i-a*n),c=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=i+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new T,vd=new nn,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h)}set(t,e,n,i,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=i[0],m=i[3],g=i[6],v=i[1],U=i[4],C=i[7],z=i[2],A=i[5],M=i[8];return r[0]=o*y+a*v+l*z,r[3]=o*m+a*U+l*A,r[6]=o*g+a*C+l*M,r[1]=h*y+c*v+u*z,r[4]=h*m+c*U+u*A,r[7]=h*g+c*C+u*M,r[2]=d*y+f*v+p*z,r[5]=d*m+f*U+p*A,r[8]=d*g+f*C+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(i*h-c*n)*y,t[2]=(a*n-i*o)*y,t[3]=d*y,t[4]=(c*e-i*l)*y,t[5]=(i*r-a*e)*y,t[6]=f*y,t[7]=(n*l-h*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-i*h,i*l,-i*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new ne,Ed=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let s={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Ed,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Ed,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var ge=T0();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=to("canvas")),Gs.width=t.width,Gs.height=t.height;let i=Gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},R0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(mh(i[o].image)):r.push(mh(i[o]))}else r=mh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var A0=0,gh=new T,An=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=Rn,o=Is,a=di,l=Un,h=s.DEFAULT_ANISOTROPY,c=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=_r(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=jh;An.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(h+1)/2,C=(f+1)/2,z=(g+1)/2,A=(c+d)/4,M=(u+y)/4,_=(p+m)/4;return U>C&&U>z?U<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(U),i=A/n,r=M/n):C>z?C<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(C),n=A/i,r=_/i):z<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(z),n=M/r,i=_/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-y)/v,this.z=(d-c)/v,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,h,c,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,y,m)}set(t,e,n,i,r,o,a,l,h,c,u,d,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,y=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-y*h,e[9]=-a*l,e[2]=y-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,y=h*u;e[0]=d+y*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,y=h*u;e[0]=d-y*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=y-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,y=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+y,e[1]=l*u,e[5]=y*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,y=a*h;e[0]=l*c,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,y=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+y,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let i=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(n,Fn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(n,Fn)),Ki.normalize(),na.crossVectors(Fn,Ki),i[0]=Ki.x,i[4]=na.x,i[8]=Fn.x,i[1]=Ki.y,i[5]=na.y,i[9]=Fn.y,i[2]=Ki.z,i[6]=na.z,i[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],U=n[7],C=n[11],z=n[15],A=i[0],M=i[4],_=i[8],L=i[12],D=i[1],F=i[5],q=i[9],k=i[13],V=i[2],K=i[6],ot=i[10],Z=i[14],lt=i[3],it=i[7],at=i[11],st=i[15];return r[0]=o*A+a*D+l*V+h*lt,r[4]=o*M+a*F+l*K+h*it,r[8]=o*_+a*q+l*ot+h*at,r[12]=o*L+a*k+l*Z+h*st,r[1]=c*A+u*D+d*V+f*lt,r[5]=c*M+u*F+d*K+f*it,r[9]=c*_+u*q+d*ot+f*at,r[13]=c*L+u*k+d*Z+f*st,r[2]=p*A+y*D+m*V+g*lt,r[6]=p*M+y*F+m*K+g*it,r[10]=p*_+y*q+m*ot+g*at,r[14]=p*L+y*k+m*Z+g*st,r[3]=v*A+U*D+C*V+z*lt,r[7]=v*M+U*F+C*K+z*it,r[11]=v*_+U*q+C*ot+z*at,r[15]=v*L+U*k+C*Z+z*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],v=l*f-h*d,U=a*f-h*u,C=a*d-l*u,z=o*f-h*c,A=o*d-l*c,M=o*u-a*c;return e*(y*v-m*U+g*C)-n*(p*v-m*z+g*A)+i*(p*U-y*z+g*M)-r*(p*C-y*A+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+i*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],v=e*a-n*o,U=e*l-i*o,C=e*h-r*o,z=n*l-i*a,A=n*h-r*a,M=i*h-r*l,_=c*y-u*p,L=c*m-d*p,D=c*g-f*p,F=u*m-d*y,q=u*g-f*y,k=d*g-f*m,V=v*k-U*q+C*F+z*D-A*L+M*_;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return t[0]=(a*k-l*q+h*F)*K,t[1]=(i*q-n*k-r*F)*K,t[2]=(y*M-m*A+g*z)*K,t[3]=(d*A-u*M-f*z)*K,t[4]=(l*D-o*k-h*L)*K,t[5]=(e*k-i*D+r*L)*K,t[6]=(m*C-p*M-g*U)*K,t[7]=(c*M-d*C+f*U)*K,t[8]=(o*q-a*D+h*_)*K,t[9]=(n*D-e*q-r*_)*K,t[10]=(p*A-y*C+g*v)*K,t[11]=(u*C-c*A-f*v)*K,t[12]=(a*L-o*F-l*_)*K,t[13]=(e*F-n*L+i*_)*K,t[14]=(y*U-p*z-m*v)*K,t[15]=(c*z-u*U+d*v)*K,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,y=o*c,m=o*u,g=a*u,v=l*h,U=l*c,C=l*u,z=n.x,A=n.y,M=n.z;return i[0]=(1-(y+g))*z,i[1]=(f+C)*z,i[2]=(p-U)*z,i[3]=0,i[4]=(f-C)*A,i[5]=(1-(d+g))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(p+U)*M,i[9]=(m-v)*M,i[10]=(1-(d+y))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vs.set(i[0],i[1],i[2]).length(),a=Vs.set(i[4],i[5],i[6]).length(),l=Vs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ri.copy(this);let h=1/o,c=1/a,u=1/l;return ri.elements[0]*=h,ri.elements[1]*=h,ri.elements[2]*=h,ri.elements[4]*=c,ri.elements[5]*=c,ri.elements[6]*=c,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Jn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===sr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Jn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Jn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===sr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new T,ri=new Me,C0=new T(0,0,0),P0=new T(1,1,1),Ki=new T,na=new T,Fn=new T,bd=new Me,wd=new nn,Cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Td=new T,Ws=new nn,Li=new Me,ia=new T,Or=new T,L0=new T,D0=new nn,Rd=new T(1,0,0),Ad=new T(0,1,0),Cd=new T(0,0,1),Pd={type:"added"},N0={type:"removed"},Xs={type:"childadded",child:null},xh={type:"childremoved",child:null},yh=!0,Mh=!0,ln=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new T,e=new Cn,n=new nn,i=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new ne}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Or,ia,this.up):Li.lookAt(ia,Or,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(Li),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=t}};ln.DEFAULT_UP=new T(0,1,0);var se=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(h,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},_s={h:0,s:0,l:0};function _h(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=du(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_h(o,r,t+1/3),this.g=_h(o,r,t),this.b=_h(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ge.workingToColorSpace(Mn.copy(this),t),Math.round(de(Mn.r*255,0,255))*65536+Math.round(de(Mn.g*255,0,255))*256+Math.round(de(Mn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Ge){ge.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,i=Mn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(_s),oi.s===0&&(oi.h=_s.h),_s.s===0&&(_s.h=oi.h);let n=Zr(oi.h,_s.h,e),i=Zr(oi.s,_s.s,e),r=Zr(oi.l,_s.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ft;ft.NAMES=Vf;var io=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new T,Di=new T,vh=new T,Ni=new T,qs=new T,Ys=new T,Id=new T,Eh=new T,Sh=new T,bh=new T,wh=new Le,Th=new Le,Rh=new Le,so=class s{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ai.subVectors(t,e),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ai.subVectors(i,e),Di.subVectors(n,e),vh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Di),l=ai.dot(vh),h=Di.dot(Di),c=Di.dot(vh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return wh.setScalar(0),Th.setScalar(0),Rh.setScalar(0),wh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(wh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(t,e,n,i){return ai.subVectors(n,e),Di.subVectors(t,e),ai.cross(Di).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ai.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;qs.subVectors(i,n),Ys.subVectors(r,n),Eh.subVectors(t,n);let l=qs.dot(Eh),h=Ys.dot(Eh);if(l<=0&&h<=0)return e.copy(n);Sh.subVectors(t,i);let c=qs.dot(Sh),u=Ys.dot(Sh);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(qs,o);bh.subVectors(t,r);let f=qs.dot(bh),p=Ys.dot(bh);if(p>=0&&f<=p)return e.copy(r);let y=f*h-l*p;if(y<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(Ys,a);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Id.subVectors(r,i),a=(u-c)/(u-c+(f-p)),e.copy(i).addScaledVector(Id,a);let g=1/(m+y+d);return o=y*g,a=d*g,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),ra.subVectors(this.max,kr),Zs.subVectors(t.a,kr),Js.subVectors(t.b,kr),$s.subVectors(t.c,kr),!Ah(z0,Zs,Js,$s,ra)))return!1;Qi.subVectors(Js,Zs),ji.subVectors($s,Js),vs.subVectors(Zs,$s);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return Ah(e,Zs,Js,$s,ra)?(oa.crossVectors(Qi,ji),e=[oa.x,oa.y,oa.z],Ah(e,Zs,Js,$s,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new T,new T,new T,new T,new T,new T,new T,new T],li=new T,sa=new Ei,Zs=new T,Js=new T,$s=new T,Qi=new T,ji=new T,vs=new T,kr=new T,ra=new T,oa=new T,Es=new T,z0=[1,0,0,0,1,0,0,0,1];function Ah(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Es.fromArray(s,r);let a=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=t.dot(Es),h=e.dot(Es),c=n.dot(Es);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Ke=new T,aa=new Et,F0=0,Ve=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var cr=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new Ei,Gr=new T,Ch=new T,Si=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(Ch)),this.expandByPoint(Gr.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},H0=0,Yn=new Me,Ph=new ln,Ks=new T,Bn=new Ei,Vr=new Ei,xi=new T,la=new T,ca=new T,Se=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Ph.lookAt(t),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Bn.min),ca.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(la.addVectors(Bn.min,Vr.min),ca.addVectors(Bn.max,Vr.max),Bn.expandByPoint(la),Bn.expandByPoint(ca)):(Bn.expandByPoint(Vr.min),Bn.expandByPoint(Vr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)xi.fromBufferAttribute(a,h),l&&(Ks.fromBufferAttribute(t,h),xi.add(Ks)),i=Math.max(i,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new T,l[L]=new T;let c=new T,u=new T,d=new T,f=new Et,p=new Et,y=new Et,m=new T,g=new T;function v(L,D,F){h[L]=h[D]=h[F]=1,c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,D),y.fromBufferAttribute(r,F),u.sub(c),d.sub(c),p.sub(f),y.sub(f);let q=1/(p.x*y.y-y.x*p.y);isFinite(q)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(q),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(q),a[L].add(m),a[D].add(m),a[F].add(m),l[L].add(g),l[D].add(g),l[F].add(g))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let L=0,D=U.length;L<D;++L){let F=U[L],q=F.start,k=F.count;for(let V=q,K=Math.min(t.count,q+k);V<K;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let C=new T,z=new T,A=new T,M=new T;function _(L){A.fromBufferAttribute(i,L),M.copy(A);let D=a[L];C.copy(D),C.sub(A.multiplyScalar(A.dot(D))).normalize(),C.lengthSq()===0&&(Math.abs(M.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(M,C).normalize()),z.crossVectors(M,D);let q=z.dot(l[L])<0?-1:1;o.setXYZW(L,C.x,C.y,C.z,q)}for(let L=0,D=n.count;L<D;++L)h[L]&&_(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,r=new T,o=new T,a=new T,l=new T,h=new T,c=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new Ve(d,c,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ih=new T,O0=new T,k0=new ne,ci=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ih.subVectors(n,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ih),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),i=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G0=0,$n=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=wi,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=Qh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new T,Lh=new T,ha=new T,ua=new T,ur=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lh.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),l=-ua.dot(ha),h=ua.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let y=1/c;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lh).addScaledVector(ha,d),f}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),i=zi.dot(zi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,U=n.z-o.z,C=Math.abs(l),z=Math.abs(h),A=Math.abs(c),M,_,L,D,F,q,k,V,K,ot,Z,lt;if(C>=z&&C>=A?(L=l,q=u,K=p,lt=g,l>=0?(M=h,_=c,D=d,F=f,k=y,V=m,ot=v,Z=U):(M=c,_=h,D=f,F=d,k=m,V=y,ot=U,Z=v)):z>=A?(L=h,q=d,K=y,lt=v,h>=0?(M=c,_=l,D=f,F=u,k=m,V=p,ot=U,Z=g):(M=l,_=c,D=u,F=f,k=p,V=m,ot=g,Z=U)):(L=c,q=f,K=m,lt=U,c>=0?(M=l,_=h,D=u,F=d,k=p,V=y,ot=g,Z=v):(M=h,_=l,D=d,F=u,k=y,V=p,ot=v,Z=g)),L===0)return null;let it=M/L,at=_/L,st=1/L,Ct=D-it*q,le=F-at*q,ht=k-it*K,x=V-at*K,P=ot-it*lt,R=Z-at*lt,w=P*x-R*ht,E=Ct*R-le*P,S=ht*le-x*Ct;if(i){if(w<0||E<0||S<0)return null}else if((w<0||E<0||S<0)&&(w>0||E>0||S>0))return null;let b=w+E+S;if(b===0)return null;let B=st*(w*q+E*K+S*lt);return(b>0?B<0:B>0)?null:this.at(B/b,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ld=new Me,Ss=new ur,da=new Si,Dd=new T,fa=new T,pa=new T,ma=new T,Nd=new T,Ud=new T,zd=new T,ga=new Et,xa=new Et,ya=new Et,Dh=new Le,Ma=new Le,Fd=new T,_a=new T,J=class extends ln{constructor(t=new Se,e=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ma.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=l[h];u!==0&&(Dh.fromBufferAttribute(o[h],e),a?Ma.addScaledVector(Dh,u):Ma.addScaledVector(Dh.sub(n),u))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(da.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(da,Dd)===null||Ss.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Ld.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),U=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let C=v,z=U;C<z;C+=3){let A=a.getX(C),M=a.getX(C+1),_=a.getX(C+2);i=va(this,g,t,n,h,c,u,A,M,_),i&&(i.faceIndex=Math.floor(C/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),U=a.getX(m+1),C=a.getX(m+2);i=va(this,o,t,n,h,c,u,v,U,C),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),U=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let C=v,z=U;C<z;C+=3){let A=C,M=C+1,_=C+2;i=va(this,g,t,n,h,c,u,A,M,_),i&&(i.faceIndex=Math.floor(C/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,U=m+1,C=m+2;i=va(this,o,t,n,h,c,u,v,U,C),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function V0(s,t,e,n,i,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===as,a),l===null)return null;_a.copy(a),_a.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(_a);return h<e.near||h>e.far?null:{distance:h,point:_a.clone(),object:s}}function va(s,t,e,n,i,r,o,a,l,h){s.getVertexAttribute("position",a,fa),s.getVertexAttribute("position",l,pa),s.getVertexAttribute("position",h,ma);let c=V0(s,t,e,n,fa,pa,ma,Fd);if(c){let u=new T;so.getBarycoord(Fd,fa,pa,ma,u),i&&(s.getVertexAttribute("uv",a,ga),s.getVertexAttribute("uv",l,xa),s.getVertexAttribute("uv",h,ya),c.uv=new Et().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(ya,u.z)),r&&(s.getVertexAttribute("uv1",a,ga),s.getVertexAttribute("uv1",l,xa),s.getVertexAttribute("uv1",h,ya),c.uv1=new Et().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(ya,u.z)),o&&(s.getVertexAttribute("normal",a,Nd),s.getVertexAttribute("normal",l,Ud),s.getVertexAttribute("normal",h,zd),c.normal=new T().addScaledVector(Nd,u.x).addScaledVector(Ud,u.y).addScaledVector(zd,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new T,materialIndex:0};so.getNormal(fa,pa,ma,d.normal),c.face=d,c.barycoord=u}return c}var ro=class extends An{constructor(t=null,e=1,n=1,i,r,o,a,l,h=We,c=We,u,d){super(null,o,a,l,h,c,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Me,Bd=new Me,Ea=[],Hd=new Ei,W0=new Me,Wr=new J,Xr=new Si,Pn=class extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Hd.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Xr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),Bd.multiplyMatrices(n,Qs),Wr.matrixWorld=Bd,Wr.raycast(t,Ea);for(let o=0,a=Ea.length;o<a;o++){let l=Ea[o];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(i*this.count),i,this.count,vl,In));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Si,X0=new Et(.5,.5),Sa=new T,es=class{constructor(t=new ci,e=new ci,n=new ci,i=new ci,r=new ci,o=new ci){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],U=r[13],C=r[14],z=r[15];if(i[0].setComponents(h-o,f-c,g-p,z-v).normalize(),i[1].setComponents(h+o,f+c,g+p,z+v).normalize(),i[2].setComponents(h+a,f+u,g+y,z+U).normalize(),i[3].setComponents(h-a,f-u,g-y,z-U).normalize(),n)i[4].setComponents(l,d,m,C).normalize(),i[5].setComponents(h-l,f-d,g-m,z-C).normalize();else if(i[4].setComponents(h-l,f-d,g-m,z-C).normalize(),e===Jn)i[5].setComponents(h+l,f+d,g+m,z+C).normalize();else if(e===sr)i[5].setComponents(l,d,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=X0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new Me,qa=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bi=class extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ya=new T,Za=new T,kd=new Me,qr=new ur,ba=new Si,Nh=new T,Gd=new T,ns=class extends ln{constructor(t=new Se,e=new bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ya.fromBufferAttribute(e,i-1),Za.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new Kt(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;kd.copy(i).invert(),qr.copy(t.ray).applyMatrix4(kd);let a=r/i.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=h){let g=c.getX(y),v=c.getX(y+1),U=wa(this,t,qr,l,g,v,y);U&&e.push(U)}if(this.isLineLoop){let y=c.getX(p-1),m=c.getX(f),g=wa(this,t,qr,l,y,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=f,m=p-1;y<m;y+=h){let g=wa(this,t,qr,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=wa(this,t,qr,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Ya.fromBufferAttribute(a,i),Za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ya,Za,Nh,Gd)>n)return;Nh.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Nh);if(!(h<t.near||h>t.far))return{distance:h,point:Gd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Vd=new T,Wd=new T,oo=class extends ns{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vd.distanceTo(Wd);t.setAttribute("lineDistance",new Kt(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ja=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xd=new Me,Vh=new ur,Ta=new Si,Ra=new T,dr=class extends ln{constructor(t=new Se,e=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Xd.copy(i).invert(),Vh.copy(t.ray).applyMatrix4(Xd);let a=r/i.getMaxScaleOnAxis(),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let m=h.getX(p);Ra.fromBufferAttribute(u,m),qd(Ra,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)Ra.fromBufferAttribute(u,p),qd(Ra,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qd(s,t,e,n,i,r,o){let a=Vh.distanceSqToPoint(s);if(a<e){let l=new T;Vh.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends An{constructor(t=[],e=Gi,n,i,r,o,a,l,h,c){super(t,e,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hn=class extends An{constructor(t,e,n,i,r,o,a,l,h){super(t,e,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends An{constructor(t,e,n=ui,i,r,o,a=We,l=We,h,c=_i,u=1){if(c!==_i&&c!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Hi{constructor(t,e=ui,n=Gi,i,r,o=We,a=We,l,h=_i){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bt=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(u,2));function p(y,m,g,v,U,C,z,A,M,_,L){let D=C/M,F=z/_,q=C/2,k=z/2,V=A/2,K=M+1,ot=_+1,Z=0,lt=0,it=new T;for(let at=0;at<ot;at++){let st=at*F-k;for(let Ct=0;Ct<K;Ct++){let le=Ct*D-q;it[y]=le*v,it[m]=st*U,it[g]=V,h.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[g]=A>0?1:-1,c.push(it.x,it.y,it.z),u.push(Ct/M),u.push(1-at/_),Z+=1}}for(let at=0;at<_;at++)for(let st=0;st<M;st++){let Ct=d+st+K*at,le=d+st+K*(at+1),ht=d+(st+1)+K*(at+1),x=d+(st+1)+K*at;l.push(Ct,le,x),l.push(le,ht,x),lt+=6}a.addGroup(f,lt,L),f+=lt,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class s extends Se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],c=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,y=i+1,m=new T,g=new T;for(let v=0;v<=p;v++){let U=0,C=0,z=0,A=0;if(v<=n){let L=v/n,D=L*Math.PI/2;C=-c-t*Math.cos(D),z=t*Math.sin(D),A=-t*Math.cos(D),U=L*u}else if(v<=n+r){let L=(v-n)/r;C=-c+L*e,z=t,A=0,U=u+L*d}else{let L=(v-n-r)/n,D=L*Math.PI/2;C=c+t*Math.sin(D),z=t*Math.cos(D),A=t*Math.sin(D),U=u+d+L*u}let M=Math.max(0,Math.min(1,U/f)),_=0;v===0?_=-.5/i:v===p&&(_=.5/i);for(let L=0;L<=i;L++){let D=L/i,F=D*Math.PI*2,q=Math.sin(F),k=Math.cos(F);g.x=-z*k,g.y=C,g.z=z*q,a.push(g.x,g.y,g.z),m.set(-z*k,A,z*q),m.normalize(),l.push(m.x,m.y,m.z),h.push(D+_,M)}if(v>0){let L=(v-1)*y;for(let D=0;D<i;D++){let F=L+D,q=L+D+1,k=v*y+D,V=v*y+D+1;o.push(F,q,k),o.push(q,V,k)}}}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qe=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new T,c=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(c),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function v(){let C=new T,z=new T,A=0,M=(e-t)/n;for(let _=0;_<=r;_++){let L=[],D=_/r,F=D*(e-t)+t;for(let q=0;q<=i;q++){let k=q/i,V=k*l+a,K=Math.sin(V),ot=Math.cos(V);z.x=F*K,z.y=-D*n+m,z.z=F*ot,u.push(z.x,z.y,z.z),C.set(K,M,ot).normalize(),d.push(C.x,C.y,C.z),f.push(k,1-D),L.push(p++)}y.push(L)}for(let _=0;_<i;_++)for(let L=0;L<r;L++){let D=y[L][_],F=y[L+1][_],q=y[L+1][_+1],k=y[L][_+1];(t>0||L!==0)&&(c.push(D,F,k),A+=3),(e>0||L!==r-1)&&(c.push(F,q,k),A+=3)}h.addGroup(g,A,0),g+=A}function U(C){let z=p,A=new Et,M=new T,_=0,L=C===!0?t:e,D=C===!0?1:-1;for(let q=1;q<=i;q++)u.push(0,m*D,0),d.push(0,D,0),f.push(.5,.5),p++;let F=p;for(let q=0;q<=i;q++){let V=q/i*l+a,K=Math.cos(V),ot=Math.sin(V);M.x=L*ot,M.y=m*D,M.z=L*K,u.push(M.x,M.y,M.z),d.push(0,D,0),A.x=K*.5+.5,A.y=ot*.5*D+.5,f.push(A.x,A.y),p++}for(let q=0;q<i;q++){let k=z+q,V=F+q;C===!0?c.push(V,V+1,k):c.push(V+1,V,k),_+=3}h.addGroup(g,_,C===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},be=class s extends re{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class s extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),h(n),c(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let U=new T,C=new T,z=new T;for(let A=0;A<e.length;A+=3)f(e[A+0],U),f(e[A+1],C),f(e[A+2],z),l(U,C,z,v)}function l(v,U,C,z){let A=z+1,M=[];for(let _=0;_<=A;_++){M[_]=[];let L=v.clone().lerp(C,_/A),D=U.clone().lerp(C,_/A),F=A-_;for(let q=0;q<=F;q++)q===0&&_===A?M[_][q]=L:M[_][q]=L.clone().lerp(D,q/F)}for(let _=0;_<A;_++)for(let L=0;L<2*(A-_)-1;L++){let D=Math.floor(L/2);L%2===0?(d(M[_][D+1]),d(M[_+1][D]),d(M[_][D])):(d(M[_][D+1]),d(M[_+1][D+1]),d(M[_+1][D]))}}function h(v){let U=new T;for(let C=0;C<r.length;C+=3)U.x=r[C+0],U.y=r[C+1],U.z=r[C+2],U.normalize().multiplyScalar(v),r[C+0]=U.x,r[C+1]=U.y,r[C+2]=U.z}function c(){let v=new T;for(let U=0;U<r.length;U+=3){v.x=r[U+0],v.y=r[U+1],v.z=r[U+2];let C=m(v)/2/Math.PI+.5,z=g(v)/Math.PI+.5;o.push(C,1-z)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let U=o[v+0],C=o[v+2],z=o[v+4],A=Math.max(U,C,z),M=Math.min(U,C,z);A>.9&&M<.1&&(U<.2&&(o[v+0]+=1),C<.2&&(o[v+2]+=1),z<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,U){let C=v*3;U.x=t[C+0],U.y=t[C+1],U.z=t[C+2]}function p(){let v=new T,U=new T,C=new T,z=new T,A=new Et,M=new Et,_=new Et;for(let L=0,D=0;L<r.length;L+=9,D+=6){v.set(r[L+0],r[L+1],r[L+2]),U.set(r[L+3],r[L+4],r[L+5]),C.set(r[L+6],r[L+7],r[L+8]),A.set(o[D+0],o[D+1]),M.set(o[D+2],o[D+3]),_.set(o[D+4],o[D+5]),z.copy(v).add(U).add(C).divideScalar(3);let F=m(z);y(A,D+0,v,F),y(M,D+2,U,F),y(_,D+4,C,F)}}function y(v,U,C,z){z<0&&v.x===1&&(o[U]=v.x-1),C.x===0&&C.z===0&&(o[U]=z/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let c=n[i],d=n[i+1]-c,f=(o-c)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Et:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new T,i=[],r=[],o=[],a=new T,l=new Me;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new T)}r[0]=new T,o[0]=new T;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends Kn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends ho{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){i(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Yd=new T,Zd=new T,Uh=new pu,zh=new pu,Fh=new pu,Oi=class extends Kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new T){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=i[(a-1)%r]:(Zd.subVectors(i[0],i[1]).add(i[0]),h=Zd);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Yd.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Uh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,y,m),zh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,y,m),Fh.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,y,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),zh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Fh.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Uh.calc(l),zh.calc(l),Fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function q0(s,t){let e=1-s;return e*e*t}function Y0(s,t){return 2*(1-s)*s*t}function Z0(s,t){return s*s*t}function Jr(s,t,e,n){return q0(s,t)+Y0(s,e)+Z0(s,n)}function J0(s,t){let e=1-s;return e*e*e*t}function $0(s,t){let e=1-s;return 3*e*e*s*t}function K0(s,t){return 3*(1-s)*s*s*t}function Q0(s,t){return s*s*s*t}function $r(s,t,e,n,i){return J0(s,t)+$0(s,e)+K0(s,n)+Q0(s,i)}var Qa=class extends Kn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends Kn{constructor(t=new T,e=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new T){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,i.x,r.x,o.x,a.x),$r(t,i.y,r.y,o.y,a.y),$r(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Kn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Kn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Kn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,i.x,r.x,o.x),Jr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Kn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,i.x,r.x,o.x),Jr(t,i.y,r.y,o.y),Jr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],h=i[o],c=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Jd(a,l.x,h.x,c.x,u.x),Jd(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},j0=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Oi,CubicBezierCurve:Qa,CubicBezierCurve3:ja,EllipseCurve:ho,LineCurve:tl,LineCurve3:el,QuadraticBezierCurve:nl,QuadraticBezierCurve3:uo,SplineCurve:il});var Nn=class s extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},fo=class s extends Se{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new T,d=new Et,f=new T,p=new T,y=new T,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=e;v++){let U=n+v*c*i,C=Math.sin(U),z=Math.cos(U);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*C,u.y=t[A].y,u.z=t[A].x*z,o.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),a.push(d.x,d.y);let M=l[3*A+0]*C,_=l[3*A+1],L=l[3*A+0]*z;h.push(M,_,L)}}for(let v=0;v<e;v++)for(let U=0;U<t.length-1;U++){let C=U+v*t.length,z=C,A=C+t.length,M=C+t.length+1,_=C+1;r.push(z,A,_),r.push(M,_,A)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<c;g++){let v=g*d-o;for(let U=0;U<h;U++){let C=U*u-r;p.push(C,-v,0),y.push(0,0,1),m.push(U/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let U=v+h*g,C=v+h*(g+1),z=v+1+h*(g+1),A=v+1+h*g;f.push(U,C,A),f.push(C,z,A)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},dn=class s extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/i,f=new T,p=new Et;for(let y=0;y<=i;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}u+=d}for(let y=0;y<i;y++){let m=y*(n+1);for(let g=0;g<n;g++){let v=g+m,U=v,C=v+n+1,z=v+n+2,A=v+1;a.push(U,C,A),a.push(C,z,A)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Yt=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new T,d=new T,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],U=g/n,C=o+U*a,z=t*Math.cos(C),A=Math.sqrt(t*t-z*z),M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let _=0;_<=e;_++){let L=_/e,D=i+L*r;u.x=-A*Math.cos(D),u.y=z,u.z=A*Math.sin(D),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(L+M,1-U),v.push(h++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let U=c[g][v+1],C=c[g][v],z=c[g+1][v],A=c[g+1][v+1];(g!==0||o>0)&&f.push(U,C,A),(g!==n-1||l<Math.PI)&&f.push(C,z,A)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _e=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],c=[],u=[],d=new T,f=new T,p=new T;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(g/i),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=i;m++){let g=(i+1)*y+m-1,v=(i+1)*(y-1)+m-1,U=(i+1)*(y-1)+m,C=(i+1)*y+m;l.push(g,v,C),l.push(v,U,C)}this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var is=class s extends Se{constructor(t=new uo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,h=new Et,c=new T,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function y(){for(let U=0;U<e;U++)m(U);m(r===!1?e:0),v(),g()}function m(U){c=t.getPointAt(U/e,c);let C=o.normals[U],z=o.binormals[U];for(let A=0;A<=i;A++){let M=A/i*Math.PI*2,_=Math.sin(M),L=-Math.cos(M);l.x=L*C.x+_*z.x,l.y=L*C.y+_*z.y,l.z=L*C.z+_*z.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let U=1;U<=e;U++)for(let C=1;C<=i;C++){let z=(i+1)*(U-1)+(C-1),A=(i+1)*U+(C-1),M=(i+1)*U+C,_=(i+1)*(U-1)+C;p.push(z,A,_),p.push(A,M,_)}}function v(){for(let U=0;U<=e;U++)for(let C=0;C<=i;C++)h.x=U/e,h.y=C/i,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new j0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if($d(i))i.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($d(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function En(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function $d(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function tm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function mu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Wi={clone:Ds,merge:En},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new T().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pr=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rs=class extends $n{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ft(16777215),this.specular=new ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var po=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Aa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:r=t,a=2*e-n;break;case Gh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=t,l=2*n-e;break;case Gh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,U=(-1-f)*m+(1.5+f)*y+.5*p,C=f*m-f*y;for(let z=0;z!==a;++z)r[z]=g*o[c+z]+v*o[h+z]+U*o[l+z]+C*o[u+z];return r}},al=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},ll=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(i-e),y=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*y+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let y=o[h+p],m=o[l+p],g=f*d+p*2,v=u[g],U=u[g+1],C=t*d+p*2,z=c[C],A=c[C+1],M=sm(n,e,v,z,i);r[p]=Wf(M,y,U,A,m)}return r}};function Wf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function im(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function sm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Wf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=im(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Aa(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case Hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Aa(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Aa(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&h0(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){te("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Aa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Qd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ga;var rs=class extends On{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Kr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};hl.prototype.ValueTypeName="color";var ul=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="number";var dl=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)nn.slerpFlat(r,0,o,h-a,o,h,l);return r}},mo=class extends On{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Kr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},go=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bh=new Me,jd=new T,tf=new T,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new T,Pa=new nn,yi=new T,yo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Pa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Pa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,yi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new T,ef=new Et,nf=new Et,_n=class extends yo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wh=class extends xo{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},hi=class extends mr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends yo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends xo{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,gr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(tr,er,t,e);i.layers=this.layers,this.add(i);let r=new _n(tr,er,t,e);r.layers=this.layers,this.add(r);let o=new _n(tr,er,t,e);o.layers=this.layers,this.add(o);let a=new _n(tr,er,t,e);a.layers=this.layers,this.add(a);let l=new _n(tr,er,t,e);l.layers=this.layers,this.add(l);let h=new _n(tr,er,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_o=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=rm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function rm(){this._document.hidden===!1&&this.reset()}var gu="\\[\\]\\.:\\/",om=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",am="[^"+gu.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",xu),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),dm=new RegExp("^"+lm+cm+hm+um+"$"),fm=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],qh=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(i)||Ia.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;te("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=qh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function yu(s,t,e,n){let i=pm(n);switch(e){case ru:return s*t;case vl:return s*t/i.components*i.byteLength;case El:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case Sl:return s*t*2/i.components*i.byteLength;case ou:return s*t*3/i.components*i.byteLength;case di:return s*t*4/i.components*i.byteLength;case bl:return s*t*4/i.components*i.byteLength;case Lo:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Al:return Math.max(s,16)*Math.max(t,8)/4;case wl:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Cl:case Pl:case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Il:case zo:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case $l:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fo:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(s){switch(s){case Un:case eu:return{byteLength:1,components:1};case yr:case nu:case fn:return{byteLength:2,components:1};case Ml:case _l:return{byteLength:2,components:4};case ui:case yl:case In:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vm(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let u=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let y=d[f],m=d[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let m=d[p];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Em,alphahash_pars_fragment:Sm,alphamap_fragment:bm,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Rm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:zm,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Om,color_fragment:km,color_pars_fragment:Gm,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:Qm,envmap_fragment:jm,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:yg,lights_physical_pars_fragment:Mg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:Eg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Rg,map_fragment:Ag,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:zg,morphtarget_pars_vertex:Fg,morphtarget_vertex:Bg,normal_fragment_begin:Hg,normal_fragment_maps:Og,normal_pars_fragment:kg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Kg,project_vertex:Qg,dithering_fragment:jg,dithering_pars_fragment:tx,roughnessmap_fragment:ex,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:dx,tonemapping_fragment:fx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:_x,background_vert:vx,background_frag:Ex,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:wx,cube_frag:Tx,depth_vert:Rx,depth_frag:Ax,distance_vert:Cx,distance_frag:Px,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:zx,meshlambert_vert:Fx,meshlambert_frag:Bx,meshmatcap_vert:Hx,meshmatcap_frag:Ox,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:$x,shadow_vert:Kx,shadow_frag:Qx,sprite_vert:jx,sprite_frag:ty},ko=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ao(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ki});r.uniforms.tEquirect.value=e;let o=new J(i,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=Rn),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gr(1,10,null),this._boxMesh=new J(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(s,t,e){return new ko(s,{minFilter:Is,generateMipmaps:t,type:fn,colorSpace:Qr,depthBuffer:e})}function Sr(s,t,e){return new Be({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ye,blending:ki,depthTest:!1,depthWrite:!1})}function qf(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yf(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ey=256,Zf=256,ny=512,vu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Bo(6/r),16),ey),a=Math.min(2*o,Zf),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sc(o,!1,!1),n.texture.minFilter=Rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=iy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Gi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bo(i),Zf),ny);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function iy(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ft(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ec={r:0,b:0,g:0},sy=new Me,pp=new ne;pp.set(-1,0,0,0,1,0,0,0,1);function ry(s,t,e,n,i,r){let o=new ft(0),a=i===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function y(z){let A=z.isScene===!0?z.background:null;if(A&&A.isTexture){let M=A.mapping;(M===Gi||M===ls||M===Po||M===Io)&&z.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(z):A=t.get(A)}return A}function m(z){let A=z.background,M=f.get(z);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},f.set(z,M));let _=z.backgroundBlurriness;if(M.texture!==A||M.version!==A.pmremVersion||M.blurriness!==_){let L=A.image;if(!(L&&(A.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new vu(s)),M.renderTarget=p.fromTexture(A,_,M.renderTarget),M.texture!==A&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),A.addEventListener("dispose",M.onTextureDispose),M.texture=A),M.version=A.pmremVersion,M.blurriness=_}return M.renderTarget.texture}function g(z){let A=!1,M=y(z);M===null?U(o,a):M&&M.isColor&&(U(M,1),A=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(z,A){let M=y(A);M&&M.isCubeTexture?(h===void 0&&(h=new J(new Bt(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(pp),h.material.toneMapped=ge.getTransfer(M.colorSpace)!==Ee,(c!==M||u!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=M,u=M.version,d=s.toneMapping),h.layers.enableAll(),z.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new J(new Ce(2,2),new Be({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),z.unshift(l,l.geometry,l.material,0,0,null))}function U(z,A){z.getRGB(ec,mu(s)),e.buffers.color.setClear(ec.r,ec.g,ec.b,A,r)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(z,A=1){o.set(z),a=A,U(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(z){a=z,U(o,a)},render:g,addToRenderList:v,dispose:C}}function oy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(F,q,k,V,K){let ot=!1,Z=u(F,V,k,q);r!==Z&&(r=Z,h(r.object)),ot=f(F,V,k,K),ot&&p(F,V,k,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,C(F,q,k,V),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function h(F){return s.bindVertexArray(F)}function c(F){return s.deleteVertexArray(F)}function u(F,q,k,V){let K=V.wireframe===!0,ot=n[q.id];ot===void 0&&(ot={},n[q.id]=ot);let Z=F.isInstancedMesh===!0?F.id:0,lt=ot[Z];lt===void 0&&(lt={},ot[Z]=lt);let it=lt[k.id];it===void 0&&(it={},lt[k.id]=it);let at=it[K];return at===void 0&&(at=d(l()),it[K]=at),at}function d(F){let q=[],k=[],V=[];for(let K=0;K<e;K++)q[K]=0,k[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:k,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,q,k,V){let K=r.attributes,ot=q.attributes,Z=0,lt=k.getAttributes();for(let it in lt)if(lt[it].location>=0){let st=K[it],Ct=ot[it];if(Ct===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(Ct=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(Ct=F.instanceColor)),st===void 0||st.attribute!==Ct||Ct&&st.data!==Ct.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function p(F,q,k,V){let K={},ot=q.attributes,Z=0,lt=k.getAttributes();for(let it in lt)if(lt[it].location>=0){let st=ot[it];st===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(st=F.instanceColor));let Ct={};Ct.attribute=st,st&&st.data&&(Ct.data=st.data),K[it]=Ct,Z++}r.attributes=K,r.attributesNum=Z,r.index=V}function y(){let F=r.newAttributes;for(let q=0,k=F.length;q<k;q++)F[q]=0}function m(F){g(F,0)}function g(F,q){let k=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;k[F]=1,V[F]===0&&(s.enableVertexAttribArray(F),V[F]=1),K[F]!==q&&(s.vertexAttribDivisor(F,q),K[F]=q)}function v(){let F=r.newAttributes,q=r.enabledAttributes;for(let k=0,V=q.length;k<V;k++)q[k]!==F[k]&&(s.disableVertexAttribArray(k),q[k]=0)}function U(F,q,k,V,K,ot,Z){Z===!0?s.vertexAttribIPointer(F,q,k,K,ot):s.vertexAttribPointer(F,q,k,V,K,ot)}function C(F,q,k,V){y();let K=V.attributes,ot=k.getAttributes(),Z=q.defaultAttributeValues;for(let lt in ot){let it=ot[lt];if(it.location>=0){let at=K[lt];if(at===void 0&&(lt==="instanceMatrix"&&F.instanceMatrix&&(at=F.instanceMatrix),lt==="instanceColor"&&F.instanceColor&&(at=F.instanceColor)),at!==void 0){let st=at.normalized,Ct=at.itemSize,le=t.get(at);if(le===void 0)continue;let ht=le.buffer,x=le.type,P=le.bytesPerElement,R=x===s.INT||x===s.UNSIGNED_INT||at.gpuType===yl;if(at.isInterleavedBufferAttribute){let w=at.data,E=w.isInterleavedBuffer===!0?w.stride:w.itemSize,S=at.offset;if(w.isInstancedInterleavedBuffer||w.isInstancedBufferAttribute){for(let b=0;b<it.locationSize;b++)g(it.location+b,w.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let b=0;b<it.locationSize;b++)m(it.location+b);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let b=0;b<it.locationSize;b++)U(it.location+b,Ct/it.locationSize,x,st,E*P,(S+Ct/it.locationSize*b)*P,R)}else{if(at.isInstancedBufferAttribute){for(let w=0;w<it.locationSize;w++)g(it.location+w,at.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let w=0;w<it.locationSize;w++)m(it.location+w);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let w=0;w<it.locationSize;w++)U(it.location+w,Ct/it.locationSize,x,st,Ct*P,Ct/it.locationSize*w*P,R)}}else if(Z!==void 0){let st=Z[lt];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(it.location,st);break;case 3:s.vertexAttrib3fv(it.location,st);break;case 4:s.vertexAttrib4fv(it.location,st);break;default:s.vertexAttrib1fv(it.location,st)}}}}v()}function z(){L();for(let F in n){let q=n[F];for(let k in q){let V=q[k];for(let K in V){let ot=V[K];for(let Z in ot)c(ot[Z].object),delete ot[Z];delete V[K]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let q=n[F.id];for(let k in q){let V=q[k];for(let K in V){let ot=V[K];for(let Z in ot)c(ot[Z].object),delete ot[Z];delete V[K]}}delete n[F.id]}function M(F){for(let q in n){let k=n[q];for(let V in k){let K=k[V];if(K[F.id]===void 0)continue;let ot=K[F.id];for(let Z in ot)c(ot[Z].object),delete ot[Z];delete K[F.id]}}}function _(F){for(let q in n){let k=n[q],V=F.isInstancedMesh===!0?F.id:0,K=k[V];if(K!==void 0){for(let ot in K){let Z=K[ot];for(let lt in Z)c(Z[lt].object),delete Z[lt];delete K[ot]}delete k[V],Object.keys(k).length===0&&delete n[q]}}}function L(){D(),o=!0,r!==i&&(r=i,h(r.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:D,dispose:z,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function ay(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ly(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==di&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let _=M===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Un&&M!==In&&!_&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Jt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),z=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:U,maxFragmentUniforms:C,maxSamples:z,samples:A}}function cy(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ci,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?c(null):h();else{let v=r?0:n,U=v*4,C=g.clippingState||null;l.value=C,C=c(p,d,U,f);for(let z=0;z!==U;++z)C[z]=e[z];g.clippingState=C,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let U=0,C=f;U!==y;++U,C+=4)o.copy(u[U]).applyMatrix4(v,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Jf=256,hy=3,uy=20,mp=256,gp=16,dy=3,fy=new T,py=new ft,Er=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=fy}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(py));let m=new gr(n,i,c);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,Bo(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===ls?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-hy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=my(),this._integrationMaterial=gy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-dy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function my(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function gy(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function xy(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function yy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Po||f===Io)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new ko(p.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",h),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Po||f===Io,y=f===Gi||f===ls;if(p||y){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Er(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Er(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function a(d,f){return f===Po?d.mapping=Gi:f===Io&&(d.mapping=ls),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function My(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Mi("WebGLRenderer: "+n+" extension not supported."),i}}}function _y(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function c(p){let y=p.attributes;for(let m in y)t.update(y[m],s.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,U=m.count>=65535?hr:cr,C=new U(Math.ceil(v/3)*6,1),z=C.array;if(y!==null){let M=y.array;g=y.version;for(let _=0,L=0;_<v;_+=3){let D=M[_+0],F=M[_+1],q=M[_+2];z[L++]=D,z[L++]=F,z[L++]=F,z[L++]=q,z[L++]=q,z[L++]=D}}else{g=m.version;for(let M=0,_=0;M<v;M+=3){let L=M+0,D=M+1,F=M+2;z[_++]=L,z[_++]=D,z[_++]=D,z[_++]=F,z[_++]=F,z[_++]=L}}C.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,C)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let y=i[p].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function vy(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Ey(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sy(s,t,e){let n=new WeakMap,i=new Le;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],U=0;f===!0&&(U=1),p===!0&&(U=2),y===!0&&(U=3);let C=a.attributes.position.count*U,z=1;C>t.maxTextureSize&&(z=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let A=new Float32Array(C*z*4*u),M=new eo(A,C,z,u);M.type=In,M.needsUpdate=!0;let _=U*4;for(let D=0;D<u;D++){let F=m[D],q=g[D],k=v[D],V=C*z*4*D;for(let K=0;K<F.count;K++){let ot=K*_;f===!0&&(i.fromBufferAttribute(F,K),A[V+ot+0]=i.x,A[V+ot+1]=i.y,A[V+ot+2]=i.z,A[V+ot+3]=0),p===!0&&(i.fromBufferAttribute(q,K),A[V+ot+4]=i.x,A[V+ot+5]=i.y,A[V+ot+6]=i.z,A[V+ot+7]=0),y===!0&&(i.fromBufferAttribute(k,K),A[V+ot+8]=i.x,A[V+ot+9]=i.y,A[V+ot+10]=i.z,A[V+ot+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:M,size:new Et(C,z)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function by(s,t,e,n,i){let r=new WeakMap;function o(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var wy={[bo]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function Ty(s,t,e,n,i,r){let o=new sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new Se;c.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new J(c,u),f=new As(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,U=[],C=!1,z=performance.now();this.setSize=function(A,M){o.setSize(A,M),a!==null&&a.setSize(A,M),l!==null&&l.setSize(A,M);for(let _=0;_<U.length;_++){let L=U[_];L.setSize&&L.setSize(A,M)}},this.setEffects=function(A){U=A,C=U.length>0&&U[0].isRenderPass===!0;let M=o.width,_=o.height;U.length>0&&a===null&&(a=new sn(M,_,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(M,_,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&U.some(D=>D.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&h===null&&(h=new Hi(M,_),r===!0&&(h.format=Ri,h.type=Ls)),o.dispose(),o.depthTexture=L?h:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let D=0;D<U.length;D++){let F=U[D];F.setSize&&F.setSize(M,_),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(A,M){if(m||A.toneMapping===Ti&&U.length===0)return!1;if(v=M,M!==null){let _=M.width,L=M.height;(o.width!==_||o.height!==L)&&this.setSize(_,L)}return C===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Ti,!0},this.hasRenderPass=function(){return C},this.end=function(A){A.toneMapping=g,m=!0;let M=performance.now(),_=(M-z)/1e3;z=M;let L=o,D=a;for(let F=0;F<U.length;F++){let q=U[F];q.enabled!==!1&&(q.render(A,D,L,_),q.needsSwap!==!1&&(L=D,D=D===a?l:a))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,u.defines={},ge.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let F=wy[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,A.setRenderTarget(v),A.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var xp=new An,yp=new Hi(1,1),Mp=new lo(1),_p=new eo,vp=new Xa,Ep=new ao,$f=[],Kf=[],Qf=new Float32Array(16),jf=new Float32Array(9),tp=new Float32Array(4);function br(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=$f[i];if(r===void 0&&(r=new Float32Array(i),$f[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function rn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function on(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oc(s,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ry(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ay(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2fv(this.addr,t),on(e,t)}}function Cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;s.uniform3fv(this.addr,t),on(e,t)}}function Py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4fv(this.addr,t),on(e,t)}}function Iy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;tp.set(n),s.uniformMatrix2fv(this.addr,!1,tp),on(e,n)}}function Ly(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;jf.set(n),s.uniformMatrix3fv(this.addr,!1,jf),on(e,n)}}function Dy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Qf.set(n),s.uniformMatrix4fv(this.addr,!1,Qf),on(e,n)}}function Ny(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2iv(this.addr,t),on(e,t)}}function zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3iv(this.addr,t),on(e,t)}}function Fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4iv(this.addr,t),on(e,t)}}function By(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;s.uniform2uiv(this.addr,t),on(e,t)}}function Oy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;s.uniform3uiv(this.addr,t),on(e,t)}}function ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;s.uniform4uiv(this.addr,t),on(e,t)}}function ac(s){return s.version===0&&(s.compareFunction=cu,s.needsUpdate=!0),s}function Gy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ac(yp):r=xp,e.setTexture2D(t||r,i)}function Vy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vp,i)}function Wy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ac(Mp):r=Ep,e.setTextureCube(t||r,i)}function Xy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_p,i)}function qy(s){switch(s){case 5126:return Ry;case 35664:return Ay;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return zy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return Hy;case 36295:return Oy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(s,t){s.uniform1fv(this.addr,t)}function Zy(s,t){let e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function Jy(s,t){let e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function $y(s,t){let e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function Ky(s,t){let e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qy(s,t){let e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jy(s,t){let e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tM(s,t){s.uniform1iv(this.addr,t)}function eM(s,t){s.uniform2iv(this.addr,t)}function nM(s,t){s.uniform3iv(this.addr,t)}function iM(s,t){s.uniform4iv(this.addr,t)}function sM(s,t){s.uniform1uiv(this.addr,t)}function rM(s,t){s.uniform2uiv(this.addr,t)}function oM(s,t){s.uniform3uiv(this.addr,t)}function aM(s,t){s.uniform4uiv(this.addr,t)}function lM(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ac(yp):o=xp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function cM(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vp,r[o])}function hM(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ac(Mp):o=Ep;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function uM(s,t,e){let n=this.cache,i=t.length,r=oc(e,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_p,r[o])}function dM(s){switch(s){case 5126:return Yy;case 35664:return Zy;case 35665:return Jy;case 35666:return $y;case 35674:return Ky;case 35675:return Qy;case 35676:return jy;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qy(e.type)}},Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dM(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function ep(s,t){s.seq.push(t),s.map[t.id]=t}function fM(s,t,e){let n=s.name,i=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){ep(e,h===void 0?new Eu(a,s,t):new Su(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new bu(a),ep(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function np(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var pM=37297,mM=0;function gM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ip=new ne;function xM(s){ge._getMatrix(ip,ge.workingColorSpace,s);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case jr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function sp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gM(s.getShaderSource(t),a)}else return r}function yM(s,t){let e=xM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MM={[bo]:"Linear",[wo]:"Reinhard",[To]:"Cineon",[Ps]:"ACESFilmic",[Ao]:"AgX",[Co]:"Neutral",[Ro]:"Custom"};function _M(s,t){let e=MM[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new T;function vM(){ge.getLuminanceCoefficients(nc);let s=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function SM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Oo(s){return s!==""}function rp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(s){return s.replace(wM,TM)}function TM(s,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wu(e)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(s){return s.replace(RM,AM)}function AM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function lp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var CM={[Eo]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function PM(s){return CM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[ls]:"ENVMAP_MODE_REFRACTION"};function LM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[So]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function NM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":DM[s.combine]||"ENVMAP_BLENDING_NONE"}function UM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=PM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=LM(e),u=NM(e),d=EM(e),f=SM(r),p=i.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(y=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ti?_M("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),vM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=wu(o),o=rp(o,e),o=op(o,e),a=wu(a),a=rp(a,e),a=op(a,e),o=ap(o),a=ap(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,U=g+m+a,C=np(i,i.VERTEX_SHADER,v),z=np(i,i.FRAGMENT_SHADER,U);i.attachShader(p,C),i.attachShader(p,z),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function A(D){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",q=i.getShaderInfoLog(C)||"",k=i.getShaderInfoLog(z)||"",V=F.trim(),K=q.trim(),ot=k.trim(),Z=!0,lt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,C,z);else{let it=sp(i,C,"vertex"),at=sp(i,z,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+it+`
`+at)}else V!==""?Jt("WebGLProgram: Program Info Log:",V):(K===""||ot==="")&&(lt=!1);lt&&(D.diagnostics={runnable:Z,programLog:V,vertexShader:{log:K,prefix:y},fragmentShader:{log:ot,prefix:m}})}i.deleteShader(C),i.deleteShader(z),M=new vr(i,p),_=bM(i,p)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,pM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=z,this}var zM=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=zM++,this.code=t,this.usedTimes=0}};function FM(s){return s===cs||s===zo||s===Fo}function BM(s,t,e,n,i,r){let o=new no,a=new Tu,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,_,L,D,F,q){let k=D.fog,V=F.geometry,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,ot=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Z=t.get(M.envMap||K,ot),lt=d[M.type],it=n.precision;M.precision!==null&&(it=n.getMaxPrecision(M.precision),it!==M.precision&&Jt("WebGLProgram.getParameters:",M.precision,"not supported, using",it,"instead."));let at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=at!==void 0?at.length:0,Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let le,ht,x,P;if(lt){let Nt=Ci[lt];le=Nt.vertexShader,ht=Nt.fragmentShader}else{le=M.vertexShader,ht=M.fragmentShader;let Nt=a.getVertexShaderStage(M),ue=a.getFragmentShaderStage(M);a.update(M,Nt,ue),x=Nt.id,P=ue.id}let R=s.getRenderTarget(),w=s.state.buffers.depth.getReversed(),E=F.isInstancedMesh===!0,S=F.isBatchedMesh===!0,b=!!M.map,B=!!M.matcap,X=!!Z,tt=X&&Z.isPMREMTexture===!0,yt=!!M.aoMap,zt=!!M.lightMap,Lt=!!M.bumpMap&&M.wireframe===!1,qt=!!M.normalMap,De=!!M.displacementMap,xe=!!M.emissiveMap,Pe=!!M.metalnessMap,un=!!M.roughnessMap,Xn=M.anisotropy>0,$=M.clearcoat>0,qn=M.diffuseRoughness>0,Oe=M.dispersion>0,ke=M.retroreflectivity>0,wt=M.iridescence>0,tn=M.sheen>0,Qt=M.transmission>0,ie=Xn&&!!M.anisotropyMap,H=$&&!!M.clearcoatMap,I=$&&!!M.clearcoatNormalMap,Q=$&&!!M.clearcoatRoughnessMap,mt=qn&&!!M.diffuseRoughnessMap,dt=wt&&!!M.iridescenceMap,St=wt&&!!M.iridescenceThicknessMap,Tt=tn&&!!M.sheenColorMap,ct=tn&&!!M.sheenRoughnessMap,ut=!!M.specularMap,bt=!!M.specularColorMap,Ht=!!M.specularIntensityMap,W=Qt&&!!M.transmissionMap,rt=Qt&&!!M.thicknessMap,gt=!!M.gradientMap,_t=!!M.alphaMap,Pt=M.alphaTest>0,Dt=!!M.alphaHash,jt=!!M.extensions,xt=Ti;M.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xt=s.toneMapping);let ce=tt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Xt={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:ht,defines:M.defines,customVertexShaderID:x,customFragmentShaderID:P,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:it,batching:S,batchingColor:S&&F._colorsTexture!==null,instancing:E,instancingColor:E&&F.instanceColor!==null,instancingMorph:E&&F.morphTexture!==null,outputColorSpace:R===null?s.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:b,matcap:B,envMap:X,envMapMode:X&&Z.mapping,envMapPMREM:tt,envMapMaxLod:tt?ce.length-1:null,envMapSize:tt?ce[0].width:null,aoMap:yt,lightMap:zt,bumpMap:Lt,normalMap:qt,displacementMap:De,emissiveMap:xe,normalMapObjectSpace:qt&&M.normalMapType===Cf,normalMapTangentSpace:qt&&M.normalMapType===Mr,packedNormalMap:qt&&M.normalMapType===Mr&&FM(M.normalMap.format),metalnessMap:Pe,roughnessMap:un,anisotropy:Xn,anisotropyMap:ie,clearcoat:$,clearcoatMap:H,clearcoatNormalMap:I,clearcoatRoughnessMap:Q,diffuseRoughness:qn,diffuseRoughnessMap:mt,dispersion:Oe,retroreflection:ke,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:St,sheen:tn,sheenColorMap:Tt,sheenRoughnessMap:ct,specularMap:ut,specularColorMap:bt,specularIntensityMap:Ht,transmission:Qt,transmissionMap:W,thicknessMap:rt,gradientMap:gt,opaque:M.transparent===!1&&M.blending===wi&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Dt,combine:M.combine,mapUv:b&&f(M.map.channel),aoMapUv:yt&&f(M.aoMap.channel),lightMapUv:zt&&f(M.lightMap.channel),bumpMapUv:Lt&&f(M.bumpMap.channel),normalMapUv:qt&&f(M.normalMap.channel),displacementMapUv:De&&f(M.displacementMap.channel),emissiveMapUv:xe&&f(M.emissiveMap.channel),metalnessMapUv:Pe&&f(M.metalnessMap.channel),roughnessMapUv:un&&f(M.roughnessMap.channel),anisotropyMapUv:ie&&f(M.anisotropyMap.channel),clearcoatMapUv:H&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(M.sheenRoughnessMap.channel),specularMapUv:ut&&f(M.specularMap.channel),specularColorMapUv:bt&&f(M.specularColorMap.channel),specularIntensityMapUv:Ht&&f(M.specularIntensityMap.channel),transmissionMapUv:W&&f(M.transmissionMap.channel),thicknessMapUv:rt&&f(M.thicknessMap.channel),alphaMapUv:_t&&f(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(qt||Xn),vertexNormals:!!V.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(b||_t),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&qt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:w,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Ct,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:b&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===oe,flipSided:M.side===Ye,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:jt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&M.extensions.multiDraw===!0||S)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)_.push(L),_.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(m(_,M),g(_,M)),_.push(M.customProgramCacheKey),_.join()}function m(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapPMREM),M.push(_.envMapMaxLod),M.push(_.envMapSize),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.diffuseRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.numSunLights),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numSunLightShadows),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbeGrids),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function g(M,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let _=d[M.type],L;if(_){let D=Ci[_];L=Wi.clone(D.uniforms)}else L=M.uniforms;return L}function U(M,_){let L=c.get(_);return L!==void 0?++L.usedTimes:(L=new UM(s,_,M,i),h.push(L),c.set(_,L)),L}function C(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),c.delete(M.cacheKey),M.destroy()}}function z(M){a.remove(M)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:U,releaseProgram:C,releaseShaderCache:z,programs:h,dispose:A}}function HM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function OM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function cp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function hp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,y,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let U=a(d,f,p,y,m,g);p.transmission>0?n.push(U):p.transparent===!0?i.push(U):e.push(U)}function h(d,f,p,y,m,g){let v=a(d,f,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function c(d,f){e.length>1&&e.sort(d||OM),n.length>1&&n.sort(f||cp),i.length>1&&i.sort(f||cp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:u,sort:c}}function kM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new hp,s.set(n,[o])):i>=r.length?(o=new hp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function GM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new T,color:new ft};break;case"SpotLight":e={position:new T,direction:new T,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new T,halfWidth:new T,halfHeight:new T};break}return s[t.id]=e,e}}}function VM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var WM=0;function XM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qM(s){let t=new GM,e=VM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new T,r=new Me,o=new Me;function a(h){let c=0,u=0,d=0,f=0,p=0,y=0,m=0,g=0,v=0,U=0,C=0,z=0,A=0,M=0,_=0,L=0;h.sort(XM);for(let F=0,q=h.length;F<q;F++){let k=h[F],V=k.color,K=k.intensity,ot=k.distance,Z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===cs?Z=k.shadow.map.texture:Z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)c+=V.r*K,u+=V.g*K,d+=V.b*K;else if(k.isSunLight){let lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let it=k.shadow,at=e.get(k);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[p]=at,n.sunShadowMap[p]=Z;let st=it.getViewportCount();for(let Ct=0;Ct<st;Ct++)n.sunShadowMatrix[y+Ct]=it.getMatrix(Ct),n.sunShadowCascade[y+Ct]=it._cascadeData[Ct];y+=st,p++}n.sun[f]=lt,f++}else if(k.isDirectionalLight){let lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let it=k.shadow,at=e.get(k);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=k.shadow.matrix,z++}n.directional[m]=lt,m++}else if(k.isSpotLight){let lt=t.get(k);lt.position.setFromMatrixPosition(k.matrixWorld),lt.color.copy(V).multiplyScalar(K),lt.distance=ot,lt.coneCos=Math.cos(k.angle),lt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),lt.decay=k.decay,n.spot[v]=lt;let it=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,it.updateMatrices(k),k.castShadow&&L++),n.spotLightMatrix[v]=it.matrix,k.castShadow){let at=e.get(k);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=Z,M++}v++}else if(k.isRectAreaLight){let lt=t.get(k);lt.color.copy(V).multiplyScalar(K),lt.halfWidth.set(k.width*.5,0,0),lt.halfHeight.set(0,k.height*.5,0),n.rectArea[U]=lt,U++}else if(k.isPointLight){let lt=t.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity),lt.distance=k.distance,lt.decay=k.decay,k.castShadow){let it=k.shadow,at=e.get(k);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=k.shadow.matrix,A++}n.point[g]=lt,g++}else if(k.isHemisphereLight){let lt=t.get(k);lt.skyColor.copy(k.color).multiplyScalar(K),lt.groundColor.copy(k.groundColor).multiplyScalar(K),n.hemi[C]=lt,C++}}U>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==U||D.hemiLength!==C||D.numSunShadows!==p||D.numDirectionalShadows!==z||D.numPointShadows!==A||D.numSpotShadows!==M||D.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=U,n.point.length=g,n.hemi.length=C,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+_-L,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=L,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=U,D.hemiLength=C,D.numSunShadows=p,D.numDirectionalShadows=z,D.numPointShadows=A,D.numSpotShadows=M,D.numSpotMaps=_,n.version=WM++)}function l(h,c){let u=0,d=0,f=0,p=0,y=0,m=0,g=c.matrixWorldInverse;for(let v=0,U=h.length;v<U;v++){let C=h[v];if(C.isSunLight){let z=n.sun[u];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(g),u++}else if(C.isDirectionalLight){let z=n.directional[d];z.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(i),z.direction.transformDirection(g),d++}else if(C.isSpotLight){let z=n.spot[p];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(g),z.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(i),z.direction.transformDirection(g),p++}else if(C.isRectAreaLight){let z=n.rectArea[y];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),y++}else if(C.isPointLight){let z=n.point[f];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){let z=n.hemi[m];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function up(s){let t=new qM(s),e=[],n=[],i=[];function r(u){c.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function YM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new up(s),t.set(i,[a])):r>=o.length?(a=new up(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`,$M=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],KM=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],dp=new Me,Ho=new T,_u=new T;function QM(s,t,e){let n=new es,i=new Et,r=new Et,o=new Le,a=new sl,l=new rl,h={},c=e.maxTextureSize,u={[as]:Ye,[Ye]:as,[oe]:oe},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let g=this.type;this.render=function(A,M,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===of&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let L=s.getRenderTarget(),D=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),q=s.state;q.setBlending(ki),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let k=g!==this.type;k&&M.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=A.length;V<K;V++){let ot=A[V],Z=ot.shadow;if(Z===void 0){Jt("WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let lt=Z.getFrameExtents();i.multiply(lt),r.copy(Z.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/lt.x),i.x=r.x*lt.x,Z.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/lt.y),i.y=r.y*lt.y,Z.mapSize.y=r.y));let it=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=it,Z.map===null||k===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===xr){if(ot.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new sn(i.x,i.y,{format:cs,type:fn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),Z.map.texture.name=ot.name+".shadowMap",Z.map.depthTexture=new Hi(i.x,i.y,In),Z.map.depthTexture.name=ot.name+".shadowMapDepth",Z.map.depthTexture.format=_i,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=We,Z.map.depthTexture.magFilter=We}else ot.isPointLight?(Z.map=new ko(i.x),Z.map.depthTexture=new lo(i.x,ui)):(Z.map=new sn(i.x,i.y),Z.map.depthTexture=new Hi(i.x,i.y,ui)),Z.map.depthTexture.name=ot.name+".shadowMap",Z.map.depthTexture.format=_i,this.type===Eo?(Z.map.depthTexture.compareFunction=it?lu:au,Z.map.depthTexture.minFilter=Rn,Z.map.depthTexture.magFilter=Rn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=We,Z.map.depthTexture.magFilter=We);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let at=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ot.isPointLight!==!0&&Z.updateMatrices(ot,_);let st=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:_.layers;for(let Ct=0;Ct<at;Ct++){let le=Z.getCamera(Ct);if(ot.isPointLight){let ht=Z.camera,x=Z.matrix,P=ot.distance||ht.far;P!==ht.far&&(ht.far=P,ht.updateProjectionMatrix()),Ho.setFromMatrixPosition(ot.matrixWorld),ht.position.copy(Ho),_u.copy(ht.position),_u.add($M[Ct]),ht.up.copy(KM[Ct]),ht.lookAt(_u),ht.updateMatrixWorld(),x.makeTranslation(-Ho.x,-Ho.y,-Ho.z),dp.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(dp,ht.coordinateSystem,ht.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,Ct),s.clear();else{Ct===0&&(s.setRenderTarget(Z.map),s.clear());let ht=Z.getViewport(Ct);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),q.viewport(o)}n=Z.getFrustum(Ct),C(M,_,le,ot,st,this.type)}Z.isPointLightShadow!==!0&&this.type===xr&&v(Z,_),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,D,F)};function v(A,M){let _=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new sn(i.x,i.y,{format:cs,type:fn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(M,null,_,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(M,null,_,f,y,null)}function U(A,M,_,L){let D=null,F=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)D=F;else if(D=_.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let q=D.uuid,k=M.uuid,V=h[q];V===void 0&&(V={},h[q]=V);let K=V[k];K===void 0&&(K=D.clone(),V[k]=K,M.addEventListener("dispose",z)),D=K}if(D.visible=M.visible,D.wireframe=M.wireframe,L===xr?D.side=M.shadowSide!==null?M.shadowSide:M.side:D.side=M.shadowSide!==null?M.shadowSide:u[M.side],D.alphaMap=M.alphaMap,D.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,D.map=M.map,D.clipShadows=M.clipShadows,D.clippingPlanes=M.clippingPlanes,D.clipIntersection=M.clipIntersection,D.displacementMap=M.displacementMap,D.displacementScale=M.displacementScale,D.displacementBias=M.displacementBias,D.wireframeLinewidth=M.wireframeLinewidth,D.linewidth=M.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let q=s.properties.get(D);q.light=_}return D}function C(A,M,_,L,D,F){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===xr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let V=t.update(A),K=A.material;if(Array.isArray(K)){let ot=V.groups;for(let Z=0,lt=ot.length;Z<lt;Z++){let it=ot[Z],at=K[it.materialIndex];if(at&&at.visible){let st=U(A,at,L,F);A.onBeforeShadow(s,A,M,_,V,st,it),s.renderBufferDirect(_,null,V,st,A,it),A.onAfterShadow(s,A,M,_,V,st,it)}}}else if(K.visible){let ot=U(A,K,L,F);A.onBeforeShadow(s,A,M,_,V,ot,null),s.renderBufferDirect(_,null,V,ot,A,null),A.onAfterShadow(s,A,M,_,V,ot,null)}}let k=A.children;for(let V=0,K=k.length;V<K;V++)C(k[V],M,_,L,D,F)}function z(A){A.target.removeEventListener("dispose",z);for(let _ in h){let L=h[_],D=A.target.uuid;D in L&&(L[D].dispose(),delete L[D])}}}function jM(s,t){function e(){let W=!1,rt=new Le,gt=null,_t=new Le(0,0,0,0);return{setMask:function(Pt){gt!==Pt&&!W&&(s.colorMask(Pt,Pt,Pt,Pt),gt=Pt)},setLocked:function(Pt){W=Pt},setClear:function(Pt,Dt,jt,xt,ce){ce===!0&&(Pt*=xt,Dt*=xt,jt*=xt),rt.set(Pt,Dt,jt,xt),_t.equals(rt)===!1&&(s.clearColor(Pt,Dt,jt,xt),_t.copy(rt))},reset:function(){W=!1,gt=null,_t.set(-1,0,0,0)}}}function n(){let W=!1,rt=!1,gt=null,_t=null,Pt=null;return{setReversed:function(Dt){if(rt!==Dt){let jt=t.get("EXT_clip_control");Dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),rt=Dt;let xt=Pt;Pt=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(Dt){Dt?w(s.DEPTH_TEST):E(s.DEPTH_TEST)},setMask:function(Dt){gt!==Dt&&!W&&(s.depthMask(Dt),gt=Dt)},setFunc:function(Dt){if(rt&&(Dt=Of[Dt]),_t!==Dt){switch(Dt){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Dt}},setLocked:function(Dt){W=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,rt&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){W=!1,gt=null,_t=null,Pt=null,rt=!1}}}function i(){let W=!1,rt=null,gt=null,_t=null,Pt=null,Dt=null,jt=null,xt=null,ce=null;return{setTest:function(Xt){W||(Xt?w(s.STENCIL_TEST):E(s.STENCIL_TEST))},setMask:function(Xt){rt!==Xt&&!W&&(s.stencilMask(Xt),rt=Xt)},setFunc:function(Xt,Nt,ue){(gt!==Xt||_t!==Nt||Pt!==ue)&&(s.stencilFunc(Xt,Nt,ue),gt=Xt,_t=Nt,Pt=ue)},setOp:function(Xt,Nt,ue){(Dt!==Xt||jt!==Nt||xt!==ue)&&(s.stencilOp(Xt,Nt,ue),Dt=Xt,jt=Nt,xt=ue)},setLocked:function(Xt){W=Xt},setClear:function(Xt){ce!==Xt&&(s.clearStencil(Xt),ce=Xt)},reset:function(){W=!1,rt=null,gt=null,_t=null,Pt=null,Dt=null,jt=null,xt=null,ce=null}}}let r=new e,o=new n,a=new i,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,U=null,C=null,z=null,A=null,M=null,_=new ft(0,0,0),L=0,D=!1,F=null,q=null,k=null,V=null,K=null,ot=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(it)[1]),Z=lt>=1):it.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Z=lt>=2);let at=null,st={},Ct=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),ht=new Le().fromArray(Ct),x=new Le().fromArray(le);function P(W,rt,gt,_t){let Pt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(W,Dt),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<gt;jt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(rt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Dt}let R={};R[s.TEXTURE_2D]=P(s.TEXTURE_2D,s.TEXTURE_2D,1),R[s.TEXTURE_CUBE_MAP]=P(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[s.TEXTURE_2D_ARRAY]=P(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),R[s.TEXTURE_3D]=P(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),w(s.DEPTH_TEST),o.setFunc(ir),qt(!1),De(Zh),w(s.CULL_FACE),zt(ki);function w(W){c[W]!==!0&&(s.enable(W),c[W]=!0)}function E(W){c[W]!==!1&&(s.disable(W),c[W]=!1)}function S(W,rt){return W===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===rt&&d[s.READ_FRAMEBUFFER]===rt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,rt),d[s.DRAW_FRAMEBUFFER]=rt,d[s.READ_FRAMEBUFFER]=rt,!0):d[W]===rt?!1:(s.bindFramebuffer(W,rt),d[W]=rt,!0)}function b(W){return W===s.FRAMEBUFFER&&(W=s.DRAW_FRAMEBUFFER),d[W]||null}function B(W,rt){let gt=p,_t=!1;if(W){gt=f.get(rt),gt===void 0&&(gt=[],f.set(rt,gt));let Pt=W.textures;if(gt.length!==Pt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,jt=Pt.length;Dt<jt;Dt++)gt[Dt]=s.COLOR_ATTACHMENT0+Dt;gt.length=Pt.length,_t=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(gt)}function X(W){return y!==W?(s.useProgram(W),y=W,!0):!1}let tt={[Cs]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[cf]:s.FUNC_REVERSE_SUBTRACT};tt[hf]=s.MIN,tt[uf]=s.MAX;let yt={[df]:s.ZERO,[ff]:s.ONE,[pf]:s.SRC_COLOR,[Kh]:s.SRC_ALPHA,[_f]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[gf]:s.DST_ALPHA,[mf]:s.ONE_MINUS_SRC_COLOR,[Qh]:s.ONE_MINUS_SRC_ALPHA,[Mf]:s.ONE_MINUS_DST_COLOR,[xf]:s.ONE_MINUS_DST_ALPHA,[vf]:s.CONSTANT_COLOR,[Ef]:s.ONE_MINUS_CONSTANT_COLOR,[Sf]:s.CONSTANT_ALPHA,[bf]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(W,rt,gt,_t,Pt,Dt,jt,xt,ce,Xt){if(W===ki){m===!0&&(E(s.BLEND),m=!1);return}if(m===!1&&(w(s.BLEND),m=!0),W!==af){if(W!==g||Xt!==D){if((v!==Cs||z!==Cs)&&(s.blendEquation(s.FUNC_ADD),v=Cs,z=Cs),Xt)switch(W){case wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFunc(s.ONE,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:te("WebGLState: Invalid blending: ",W);break}else switch(W){case wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ae:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",W);break}U=null,C=null,A=null,M=null,_.set(0,0,0),L=0,g=W,D=Xt}return}Pt=Pt||rt,Dt=Dt||gt,jt=jt||_t,(rt!==v||Pt!==z)&&(s.blendEquationSeparate(tt[rt],tt[Pt]),v=rt,z=Pt),(gt!==U||_t!==C||Dt!==A||jt!==M)&&(s.blendFuncSeparate(yt[gt],yt[_t],yt[Dt],yt[jt]),U=gt,C=_t,A=Dt,M=jt),(xt.equals(_)===!1||ce!==L)&&(s.blendColor(xt.r,xt.g,xt.b,ce),_.copy(xt),L=ce),g=W,D=!1}function Lt(W,rt){W.side===oe?E(s.CULL_FACE):w(s.CULL_FACE);let gt=W.side===Ye;rt&&(gt=!gt),qt(gt),W.blending===wi&&W.transparent===!1?zt(ki):zt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let _t=W.stencilWrite;a.setTest(_t),_t&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?w(s.SAMPLE_ALPHA_TO_COVERAGE):E(s.SAMPLE_ALPHA_TO_COVERAGE)}function qt(W){F!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),F=W)}function De(W){W!==sf?(w(s.CULL_FACE),W!==q&&(W===Zh?s.cullFace(s.BACK):W===rf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):E(s.CULL_FACE),q=W}function xe(W){W!==k&&(Z&&s.lineWidth(W),k=W)}function Pe(W,rt,gt){W?(w(s.POLYGON_OFFSET_FILL),(V!==rt||K!==gt)&&(V=rt,K=gt,o.getReversed()&&(rt=-rt,gt=-gt),s.polygonOffset(rt,gt))):E(s.POLYGON_OFFSET_FILL)}function un(W){W?w(s.SCISSOR_TEST):E(s.SCISSOR_TEST)}function Xn(W){W===void 0&&(W=s.TEXTURE0+ot-1),at!==W&&(s.activeTexture(W),at=W)}function $(W,rt,gt){gt===void 0&&(at===null?gt=s.TEXTURE0+ot-1:gt=at);let _t=st[gt];_t===void 0&&(_t={type:void 0,texture:void 0},st[gt]=_t),(_t.type!==W||_t.texture!==rt)&&(at!==gt&&(s.activeTexture(gt),at=gt),s.bindTexture(W,rt||R[W]),_t.type=W,_t.texture=rt)}function qn(){let W=st[at];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Oe(){try{s.compressedTexImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function ke(){try{s.compressedTexImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function wt(){try{s.texSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function tn(){try{s.texSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function Qt(){try{s.compressedTexSubImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function H(){try{s.texStorage2D(...arguments)}catch(W){te("WebGLState:",W)}}function I(){try{s.texStorage3D(...arguments)}catch(W){te("WebGLState:",W)}}function Q(){try{s.texImage2D(...arguments)}catch(W){te("WebGLState:",W)}}function mt(){try{s.texImage3D(...arguments)}catch(W){te("WebGLState:",W)}}function dt(W){return u[W]!==void 0?u[W]:s.getParameter(W)}function St(W,rt){u[W]!==rt&&(s.pixelStorei(W,rt),u[W]=rt)}function Tt(W){ht.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),ht.copy(W))}function ct(W){x.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),x.copy(W))}function ut(W,rt){let gt=h.get(rt);gt===void 0&&(gt=new WeakMap,h.set(rt,gt));let _t=gt.get(W);_t===void 0&&(_t=s.getUniformBlockIndex(rt,W.name),s.uniformBlockBinding(rt,_t,_t),gt.set(W,_t))}function bt(W,rt,gt){let Pt=h.get(rt).get(W);l[Pt]!==gt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,gt),l[Pt]=gt)}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},at=null,st={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,U=null,C=null,z=null,A=null,M=null,_=new ft(0,0,0),L=0,D=!1,F=null,q=null,k=null,V=null,K=null,ht.set(0,0,s.canvas.width,s.canvas.height),x.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:w,disable:E,bindFramebuffer:S,getBoundFramebuffer:b,drawBuffers:B,useProgram:X,setBlending:zt,setMaterial:Lt,setFlipSided:qt,setCullFace:De,setLineWidth:xe,setPolygonOffset:Pe,setScissorTest:un,activeTexture:Xn,bindTexture:$,unbindTexture:qn,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Q,texImage3D:mt,pixelStorei:St,getParameter:dt,updateUBOMapping:ut,uniformBlockBinding:bt,texStorage2D:H,texStorage3D:I,texSubImage2D:wt,texSubImage3D:tn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:ie,scissor:Tt,viewport:ct,reset:Ht}}function t1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(H=>p.delete(H)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,I){return m?new OffscreenCanvas(H,I):to("canvas")}function v(H,I,Q){let mt=1,dt=ie(H);if((dt.width>Q||dt.height>Q)&&(mt=Q/Math.max(dt.width,dt.height)),mt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let St=Math.floor(mt*dt.width),Tt=Math.floor(mt*dt.height);d===void 0&&(d=g(St,Tt));let ct=I?g(St,Tt):d;return ct.width=St,ct.height=Tt,ct.getContext("2d").drawImage(H,0,0,St,Tt),Jt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+St+"x"+Tt+")."),ct}else return"data"in H&&Jt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),H;return H}function U(H){return H.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function C(H){s.generateMipmap(H)}function z(H){return H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?s.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(H,I,Q,mt,dt,St=!1){if(H!==null){if(s[H]!==void 0)return s[H];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Tt;mt&&(Tt=t.get("EXT_texture_norm16"),Tt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=I;if(I===s.RED&&(Q===s.FLOAT&&(ct=s.R32F),Q===s.HALF_FLOAT&&(ct=s.R16F),Q===s.UNSIGNED_BYTE&&(ct=s.R8),Q===s.UNSIGNED_SHORT&&Tt&&(ct=Tt.R16_EXT),Q===s.SHORT&&Tt&&(ct=Tt.R16_SNORM_EXT)),I===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ct=s.R8UI),Q===s.UNSIGNED_SHORT&&(ct=s.R16UI),Q===s.UNSIGNED_INT&&(ct=s.R32UI),Q===s.BYTE&&(ct=s.R8I),Q===s.SHORT&&(ct=s.R16I),Q===s.INT&&(ct=s.R32I)),I===s.RG&&(Q===s.FLOAT&&(ct=s.RG32F),Q===s.HALF_FLOAT&&(ct=s.RG16F),Q===s.UNSIGNED_BYTE&&(ct=s.RG8),Q===s.UNSIGNED_SHORT&&Tt&&(ct=Tt.RG16_EXT),Q===s.SHORT&&Tt&&(ct=Tt.RG16_SNORM_EXT)),I===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ct=s.RG8UI),Q===s.UNSIGNED_SHORT&&(ct=s.RG16UI),Q===s.UNSIGNED_INT&&(ct=s.RG32UI),Q===s.BYTE&&(ct=s.RG8I),Q===s.SHORT&&(ct=s.RG16I),Q===s.INT&&(ct=s.RG32I)),I===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),Q===s.UNSIGNED_INT&&(ct=s.RGB32UI),Q===s.BYTE&&(ct=s.RGB8I),Q===s.SHORT&&(ct=s.RGB16I),Q===s.INT&&(ct=s.RGB32I)),I===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),Q===s.UNSIGNED_INT&&(ct=s.RGBA32UI),Q===s.BYTE&&(ct=s.RGBA8I),Q===s.SHORT&&(ct=s.RGBA16I),Q===s.INT&&(ct=s.RGBA32I)),I===s.RGB&&(Q===s.UNSIGNED_SHORT&&Tt&&(ct=Tt.RGB16_EXT),Q===s.SHORT&&Tt&&(ct=Tt.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),I===s.RGBA){let ut=St?jr:ge.getTransfer(dt);Q===s.FLOAT&&(ct=s.RGBA32F),Q===s.HALF_FLOAT&&(ct=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(ct=ut===Ee?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Tt&&(ct=Tt.RGBA16_EXT),Q===s.SHORT&&Tt&&(ct=Tt.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function M(H,I){let Q;return H?I===null||I===ui||I===Ls?Q=s.DEPTH24_STENCIL8:I===In?Q=s.DEPTH32F_STENCIL8:I===yr&&(Q=s.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ui||I===Ls?Q=s.DEPTH_COMPONENT24:I===In?Q=s.DEPTH_COMPONENT32F:I===yr&&(Q=s.DEPTH_COMPONENT16),Q}function _(H,I){return U(H)===!0||H.isFramebufferTexture&&H.minFilter!==We&&H.minFilter!==Rn?Math.log2(Math.max(I.width,I.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?I.mipmaps.length:1}function L(H){let I=new WeakRef(H);n.get(H).__ref=I,p.add(I),y.register(H,I,I)}function D(H){let I=n.get(H).__ref;I!==void 0&&(p.delete(I),y.unregister(I))}function F(H){k(H.target)}function q(H){V(H.target)}function k(H){H.removeEventListener("dispose",F),D(H),ot(H),H.isVideoTexture&&c.delete(H),H.isHTMLTexture&&u.delete(H)}function V(H){H.removeEventListener("dispose",q),D(H),lt(H)}function K(){for(let H of p){let I=H.deref();I!==void 0&&(I.isRenderTarget===!0?V(I):k(I))}p.clear(),u.clear()}function ot(H){let I=n.get(H);if(I.__webglInit===void 0)return;let Q=H.source,mt=f.get(Q);if(mt){let dt=mt[I.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&Z(H),Object.keys(mt).length===0&&f.delete(Q)}n.remove(H)}function Z(H){let I=n.get(H);s.deleteTexture(I.__webglTexture);let Q=H.source,mt=f.get(Q);delete mt[I.__cacheKey],o.memory.textures--}function lt(H){let I=n.get(H);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Q=H.depthTexture;if(Q&&Q.renderTarget===H&&k(Q),H.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(I.__webglFramebuffer[dt]))for(let St=0;St<I.__webglFramebuffer[dt].length;St++)s.deleteFramebuffer(I.__webglFramebuffer[dt][St]);else s.deleteFramebuffer(I.__webglFramebuffer[dt]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[dt])}else{if(Array.isArray(I.__webglFramebuffer))for(let dt=0;dt<I.__webglFramebuffer.length;dt++)s.deleteFramebuffer(I.__webglFramebuffer[dt]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let dt=0;dt<I.__webglColorRenderbuffer.length;dt++)I.__webglColorRenderbuffer[dt]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[dt]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let mt=H.textures;for(let dt=0,St=mt.length;dt<St;dt++){let Tt=n.get(mt[dt]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(mt[dt])}n.remove(H)}let it=0;function at(){it=0}function st(){return it}function Ct(H){it=H}function le(){let H=it;return H>=i.maxTextures&&Jt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+i.maxTextures),it+=1,H}function ht(H){let I=[];return I.push(H.wrapS),I.push(H.wrapT),I.push(H.wrapR||0),I.push(H.magFilter),I.push(H.minFilter),I.push(H.anisotropy),I.push(H.internalFormat),I.push(H.format),I.push(H.type),I.push(H.generateMipmaps),I.push(H.mipmapsAutoUpdate),I.push(H.premultiplyAlpha),I.push(H.flipY),I.push(H.unpackAlignment),I.push(H.colorSpace),I.join()}function x(H,I){let Q=n.get(H);if(H.isVideoTexture&&tn(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Q.__version!==H.version){let mt=H.image;if(mt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(Q,H,I);return}}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+I)}function P(H,I){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){zt(Q,H,I);return}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+I)}function R(H,I){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){zt(Q,H,I);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+I)}function w(H,I){let Q=n.get(H);if(H.version>0&&Q.__version!==H.version){Lt(Q,H,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+I)}let E={[ws]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[ka]:s.MIRRORED_REPEAT},S={[We]:s.NEAREST,[xl]:s.NEAREST_MIPMAP_NEAREST,[tu]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[Rf]:s.LINEAR_MIPMAP_NEAREST,[Is]:s.LINEAR_MIPMAP_LINEAR},b={[If]:s.NEVER,[cu]:s.ALWAYS,[Lf]:s.LESS,[au]:s.LEQUAL,[Df]:s.EQUAL,[lu]:s.GEQUAL,[Nf]:s.GREATER,[Uf]:s.NOTEQUAL};function B(H,I){let Q=I.magFilter,mt=I.minFilter;if(I.type===In&&I.format!==_i&&I.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((Q!==We||mt!==We&&mt!==xl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=We,mt=mt!==We&&mt!==Rn&&I.mipmaps.length>0?xl:We),s.texParameteri(H,s.TEXTURE_WRAP_S,E[I.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,E[I.wrapT]),(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)&&s.texParameteri(H,s.TEXTURE_WRAP_R,E[I.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,S[Q]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,S[mt]),I.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,b[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===We||I.minFilter!==tu&&I.minFilter!==Is||I.type===In&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(H,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function X(H,I){let Q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,I.addEventListener("dispose",F),L(I));let mt=I.source,dt=f.get(mt);dt===void 0&&(dt={},f.set(mt,dt));let St=ht(I);if(St!==H.__cacheKey){dt[St]===void 0&&(dt[St]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),dt[St].usedTimes++;let Tt=dt[H.__cacheKey];Tt!==void 0&&(dt[H.__cacheKey].usedTimes--,Tt.usedTimes===0&&Z(I)),H.__cacheKey=St,H.__webglTexture=dt[St].texture}return Q}function tt(H,I,Q){return Math.floor(Math.floor(H/Q)/I)}function yt(H,I,Q,mt){let St=H.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,Q,mt,I.data);else{St.sort((Ht,W)=>Ht.start-W.start);let Tt=0;for(let Ht=1;Ht<St.length;Ht++){let W=St[Tt],rt=St[Ht],gt=W.start+W.count,_t=tt(rt.start,I.width,4),Pt=tt(W.start,I.width,4);rt.start<=gt+1&&_t===Pt&&tt(rt.start+rt.count-1,I.width,4)===_t?W.count=Math.max(W.count,rt.start+rt.count-W.start):(++Tt,St[Tt]=rt)}St.length=Tt+1;let ct=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Ht=0,W=St.length;Ht<W;Ht++){let rt=St[Ht],gt=Math.floor(rt.start/4),_t=Math.ceil(rt.count/4),Pt=gt%I.width,Dt=Math.floor(gt/I.width),jt=_t,xt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Dt,jt,xt,Q,mt,I.data)}H.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function zt(H,I,Q){let mt=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(mt=s.TEXTURE_3D);let dt=X(H,I),St=I.source;e.bindTexture(mt,H.__webglTexture,s.TEXTURE0+Q);let Tt=n.get(St);if(St.version!==Tt.__version||dt===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let xt=ge.getPrimaries(ge.workingColorSpace),ce=I.colorSpace===Vi?null:ge.getPrimaries(I.colorSpace),Xt=I.colorSpace===Vi||xt===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let ut=v(I.image,!1,i.maxTextureSize);ut=Qt(I,ut);let bt=r.convert(I.format,I.colorSpace),Ht=r.convert(I.type),W=A(I.internalFormat,bt,Ht,I.normalized,I.colorSpace,I.isVideoTexture);B(mt,I);let rt,gt=I.mipmaps,_t=I.isVideoTexture!==!0,Pt=Tt.__version===void 0||dt===!0,Dt=St.dataReady,jt=_(I,ut);if(I.isDepthTexture)W=M(I.format===Ri,I.type),Pt&&(_t?e.texStorage2D(s.TEXTURE_2D,1,W,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,W,ut.width,ut.height,0,bt,Ht,null));else if(I.isDataTexture)if(gt.length>0){_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,W,gt[0].width,gt[0].height);for(let xt=0,ce=gt.length;xt<ce;xt++)rt=gt[xt],_t?Dt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,rt.width,rt.height,bt,Ht,rt.data):e.texImage2D(s.TEXTURE_2D,xt,W,rt.width,rt.height,0,bt,Ht,rt.data);I.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(s.TEXTURE_2D,jt,W,ut.width,ut.height),Dt&&yt(I,ut,bt,Ht)):e.texImage2D(s.TEXTURE_2D,0,W,ut.width,ut.height,0,bt,Ht,ut.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,W,gt[0].width,gt[0].height,ut.depth);for(let xt=0,ce=gt.length;xt<ce;xt++)if(rt=gt[xt],I.format!==di)if(bt!==null)if(_t){if(Dt)if(I.layerUpdates.size>0){let Xt=yu(rt.width,rt.height,I.format,I.type);for(let Nt of I.layerUpdates){let ue=rt.data.subarray(Nt*Xt/rt.data.BYTES_PER_ELEMENT,(Nt+1)*Xt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,Nt,rt.width,rt.height,1,bt,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,ut.depth,bt,rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xt,W,rt.width,rt.height,ut.depth,0,rt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,ut.depth,bt,Ht,rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,xt,W,rt.width,rt.height,ut.depth,0,bt,Ht,rt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,jt,W,gt[0].width,gt[0].height);for(let xt=0,ce=gt.length;xt<ce;xt++)rt=gt[xt],I.format!==di?bt!==null?_t?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,xt,0,0,rt.width,rt.height,bt,rt.data):e.compressedTexImage2D(s.TEXTURE_2D,xt,W,rt.width,rt.height,0,rt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Dt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,rt.width,rt.height,bt,Ht,rt.data):e.texImage2D(s.TEXTURE_2D,xt,W,rt.width,rt.height,0,bt,Ht,rt.data)}else if(I.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,W,ut.width,ut.height,ut.depth),Dt)if(I.layerUpdates.size>0){let xt=yu(ut.width,ut.height,I.format,I.type);for(let ce of I.layerUpdates){let Xt=ut.data.subarray(ce*xt/ut.data.BYTES_PER_ELEMENT,(ce+1)*xt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,ut.width,ut.height,1,bt,Ht,Xt)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Ht,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,W,ut.width,ut.height,ut.depth,0,bt,Ht,ut.data);else if(I.isData3DTexture)_t?(Pt&&e.texStorage3D(s.TEXTURE_3D,jt,W,ut.width,ut.height,ut.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Ht,ut.data)):e.texImage3D(s.TEXTURE_3D,0,W,ut.width,ut.height,ut.depth,0,bt,Ht,ut.data);else if(I.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(s.TEXTURE_2D,jt,W,ut.width,ut.height);else{let xt=ut.width,ce=ut.height;for(let Xt=0;Xt<jt;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,W,xt,ce,0,bt,Ht,null),xt>>=1,ce>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let xt=s.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==xt){xt.appendChild(ut),u.add(I),xt.onpaint=ue=>{let $e=ue.changedElements;for(let ii of u)$e.includes(ii.image)&&(ii.needsUpdate=!0)},xt.requestPaint();return}let ce;try{ce=xt.getElementImageDefaultSize(ut)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;xt.requestPaint();return}let Xt=Math.ceil(ce.width),Nt=Math.ceil(ce.height);if(Xt===0||Nt===0)return;(Pt||H.__width!==Xt||H.__height!==Nt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Xt,Nt,0,s.RGBA,s.UNSIGNED_BYTE,null),H.__width=Xt,H.__height=Nt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ut,{width:Xt,height:Nt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(gt.length>0){if(_t&&Pt){let xt=ie(gt[0]);e.texStorage2D(s.TEXTURE_2D,jt,W,xt.width,xt.height)}for(let xt=0,ce=gt.length;xt<ce;xt++)rt=gt[xt],_t?Dt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,bt,Ht,rt):e.texImage2D(s.TEXTURE_2D,xt,W,bt,Ht,rt);I.generateMipmaps=!1}else if(_t){if(Pt){let xt=ie(ut);e.texStorage2D(s.TEXTURE_2D,jt,W,xt.width,xt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Ht,ut)}else e.texImage2D(s.TEXTURE_2D,0,W,bt,Ht,ut);U(I)&&I.mipmapsAutoUpdate===!0&&C(mt),Tt.__version=St.version,I.onUpdate&&I.onUpdate(I)}H.__version=I.version}function Lt(H,I,Q){if(I.image.length!==6)return;let mt=X(H,I),dt=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+Q);let St=n.get(dt);if(dt.version!==St.__version||mt===!0){e.activeTexture(s.TEXTURE0+Q);let Tt=ge.getPrimaries(ge.workingColorSpace),ct=I.colorSpace===Vi?null:ge.getPrimaries(I.colorSpace),ut=I.colorSpace===Vi||Tt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let bt=I.isCompressedTexture||I.image[0].isCompressedTexture,Ht=I.image[0]&&I.image[0].isDataTexture,W=[];for(let Nt=0;Nt<6;Nt++)!bt&&!Ht?W[Nt]=v(I.image[Nt],!0,i.maxCubemapSize):W[Nt]=Ht?I.image[Nt].image:I.image[Nt],W[Nt]=Qt(I,W[Nt]);let rt=W[0],gt=r.convert(I.format,I.colorSpace),_t=r.convert(I.type),Pt=A(I.internalFormat,gt,_t,I.normalized,I.colorSpace),Dt=I.isVideoTexture!==!0,jt=St.__version===void 0||mt===!0,xt=dt.dataReady,ce=_(I,rt);B(s.TEXTURE_CUBE_MAP,I);let Xt;if(I.isDepthTexture){if(Pt=M(I.format===Ri,I.type),jt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,rt.width,rt.height,0,gt,_t,null)}else if(bt){Dt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Pt,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){Xt=W[Nt].mipmaps;for(let ue=0;ue<Xt.length;ue++){let $e=Xt[ue];I.format!==di?gt!==null?Dt?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,0,0,$e.width,$e.height,gt,$e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,Pt,$e.width,$e.height,0,$e.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,0,0,$e.width,$e.height,gt,_t,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,Pt,$e.width,$e.height,0,gt,_t,$e.data)}}}else{if(Xt=I.mipmaps,Dt&&jt){Xt.length>0&&ce++;let Nt=ie(W[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,Pt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ht){Dt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,W[Nt].width,W[Nt].height,gt,_t,W[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,W[Nt].width,W[Nt].height,0,gt,_t,W[Nt].data);for(let ue=0;ue<Xt.length;ue++){let ii=Xt[ue].image[Nt].image;Dt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,0,0,ii.width,ii.height,gt,_t,ii.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,Pt,ii.width,ii.height,0,gt,_t,ii.data)}}else{Dt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,gt,_t,W[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,gt,_t,W[Nt]);for(let ue=0;ue<Xt.length;ue++){let $e=Xt[ue];Dt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,0,0,gt,_t,$e.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,Pt,gt,_t,$e.image[Nt])}}}U(I)&&I.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),St.__version=dt.version,I.onUpdate&&I.onUpdate(I)}H.__version=I.version}function qt(H,I,Q,mt,dt,St){let Tt=r.convert(Q.format,Q.colorSpace),ct=r.convert(Q.type),ut=A(Q.internalFormat,Tt,ct,Q.normalized,Q.colorSpace),bt=n.get(I),Ht=n.get(Q);if(Ht.__renderTarget=I,!bt.__hasExternalTextures){let W=Math.max(1,I.width>>St),rt=Math.max(1,I.height>>St);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,St,ut,W,rt,I.depth,0,Tt,ct,null):e.texImage2D(dt,St,ut,W,rt,0,Tt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,H),wt(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,dt,Ht.__webglTexture,0,ke(I)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,dt,Ht.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(H,I,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,H),I.depthBuffer){let mt=I.depthTexture,dt=mt&&mt.isDepthTexture?mt.type:null,St=M(I.stencilBuffer,dt),Tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;wt(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(I),St,I.width,I.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(I),St,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,St,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,H)}else{let mt=I.textures;for(let dt=0;dt<mt.length;dt++){let St=mt[dt],Tt=r.convert(St.format,St.colorSpace),ct=r.convert(St.type),ut=A(St.internalFormat,Tt,ct,St.normalized,St.colorSpace);wt(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke(I),ut,I.width,I.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke(I),ut,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ut,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(H,I,Q){let mt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,H),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(I.depthTexture);dt.__renderTarget=I;let St=mt?I.depthTexture.image[0]:I.depthTexture.image;(!dt.__webglTexture||St.width!==I.width||St.height!==I.height)&&(St.width=I.width,St.height=I.height,I.depthTexture.needsUpdate=!0),mt?w(I.depthTexture,0):x(I.depthTexture,0);let Tt=dt.__webglTexture,ct=ke(I),ut=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,bt=I.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===_i)wt(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,ut,Tt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,bt,ut,Tt,0);else if(I.depthTexture.format===Ri)wt(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,ut,Tt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,bt,ut,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(H){let I=n.get(H),Q=H.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==H.depthTexture){let mt=H.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),mt){let dt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,mt.removeEventListener("dispose",dt)};mt.addEventListener("dispose",dt),I.__depthDisposeCallback=dt}I.__boundDepthTexture=mt}if(H.depthTexture&&!I.__autoAllocateDepthBuffer)if(Q)for(let mt=0;mt<6;mt++)xe(I.__webglFramebuffer[mt],H,mt);else H.texture.mipmaps.length>0?xe(I.__webglFramebuffer[0],H,0):xe(I.__webglFramebuffer,H,0);else if(Q){I.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[mt]),I.__webglDepthbuffer[mt]===void 0)I.__webglDepthbuffer[mt]=s.createRenderbuffer(),De(I.__webglDepthbuffer[mt],H,!1);else{let dt=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=I.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,St)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),De(I.__webglDepthbuffer,H,!1);else{let dt=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function un(H,I,Q){let mt=n.get(H);I!==void 0&&qt(mt.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Pe(H)}function Xn(H){let I=H.texture,Q=n.get(H),mt=n.get(I);H.addEventListener("dispose",q),L(H);let dt=H.textures,St=H.isWebGLCubeRenderTarget===!0,Tt=dt.length>1;if(Tt||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=I.version,o.memory.textures++),St){Q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(I.mipmaps.length>0){Q.__webglFramebuffer[ct]=[];for(let ut=0;ut<I.mipmaps.length;ut++)Q.__webglFramebuffer[ct][ut]=s.createFramebuffer()}else Q.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(I.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ct=0;ct<I.mipmaps.length;ct++)Q.__webglFramebuffer[ct]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let ct=0,ut=dt.length;ct<ut;ct++){let bt=n.get(dt[ct]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),o.memory.textures++)}if(H.samples>0&&wt(H)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ut=dt[ct];Q.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[ct]);let bt=r.convert(ut.format,ut.colorSpace),Ht=r.convert(ut.type),W=A(ut.internalFormat,bt,Ht,ut.normalized,ut.colorSpace,H.isXRRenderTarget===!0),rt=ke(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,W,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,Q.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),De(Q.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),B(s.TEXTURE_CUBE_MAP,I);for(let ct=0;ct<6;ct++)if(I.mipmaps.length>0)for(let ut=0;ut<I.mipmaps.length;ut++)qt(Q.__webglFramebuffer[ct][ut],H,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else qt(Q.__webglFramebuffer[ct],H,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);U(I)?C(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ct=0,ut=dt.length;ct<ut;ct++){let bt=dt[ct],Ht=n.get(bt),W=s.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(W=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,Ht.__webglTexture),B(W,bt),qt(Q.__webglFramebuffer,H,bt,s.COLOR_ATTACHMENT0+ct,W,0),U(bt)&&C(W)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ct=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,mt.__webglTexture),B(ct,I),I.mipmaps.length>0)for(let ut=0;ut<I.mipmaps.length;ut++)qt(Q.__webglFramebuffer[ut],H,I,s.COLOR_ATTACHMENT0,ct,ut);else qt(Q.__webglFramebuffer,H,I,s.COLOR_ATTACHMENT0,ct,0);U(I)?C(ct):I.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&Pe(H)}function $(H){let I=H.textures;for(let Q=0,mt=I.length;Q<mt;Q++){let dt=I[Q];if(U(dt)&&dt.mipmapsAutoUpdate===!0){let St=z(H),Tt=n.get(dt).__webglTexture;e.bindTexture(St,Tt),C(St),e.unbindTexture()}}}let qn=[];function Oe(H){if(H.samples>0){if(wt(H)===!1){let I=H.textures,Q=H.width,mt=H.height,dt=s.COLOR_BUFFER_BIT,St=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(H),ct=I.length>1;if(ct)for(let bt=0;bt<I.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<I.length;bt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ht=n.get(I[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,Q,mt,0,0,Q,mt,dt,s.NEAREST),l===!0&&(qn.length=0,qn.push(s.COLOR_ATTACHMENT0+bt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&qn.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let bt=0;bt<I.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ht=n.get(I[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let I=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ke(H){return Math.min(i.maxSamples,H.samples)}function wt(H){let I=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function tn(H){let I=o.render.frame;c.get(H)!==I&&(c.set(H,I),H.update())}function Qt(H,I){let Q=H.colorSpace,mt=H.format,dt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Q!==Qr&&Q!==Vi&&(ge.getTransfer(Q)===Ee?(mt!==di||dt!==Un)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Q)),I}function ie(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(h.width=H.naturalWidth||H.width,h.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(h.width=H.displayWidth,h.height=H.displayHeight):(h.width=H.width,h.height=H.height),h}this.allocateTextureUnit=le,this.resetTextureUnits=at,this.getTextureUnits=st,this.setTextureUnits=Ct,this.setTexture2D=x,this.setTexture2DArray=P,this.setTexture3D=R,this.setTextureCube=w,this.rebindTextures=un,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=wt,this.dispose=K}function e1(s,t){function e(n,i=Vi){let r,o=ge.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return s.BYTE;if(n===nu)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===yl)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===fn)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===ou)return s.RGB;if(n===di)return s.RGBA;if(n===_i)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===vl)return s.RED;if(n===El)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===bl)return s.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Rl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===zo||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===zl||n===Fl||n===Bl||n===Hl||n===Ol||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Fo||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Au,g={},v=e.getContextAttributes(),U=null,C=null,z=[],A=[],M=new Et,_=null,L=null,D=new _n;D.viewport=new Le;let F=new _n;F.viewport=new Le;let q=[D,F],k=new gl,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let x=z[ht];return x===void 0&&(x=new lr,z[ht]=x),x.getTargetRaySpace()},this.getControllerGrip=function(ht){let x=z[ht];return x===void 0&&(x=new lr,z[ht]=x),x.getGripSpace()},this.getHand=function(ht){let x=z[ht];return x===void 0&&(x=new lr,z[ht]=x),x.getHandSpace()};function ot(ht){let x=A.indexOf(ht.inputSource);if(x===-1)return;let P=z[x];P!==void 0&&(P.update(ht.inputSource,ht.frame,h||o),P.dispatchEvent({type:ht.type,data:ht.inputSource}))}function Z(){i.removeEventListener("select",ot),i.removeEventListener("selectstart",ot),i.removeEventListener("selectend",ot),i.removeEventListener("squeeze",ot),i.removeEventListener("squeezestart",ot),i.removeEventListener("squeezeend",ot),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",lt);for(let ht=0;ht<z.length;ht++){let x=A[ht];x!==null&&(A[ht]=null,z[ht].disconnect(x))}V=null,K=null,m.reset();for(let ht in g)delete g[ht];if(t.setRenderTarget(U),f=null,d=null,u=null,i=null,C=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(M.width,M.height,!1),L!==null){let ht=L.camera;ht.fov=L.fov,ht.zoom=L.zoom,ht.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ht){h=ht},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ht){if(i=ht,i!==null){if(U=t.getRenderTarget(),i.addEventListener("select",ot),i.addEventListener("selectstart",ot),i.addEventListener("selectend",ot),i.addEventListener("squeeze",ot),i.addEventListener("squeezestart",ot),i.addEventListener("squeezeend",ot),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,R=null,w=null;v.depth&&(w=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=v.stencil?Ri:_i,R=v.stencil?Ls:ui);let E={colorFormat:e.RGBA8,depthFormat:w,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(E),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new sn(d.textureWidth,d.textureHeight,{format:di,type:Un,depthTexture:new Hi(d.textureWidth,d.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,P),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new sn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function lt(ht){for(let x=0;x<ht.removed.length;x++){let P=ht.removed[x],R=A.indexOf(P);R>=0&&(A[R]=null,z[R].disconnect(P))}for(let x=0;x<ht.added.length;x++){let P=ht.added[x],R=A.indexOf(P);if(R===-1){for(let E=0;E<z.length;E++)if(E>=A.length){A.push(P),R=E;break}else if(A[E]===null){A[E]=P,R=E;break}if(R===-1)break}let w=z[R];w&&w.connect(P)}}function it(ht,x){x===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(x.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(i===null)return;let x=ht.near,P=ht.far;m.texture!==null&&(m.depthNear>0&&(x=m.depthNear),m.depthFar>0&&(P=m.depthFar)),k.near=F.near=D.near=x,k.far=F.far=D.far=P,(V!==k.near||K!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,K=k.far),k.layers.mask=ht.layers.mask|6,D.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let R=ht.parent,w=k.cameras;it(k,R);for(let E=0;E<w.length;E++)it(w[E],R);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),L===null&&ht.isPerspectiveCamera&&(L={camera:ht,fov:ht.fov,zoom:ht.zoom}),at(ht,k,R)};function at(ht,x,P){P===null?ht.matrix.copy(x.matrixWorld):(ht.matrix.copy(P.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(x.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(x.projectionMatrix),ht.projectionMatrixInverse.copy(x.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=or*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ht){l=ht,d!==null&&(d.fixedFoveation=ht),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ht)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ht){return g[ht]};let st=null;function Ct(ht,x){if(c=x.getViewerPose(h||o),p=x,c!==null){let P=c.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let R=!1;P.length!==k.cameras.length&&(k.cameras.length=0,R=!0);for(let b=0;b<P.length;b++){let B=P[b],X=null;if(f!==null)X=f.getViewport(B);else{let yt=u.getViewSubImage(d,B);X=yt.viewport,b===0&&(t.setRenderTargetTextures(C,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(C))}let tt=q[b];tt===void 0&&(tt=new _n,tt.layers.enable(b),tt.viewport=new Le,q[b]=tt),tt.matrix.fromArray(B.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(B.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(X.x,X.y,X.width,X.height),b===0&&(k.matrix.copy(tt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),R===!0&&k.cameras.push(tt)}let w=i.enabledFeatures;if(w&&w.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let b=u.getDepthInformation(P[0]);b&&b.isValid&&b.texture&&m.init(b,i.renderState)}if(w&&w.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let b=0;b<P.length;b++){let B=P[b].camera;if(B){let X=g[B];X||(X=new co,g[B]=X);let tt=u.getCameraImage(B);X.sourceTexture=tt}}}}for(let P=0;P<z.length;P++){let R=A[P],w=z[P];R!==null&&w!==void 0&&w.update(R,x,h||o)}st&&st(ht,x),x.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:x}),p=null}let le=new fp;le.setAnimationLoop(Ct),this.setAnimationLoop=function(ht){st=ht},this.dispose=function(){}}},s1=new Me,Sp=new ne;Sp.set(-1,0,0,0,1,0,0,0,1);function r1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,mu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,U,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,C)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,U):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),U=v.envMap,C=v.envMapRotation;U&&(m.envMap.value=U,m.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,U){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=U*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o1(s,t,e,n){let i={},r={};function o(v,U){let C=U.program;n.uniformBlockBinding(v,C,i[v.id])}function a(v,U){let C=i[v.id];C===void 0&&(p(v),C=l(v),i[v.id]=C,v.addEventListener("dispose",m));let z=U.program;n.updateUBOMapping(v,z);let A=t.render.frame;r[v.id]!==A&&(h(v),r[v.id]=A)}function l(v){let U=s.createBuffer(),C=v.__size,z=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,C,z),s.bindBuffer(s.UNIFORM_BUFFER,null),U}function h(v){let U=i[v.id],C=v.uniforms,z=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let A=0,M=C.length;A<M;A++){let _=C[A];if(Array.isArray(_))for(let L=0,D=_.length;L<D;L++)c(_[L],A,L,z);else c(_,A,0,z)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(v,U,C,z){if(d(v,U,C,z)===!0){let A=v.__offset,M=v.value;if(Array.isArray(M)){let _=0;for(let L=0;L<M.length;L++){let D=M[L],F=y(D,!0);u(D,v.__data,_),_+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,v.__data)}}function u(v,U,C){typeof v=="number"||typeof v=="boolean"?U[C]=v:v.isMatrix3?(U[C]=v.elements[0],U[C+1]=v.elements[1],U[C+2]=v.elements[2],U[C+3]=0,U[C+4]=v.elements[3],U[C+5]=v.elements[4],U[C+6]=v.elements[5],U[C+7]=0,U[C+8]=v.elements[6],U[C+9]=v.elements[7],U[C+10]=v.elements[8],U[C+11]=0):ArrayBuffer.isView(v)?U.set(v.subarray(0,U.length-C),C):v.toArray(U,C)}function d(v,U,C,z){let A=v.value,M=U+"_"+C;if(Array.isArray(A)){z[M]===void 0&&(z[M]=[]);let _=z[M],L=!1;for(let D=0;D<A.length;D++)f(A[D],_,D)===!0&&(L=!0);return L}return f(A,z,M)}function f(v,U,C){if(U[C]===void 0)return typeof v=="number"||typeof v=="boolean"?U[C]=v:ArrayBuffer.isView(v)?U[C]=v.slice():U[C]=v.clone(),!0;{let z=U[C];if(typeof v=="number"||typeof v=="boolean"){if(z!==v)return U[C]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(z.equals(v)===!1)return z.copy(v),!0}}return!1}function p(v){let U=v.uniforms,C=0,z=16;for(let M=0,_=U.length;M<_;M++){let L=Array.isArray(U[M])?U[M]:[U[M]];for(let D=0,F=L.length;D<F;D++){let q=L[D],k=Array.isArray(q.value)?q.value:[q.value],V=Array.isArray(U[M])||Array.isArray(q.value),K=C;for(let Z=0,lt=k.length;Z<lt;Z++){let it=k[Z],at=y(it,V),st=C%z,Ct=st%at.boundary,le=st+Ct;C+=Ct,le!==0&&z-le<at.storage&&(C+=z-le),Z===0&&(K=C),C+=at.storage}let ot=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ot((C-K)/Float32Array.BYTES_PER_ELEMENT),q.__offset=K}}let A=C%z;return A>0&&(C+=z-A),v.__size=C,v.__cache={},this}function y(v,U){let C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=16,C.storage=48):v.isMatrix4?(C.boundary=16,C.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(C.boundary=16,C.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(v){let U=v.target;U.removeEventListener("dispose",m),s.deleteBuffer(i[U.id]),delete i[U.id],delete r[U.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function l1(){return Ai===null&&(Ai=new ro(a1,16,16,cs,fn),Ai.name="DFG_LUT",Ai.minFilter=Rn,Ai.magFilter=Rn,Ai.wrapS=Zn,Ai.wrapT=Zn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var rc=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([bl,Sl,El]),g=new Set([Un,ui,yr,Ls,Ml,_l]),v=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},z=null,A=null,M=[],_=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,q=null,k=null,V=null,K=null;this._outputColorSpace=Ge;let ot=0,Z=0,lt=null,it=-1,at=null,st=new Le,Ct=new Le,le=null,ht=new ft(0),x=0,P=e.width,R=e.height,w=1,E=null,S=null,b=new Le(0,0,P,R),B=new Le(0,0,P,R),X=!1,tt=new es,yt=new qa,zt=!1,Lt=!1,qt=new Me,De=new T,xe=new Le,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Xn(){return lt===null?w:1}let $=n;function qn(N,Y){return e.getContext(N,Y)}let Oe,ke,wt,tn,Qt,ie,H,I,Q,mt,dt,St,Tt,ct,ut,bt,Ht,W,rt,gt,_t,Pt,Dt;try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),$===null){let Y="webgl2";if($=qn(Y,N),$===null)throw qn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(N){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),te("WebGLRenderer: "+N.message),N}function jt(){Oe=new My($),Oe.init(),_t=new e1($,Oe),ke=new ly($,Oe,t,_t),wt=new jM($,Oe),ke.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),k=$.createFramebuffer(),V=$.createFramebuffer(),K=$.createFramebuffer(),tn=new Ey($),Qt=new HM,ie=new t1($,Oe,wt,Qt,ke,_t,tn),H=new yy(D),I=new vm($),Pt=new oy($,I),Q=new _y($,I,tn,Pt),mt=new by($,Q,I,Pt,tn),W=new Sy($,ke,ie),ut=new cy(Qt),dt=new BM(D,H,Oe,ke,Pt,ut),St=new r1(D,Qt),Tt=new kM,ct=new YM(Oe),Ht=new ry(D,H,wt,mt,p,l),bt=new QM(D,mt,ke),Dt=new o1($,tn,ke,wt),rt=new ay($,Oe,tn),gt=new vy($,Oe,tn),tn.programs=dt.programs,D.capabilities=ke,D.extensions=Oe,D.properties=Qt,D.renderLists=Tt,D.shadowMap=bt,D.state=wt,D.info=tn}y!==Un&&(L=new Ty(y,e.width,e.height,a,i,r));let xt=new Cu(D,$);this.xr=xt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let N=Oe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Oe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(N){N===void 0||N===w||(w=N,this.setSize(P,R,!1))},this.getSize=function(N){return N.set(P,R)},this.setSize=function(N,Y,nt=!0){if(xt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}P=N,R=Y,e.width=Math.floor(N*w),e.height=Math.floor(Y*w),nt===!0&&(e.style.width=N+"px",e.style.height=Y+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(P*w,R*w).floor()},this.setDrawingBufferSize=function(N,Y,nt){P=N,R=Y,w=nt,e.width=Math.floor(N*nt),e.height=Math.floor(Y*nt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,N,Y)},this.setEffects=function(N){if(y===Un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Y=0;Y<N.length;Y++)if(N[Y].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(st)},this.getViewport=function(N){return N.copy(b)},this.setViewport=function(N,Y,nt,j){N.isVector4?b.set(N.x,N.y,N.z,N.w):b.set(N,Y,nt,j),wt.viewport(st.copy(b).multiplyScalar(Xn()).round())},this.getScissor=function(N){return N.copy(B)},this.setScissor=function(N,Y,nt,j){N.isVector4?B.set(N.x,N.y,N.z,N.w):B.set(N,Y,nt,j),wt.scissor(Ct.copy(B).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(N){wt.setScissorTest(X=N)},this.setOpaqueSort=function(N){E=N},this.setTransparentSort=function(N){S=N},this.getClearColor=function(N){return N.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(N=!0,Y=!0,nt=!0){let j=0;if(N){let et=!1;if(lt!==null){let Rt=lt.texture.format;et=m.has(Rt)}if(et){let Rt=lt.texture.type,kt=g.has(Rt),At=Ht.getClearColor(),Ft=Ht.getClearAlpha(),Zt=At.r,ee=At.g,ye=At.b;kt?(v[0]=Zt,v[1]=ee,v[2]=ye,v[3]=Ft,$.clearBufferuiv($.COLOR,0,v)):(U[0]=Zt,U[1]=ee,U[2]=ye,U[3]=Ft,$.clearBufferiv($.COLOR,0,U))}else j|=$.COLOR_BUFFER_BIT}Y&&(j|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),q=N},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),L!==null&&L.dispose(),Ht.dispose(),Tt.dispose(),ct.dispose(),ie.dispose(),Qt.dispose(),H.dispose(),mt.dispose(),Q.dispose(),Pt.dispose(),Dt.dispose(),dt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",cd),xt.removeEventListener("sessionend",hd),xs.stop()};function ce(N){N.preventDefault(),uu("WebGLRenderer: Context Lost."),F=!0}function Xt(){uu("WebGLRenderer: Context Restored."),F=!1;let N=tn.autoReset,Y=bt.enabled,nt=bt.autoUpdate,j=bt.needsUpdate,et=bt.type;jt(),tn.autoReset=N,bt.enabled=Y,bt.autoUpdate=nt,bt.needsUpdate=j,bt.type=et}function Nt(N){te("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ue(N){let Y=N.target;Y.removeEventListener("dispose",ue),$e(Y)}function $e(N){ii(N),Qt.remove(N)}function ii(N){let Y=Qt.get(N).programs;Y!==void 0&&(Y.forEach(function(nt){dt.releaseProgram(nt)}),(N.isShaderMaterial||N.isNodeMaterial)&&dt.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,nt,j,et,Rt){Y===null&&(Y=Pe);let kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,At=r0(N,Y,nt,j,et);wt.setMaterial(j,kt);let Ft=nt.index,Zt=1;if(j.wireframe===!0){if(Ft=Q.getWireframeAttribute(nt),Ft===void 0)return;Zt=2}let ee=nt.drawRange,ye=nt.attributes.position,Wt=ee.start*Zt,me=(ee.start+ee.count)*Zt;Rt!==null&&(Wt=Math.max(Wt,Rt.start*Zt),me=Math.min(me,(Rt.start+Rt.count)*Zt)),Ft!==null?(Wt=Math.max(Wt,0),me=Math.min(me,Ft.count)):ye!=null&&(Wt=Math.max(Wt,0),me=Math.min(me,ye.count));let Xe=me-Wt;if(Xe<0||Xe===1/0)return;Pt.setup(et,j,At,nt,Ft);let Ne,Ie=rt;if(Ft!==null&&(Ne=I.get(Ft),Ie=gt,Ie.setIndex(Ne)),et.isMesh)j.wireframe===!0?(wt.setLineWidth(j.wireframeLinewidth*Xn()),Ie.setMode($.LINES)):Ie.setMode($.TRIANGLES);else if(et.isLine){let gn=j.linewidth;gn===void 0&&(gn=1),wt.setLineWidth(gn*Xn()),et.isLineSegments?Ie.setMode($.LINES):et.isLineLoop?Ie.setMode($.LINE_LOOP):Ie.setMode($.LINE_STRIP)}else et.isPoints?Ie.setMode($.POINTS):et.isSprite&&Ie.setMode($.TRIANGLES);if(et.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ie.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let gn=et._multiDrawStarts,Gt=et._multiDrawCounts,Tn=et._multiDrawCount,we=Ft?I.get(Ft).bytesPerElement:1,ys=Qt.get(j).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)ys.setValue($,"_gl_DrawID",xn),Ie.render(gn[xn]/we,Gt[xn])}else if(et.isInstancedMesh)Ie.renderInstances(Wt,Xe,et.count);else if(nt.isInstancedBufferGeometry){let gn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Gt=Math.min(nt.instanceCount,gn);Ie.renderInstances(Wt,Xe,Gt)}else Ie.render(Wt,Xe)};function ld(N,Y,nt,j){q!==null&&N.isNodeMaterial&&q.setObject(j,N),zt===!0&&ut.setState(N,nt,!1),N.transparent===!0&&N.side===oe&&N.forceSinglePass===!1?(N.side=Ye,N.needsUpdate=!0,Hr(N,Y,j),N.side=as,N.needsUpdate=!0,Hr(N,Y,j),N.side=oe):Hr(N,Y,j)}this.compile=function(N,Y,nt=null){nt===null&&(nt=N),q!==null&&q.renderStart(N,Y,nt),A=ct.get(nt),A.init(Y),_.push(A),nt.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),N!==nt&&N.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),A.setupLights(),q!==null&&q.updateLights(A.state.lightsArray),Lt=this.localClippingEnabled,zt=ut.init(this.clippingPlanes,Lt),zt===!0&&ut.setGlobalState(this.clippingPlanes,Y),q!==null&&bt.render(A.state.shadowsArray,nt,Y);let j=new Set;return N.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){let At=Rt[kt];ld(At,nt,Y,et),j.add(At)}else ld(Rt,nt,Y,et),j.add(Rt)}),A=_.pop(),q!==null&&q.renderEnd(),j},this.compileAsync=function(N,Y,nt=null){let j=this.compile(N,Y,nt);return new Promise(et=>{function Rt(){if(j.forEach(function(kt){let Ft=Qt.get(kt).currentProgram;(Ft===void 0||Ft.isReady())&&j.delete(kt)}),j.size===0){et(N);return}setTimeout(Rt,10)}Oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let uh=null;function i0(N){uh&&uh(N)}function cd(){xs.stop()}function hd(){xs.start()}let xs=new fp;xs.setAnimationLoop(i0),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(N){uh=N,xt.setAnimationLoop(N),N===null?xs.stop():xs.start()},xt.addEventListener("sessionstart",cd),xt.addEventListener("sessionend",hd),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;q!==null&&q.renderStart(N,Y);let nt=xt.enabled===!0&&xt.isPresenting===!0,j=L!==null&&(lt===null||nt)&&L.begin(D,lt);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(Y),Y=xt.getCamera()),N.isScene===!0&&N.onBeforeRender(D,N,Y,lt),A=ct.get(N,_.length),A.init(Y),A.state.textureUnits=ie.getTextureUnits(),_.push(A),qt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?yt.setFromArrayCamera(Y):tt.setFromProjectionMatrix(qt,Jn,Y.reversedDepth),Lt=this.localClippingEnabled,zt=ut.init(this.clippingPlanes,Lt),z=Tt.get(N,M.length),z.init(),M.push(z),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let kt=D.xr.getDepthSensingMesh();kt!==null&&dh(kt,Y,-1/0,D.sortObjects)}dh(N,Y,0,D.sortObjects),z.finish(),q!==null&&q.updateLights(A.state.lightsArray),D.sortObjects===!0&&z.sort(E,S),un=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,un&&Ht.addToRenderList(z,N),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ut.beginShadows();let et=A.state.shadowsArray;if(bt.render(et,N,Y),zt===!0&&ut.endShadows(),(j&&L.hasRenderPass())===!1){let kt=z.opaque,At=z.transmissive;if(A.setupLights(),Y.isArrayCamera){let Ft=Y.cameras;if(At.length>0)for(let Zt=0,ee=Ft.length;Zt<ee;Zt++){let ye=Ft[Zt];dd(kt,At,N,ye)}un&&Ht.render(N);for(let Zt=0,ee=Ft.length;Zt<ee;Zt++){let ye=Ft[Zt];ud(z,N,ye,ye.viewport)}}else At.length>0&&dd(kt,At,N,Y),un&&Ht.render(N),ud(z,N,Y)}lt!==null&&Z===0&&(ie.updateMultisampleRenderTarget(lt),ie.updateRenderTargetMipmap(lt)),j&&L.end(D),N.isScene===!0&&N.onAfterRender(D,N,Y),Pt.resetDefaultState(),it=-1,at=null,_.pop(),_.length>0?(A=_[_.length-1],ie.setTextureUnits(A.state.textureUnits),zt===!0&&ut.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,q!==null&&q.renderEnd()};function dh(N,Y,nt,j){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)nt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)A.pushLight(N),N.castShadow&&A.pushShadow(N);else if(N.isSprite){let kt=Y.isArrayCamera?yt:tt;if(!N.frustumCulled||N.intersectsFrustum(kt)){j&&xe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(qt);let At=mt.update(N),Ft=N.material;Ft.visible&&z.push(N,At,Ft,nt,xe.z,null,Y)}}else if(N.isMesh||N.isLine||N.isPoints){let kt=Y.isArrayCamera?yt:tt;if(!N.frustumCulled||N.intersectsFrustum(kt)){let At=mt.update(N),Ft=N.material;if(j&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xe.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),xe.copy(At.boundingSphere.center)),xe.applyMatrix4(N.matrixWorld).applyMatrix4(qt)),Array.isArray(Ft)){let Zt=At.groups;for(let ee=0,ye=Zt.length;ee<ye;ee++){let Wt=Zt[ee],me=Ft[Wt.materialIndex];me&&me.visible&&z.push(N,At,me,nt,xe.z,Wt,Y)}}else Ft.visible&&z.push(N,At,Ft,nt,xe.z,null,Y)}}}let Rt=N.children;for(let kt=0,At=Rt.length;kt<At;kt++)dh(Rt[kt],Y,nt,j)}function ud(N,Y,nt,j){let{opaque:et,transmissive:Rt,transparent:kt}=N;A.setupLightsView(nt),zt===!0&&ut.setGlobalState(D.clippingPlanes,nt),j&&wt.viewport(st.copy(j)),et.length>0&&ta(et,Y,nt),Rt.length>0&&ta(Rt,Y,nt),kt.length>0&&ta(kt,Y,nt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function dd(N,Y,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){let Wt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new sn(1,1,{generateMipmaps:!0,type:Wt?fn:Un,minFilter:Is,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Rt=A.state.transmissionRenderTarget[j.id],kt=j.viewport||st;Rt.setSize(kt.z*D.transmissionResolutionScale,kt.w*D.transmissionResolutionScale);let At=D.getRenderTarget(),Ft=D.getActiveCubeFace(),Zt=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(ht),x=D.getClearAlpha(),x<1&&D.setClearColor(16777215,.5),D.clear(),un&&Ht.render(nt);let ee=D.toneMapping;D.toneMapping=Ti;let ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),zt===!0&&ut.setGlobalState(D.clippingPlanes,j),ta(N,nt,j),ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let me=0,Xe=Y.length;me<Xe;me++){let Ne=Y[me],{object:Ie,geometry:gn,material:Gt,group:Tn}=Ne;if(Gt.side===oe&&Ie.layers.test(j.layers)){let we=Gt.side;Gt.side=Ye,Gt.needsUpdate=!0,fd(Ie,nt,j,gn,Gt,Tn),Gt.side=we,Gt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ie.updateMultisampleRenderTarget(Rt),ie.updateRenderTargetMipmap(Rt))}D.setRenderTarget(At,Ft,Zt),D.setClearColor(ht,x),ye!==void 0&&(j.viewport=ye),D.toneMapping=ee}function ta(N,Y,nt){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Rt=N.length;et<Rt;et++){let kt=N[et],{object:At,geometry:Ft,group:Zt}=kt,ee=kt.material;ee.allowOverride===!0&&j!==null&&(ee=j),At.layers.test(nt.layers)&&fd(At,Y,nt,Ft,ee,Zt)}}function fd(N,Y,nt,j,et,Rt){q!==null&&et.isNodeMaterial&&q.setObject(N,et),N.onBeforeRender(D,Y,nt,j,et,Rt),N.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),et.onBeforeRender(D,Y,nt,j,N,Rt),et.transparent===!0&&et.side===oe&&et.forceSinglePass===!1?(et.side=Ye,et.needsUpdate=!0,D.renderBufferDirect(nt,Y,j,et,N,Rt),et.side=as,et.needsUpdate=!0,D.renderBufferDirect(nt,Y,j,et,N,Rt),et.side=oe):D.renderBufferDirect(nt,Y,j,et,N,Rt),N.onAfterRender(D,Y,nt,j,et,Rt)}function pd(N){let Y=0;for(let nt of N)nt.texture!==null&&Y++;return Y}function Hr(N,Y,nt){Y.isScene!==!0&&(Y=Pe);let j=Qt.get(N),et=A.state.lights,Rt=A.state.shadowsArray,kt=et.state.version,At=dt.getParameters(N,et.state,Rt,Y,nt,A.state.lightProbeGridArray),Ft=dt.getProgramCacheKey(At),Zt=j.programs;j.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;let ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;j.envMap=H.get(N.envMap||j.environment,ee),j.envMapRotation=j.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Zt===void 0&&(N.addEventListener("dispose",ue),Zt=new Map,j.programs=Zt,j.programVariants=new Map);let ye=Zt.get(Ft);if(ye!==void 0){if(j.currentProgram===ye&&j.lightsStateVersion===kt)return gd(N,At),ye}else At.uniforms=dt.getUniforms(N),q!==null&&N.isNodeMaterial&&q.build(N,nt,At),N.onBeforeCompile(At,D),ye=dt.acquireProgram(At,Ft),Zt.set(Ft,ye),j.uniforms=At.uniforms;let Wt=j.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Wt.clippingPlanes=ut.uniform),gd(N,At),j.needsLights=a0(N),j.lightsStateVersion=kt,j.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.sunLights.value=et.state.sun,Wt.sunLightShadows.value=et.state.sunShadow,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.sunShadowMatrix.value=et.state.sunShadowMatrix,Wt.sunShadowCascade.value=et.state.sunShadowCascade,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),j.numLightProbeGrids=pd(A.state.lightProbeGridArray),j.currentProgram=ye,j.uniformsList=null,ye}function s0(N,Y,nt,j,et){let Rt=Qt.get(N),kt=Rt.currentProgram.id+","+j+","+et,At=Rt.programVariants.get(kt);return At===void 0?(At=Hr(N,Y,nt),Rt.programVariants.set(kt,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=j,Rt.toneMapping=et),At}function md(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=vr.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function gd(N,Y){let nt=Qt.get(N);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function r0(N,Y,nt,j,et){Y.isScene!==!0&&(Y=Pe),ie.resetTextureUnits();let Rt=Y.fog,kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,At=lt===null?D.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ge.workingColorSpace,Ft=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Zt=H.get(j.envMap||kt,Ft),ee=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ye=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Wt=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,Xe=!!nt.morphAttributes.color,Ne=Ti;j.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ne=D.toneMapping);let Ie=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,gn=Ie!==void 0?Ie.length:0,Gt=Qt.get(j),Tn=A.state.lights;if(zt===!0&&(Lt===!0||N!==at)){let ze=N===at&&j.id===it;ut.setState(j,N,ze)}let we=!1,ys=!1;j.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Tn.state.version||et.isBatchedMesh&&Gt.batching===!1||!et.isBatchedMesh&&Gt.batching===!0||et.isBatchedMesh&&Gt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Gt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Gt.instancing===!1||!et.isInstancedMesh&&Gt.instancing===!0||et.isSkinnedMesh&&Gt.skinning===!1||!et.isSkinnedMesh&&Gt.skinning===!0||et.isInstancedMesh&&Gt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Gt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Gt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Gt.instancingMorph===!1&&et.morphTexture!==null||Gt.envMap!==Zt||j.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==ye||Gt.morphTargets!==Wt||Gt.morphNormals!==me||Gt.morphColors!==Xe||Gt.morphTargetsCount!==gn||Gt.numLightProbeGrids!==pd(A.state.lightProbeGridArray)?we=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Ne)&&(ys=!0):(we=!0,Gt.__version=j.version);let xn=Gt.currentProgram;(we===!0||ys===!0)&&(xn=ys===!0?s0(j,Y,et,At,Ne):Hr(j,Y,et),q&&j.isNodeMaterial&&q.onUpdateProgram(j,xn,Gt));let ea=!1,$i=!1,Ms=!1,ve=xn.getUniforms(),an=Gt.uniforms;if(wt.useProgram(xn.program)&&(ea=!0,$i=!0,Ms=!0),j.id!==it&&(it=j.id,$i=!0),ea||at!==N){wt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ve.setValue($,"projectionMatrix",N.projectionMatrix),ve.setValue($,"viewMatrix",N.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue($,De.setFromMatrixPosition(N.matrixWorld)),ke.logarithmicDepthBuffer&&ve.setValue($,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue($,"isOrthographic",N.isOrthographicCamera===!0),at!==N&&(at=N,$i=!0,Ms=!0)}if(Gt.needsLights&&(Tn.state.sunShadowMap.length>0&&ve.setValue($,"sunShadowMap",Tn.state.sunShadowMap,ie),Tn.state.directionalShadowMap.length>0&&ve.setValue($,"directionalShadowMap",Tn.state.directionalShadowMap,ie),Tn.state.spotShadowMap.length>0&&ve.setValue($,"spotShadowMap",Tn.state.spotShadowMap,ie),Tn.state.pointShadowMap.length>0&&ve.setValue($,"pointShadowMap",Tn.state.pointShadowMap,ie)),et.isSkinnedMesh){ve.setOptional($,et,"bindMatrix"),ve.setOptional($,et,"bindMatrixInverse");let ze=et.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ve.setValue($,"boneTexture",ze.boneTexture,ie))}et.isBatchedMesh&&(ve.setOptional($,et,"batchingTexture"),ve.setValue($,"batchingTexture",et._matricesTexture,ie),ve.setOptional($,et,"batchingIdTexture"),ve.setValue($,"batchingIdTexture",et._indirectTexture,ie),ve.setOptional($,et,"batchingColorTexture"),et._colorsTexture!==null&&ve.setValue($,"batchingColorTexture",et._colorsTexture,ie));let si=nt.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&W.update(et,nt,xn),($i||Gt.receiveShadow!==et.receiveShadow)&&(Gt.receiveShadow=et.receiveShadow,ve.setValue($,"receiveShadow",et.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(an.envMapIntensity.value=Y.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=l1()),$i){if(ve.setValue($,"toneMappingExposure",D.toneMappingExposure),Gt.needsLights&&o0(an,Ms),Rt&&j.fog===!0&&St.refreshFogUniforms(an,Rt),St.refreshMaterialUniforms(an,j,w,R,A.state.transmissionRenderTarget[N.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let ze=C,en=0;for(let gi of A.state.lightProbeGridArray)gi.texture!==null&&(ze.textures[en]=gi.texture,ze.min[en]=gi.boundingBox.min,ze.max[en]=gi.boundingBox.max,ze.resolution[en]=gi.resolution,ze.intensity[en]=gi.intensity,en++);for(let gi in ze)ze[gi].length=en;an.probesSH.value=ze.textures,an.probesMin.value=ze.min,an.probesMax.value=ze.max,an.probesResolution.value=ze.resolution,an.probesIntensity.value=ze.intensity}vr.upload($,md(Gt),an,ie)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vr.upload($,md(Gt),an,ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue($,"center",et.center),ve.setValue($,"modelViewMatrix",et.modelViewMatrix),ve.setValue($,"normalMatrix",et.normalMatrix),ve.setValue($,"modelMatrix",et.matrixWorld),j.uniformsGroups!==void 0){let ze=j.uniformsGroups;for(let en=0,gi=ze.length;en<gi;en++){let yd=ze[en];Dt.update(yd,xn),Dt.bind(yd,xn)}}return xn}function o0(N,Y){N.ambientLightColor.needsUpdate=Y,N.sunLights.needsUpdate=Y,N.sunLightShadows.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function a0(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(N,Y,nt){let j=Qt.get(N);j.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Qt.get(N.texture).__webglTexture=Y,Qt.get(N.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Y){let nt=Qt.get(N);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,nt=0){lt=N,ot=Y,Z=nt;let j=null,et=!1,Rt=!1;if(N){let At=Qt.get(N);if(At.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer($.FRAMEBUFFER,At.__webglFramebuffer),st.copy(N.viewport),Ct.copy(N.scissor),le=N.scissorTest,wt.viewport(st),wt.scissor(Ct),wt.setScissorTest(le),it=-1;return}else if(At.__webglFramebuffer===void 0)ie.setupRenderTarget(N);else if(At.__hasExternalTextures)ie.rebindTextures(N,Qt.get(N.texture).__webglTexture,Qt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ee=N.depthTexture;if(At.__boundDepthTexture!==ee){if(ee!==null&&Qt.has(ee)&&(N.width!==ee.image.width||N.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(N)}}let Ft=N.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);let Zt=Qt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Zt[Y])?j=Zt[Y][nt]:j=Zt[Y],et=!0):N.samples>0&&ie.useMultisampledRTT(N)===!1?j=Qt.get(N).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[nt]:j=Zt,st.copy(N.viewport),Ct.copy(N.scissor),le=N.scissorTest}else st.copy(b).multiplyScalar(w).round(),Ct.copy(B).multiplyScalar(w).round(),le=X;if(nt!==0&&(j=k),wt.bindFramebuffer($.FRAMEBUFFER,j)&&wt.drawBuffers(N,j),wt.viewport(st),wt.scissor(Ct),wt.setScissorTest(le),et){let At=Qt.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,At.__webglTexture,nt)}else if(Rt){let At=Y;for(let Ft=0;Ft<N.textures.length;Ft++){let Zt=Qt.get(N.textures[Ft]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,nt,At)}}else if(N!==null&&nt!==0){let At=Qt.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,At.__webglTexture,nt)}it=-1};function xd(N){let Y=Qt.get(N);return(Y.__readFormat!==N.format||Y.__readType!==N.type)&&(Y.__readFormat=N.format,Y.__readType=N.type,Y.__formatReadable=ke.textureFormatReadable(N.format),Y.__typeReadable=ke.textureTypeReadable(N.type)),Y}this.readRenderTargetPixels=function(N,Y,nt,j,et,Rt,kt,At=0){if(!(N&&N.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Zt=wt.getBoundFramebuffer($.READ_FRAMEBUFFER);wt.bindFramebuffer($.READ_FRAMEBUFFER,Ft);try{let ee=N.textures[At],ye=ee.format,Wt=ee.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+At);let me=xd(ee);if(me.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-j&&nt>=0&&nt<=N.height-et&&$.readPixels(Y,nt,j,et,_t.convert(ye),_t.convert(Wt),Rt)}finally{wt.bindFramebuffer($.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(N,Y,nt,j,et,Rt,kt,At=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(Y>=0&&Y<=N.width-j&&nt>=0&&nt<=N.height-et){let Zt=wt.getBoundFramebuffer($.READ_FRAMEBUFFER);wt.bindFramebuffer($.READ_FRAMEBUFFER,Ft);let ee=N.textures[At],ye=ee.format,Wt=ee.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+At);let me=xd(ee);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Xe),$.bufferData($.PIXEL_PACK_BUFFER,Rt.byteLength,$.STREAM_READ),$.readPixels(Y,nt,j,et,_t.convert(ye),_t.convert(Wt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer($.READ_FRAMEBUFFER,Zt);let Ne=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Hf($,Ne,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Xe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Rt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Xe),$.deleteSync(Ne),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Y=null,nt=0){let j=Math.pow(2,-nt),et=Math.floor(N.image.width*j),Rt=Math.floor(N.image.height*j),kt=Y!==null?Y.x:0,At=Y!==null?Y.y:0;ie.setTexture2D(N,0),wt.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,nt,0,0,kt,At,et,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(N,Y,nt=null,j=null,et=0,Rt=0){let kt,At,Ft,Zt,ee,ye,Wt,me,Xe,Ne=N.isCompressedTexture?N.mipmaps[Rt]:N.image;if(nt!==null)kt=nt.max.x-nt.min.x,At=nt.max.y-nt.min.y,Ft=nt.isBox3?nt.max.z-nt.min.z:1,Zt=nt.min.x,ee=nt.min.y,ye=nt.isBox3?nt.min.z:0;else{let ve=Math.pow(2,-et);kt=Math.floor(N.width*ve),At=Math.floor(N.height*ve),N.isDataArrayTexture?Ft=Ne.depth:N.isData3DTexture?Ft=Math.floor(Ne.depth*ve):Ft=1,Zt=0,ee=0,ye=0}j!==null?(Wt=j.x,me=j.y,Xe=j.z):(Wt=0,me=0,Xe=0);let Ie=_t.convert(Y.format),gn=_t.convert(Y.type),Gt;Y.isData3DTexture?(ie.setTexture3D(Y,0),Gt=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ie.setTexture2DArray(Y,0),Gt=$.TEXTURE_2D_ARRAY):(ie.setTexture2D(Y,0),Gt=$.TEXTURE_2D),wt.activeTexture($.TEXTURE0),wt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),wt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),wt.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);let Tn=wt.getParameter($.UNPACK_ROW_LENGTH),we=wt.getParameter($.UNPACK_IMAGE_HEIGHT),ys=wt.getParameter($.UNPACK_SKIP_PIXELS),xn=wt.getParameter($.UNPACK_SKIP_ROWS),ea=wt.getParameter($.UNPACK_SKIP_IMAGES);wt.pixelStorei($.UNPACK_ROW_LENGTH,Ne.width),wt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ne.height),wt.pixelStorei($.UNPACK_SKIP_PIXELS,Zt),wt.pixelStorei($.UNPACK_SKIP_ROWS,ee),wt.pixelStorei($.UNPACK_SKIP_IMAGES,ye);let $i=N.isDataArrayTexture||N.isData3DTexture,Ms=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isDepthTexture){let ve=Qt.get(N),an=Qt.get(Y),si=Qt.get(ve.__renderTarget),ze=Qt.get(an.__renderTarget);wt.bindFramebuffer($.READ_FRAMEBUFFER,si.__webglFramebuffer),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let en=0;en<Ft;en++)$i&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qt.get(N).__webglTexture,et,ye+en),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qt.get(Y).__webglTexture,Rt,Xe+en)),$.blitFramebuffer(Zt,ee,Zt+kt,ee+At,Wt,me,Wt+kt,me+At,$.DEPTH_BUFFER_BIT,$.NEAREST);wt.bindFramebuffer($.READ_FRAMEBUFFER,null),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(et!==0||N.isRenderTargetTexture||Qt.has(N)){let ve=Qt.get(N),an=Qt.get(Y);wt.bindFramebuffer($.READ_FRAMEBUFFER,V),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,K);for(let si=0;si<Ft;si++)$i?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ve.__webglTexture,et,ye+si):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ve.__webglTexture,et),Ms?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,an.__webglTexture,Rt,Xe+si):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,an.__webglTexture,Rt),et!==0?$.blitFramebuffer(Zt,ee,Zt+kt,ee+At,Wt,me,Wt+kt,me+At,$.COLOR_BUFFER_BIT,$.NEAREST):Ms?$.copyTexSubImage3D(Gt,Rt,Wt,me,Xe+si,Zt,ee,kt,At):$.copyTexSubImage2D(Gt,Rt,Wt,me,Zt,ee,kt,At);wt.bindFramebuffer($.READ_FRAMEBUFFER,null),wt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ms?N.isDataTexture||N.isData3DTexture?$.texSubImage3D(Gt,Rt,Wt,me,Xe,kt,At,Ft,Ie,gn,Ne.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(Gt,Rt,Wt,me,Xe,Ne.width,Ne.height,Ft,Ie,Ne.data):$.texSubImage3D(Gt,Rt,Wt,me,Xe,kt,At,Ft,Ie,gn,Ne):N.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Rt,Wt,me,kt,At,Ie,gn,Ne.data):N.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Rt,Wt,me,Ne.width,Ne.height,Ie,Ne.data):$.texSubImage2D($.TEXTURE_2D,Rt,Wt,me,kt,At,Ie,gn,Ne);wt.pixelStorei($.UNPACK_ROW_LENGTH,Tn),wt.pixelStorei($.UNPACK_IMAGE_HEIGHT,we),wt.pixelStorei($.UNPACK_SKIP_PIXELS,ys),wt.pixelStorei($.UNPACK_SKIP_ROWS,xn),wt.pixelStorei($.UNPACK_SKIP_IMAGES,ea),Rt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(Gt),wt.unbindTexture()},this.initRenderTarget=function(N){Qt.get(N).__webglFramebuffer===void 0&&ie.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ie.setTextureCube(N,0):N.isData3DTexture?ie.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ie.setTexture2DArray(N,0):ie.setTexture2D(N,0),wt.unbindTexture()},this.resetState=function(){ot=0,Z=0,lt=null,wt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},c1=new As(-1,1,1,-1,0,1),Pu=class extends Se{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},h1=new Pu,us=class{constructor(t){this._mesh=new J(h1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,c1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lc=class extends kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wi.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lc(wr),this.copyPass.material.blending=ki,this.timer=new _o}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(o instanceof Go?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends kn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ft}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var bp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Tr=class s extends kn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new sn(r,o,{type:fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(r,o,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=bp;this.highPassUniforms=Wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wi.clone(wr.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:wr.vertexShader,fragmentShader:wr.fragmentShader,premultipliedAlpha:!0,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new Ot,this._fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;i.push((o*a+(o+1)*l)/h),r.push(h)}return new Be({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Tr.BlurDirectionX=new Et(1,0);Tr.BlurDirectionY=new Et(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dc=class extends kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wi.clone(Vo.uniforms),this.material=new pr({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===To?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fc=class extends Ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Bt;t.deleteAttribute("uv");let e=new $t({side:Ye}),n=new $t,i=new hi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new J(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pn(t,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new J(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new J(t,Rr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new J(t,Rr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new J(t,Rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new J(t,Rr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new J(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(s){return new po({color:0,emissive:16777215,emissiveIntensity:s})}function Iu(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=wp(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[c].length;++y)f.push(o[c][y][d]);let p=wp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function wp(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?In:c.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ve(o,e,n),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let y=c.getComponent(d,p);a.setComponent(d+u,p,y)}}else o.set(c.array,l);l+=c.count*e}return i!==void 0&&(a.gpuType=i),a}var u1=new Float64Array(1),Cb=new Int32Array(u1.buffer);var Sn=5.5,Us=4.2,Tp=32,pc=Math.PI/2;function mc(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ds=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new Me,this.q=new nn,this.e=new Cn,this.vp=new T,this.vs=new T,this.onImpact=null,this.onStep=null}set(t,e,n,i,r,o,a,l,h,c){let u=t*3;this.p[u]=e,this.p[u+1]=n,this.p[u+2]=i,this.r[u]=r,this.r[u+1]=o,this.r[u+2]=a,this.s[u]=l,this.s[u+1]=h,this.s[u+2]=c,this.o[u]=e,this.o[u+1]=n,this.o[u+2]=i,this.s0[u]=l,this.s0[u+1]=h,this.s0[u+2]=c,this.write(t)}write(t){let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,i,r=1){if(this.state[t]!==0)return!1;this.state[t]=1;let o=t*3;return this.v[o]=e,this.v[o+1]=n,this.v[o+2]=i,this.w[o]=(Math.random()-.5)*6*r,this.w[o+1]=(Math.random()-.5)*6*r,this.w[o+2]=(Math.random()-.5)*6*r,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],i=e*e;for(let r=0;r<this.n;r++){if(this.state[r]===0||this.state[r]===4)continue;let o=r*3,a=this.o[o]-t.x,l=this.o[o+2]-t.z;a*a+l*l>i||(this.ps[o]=this.p[o],this.ps[o+1]=this.p[o+1],this.ps[o+2]=this.p[o+2],this.rs[o]=this.r[o],this.rs[o+1]=this.r[o+1],this.rs[o+2]=this.r[o+2],this.state[r]===3&&(this.ps[o]=this.o[o],this.ps[o+1]=this.o[o+1]+60,this.ps[o+2]=this.o[o+2]),this.s[o]=this.s0[o],this.s[o+1]=this.s0[o+1],this.s[o+2]=this.s0[o+2],this.state[r]=4,this.age[r]=0,this.rew.push(r),n.push(r))}return n}update(t){let{p:e,v:n,r:i,w:r,active:o}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let h=this.rew[l],c=h*3;this.age[h]+=t/1.5,a=!0;let u=Math.min(1,this.age[h]),d=u*u*(3-2*u);e[c]=this.ps[c]+(this.o[c]-this.ps[c])*d,e[c+1]=this.ps[c+1]+(this.o[c+1]-this.ps[c+1])*d,e[c+2]=this.ps[c+2]+(this.o[c+2]-this.ps[c+2])*d,i[c]=this.rs[c]*(1-d),i[c+1]=this.rs[c+1]*(1-d),i[c+2]=this.rs[c+2]*(1-d),u>=1&&(i[c]=i[c+1]=i[c+2]=0,this.state[h]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(h)),this.write(h)}for(let l=o.length-1;l>=0;l--){let h=o[l];if(this.state[h]!==1){o[l]=o[o.length-1],o.pop();continue}let c=h*3;if(a=!0,n[c+1]-=Tp*t,e[c]+=n[c]*t,e[c+1]+=n[c+1]*t,e[c+2]+=n[c+2]*t,i[c]+=r[c]*t,i[c+1]+=r[c+1]*t,i[c+2]+=r[c+2]*t,this.age[h]+=t,this.onStep&&this.onStep(h),this.state[h]!==1){this.write(h);continue}let u=this.hr?this.hr[h]:this.rad;if(e[c+1]<u){let d=Math.hypot(n[c],n[c+1],n[c+2]);this.onImpact&&-n[c+1]>5&&this.onImpact(h,-n[c+1]),e[c+1]=u,n[c+1]=-n[c+1]*.22,n[c]*=.62,n[c+2]*=.62,r[c]*=.5,r[c+1]*=.5,r[c+2]*=.5,(d<6||this.age[h]>18)&&(this.state[h]=2,this.rubble.push(h),i[c]=Math.round(i[c]/pc)*pc,i[c+2]=Math.round(i[c+2]/pc)*pc,n[c]=n[c+1]=n[c+2]=0,o[l]=o[o.length-1],o.pop())}e[c+1]<-60&&this.kill(h),this.write(h)}(a||this.dirty)&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirty=!1)}slam(t,e,n){let i=0;for(let r of this.active){let o=r*3,a=t.x-this.p[o],l=t.z-this.p[o+2];Math.hypot(a,l)>e||(this.v[o]=a*.6,this.v[o+2]=l*.6,this.v[o+1]=-n,i++)}return i}attract(t,e,n,i,r,o,a){let{p:l,v:h}=this,c=0;for(let u=this.active.length-1;u>=0;u--){let d=this.active[u],f=d*3,p=t.x-l[f],y=t.y-l[f+1],m=t.z-l[f+2],g=Math.hypot(p,y,m);if(g>e)continue;if(g<r){a&&a(l[f],l[f+1],l[f+2]),this.kill(d),c++;continue}let v=n*(1.2-g/e)*i/g;h[f]+=p*v+-m*v*o,h[f+1]+=y*v+Tp*i*.9,h[f+2]+=m*v+p*v*o;let U=1-.6*i;h[f]*=U,h[f+2]*=U}return c}};function d1(){let t=mc(7),e=()=>{let h=document.createElement("canvas");return h.width=h.height=128,h},n=e(),i=e(),r=n.getContext("2d"),o=i.getContext("2d");r.fillStyle="#d9d4cb",r.fillRect(0,0,128,128);for(let h=0;h<600;h++)r.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,r.fillRect(t()*128,t()*128,3,3);o.fillStyle="#000",o.fillRect(0,0,128,128),r.fillStyle="rgba(0,0,0,0.18)",r.fillRect(0,0,128,4),r.fillRect(0,0,3,128);for(let h=0;h<2;h++)for(let c=0;c<2;c++){let u=12+h*60,d=12+c*58,f=44,p=42;r.fillStyle="#222",r.fillRect(u-3,d-3,f+6,p+6);let y=t()<.42;r.fillStyle=y?"#ffd68a":t()<.5?"#1c2a40":"#27384f",r.fillRect(u,d,f,p);let m=r.createLinearGradient(u,d,u+f,d+p);m.addColorStop(0,"rgba(255,255,255,0.28)"),m.addColorStop(.5,"rgba(255,255,255,0)"),r.fillStyle=m,r.fillRect(u,d,f,p),r.fillStyle="#1a1a1a",r.fillRect(u+f/2-1,d,2,p),y&&(o.fillStyle="#ff9a3a",o.fillRect(u,d,f,p))}let a=new Hn(n),l=new Hn(i);return a.colorSpace=Ge,l.colorSpace=Ge,a.anisotropy=8,[a,l]}var Cr=25,Qn=12,Ln=64,gc=12,Ar=(s,t)=>{let e=s-Qn,n=t-Qn;return s>=0&&t>=0&&s<Cr&&t<Cr&&Math.abs(e)<=gc&&Math.abs(n)<=gc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},bn={x0:-96,x1:96,z0:-416,z1:-32};var Wo=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Lu=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],zs=(s,t,e)=>Lu.some(([n,i])=>Math.hypot(s-n,t-i)<e);function f1(s,t){return Math.abs(s)<=1&&t>=-6&&t<=-1?"park":s>=5&&t>=7||s<=-8&&t>=-9&&t<=-3?"indus":Math.abs(s)<=3&&t>=-7&&t<=3||Math.abs(s)<=2&&t>=6&&t<=8?"downtown":Math.hypot(s,t*.9)<8.2?"mid":"resid"}var Rp={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},p1=(s,t)=>Math.floor((s+1024)/32)*128+Math.floor((t+1024)/32),xc=class{constructor(t,e=mc(1337),n={}){this.scene=t,this.rng=e,gc=n.lite?7:12,this.lite=!!n.lite,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=Wo,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return Ar(t,e)}onLand(t,e){return Ar(Math.floor((t+32)/Ln)+Qn,Math.floor((e+32)/Ln)+Qn)}tileTexture(){let e=512/Ln,n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=mc(5),o=l=>(l+32)*e;i.fillStyle="#2b2c30",i.fillRect(0,0,512,512);for(let l=0;l<1800;l++)i.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${r()*.06})`,i.fillRect(r()*512,r()*512,4,4);i.fillStyle="#a2a19b",i.fillRect(o(-25),o(-25),50*e,50*e),i.fillStyle="#6f6e6a",i.fillRect(o(-23),o(-23),46*e,46*e),i.fillStyle="#c9c8c2",i.fillRect(o(-25),o(-25),50*e,.4*e),i.fillRect(o(-25),o(24.6),50*e,.4*e),i.fillRect(o(-25),o(-25),.4*e,50*e),i.fillRect(o(24.6),o(-25),.4*e,50*e),i.fillStyle="#d6a92a",i.fillRect(0,o(-25),.4*e,50*e),i.fillRect(512-.4*e,o(-25),.4*e,50*e),i.fillRect(o(-25),0,50*e,.4*e),i.fillRect(o(-25),512-.4*e,50*e,.4*e),i.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let h=-22;h<22;h+=8)i.fillRect(o(l-.12),o(h),.25*e,3.5*e),i.fillRect(o(h),o(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let h of[-1,1])for(let c=0;c<4;c++){let u=28.8+c*1;i.fillRect(o(l>0?u:-u-.6),o(h>0?25.8:-28),.6*e,2.2*e),i.fillRect(o(l>0?25.8:-28),o(h>0?u:-u-.6),2.2*e,.6*e)}let a=new Hn(n);return a.colorSpace=Ge,a.anisotropy=8,a.wrapS=a.wrapT=Zn,a}buildGround(){let t=[],e=[],n=[],i=[],r=0;this.cells=[];for(let h=0;h<Cr;h++)for(let c=0;c<Cr;c++){if(!Ar(h,c))continue;let u=(h-Qn)*Ln,d=(c-Qn)*Ln,f=Ln/2;this.cells.push([u,d]),t.push(u-f,0,d-f,u+f,0,d-f,u+f,0,d+f,u-f,0,d+f),e.push(0,1,1,1,1,0,0,0);for(let p=0;p<4;p++)i.push(0,1,0);n.push(r,r+2,r+1,r,r+3,r+2),r+=4}let o=new Se;o.setAttribute("position",new Kt(t,3)),o.setAttribute("uv",new Kt(e,2)),o.setAttribute("normal",new Kt(i,3)),o.setIndex(n),this.ground=new J(o,new $t({map:this.tileTexture(),roughness:.93,side:oe})),this.scene.add(this.ground);let a=new Pn(new Bt(Ln,6,Ln),new $t({color:7829103,roughness:1}),this.cells.length),l=new Me;this.cells.forEach(([h,c],u)=>{l.makeTranslation(h,-3.05,c),a.setMatrixAt(u,l)}),this.scene.add(a),this.ocean=new J(new Ce(14e3,14e3).rotateX(-Math.PI/2),new Rs({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,i,r,o=.06){this.overlay.push({x:t,z:e,sx:n,sz:i,color:r,y:o})}buildBlocks(){let t=this.rng;for(let e=0;e<Cr;e++)for(let n=0;n<Cr;n++){if(!Ar(e,n))continue;let i=e-Qn,r=n-Qn,o=i*Ln,a=r*Ln,l=f1(i,r);if(this.blocks.push({bx:o,bz:a,kind:l,u:i,v:r}),l!=="park")if(l==="resid"){this.ov(o,a,46,46,new ft().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let h of[-8.4,8.4])this.ov(o,a+h,46,3.4,3158068,.08),this.ov(o+h,a,3.4,46,3158068,.08)}else if(l==="indus"){if(this.ov(o,a,46,46,8092277),r===9){this.ov(o,a,Ln,9,5722956,.09);for(let h of[-1.7,1.7])this.ov(o,a+h,Ln,.35,10132122,.11)}}else this.ov(o,a+0,46,6,3026482,.08),this.ov(o,a,6,46,3026482,.08)}}buildOverlays(){let t=new Ce(1,1).rotateX(-Math.PI/2),e=new $t({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new Pn(t,e,this.overlay.length),i=new Me,r=new ft;this.overlay.forEach((o,a)=>{i.compose(new T(o.x,o.y,o.z),new nn,new T(o.sx,1,o.sz)),n.setMatrixAt(a,i),n.setColorAt(a,r.set(o.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=bn.x1-bn.x0,e=bn.z1-bn.z0,n=5.3,i=document.createElement("canvas");i.width=Math.round(t*n),i.height=Math.round(e*n);let r=i.getContext("2d"),o=mc(21),a=f=>(f-bn.x0)*n,l=f=>(f-bn.z0)*n;r.fillStyle="#3d6a2c",r.fillRect(0,0,i.width,i.height);for(let f=0;f<2600;f++)r.fillStyle=`rgba(${o()<.5?"70,120,50":"30,80,30"},0.2)`,r.beginPath(),r.arc(o()*i.width,o()*i.height,(3+o()*14)*n*.5,0,7),r.fill();r.fillStyle="rgba(130,170,80,0.35)";for(let[f,p,y,m]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])r.beginPath(),r.ellipse(a(f),l(p),y*n,m*n,.3,0,7),r.fill();let h=f=>{this.paths.push(f),r.strokeStyle="#cdbd97",r.lineWidth=3.4*n,r.lineCap=r.lineJoin="round",r.beginPath(),f.forEach(([p,y],m)=>m?r.lineTo(a(p),l(y)):r.moveTo(a(p),l(y))),r.stroke()};for(let f of Wo){let p=[];for(let y=0;y<=6.4;y+=.25)p.push([f.x+Math.cos(y)*(f.rx+6),f.z+Math.sin(y)*(f.rz+6)]);h(p)}h([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),h([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),h([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),h([[94,-36],[60,-100],[40,-160],[30,-190]]),h([[0,-412],[0,-330],[0,-260],[0,-215]]),h([[0,-36],[0,-100],[0,-150]]),h([[-94,-190],[-60,-190],[-42,-190]]),h([[94,-190],[60,-190],[42,-190]]);for(let f of Wo)r.fillStyle="#2a4f66",r.beginPath(),r.ellipse(a(f.x),l(f.z),f.rx*n,f.rz*n,0,0,7),r.fill(),r.strokeStyle="#8a8a7c",r.lineWidth=n,r.stroke();let c=new Hn(i);c.colorSpace=Ge,c.anisotropy=8;let u=new Ce(t,e).rotateX(-Math.PI/2),d=new J(u,new $t({map:c,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));d.position.set((bn.x0+bn.x1)/2,.1,(bn.z0+bn.z1)/2),this.scene.add(d);for(let f of Wo){let p=new J(new qe(1,48).rotateX(-Math.PI/2),new Rs({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));p.scale.set(f.rx,1,f.rz),p.position.set(f.x,.2,f.z),this.scene.add(p)}}distToPath(t,e){let n=1e9;for(let i of this.paths)for(let r=0;r<i.length-1;r++){let[o,a]=i[r],[l,h]=i[r+1],c=l-o,u=h-a,d=Math.max(0,Math.min(1,((t-o)*c+(e-a)*u)/(c*c+u*u||1)));n=Math.min(n,Math.hypot(t-o-c*d,e-a-u*d))}return n}buildRoundabouts(){let t=new $t({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new $t({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new Ot({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Lu.forEach(([i,r],o)=>{if(!this.onLand(i,r)||!this.onLand(i+20,r+20)||!this.onLand(i-20,r-20))return;let a=new J(new qe(23,48).rotateX(-Math.PI/2),t);a.position.set(i,.12,r);let l=new J(new dn(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(i,.14,r);let h=new J(new qe(9.5,40).rotateX(-Math.PI/2),e);if(h.position.set(i,.16,r),this.scene.add(a,l,h),o===0||o===2){let c=new J(new re(6.5,7,1.3,24),new $t({color:12104614,roughness:.8}));c.position.set(i,.7,r);let u=new J(new qe(5.8,24).rotateX(-Math.PI/2),new Rs({color:3837112,shininess:120,specular:16777215}));u.position.set(i,1.3,r);let d=new J(new re(.6,1.1,5,10),c.material);d.position.set(i,3.4,r),this.scene.add(c,u,d),this.fountains.push({x:i,z:r})}})}buildBridges(){this.bridges=[];let r=new $t({color:3487291,roughness:.85}),o=new $t({color:12172482,roughness:.6,metalness:.4}),a=new $t({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let h=l*Ln+32,c=p=>Ar(l+Qn,p+Qn)||Ar(l+1+Qn,p+Qn);if(!c(3)||!c(6))continue;let u=l===0;if(!u&&(l+13)%3!==0)continue;let d=new J(new Bt(14,1.4,134),r);d.position.set(h,.4,288),this.scene.add(d);let f=new J(new Bt(.4,.05,134),new Ot({color:14068010}));f.position.set(h,1.12,288),this.scene.add(f);for(let p of[-1,1]){let y=new J(new Bt(.6,1.4,134),o);y.position.set(h+p*6.8,1.6,288),this.scene.add(y)}for(let p=0;p<4;p++){let y=new J(new Bt(5,8,3),o);y.position.set(h,-3,224+(p+.5)*128/4),this.scene.add(y)}if(this.bridges.push(h),u){for(let C of[-1,1])for(let z of[250,326]){for(let A of[-1,1]){let M=new J(new Bt(3,84,3),a);M.position.set(h+C*10,84/2,z+A*2.5),this.scene.add(M)}for(let A of[30,58,82]){let M=new J(new Bt(2.6,2.4,8),a);M.position.set(h+C*10,A,z),this.scene.add(M)}}for(let C of[80])for(let z of[250,326]){let A=new J(new Bt(23,2.6,2.6),a);A.position.set(h,C,z),this.scene.add(A)}let g=new $t({color:14211292,metalness:.6,roughness:.4}),v=[];for(let C of[-1,1]){let z=[];for(let A=0;A<=24;A++){let M=A/24;z.push(new T(h+C*10,6+74*(2*M-1)**2,250+76*M))}this.scene.add(new J(new is(new Oi(z),60,.5,6),g));for(let A=1;A<24;A++)v.push(z[A].x,z[A].y,z[A].z,z[A].x,1.8,z[A].z);for(let[A,M]of[[250,-1],[326,1]]){let _=[];for(let L=0;L<=8;L++){let D=L/8;_.push(new T(h+C*10,80-78*D,A+M*40*D))}this.scene.add(new J(new is(new Oi(_),20,.4,5),g))}}let U=new Se;U.setAttribute("position",new Kt(v,3)),this.scene.add(new oo(U,new bi({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=(c,u,d,f,p,y)=>e.push({x0:u,z0:d,nx:f,nz:p,nf:y,kind:c,col:Rp[c][t()*Rp[c].length|0]});for(let c of this.blocks){let{bx:u,bz:d,kind:f,u:p,v:y}=c;if(f==="park")continue;let m=Math.hypot(p,y+2),g=Math.max(0,1-m/9);if(f==="downtown"||f==="mid")for(let[v,U]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let C=u+v,z=d+U;if(zs(C,z,38))continue;let A=t()<.7?3:4,M=t()<.7?3:4,_;f==="downtown"?(_=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(g,1.1))),g>.5&&t()<.16&&(_=42+(t()*14|0),A=M=4)):(_=3+Math.floor(t()*9),t()<.2&&(_=2+(t()*2|0),A=3,M=3));let L=A*Sn,D=M*Sn;n(f,C-L/2+(t()-.5)*(22-L),z-D/2+(t()-.5)*(22-D),A,M,_)}else if(f==="resid")for(let v of[-16.7,0,16.7])for(let U of[-16.7,0,16.7]){if(t()<.22)continue;let C=u+v+(t()-.5)*2,z=d+U+(t()-.5)*2;zs(C,z,34)||n("resid",C-Sn,z-Sn,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let v of[-13,13]){if(t()<.1)continue;let U=t()<.5?3:4,C=u+(t()-.5)*10,z=d+v;zs(C,z,40)||y===9&&Math.abs(v)<8||(n("indus",C-3*Sn,z-U*Sn/2,6,U,2+(t()*2|0)),t()<.35&&n("indus",u+(t()<.5?-20:20),z+(v>0?9:-9)*0,1,1,10+(t()*8|0)))}}let i=0;for(let c of e){c.f1=c.nf,c.f2=c.nf,c.nf>13&&c.nx>=3&&c.nz>=3&&(c.f1=Math.floor(c.nf*(.55+t()*.15)),c.nf>26&&(c.f2=Math.floor(c.nf*.86))),c.mx=c.nx-1>>1,c.mz=c.nz-1>>1,c.idx=new Int32Array(c.nx*c.nz*c.nf).fill(-1),c.base=i;let u=0;for(let d=0;d<c.nx;d++)for(let f=0;f<c.nz;f++)for(let p=0;p<c.nf;p++){let y=p<c.f1?0:p<c.f2?1:2,m=!0;y===1&&(m=d>=1&&d<=c.nx-2&&f>=1&&f<=c.nz-2),y===2&&(m=d===c.mx&&f===c.mz),m&&(c.idx[(d*c.nz+f)*c.nf+p]=i+u,u++)}c.count=u,i+=u,c.alive=u}this.total=i;let[r,o]=d1();this.sideMat=new $t({map:r,emissiveMap:o,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let a=new $t({color:12434877,roughness:.9}),l=new Pn(new Bt(1,1,1),[this.sideMat,this.sideMat,a,a,this.sideMat,this.sideMat],i);l.frustumCulled=!1,this.chunkMesh=l,this.chunks=new ds(l,i,Us*.5),this.cb=new Int32Array(i),this.cix=new Int16Array(i),this.ciz=new Int16Array(i),this.ciy=new Int16Array(i);let h=new ft;e.forEach((c,u)=>{c.id=u,c.w=c.nx*Sn,c.d=c.nz*Sn,c.h=c.nf*Us,c.cx=c.x0+c.w/2,c.cz=c.z0+c.d/2,c.r=Math.hypot(c.w,c.d)/2;let d=new ft(c.col);for(let f=0;f<c.nx;f++)for(let p=0;p<c.nz;p++)for(let y=0;y<c.nf;y++){let m=c.idx[(f*c.nz+p)*c.nf+y];m<0||(this.cb[m]=u,this.cix[m]=f,this.ciz[m]=p,this.ciy[m]=y,this.chunks.set(m,c.x0+(f+.5)*Sn,(y+.5)*Us,c.z0+(p+.5)*Sn,0,0,0,Sn,Us,Sn),h.copy(d).multiplyScalar(.9+t()*.2),l.setColorAt(m,h))}for(let f=Math.floor((c.x0+1024)/32);f<=Math.floor((c.x0+c.w+1024)/32);f++)for(let p=Math.floor((c.z0+1024)/32);p<=Math.floor((c.z0+c.d+1024)/32);p++){let y=f*128+p,m=this.hash.get(y);m||this.hash.set(y,m=[]),m.push(c)}}),this.buildings=e,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.scene.add(l),this.chunks.onImpact=(c,u)=>{let d=c*3;this.dustCb&&this.dustCb(this.chunks.p[d],1,this.chunks.p[d+2],u)},this.chunks.onStep=c=>this.crush(c),this.chunks.onRestore=c=>{this.destroyed--,this.buildings[this.cb[c]].alive++}}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}alive(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.chunks.state[r]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],i=this.ciz[t],r=this.ciy[t],o=.1+Math.random()*.15;for(let[a,l,h]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let c=this.cell(e,n+a,i+l,r+h);c>=0&&this.chunks.state[c]===0&&this.queueCheck(c,o)}}detachChunk(t,e,n,i,r=1){return this.chunks.detach(t,e,n,i,r)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],i=this.ciz[t],r=this.ciy[t];if(r===0||this.alive(e,n,i,r-1))return!0;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+o,i+a,r)&&this.alive(e,n+o,i+a,r-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let i=this.buildings[this.cb[t]],r=this.cell(i,Math.floor((e.p[n]-i.x0)/Sn),Math.floor((e.p[n+2]-i.z0)/Sn),Math.floor((e.p[n+1]-Us*.5-.2)/Us));r>=0&&e.state[r]===0&&(this.detachChunk(r,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(!n||(n.t-=t,n.t>0))continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let i=n.c;if(this.chunks.state[i]===0&&!this.supported(i)){let r=i*3,o=this.chunks;this.detachChunk(i,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(o.p[r],o.p[r+1],o.p[r+2],5)}}this.pending.length>8e3&&(this.pending.length=8e3),this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let i=this.hash.get(p1(t,n));if(!i)return null;for(let r of i){if(t<r.x0||n<r.z0||t>r.x0+r.w||n>r.z0+r.d||e>r.h||e<0)continue;let o=this.cell(r,Math.floor((t-r.x0)/Sn),Math.floor((n-r.z0)/Sn),Math.floor(e/Us));if(o>=0&&this.chunks.state[o]===0)return o}return null}raycast(t,e,n=700,i=2.2){let r=new T,o=0;for(let a=i;a<=n;a+=i){if(r.copy(t).addScaledVector(e,a),r.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(r.x,r.y,r.z)!==null){let l=o,h=a;for(let c=0;c<4;c++){let u=(l+h)/2;r.copy(t).addScaledVector(e,u),this.solidAt(r.x,r.y,r.z)!==null?h=u:l=u}return{point:t.clone().addScaledVector(e,h),dist:h,ground:!1}}o=a}return null}randomTarget(t,e){let n=[];for(let o of this.buildings)o.alive>0&&Math.hypot(o.cx-t.x,o.cz-t.z)<e+o.r&&n.push(o);if(!n.length)return null;let i=n[Math.random()*n.length|0],r=null;for(let o=0;o<10;o++){let a=i.base+(Math.random()*i.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==i.id)continue;let l=this.chunks.p[a*3+1];(!r||l>r.y)&&(r=new T(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return r}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let i=this.chunks,r=0,o=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),h=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),c=Math.max(0,t.y-a.h);if(l*l+h*h+c*c>o)continue;let u=a.base+a.count;for(let d=a.base;d<u;d++){if(i.state[d]!==0)continue;let f=d*3,p=i.p[f]-t.x,y=i.p[f+1]-t.y,m=i.p[f+2]-t.z,g=p*p+y*y+m*m;if(g>o)continue;let v=Math.sqrt(g);if(v>e*.7&&Math.random()>1-(v/e-.7)/.3*.95)continue;let U=1-v/e,C=1/(v+.001),z=n*(.3+.7*U)*(.55+Math.random()*.9);this.detachChunk(d,p*C*z,y*C*z*.8+n*.25*U+Math.random()*6,m*C*z,1.4)&&r++}}for(let a of this.sets){let l=a.p;for(let h=0;h<a.n;h++){if(a.state[h]!==0)continue;let c=h*3,u=l[c]-t.x,d=l[c+1]-t.y,f=l[c+2]-t.z,p=Math.hypot(u,d,f);if(p>e*1.25)continue;let y=1/(p+.01),m=n*.6*(1.2-p/(e*1.25));a.detach(h,u*y*m,Math.max(d*y,.3)*m+8,f*y*m,1.5)}}return r}shockBand(t,e,n,i,r){let o=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let h=Math.hypot(l.cx-t.x,l.cz-t.z);if(h+l.r<e||h-l.r>n)continue;let c=l.base+l.count;for(let u=l.base;u<c;u++){if(o.state[u]!==0)continue;let d=u*3;if(o.p[d+1]>i)continue;let f=o.p[d]-t.x,p=o.p[d+2]-t.z,y=Math.hypot(f,p);if(y<e||y>n)continue;let m=1/(y+.01),g=.6+Math.random()*.8;this.detachChunk(u,f*m*r*.6,r*g*(1.2-o.p[d+1]/i*.6),p*m*r*.6,1.4)&&a++}}for(let l of this.sets)for(let h=0;h<l.n;h++){if(l.state[h]!==0)continue;let c=h*3,u=l.p[c]-t.x,d=l.p[c+2]-t.z,f=Math.hypot(u,d);if(f<e||f>n)continue;let p=1/(f+.01);l.detach(h,u*p*r*.7,r*.9,d*p*r*.7,2)}return a}pull(t,e,n,i,r,o){let a=this.chunks,l=0;for(let h of this.buildings){if(h.alive<=0||Math.hypot(h.cx-t.x,h.cz-t.z)-h.r>e)continue;let c=h.base+h.count;for(let u=h.base;u<c;u++){if(a.state[u]!==0)continue;let d=u*3,f=t.x-a.p[d],p=t.y-a.p[d+1],y=t.z-a.p[d+2],m=Math.hypot(f,p,y);if(!(m>e)&&Math.random()<n*(1.2+5*(1-m/e))*i){let g=1/(m+.01);this.detachChunk(u,f*g*12+(Math.random()-.5)*6,8+Math.random()*10,y*g*12+(Math.random()-.5)*6,1.5)}}}for(let h of this.sets){for(let c=0;c<h.n;c++){if(h.state[c]!==0)continue;let u=c*3,d=t.x-h.p[u],f=t.z-h.p[u+2];Math.hypot(d,f)<e&&Math.random()<n*3*i&&h.detach(c,d*.1,12,f*.1,2)}for(let c of h.rubble)if(h.state[c]===2){let u=c*3;Math.hypot(t.x-h.p[u],t.z-h.p[u+2])<e*.8&&Math.random()<n*2&&(h.wake(c),h.v[u+1]=6)}l+=h.attract(t,e,260*i,n,r,.55,o)}for(let h of a.rubble)if(a.state[h]===2){let c=h*3;Math.hypot(t.x-a.p[c],t.z-a.p[c+2])<e*.8&&Math.random()<n*2.5&&(a.wake(h),a.v[c+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(h=>a.state[h]===2)),l+=a.attract(t,e,300*i,n,r,.55,o),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let c=0;c<6e3&&e.length<n;c++){let u=bn.x0+4+t()*(bn.x1-bn.x0-8),d=bn.z0+4+t()*(bn.z1-bn.z0-8);Wo.some(p=>((u-p.x)/(p.rx+5))**2+((d-p.z)/(p.rz+5))**2<1)||Math.sin(u*.045)*Math.cos(d*.05)+Math.sin(u*.11+d*.07)*.5<-.25&&t()<.8||this.distToPath(u,d)<3.4||e.push([u,d])}for(let c of this.blocks)if(c.kind!=="park"){if(c.kind==="resid"){for(let u of[-16.7,0,16.7])for(let d of[-16.7,0,16.7])for(let[f,p]of[[1,1],[-1,-1]])if(t()<.3){let y=c.bx+u+f*8.3,m=c.bz+d+p*8.3;zs(y,m,26)||e.push([y,m])}}else for(let u=-22;u<=22;u+=11)for(let d of[-1,1])if(!(t()<.5))for(let[f,p]of[[c.bx+u,c.bz+d*26.4],[c.bx+d*26.4,c.bz+u]])zs(f,p,24)||e.push([f,p])}Lu.forEach(([c,u])=>{if(!(!this.onLand(c,u)||!this.onLand(c+20,u+20)))for(let d=0;d<6;d++)e.push([c+Math.cos(d*1.05)*6.5,u+Math.sin(d*1.05)*6.5])});let i=new re(.35,.5,4,6).toNonIndexed();i.translate(0,2,0);let r=new Nn(3.2,1);r.scale(1,1.25,1),r.translate(0,6.4,0);let o=(c,u)=>{let d=new ft(u),f=new Float32Array(c.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f[p]=d.r,f[p+1]=d.g,f[p+2]=d.b;c.setAttribute("color",new Ve(f,3))};o(i,5913894),o(r,5212730);let a=new Pn(Iu([i,r]),new $t({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new ds(a,e.length,2.5),h=new ft;e.forEach(([c,u],d)=>{let f=.8+t()*.9;l.set(d,c,.1,u,0,t()*6,0,f,f*(.9+t()*.4),f),h.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(d,h.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(g,v)=>{let U=new ft(v),C=new Float32Array(g.attributes.position.count*3);for(let z=0;z<C.length;z+=3)C[z]=U.r,C[z+1]=U.g,C[z+2]=U.b;g.setAttribute("color",new Ve(C,3))},i=new Bt(4.4,.9,2).toNonIndexed();i.translate(0,.75,0);let r=new Bt(2.3,.75,1.75).toNonIndexed();r.translate(-.2,1.55,0),n(i,16777215),n(r,3160648);let o=this.lite?300:900,a=new Pn(Iu([i,r]),new $t({vertexColors:!0,roughness:.4,metalness:.5}),o);a.frustumCulled=!1;let l=new ds(a,o,.8),h=new ft,c=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],u=(gc+.5)*Ln;for(let g=0;g<o;g++){let v=0,U=0,C=0;for(let z=0;z<40;z++){let A=(Math.floor(t()*26)-13)*Ln+32,M=(t()*2-1)*u,_=(t()<.5?-1:1)*(2+t()*3.2),L=t()<.5;if(v=L?M:A+_,U=L?A+_:M,C=(L?0:e)+(_>0?0:Math.PI),this.onLand(v,U)&&!zs(v,U,24))break;v=99999}v===99999&&(v=0,U=99999),l.set(g,v,.1,U,0,C,0,1,1,1),h.setHex(c[t()*c.length|0]),a.setColorAt(g,h)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let d=new Bt(12,3.2,3).toNonIndexed();d.translate(0,2.4,0);let f=new Pn(d,new $t({roughness:.6,metalness:.3}),40);f.frustumCulled=!1;let p=new ds(f,40,1.6),y=this.blocks.filter(g=>g.kind==="indus"&&g.v===9);for(let g=0;g<40;g++){if(!y.length){p.set(g,0,.1,99999,0,0,0,1,1,1);continue}let v=y[g/4|0%y.length]||y[0];p.set(g,v.bx-28+g%4*15,.5,v.bz+(g%2?1.7:-1.7)*0,0,0,0,1,1,1),f.setColorAt(g,h.setHex([11680298,3824266,6974042,13144618][g%4]))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f),this.trains=p;let m=[];for(let g of this.blocks)for(let[v,U]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])zs(g.bx+v,g.bz+U,24)||m.push(g.bx+v,3.6,g.bz+U);this.lamps=new Float32Array(m)}fold(t,e){let n=0,i=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let o=r.base+r.count;for(let a=r.base;a<o;a++){if(i.state[a]!==0)continue;let l=a*3,h=i.p[l]-t.x,c=i.p[l+2]-t.z,u=Math.hypot(h,c);if(u>e)continue;let d=1/(u+1);this.detachChunk(a,-c*d*14+(Math.random()-.5)*8,26+Math.random()*22,h*d*14+(Math.random()-.5)*8,2)&&n++}}for(let r of this.sets)for(let o=0;o<r.n;o++){if(r.state[o]!==0)continue;let a=o*3;Math.hypot(r.p[a]-t.x,r.p[a+2]-t.z)<e&&r.detach(o,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let i of[this.chunks,...this.sets])i.slam(t,e,n)}snap(t,e,n){let i=[],r=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let a=o.base+o.count;for(let l=o.base;l<a;l++){if(r.state[l]!==0||Math.random()>n)continue;let h=l*3;Math.hypot(r.p[h]-t.x,r.p[h+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&i.push([r,l])}}for(let o of this.sets)for(let a=0;a<o.n;a++){if(o.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(o.p[l]-t.x,o.p[l+2]-t.z)<e&&o.detach(a,0,1.5,0,.2)&&i.push([o,a])}return i}rewind(t,e){let n=[];for(let i of[this.chunks,...this.sets])for(let r of i.rewind(t,e))n.push([i,r]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function Ap(s){let t={sun:{value:new T(.5,.2,-.85)},horizon:{value:new T(1,.62,.36)},mid:{value:new T(.55,.38,.58)},top:{value:new T(.08,.12,.3)},cloudA:{value:new T(.95,.5,.35)},cloudB:{value:new T(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new Be({side:Ye,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`}),n=new J(new Yt(6e3,32,24),e);return n.renderOrder=-10,s.add(n),n.set=i=>{t.sun.value.copy(i.sun),t.horizon.value.set(...i.horizon),t.mid.value.set(...i.mid),t.top.value.set(...i.top),t.cloudA.value.set(...i.cloudA),t.cloudB.value.set(...i.cloudB),t.stars.value=i.stars,t.sunGlow.value=i.sunGlow},n}var Cp=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,Pp=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,m1=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,Mc=class{constructor(t,e,n,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let r=new Se;this.gp=new Ve(this.pos,3).setUsage(hs),this.gc=new Ve(this.col,4).setUsage(hs),this.gs=new Ve(this.size,1).setUsage(hs),r.setAttribute("position",this.gp),r.setAttribute("col",this.gc),r.setAttribute("size",this.gs),this.uniforms={uScale:{value:i}};let o=new Be({uniforms:this.uniforms,vertexShader:Cp,fragmentShader:n?Pp:m1,transparent:!0,depthWrite:!1,blending:n?ae:wi});this.points=new dr(r,o),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,i,r,o,a,l,h,c,u,d,f=.5,p=0){let y=this.i;this.i=(y+1)%this.n;let m=y*3;this.pos[m]=t,this.pos[m+1]=e,this.pos[m+2]=n,this.vel[m]=i,this.vel[m+1]=r,this.vel[m+2]=o,this.life[y]=a,this.max[y]=a,this.s0[y]=l,this.s1[y]=h,this.c0[m]=c[0],this.c0[m+1]=c[1],this.c0[m+2]=c[2],this.c1[m]=u[0],this.c1[m+1]=u[1],this.c1[m+2]=u[2],this.a0[y]=d,this.drag[y]=f,this.grav[y]=p}update(t){let{pos:e,vel:n,life:i,max:r,col:o,size:a,s0:l,s1:h,c0:c,c1:u,a0:d,drag:f,grav:p}=this;for(let y=0;y<this.n;y++){if(i[y]<=0){a[y]=0;continue}i[y]-=t;let m=1-Math.max(i[y],0)/r[y],g=y*3,v=y*4,U=Math.max(0,1-f[y]*t);n[g]*=U,n[g+1]=n[g+1]*U-p[y]*t,n[g+2]*=U,e[g]+=n[g]*t,e[g+1]+=n[g+1]*t,e[g+2]+=n[g+2]*t,e[g+1]<.2&&p[y]>0&&(e[g+1]=.2,n[g+1]*=-.3,n[g]*=.8,n[g+2]*=.8),a[y]=l[y]+(h[y]-l[y])*m,o[v]=c[g]+(u[g]-c[g])*m,o[v+1]=c[g+1]+(u[g+1]-c[g+1])*m,o[v+2]=c[g+2]+(u[g+2]-c[g+2])*m,o[v+3]=d[y]*Math.min(1,m*12)*(1-m)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},fi={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},green:{core:[1.4,3.6,1],mid:[.5,2.4,.3],end:[.05,.4,.05],spark:[2.4,3.4,1.2],light:6356816,ring:7405408},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},_c=class{constructor(t,e,n){this.scene=t,this.camera=e;let r=n.domElement.height/2/Math.tan(vn.degToRad(e.fov)/2);this.add=new Mc(t,14e3,!0,r),this.smoke=new Mc(t,5e3,!1,r),this.uScale=r,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new hi(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new dn(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let o=new qe(1,24);o.rotateX(-Math.PI/2),this._decalGeo=o,this._decalMat=new Ot({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(vn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,i=.9){let r=t.length/3,o=new Se,a=new Float32Array(r*4),l=new Float32Array(r).fill(n);for(let u=0;u<r;u++)a[u*4]=e[0],a[u*4+1]=e[1],a[u*4+2]=e[2],a[u*4+3]=i;o.setAttribute("position",new Ve(t,3)),o.setAttribute("col",new Ve(a,4)),o.setAttribute("size",new Ve(l,1));let h=new Be({uniforms:{uScale:{value:this.uScale}},vertexShader:Cp,fragmentShader:Pp,transparent:!0,depthWrite:!1,blending:ae}),c=new dr(o,h);return c.frustumCulled=!1,c.visible=!1,this.scene.add(c),this.glows.push(c),c}flashLight(t,e,n,i){let r=this.lights[0];for(let o of this.lights)if(o.t<=0){r=o;break}else o.t<r.t&&(r=o);r.l.position.copy(t),r.l.color.set(e),r.peak=n,r.dur=i,r.t=i}addRing(t,e,n,i,r=!1,o=1){let a=new Ot({color:e,transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe});a.color.multiplyScalar(2.2);let l=new J(this._ringGeo,a);l.position.copy(t),r&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:i,maxR:n,thick:o})}addDecal(t,e,n){if(this.decals.length>90){let r=this.decals.shift();this.scene.remove(r)}let i=new J(this._decalGeo,this._decalMat);i.position.set(t,.12,e),i.scale.setScalar(n),i.rotation.y=Math.random()*6,this.scene.add(i),this.decals.push(i)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",i={}){let r=fi[n]||fi.fire,{add:o,smoke:a}=this,l=e,h=Math.min(90,14+l*2.2)|0;for(let f=0;f<h;f++){let p=yc(),y=l*(.5+Math.random()*1.6);o.emit(t.x+p[0]*l*.15,t.y+p[1]*l*.15,t.z+p[2]*l*.15,p[0]*y,p[1]*y*.9+l*.4,p[2]*y,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?r.core:r.mid,r.end,.95,2.4,-2)}o.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],r.core,1,0,0);let c=Math.min(150,20+l*4)|0;for(let f=0;f<c;f++){let p=yc(),y=l*(2+Math.random()*4);o.emit(t.x,t.y,t.z,p[0]*y,Math.abs(p[1])*y+l,p[2]*y,.6+Math.random()*1.2,.5+l*.04,.05,r.spark,r.mid,1,.8,30)}let u=Math.min(50,8+l*1.2)|0;for(let f=0;f<u;f++){let p=yc(),y=l*(.2+Math.random()*.6),m=.06+Math.random()*.08;a.emit(t.x+p[0]*l*.3,t.y+Math.abs(p[1])*l*.3,t.z+p[2]*l*.3,p[0]*y,Math.abs(p[1])*y+l*.5+Math.random()*l*.4,p[2]*y,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[m*1.6,m*1.4,m*1.3],[m,m,m],.8,.9,-1.2)}this.flashLight(t,r.light,40+l*14,.5+l*.02),t.y<l*2.2&&!i.noRing&&(this.addRing(new T(t.x,Math.max(.5,t.y*.2),t.z),r.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let d=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+d*.01)))),l>30&&this.flash(.55,"#fff"),r}burst(t,e,n,i,r=1){let o=fi[i]||fi.fire;for(let a=0;a<e;a++){let l=yc(),h=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*h,l[1]*h,l[2]*h,.3+Math.random()*.6,r*(.6+Math.random()),.05,o.spark,o.mid,1,1.2,10)}}dust(t,e,n,i=4,r=5){for(let o=0;o<i;o++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,r*.5,r*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],i=.28,r=0,o=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),h=[],c=new T().subVectors(e,t),u=c.length();for(let f=0;f<=l;f++){let p=f/l,y=t.clone().addScaledVector(c,p);if(f>0&&f<l){let m=u*o*Math.sin(p*Math.PI)*.6+.3;y.x+=(Math.random()-.5)*m*2,y.y+=(Math.random()-.5)*m*2,y.z+=(Math.random()-.5)*m*2}h.push(y)}let d=[];for(let f=0;f<3;f++){let p=new Se().setFromPoints(h.map(g=>f===0?g:g.clone().add(new T((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),y=new bi({color:new ft(n[0],n[1],n[2]).multiplyScalar(f===0?1.6:.8),transparent:!0,blending:ae,depthWrite:!1}),m=new ns(p,y);m.visible=r<=0,m.frustumCulled=!1,this.scene.add(m),d.push(m)}return this.bolts.push({lines:d,t:i,life:i,delay:r,pts:h,color:n}),h}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let i=n.t/n.dur;if(i>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let r=1-(1-i)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*r)),n.m.material.opacity=(1-i)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let i=n.s,r=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*i,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*i,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*i*r,.6,fi.fire.mid,fi.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*i,10*i,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*r,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(o=>o.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(o=>{this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}),this.bolts.splice(e,1);continue}let i=n.t/n.life,r=.6+.4*Math.random();n.lines.forEach(o=>{o.material.opacity=i*r})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function yc(){let s=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-s*s);return[e*Math.cos(t),s,e*Math.sin(t)]}function Nu(){let s=new se,t=new $t({color:4870496,metalness:.6,roughness:.4}),e=new Ot({color:new ft(1.4,2.6,4.4)}),n=new J(new re(.09,.09,2.6,8),t);n.position.y=.4,s.add(n);let i=new J(new re(.55,.55,1.5,14),t);i.rotation.z=Math.PI/2,i.position.y=1.7,s.add(i);for(let o of[-1,1]){let a=new J(new be(.4,.5,10),t);a.rotation.z=-o*Math.PI/2,a.position.set(o*1,1.7,0),s.add(a);let l=new J(new _e(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(o*.5,1.7,0),s.add(l)}let r=new J(new Yt(.16,8,8),e);return r.position.y=-.95,s.add(r),s}var jn=class{constructor(t,e="king"){let n=e==="mage",i=e==="storm",r=e==="witch",o=e==="titan",a=e==="tech",l=e==="void",h=e==="fire",c=e==="nature",u=n||i||r||o||a||l||h||c;this.root=new se,t.add(this.root),this.body=new se,this.root.add(this.body);let d=new $t({color:2829622,metalness:.9,roughness:.32}),f=new $t({color:4869980,metalness:.9,roughness:.28}),p=new $t({color:3808368,roughness:.85,side:oe}),y=new $t({color:1904445,roughness:.9,side:oe}),m=new $t({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new Ot({color:new ft(2.5,.8,3.6)});let g=r?new $t({color:2754320,roughness:.8}):o?d:i?new $t({color:14672874,roughness:.9}):p;i&&(d.color.set(5858426),f.color.set(9082026),p.color.set(2371662),y.color.set(1383474),m.color.set(6737151),m.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),r&&(d.color.set(5902108),f.color.set(10099760),p.color.set(11538480),y.color.set(4851220),m.color.set(16734842),m.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),o&&(d.color.set(6965910),f.color.set(13214266),p.color.set(3811930),y.color.set(2364736),m.color.set(16765514),m.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(d.color.set(2767442),f.color.set(14673906),f.metalness=1,f.roughness=.18,p.color.set(1920922),y.color.set(1189962),m.color.set(7268607),m.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(d.color.set(328968),f.color.set(1447454),d.metalness=.3,f.metalness=.4,p.color.set(460555),y.color.set(197381),m.color.set(16777215),m.emissive.set(13156607),m.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),h&&(d.color.set(1707272),f.color.set(3807760),p.color.set(9051141),y.color.set(3803650),m.color.set(16747040),m.emissive.set(16734720),m.emissiveIntensity=1.6,this.glow.color.setRGB(4,1.5,.3)),c&&(d.color.set(3811866),f.color.set(5929530),p.color.set(2779690),y.color.set(1194516),m.color.set(10157920),m.emissive.set(4247584),this.glow.color.setRGB(1.4,3.6,.9)),n&&(d.color.set(13482112),f.color.set(15852733),p.color.set(15722194),y.color.set(2915462),m.color.set(16762960),m.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let v=(L,D,F,q=0,k=0,V=0)=>{let K=new J(D,F);return K.position.set(q,k,V),L.add(K),K},U=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([L,D])=>new Et(L,D)),C=v(this.body,new fo(U,14),p,0,.1,0);C.scale.set(1,1,.8),v(this.body,new re(.62,.55,.28,12),d,0,2.55,0).scale.z=.8,v(this.body,new Bt(.34,.3,.12),m,0,2.55,.5);let z=v(this.body,new re(.78,.6,1.5,10),f,0,3.3,0);z.scale.z=.7,v(this.body,new Bt(.5,1,.12),m,0,3.35,.5).material=m,v(this.body,new _e(.72,.06,6,18),d,0,3.95,0).rotation.x=Du();for(let L of[-1,1]){let D=new se;if(D.position.set(L*.98,3.95,0),this.body.add(D),v(D,new Yt(.5,12,8,0,Math.PI*2,0,Math.PI*.6),d).scale.set(1.15,1,1),i&&v(D,new Yt(.62,10,8),new $t({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!u){let F=v(D,new be(.16,.9,6),f,L*.25,.45,0);F.rotation.z=-L*.5}v(D,new _e(.42,.045,6,16),m,0,.05,0).rotation.x=Du()}this.head=new se,this.head.position.set(0,4.55,0),this.body.add(this.head);let A=v(this.head,new Yt(.62,16,12),g,0,.1,-.05);A.scale.set(1.05,1.15,1.05),!i&&!r&&!o&&!a&&(v(this.head,new be(.55,.9,12),p,0,.9,-.2).rotation.x=-.35);let M=v(this.head,new Yt(.42,16,12),r?new $t({color:15320754,roughness:.7}):d,0,.05,.22);M.scale.set(.9,1.1,.9),v(this.head,new Bt(.5,.28,.2),f,0,-.22,.43),v(this.head,new Bt(.08,.5,.1),f,0,.05,.6);for(let L of[-1,1]){let D=v(this.head,new Bt(.2,.055,.06),this.glow,L*.17,.12,.6);if(D.rotation.z=-L*.28,!u){let F=v(this.head,new be(.1,.9,6),f,L*.46,.65,.05);F.rotation.z=-L*.7,F.rotation.x=-.2}}v(this.head,new _e(.46,.04,6,16),m,0,.5,.2).rotation.x=Du()-.2,this.arms=[];for(let L of[-1,1]){let D=new se;D.position.set(L*1,3.9,0),this.body.add(D);let F=v(D,new re(.2,.17,.95,8),p,0,-.45,0),q=new se;q.position.set(0,-.95,0),D.add(q),v(q,new re(.2,.15,.9,8),f,0,-.42,0),v(q,new Yt(.2,8,6),d,0,0,0);let k=new se;k.position.set(0,-.95,0),q.add(k),v(k,new Bt(.3,.34,.2),d,0,-.12,0);for(let K=0;K<4;K++)v(k,new Bt(.055,.26,.06),f,-.1+K*.067,-.38,0);let V=v(k,new Yt(.14,8,8),this.glow,0,-.2,.14);V.name="orb",this.arms.push({sh:D,el:q,hand:k,s:L,up:F})}let _=new Ce(2.2,3.7,8,12);if(_.translate(0,-1.85,0),this.cape=new J(_,y),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=_.attributes.position.array.slice(),i){let L=v(this.head,new be(.36,.95,8),g,0,-.6,.38);L.rotation.x=Math.PI-.15;for(let F of[-1,1]){let q=v(this.head,new be(.2,1.5,6),g,F*.25,-.85,-.5);q.rotation.x=Math.PI}v(this.head,new _e(.5,.05,6,20),m,0,.45,.15).rotation.x=Math.PI/2,this.hammer=Nu(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){C.visible=!1,this.cape.visible=!1,A.visible=!1,M.visible=!1;for(let D of[-1,1]){v(this.body,new re(.34,.26,1.3,10),f,D*.38,1.85,0),v(this.body,new re(.26,.22,1.2,10),d,D*.38,.65,0),v(this.body,new Bt(.5,.3,.85),f,D*.38,.1,.12),v(this.body,new Yt(.27,8,8),m,D*.38,1.2,.1);let F=v(this.body,new be(.12,.5,8),this.glow,D*.38,-.2,0);F.rotation.x=Math.PI}let L=v(this.body,new re(.34,.34,.12,20),this.glow,0,3.55,.5);L.rotation.x=Math.PI/2,L.scale.set(1,1,1),v(this.body,new _e(.4,.06,8,24),f,0,3.55,.52);for(let D=0;D<3;D++)v(this.body,new Bt(.14,.7,.1),f,(D-1)*.3,3,.52).rotation.z=(D-1)*.2;v(this.head,new Bt(.86,.9,.9),f,0,.05,.05),v(this.head,new Bt(.62,.62,.1),d,0,.12,.52),v(this.head,new Bt(.4,.5,.1),f,0,-.15,.55);for(let D of[-1,1])v(this.head,new Bt(.2,.07,.06),this.glow,D*.17,.2,.585),v(this.head,new Bt(.09,.8,.85),f,D*.47,.05,.05);for(let D of this.arms){let F=D.hand.getObjectByName("orb");F&&F.scale.setScalar(2.2),v(D.hand,new re(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new se,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let L=new $t({color:197382,roughness:.3,metalness:.6});for(let D=0;D<14;D++){let F=D/14*Math.PI*2,q=2.3+D%3*.5,k=v(this.halo,new be(.22,1.5+D%4*.35,5),L,Math.cos(F)*q,Math.sin(F)*q,D%2*.4);k.rotation.z=F-Math.PI/2}v(this.halo,new _e(2,.05,6,64),this.glow),v(this.head,new Yt(.2,8,8),this.glow,0,.42,.52),v(this.body,new _e(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(h){for(let L=0;L<7;L++){let D=(L-3)*.32,F=v(this.head,new be(.1,.8+(3-Math.abs(L-3))*.3,6),this.glow,Math.sin(D)*.55,.55+Math.cos(D)*.25,0);F.rotation.z=-D}for(let L of[-1,1])v(this.body,new Yt(.62,10,8),m,L*1,4.1,0).scale.set(1.1,.8,1);v(this.body,new _e(.8,.09,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(c){for(let L of[-1,1])for(let D=0;D<3;D++){let F=v(this.head,new be(.07,.9-D*.15,5),f,L*(.3+D*.12),.6+D*.28,0);F.rotation.z=-L*(.5+D*.35)}for(let L=0;L<9;L++){let D=v(this.body,new Yt(.3,8,6),m,Math.cos(L/9*6.28)*.85,4.05,Math.sin(L/9*6.28)*.5);D.scale.set(1,.3,1.6),D.rotation.y=L}v(this.body,new _e(.75,.08,6,20),this.glow,0,3,0).rotation.x=Math.PI/2}if(r){for(let F of[-1,1]){let q=v(this.head,new be(.1,1.1,6),m,F*.4,.8,.05);q.rotation.z=-F*.55;let k=v(this.head,new be(.08,.7,6),m,F*.18,.9,.1);k.rotation.z=-F*.25}v(this.head,new be(.1,.9,6),m,0,.95,.1),v(this.head,new Yt(.6,12,10),g,0,0,-.25).scale.set(1.05,1.4,1);for(let F of[-1,1]){let q=v(this.head,new be(.22,1.7,6),g,F*.45,-.6,-.1);q.rotation.x=Math.PI}let D=v(this.head,new Yt(.09,8,8),this.glow,0,.45,.5);for(let F of this.arms){let q=F.hand.getObjectByName("orb");q&&q.scale.setScalar(1.8)}}if(o){v(this.head,new Bt(.75,.55,.5),d,0,-.25,.3);for(let F of[-1,1]){let q=v(this.head,new Bt(.12,.5,.1),f,F*.3,.45,.45);q.rotation.z=F*.4}v(this.head,new re(.55,.62,.35,12),f,0,.55,-.05);let L=this.arms[0].hand;v(L,new Bt(.46,.5,.34),f,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((F,q)=>v(L,new Yt(.07,8,8),new Ot({color:new ft(F).multiplyScalar(2.2)}),-.17+q%3*.17,-.05-Math.floor(q/3)*.17,.19))}if(n){v(this.head,new Yt(.09,10,8),this.glow,0,.42,.58),this.halo=new se,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[L,D]of[[2.7,.08],[2.05,.05]])v(this.halo,new _e(L,D,8,64),m);for(let L=0;L<12;L++){let D=L/12*Math.PI*2,F=v(this.halo,new Bt(.26,.5,.08),this.glow,Math.cos(D)*2.4,Math.sin(D)*2.4,0);F.rotation.z=D}v(this.body,new _e(.66,.1,6,18),m,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new Et,this.vel=new T,this.aimDir=new T(0,0,-1),this._v=new T,this.light=new hi(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),i=this.handPos(1);return n.add(i).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new T).add(new T(0,0,0))}update(t,e,n,i){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let r=e-this.root.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.root.rotation.y+=r*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let o=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*o-n.z*a,h=n.x*a+n.z*o;this.lean.x+=(-h/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let c=this.cast;for(let p of this.arms){let y=Math.sin(this.t*2+p.s)*.06;p.sh.rotation.z=vn.lerp(p.s*.25+y,p.s*.12,c),p.sh.rotation.x=vn.lerp(.1,-1.45,c),p.el.rotation.x=vn.lerp(-.25,-.15,c)}let u=this.cape.geometry.attributes.position,d=this.capeBase,f=Math.min(1,n.length()/60);for(let p=0;p<u.count;p++){let y=d[p*3],m=d[p*3+1],g=Math.min(1,-m/3.7);u.array[p*3+2]=d[p*3+2]+g*(.35+f*1.4)+Math.sin(this.t*3+m*1.6+y)*.16*g,u.array[p*3]=y+Math.sin(this.t*2+m)*.08*g}u.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function Du(){return Math.PI/2}var g1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",x1=`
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
}`,Xo=vn.lerp,Uu=vn.clamp;function y1(s,t,e,n){let i=s.clone().sub(e),r=i.dot(t),o=i.dot(i)-n*n,a=r*r-o;if(a<0)return null;let l=-r-Math.sqrt(a);return l>0?l:-r+Math.sqrt(a)>0?.01:null}var vc=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new T,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new se;this.scene.add(t);let e=new $t({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new $t({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),i=new $t({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),r=new Nn(70,4),o=r.attributes.position,a=new T;for(let d=0;d<o.count;d++){a.fromBufferAttribute(o,d);let f=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(f),o.setXYZ(d,a.x,a.y,a.z)}r.computeVertexNormals(),this.core=new J(r,e),t.add(this.core),this.veinMat=new Ot({color:new ft(3,.8,.5)}),this.veinBase=new ft(3,.8,.5);for(let d=0;d<22;d++){let f=new T(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),p=new T(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),y=[];for(let m=0;m<=26;m++){let g=m/26,v=f.clone().lerp(p,g).normalize();v.x+=Math.sin(g*19+d)*.04,v.y+=Math.cos(g*23+d)*.04,v.normalize().multiplyScalar(71.2),v.z>52&&Math.hypot(v.x,v.y)<55&&(v.z=52),y.push(v)}t.add(new J(new is(new Oi(y),26,.7,4),this.veinMat))}for(let d=0;d<60;d++){let f=new T(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(f.z>.5&&Math.hypot(f.x,f.y)<.8)continue;let p=10+Math.random()*22,y=new J(new be(3+Math.random()*4,p,5),n);y.geometry.rotateX(Math.PI/2),y.position.copy(f).multiplyScalar(68),y.lookAt(f.clone().multiplyScalar(200)),t.add(y)}let l=new J(new re(56,50,26,40,1,!0).rotateX(Math.PI/2),new $t({color:1182746,roughness:.5,metalness:.6,side:oe}));l.position.z=58,t.add(l);let h=new J(new _e(56,9,12,56),n);h.position.z=71,t.add(h),this.mawU={time:{value:0},glow:{value:.35}};let c=new J(new qe(50,48),new Be({uniforms:this.mawU,vertexShader:g1,fragmentShader:x1}));c.position.z=52,t.add(c),this.rings=[];for(let[d,f,p,y,m]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let g=new se;g.position.z=p,t.add(g);for(let v=0;v<d;v++){let U=v/d*Math.PI*2,C=new J(new be(3.8,y,6).rotateX(Math.PI/2),i);C.position.set(Math.cos(U)*f,Math.sin(U)*f,0),C.lookAt(0,0,p-0+y*2.2+30),g.add(C)}this.rings.push({g,dir:m,spd:.25+.1*Math.abs(m)})}this.eyes=[];let u=new Ot({color:new ft(3.4,.4,2.2)});for(let d of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let f=new T(...d).normalize().multiplyScalar(69),p=new J(new Yt(6,14,10),u);p.position.copy(f),p.scale.set(1,.7,1),p.lookAt(f.clone().multiplyScalar(2)),t.add(p),this.eyes.push(p)}this.tent=[];for(let d=0;d<6;d++){let f=d/6*Math.PI*2+.3,p=new T(Math.cos(f),Math.sin(f),-.55).normalize(),y=[];for(let v=0;v<18;v++){let U=new J(new Yt(1,10,8),v%3===2?n:e),C=Xo(11,2.2,v/17);U.scale.setScalar(C),t.add(U),y.push(U)}let m=new T().crossVectors(p,new T(0,1,.2)).normalize(),g=new T().crossVectors(p,m).normalize();this.tent.push({base:p,side:m,up:g,segs:y,ph:d*1.3})}this.rocks=[];for(let d=0;d<30;d++){let f=new J(new Nn(2+Math.random()*6,0),e);t.add(f),this.rocks.push({m:f,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new hi(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new T(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:y1(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new T(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,i=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let r=i.pos.x-this.pos.x,o=i.pos.z-this.pos.z,a=Math.hypot(r,o),h=Math.atan2(r,o)-this.yaw;if(h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*Math.min(1,t*1.6),this.state!=="dying"){let y=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,m=230+Math.sin(this.time*.6)*14,g=Math.min(1,t*.5),v=a>1?-r/a:0,U=a>1?-o/a:1,C=i.pos.x+v*y,z=i.pos.z+U*y,A=this.state==="intro"?.9:.35;this.pos.x=Xo(this.pos.x,C,Math.min(1,t*A*.6)),this.pos.z=Xo(this.pos.z,z,Math.min(1,t*A*.6)),this.pos.y=Xo(this.pos.y,m,g)}let c=this.state==="dying"?1:0;this.group.position.copy(this.pos),c&&this.group.position.add(new T((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let u=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(y=>{y.g.rotation.z+=t*y.dir*y.spd*u*(1+this.glow*2)}),this.tent.forEach(y=>{let m=y.base.clone().multiplyScalar(60);for(let g=0;g<y.segs.length;g++){let v=g/(y.segs.length-1),U=22*v*v+4*v,C=y.base.clone().addScaledVector(y.side,Math.sin(this.time*1.4+y.ph+g*.35)*.55*v).addScaledVector(y.up,Math.cos(this.time*1.1+y.ph*.7+g*.3)*.45*v).normalize();m.addScaledVector(C,11.5-4*v),y.segs[g].position.copy(m)}}),this.rocks.forEach(y=>{y.a+=t*y.s,y.m.position.set(Math.cos(y.a)*y.r,y.y,Math.sin(y.a)*y.r*.7),y.m.rotation.x+=t,y.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let d=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+d*.5+Math.sin(this.time*3)*.15);for(let y of this.eyes)y.material.color.setRGB(3.4+d*2,.4,2.2-d*1.2);let f=this.attack?this.attack.glow??1:.35;this.glow=Xo(this.glow,f,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let p=this.mouth();if(Math.random()<.7&&n.add.emit(p.x+(Math.random()-.5)*40,p.y+(Math.random()-.5)*40,p.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,p,i):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let y=this.orbs.length-1;y>=0;y--){let m=this.orbs[y];m.m.position.addScaledVector(m.v,t),m.life-=t;let g=m.m.position;n.add.emit(g.x,g.y,g.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let v=g.distanceTo(i.pos)<12,U=g.y<=1||e.city.solidAt(g.x,g.y,g.z)!==null;(v||U||m.life<=0)&&(this.scene.remove(m.m),this.orbs.splice(y,1),e.explode(g.clone(),26,75,"crimson",!0,!0),g.distanceTo(i.pos)<38&&e.hurt(170))}for(let y of this.marks)y.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,i=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(i,r)||1,a=-r/o,l=i/o,h=150;this.attack.T0=new T(n.x-a*h,0,n.z-l*h),this.attack.T1=new T(n.x+a*h,0,n.z+l*h);for(let d of[this.attack.T0,this.attack.T1]){let f=new J(new dn(12,16,32).rotateX(-Math.PI/2),new Ot({color:new ft(3,.3,.3),transparent:!0,blending:ae,depthWrite:!1}));f.position.set(d.x,1,d.z),this.scene.add(f),this.marks.push(f)}let c=new Se().setFromPoints([this.attack.T0,this.attack.T1]),u=new ns(c,new bi({color:new ft(3,.3,.3),transparent:!0}));u.position.y=1,u.material.opacity=.8,this.scene.add(u),this.marks.push(u),this.beam=this.beam||{core:new J(new re(1,1,1,16,1,!0),new Ot({color:new ft(5,3.5,4),transparent:!0,blending:ae,depthWrite:!1})),glow:new J(new re(1,1,1,16,1,!0),new Ot({color:new ft(3,.35,1.2),transparent:!0,opacity:.5,blending:ae,depthWrite:!1}))};for(let d of[this.beam.core,this.beam.glow])d.frustumCulled=!1,d.visible=!1,this.scene.add(d)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let i=this.attack,r=this.ctx,o=r.fx;if(i.t+=t,i.kind===0){if(i.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,h=60+Math.random()*80,c=new T(e.x+Math.cos(l)*h,e.y+Math.sin(l)*h,e.z+(Math.random()-.5)*h),u=e.clone().sub(c).multiplyScalar(2.2);o.add.emit(c.x,c.y,c.z,u.x,u.y,u.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}o.doShake(.3+i.t*.25),o.flashLight(e,16726688,400*i.t,.12),i.t>2.4&&(i.phase=1,i.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),r.sfx.boom(5,1),r.sfx.rumble(3.4,1),o.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(i.phase===1){let a=Uu(i.t/3.4,0,1),l=a*a*(3-2*a),h=i.T0.clone().lerp(i.T1,l),c=h.clone().sub(e).normalize(),u=r.city.raycast(e,c,2200,3),d=u?u.point:h.clone(),f=e.distanceTo(d),p=e.clone().add(d).multiplyScalar(.5),y=new nn().setFromUnitVectors(new T(0,1,0),c.clone()),m=1+Math.sin(this.time*40)*.12;for(let[C,z]of[[this.beam.core,3.2*m],[this.beam.glow,9*m]])C.position.copy(p),C.quaternion.copy(y),C.scale.set(z,f,z);i.tick-=t,o.doShake(1),o.flashLight(d,16726656,600,.12);for(let C=0;C<36;C++){let z=Math.random()*f,A=e.clone().addScaledVector(c,z);o.add.emit(A.x+(Math.random()-.5)*8,A.y+(Math.random()-.5)*8,A.z+(Math.random()-.5)*8,c.x*120,c.y*120,c.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let C=0;C<6;C++)o.add.emit(d.x,d.y,d.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);i.tick<=0&&(i.tick=.09,r.city.blast(d,20,52),o.explosion(d,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&o.addFire(new T(d.x,Math.max(0,d.y-3),d.z),14));let g=d.clone().sub(e),v=Uu(n.pos.clone().sub(e).dot(g)/g.lengthSq(),0,1);e.clone().addScaledVector(g,v).distanceTo(n.pos)<20&&r.hurt(260*t),i.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(i.kind===1)if(i.phase===0)i.glow=1,i.t>1&&(i.phase=1,i.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",r.sfx.rumble(5,1),r.sfx.charge(4.5,1));else{let l=Uu(i.t/1.2,0,1);r.city.pull(e,520,t,1.3*l,45,(u,d,f)=>{Math.random()<.2&&o.add.emit(u,d,f,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let u=0;u<90;u++){let d=Math.random()*6.28,f=(Math.random()-.3)*1.2,p=120+Math.random()*380,y=new T(e.x+Math.cos(d)*Math.cos(f)*p,e.y+Math.sin(f)*p*.8,e.z+Math.sin(d)*Math.cos(f)*p),m=e.clone().sub(y).multiplyScalar(.9);o.add.emit(y.x,Math.max(2,y.y),y.z,m.x,m.y,m.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}o.doShake(.6),o.flashLight(e,16726688,500,.1);let h=e.clone().sub(n.pos),c=h.length();if(c<640){let u=150*Math.pow(1-c/640,.75)*l;r.push(h.normalize().multiplyScalar(u*t))}c<55&&r.hurt(420*t),i.t>5.2&&(r.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(i.glow=.9,i.tick-=t,i.tick<=0&&i.shots<9){i.tick=.3,i.shots++,r.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,i.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),h=new J(new Yt(8,14,10),new Ot({color:new ft(3.6,.8,1.8)}));h.position.copy(e),this.scene.add(h),this.orbs.push({m:h,v:l.multiplyScalar(190),life:9}),o.burst(e,20,60,"crimson",3)}i.shots>=9&&i.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let i=this.pos.clone().add(new T((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(i,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let i=this.pos.clone();e.explode(i,110,120,"crimson",!0,!0),n.addRing(i,16736320,700,2.4),n.addRing(i,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};var Xi=5e5,Gn=256,Ec=128,Lp=3900,Sc=Math.ceil(Lp/Gn),bc=1340,zn=9e3;function ti(s,t,e){let n=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296}function zu(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=r*r*(3-2*r),l=o*o*(3-2*o),h=ti(n,i,e),c=ti(n+1,i,e),u=ti(n,i+1,e),d=ti(n+1,i+1,e);return h+(c-h)*a+(u-h)*l+(h-c-u+d)*a*l}function M1(s,t){return .55*zu(s/14e3,t/14e3,7)+.3*zu(s/4200,t/4200,11)+.15*zu(s/1300,t/1300,13)}function Ip(s){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle=s?"#000":"#d8d4cc",e.fillRect(0,0,64,64),[[6,6],[38,6],[6,38],[38,38]].forEach(([r,o],a)=>{e.fillStyle=s?a===2?"#000":"#ffc070":"#24313f",e.fillRect(r,o,20,20)});let i=new Hn(t);return i.wrapS=i.wrapT=ws,i.anisotropy=4,s?i.colorSpace=Ge:i.colorSpace=Ge,i}function _1(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#7d7f7a",e.fillRect(0,0,512,512);for(let i=0;i<1600;i++){let r=105+Math.random()*40;e.fillStyle=`rgb(${r},${r+2},${r-4})`,e.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*10,3+Math.random()*10)}e.fillStyle="#2b2d31";for(let i of[0,256])e.fillRect(i-14,0,28,512),e.fillRect(0,i-14,512,28),e.fillRect(i-14+512,0,28,512),e.fillRect(0,i-14+512,512,28);e.fillStyle="#d8c060";for(let i of[0,256])for(let r=0;r<512;r+=32)e.fillRect(i-1,r,2,16),e.fillRect(r,i-1,16,2);e.fillStyle="#5a5c60";for(let i of[0,256])e.fillRect(i-18,0,4,512),e.fillRect(i+14,0,4,512),e.fillRect(0,i-18,512,4),e.fillRect(0,i+14,512,4);let n=new Hn(t);return n.wrapS=n.wrapT=ws,n.colorSpace=Ge,n.anisotropy=8,n.repeat.set(36,36),n}var wc=class{constructor(t,e){this.scene=t,this.fx=e,this.dead=new Set,this.falling=[],this.cx=1e9,this.cz=1e9,this.n=0,this.killed=0,this.bx=new Float32Array(zn),this.bz=new Float32Array(zn),this.bw=new Float32Array(zn),this.bd=new Float32Array(zn),this.bh=new Float32Array(zn),this.by=new Float32Array(zn),this.cg=new Array(6e3),this.cc=new Int16Array(6e3*3),this.cb=new Uint8Array(6e3),this.key=new Float64Array(zn),this.top=new Int32Array(zn),this.col=new Float32Array(zn*3),this.gone=new Uint8Array(zn);let n=Ip(!1),i=Ip(!0);this.mat=new $t({map:n,emissiveMap:i,emissive:16777215,emissiveIntensity:.6,roughness:.7,metalness:.25}),this.mat.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`)},this.mesh=new Pn(new Bt(1,1,1).translate(0,.5,0),this.mat,zn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceColor=new Bi(new Float32Array(zn*3),3),this.mesh.instanceMatrix.setUsage(hs),t.add(this.mesh);let r=_1();this.land=new J(new Ce(9216,9216).rotateX(-Math.PI/2),new $t({map:r,roughness:.95,metalness:0})),this.land.material.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("void main() {",`void main() { if (abs(vWp.x) < ${bc.toFixed(1)} && abs(vWp.z) < ${bc.toFixed(1)}) discard;`)},this.land.position.y=-.05,this.land.receiveShadow=!1,t.add(this.land),this.m=new Me,this.q=new nn,this.s=new T,this.p=new T,this.c=new ft;let o=6e3;this.MC=o,this.cmesh=new Pn(new Bt(1,1,1),this.mat,o),this.cmesh.frustumCulled=!1,this.cmesh.count=o,this.cmesh.instanceColor=new Bi(new Float32Array(o*3),3),this.cmesh.instanceMatrix.setUsage(hs),this.bs=new ds(this.cmesh,o,4),this.bs.hr=new Float32Array(o);for(let a=0;a<o;a++)this.bs.state[a]=3,this.bs.set(a,0,-9999,0,0,0,0,0,0,0);this.free=[];for(let a=o-1;a>=0;a--)this.free.push(a);this.groups=[],this.pend=[],this.ax=0,this.az=0,this.cmesh.position.set(0,0,0),t.add(this.cmesh),this.bs.onImpact=(a,l)=>{if(l>22&&this.dustBudget>0&&Math.random()<.12){this.dustBudget--;let h=a*3;this.fx.dust(this.bs.p[h]+this.ax,2,this.bs.p[h+2]+this.az,5,12)}},this.dustBudget=0,this.hit=null}shatter(t){let e=this.bw[t],n=this.bd[t],i=this.bh[t],r=this.top[t],o=r>=0?this.bh[r]:0,a=Math.max(2,Math.min(4,Math.round(e/16))),l=Math.max(2,Math.min(4,Math.round(n/16))),h=Math.max(3,Math.min(11,Math.ceil(i/13))),c=o>0?2:0,u=h+c,d=a*l*h+c;if(d>this.free.length){let k=this.groups.shift();if(k)for(let V of k.ids)this.bs.kill(V),this.free.push(V),k.alive=!1}if(d>this.free.length)return!1;let f=this.bx[t],p=this.bz[t];if(this.groups.length===0&&Math.hypot(f-this.ax,p-this.az)>3e3)this.ax=f,this.az=p,this.cmesh.position.set(this.ax,0,this.az);else if(Math.hypot(f-this.ax,p-this.az)>3e4)return!1;let y={nx:a,nz:l,nf:u,nfm:h,ids:[],idx:new Int32Array(a*l*u).fill(-1),alive:!0,nxt:0,hit:this.hit},m=e/a,g=n/l,v=i/h,U=o/Math.max(1,c),C=this.bs,z=this.c.setRGB(this.col[t*3],this.col[t*3+1],this.col[t*3+2]),A=(k,V,K,ot,Z,lt,it,at,st)=>{let Ct=this.free.pop();y.idx[(k*l+V)*u+K]=Ct,y.ids.push(Ct),C.state[Ct]=0,C.hr[Ct]=at/2,C.set(Ct,ot-this.ax,Z,lt-this.az,0,0,0,it,at,st),this.cmesh.setColorAt(Ct,z.clone().multiplyScalar(.92+Math.random()*.16)),this.cb[Ct]=0,this.cg[Ct]=y,this.cc[Ct*3]=k,this.cc[Ct*3+1]=V,this.cc[Ct*3+2]=K};for(let k=0;k<a;k++)for(let V=0;V<l;V++)for(let K=0;K<h;K++)A(k,V,K,f-e/2+(k+.5)*m,(K+.5)*v,p-n/2+(V+.5)*g,m,v,g);let M=a-1>>1,_=l-1>>1;for(let k=0;k<c;k++)A(M,_,h+k,f,i+(k+.5)*U,p,e*.62,U,n*.62);this.cmesh.instanceMatrix.needsUpdate=!0,this.cmesh.instanceColor.needsUpdate=!0,this.groups.push(y);let L=this.hit,D=this.bs,F=0,q=(k,V)=>{let K=k*3,ot=D.p[K]+this.ax-(L?L.c.x:f),Z=D.p[K+2]+this.az-(L?L.c.z:p),lt=Math.hypot(ot,Z)+.01,it=(L?L.f:30)*V*(.5+Math.random()*.8);this.detach(y,k,ot/lt*it,6+Math.random()*14+it*.25,Z/lt*it,1.2)};for(let k of y.ids){let V=k*3;L&&L.c.distanceTo(this.p.set(D.p[V]+this.ax,D.p[V+1],D.p[V+2]+this.az))<L.R*.55&&(q(k,1),F++)}if(!F)for(let k of y.ids)this.cc[k*3+2]===0&&Math.random()<.6&&(q(k,.25),F++);return!0}detach(t,e,n,i,r,o){if(!this.bs.detach(e,n,i,r,o))return!1;let a=this.cc[e*3],l=this.cc[e*3+1],h=this.cc[e*3+2];for(let[c,u,d]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let f=this.cell(t,a+c,l+u,h+d);f>=0&&this.bs.state[f]===0&&this.pend.push({c:f,t:.12+Math.random()*.2})}return!0}cell(t,e,n,i){return e<0||n<0||i<0||e>=t.nx||n>=t.nz||i>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+i]}live(t,e,n,i){let r=this.cell(t,e,n,i);return r>=0&&this.bs.state[r]===0}supportedBlock(t){let e=this.cg[t],n=this.cc[t*3],i=this.cc[t*3+1],r=this.cc[t*3+2];if(r===0||this.live(e,n,i,r-1))return!0;if(r>=e.nfm)return!1;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.live(e,n+o,i+a,r)&&this.live(e,n+o,i+a,r-1))return!0;return!1}setWin(t){this.mat.emissiveIntensity=t*.55}gen(t,e){let n=Math.floor(t/Gn),i=Math.floor(e/Gn);this.cx=n,this.cz=i;let r=0;this.baseX=n*Gn,this.baseZ=i*Gn,this.mesh.position.set(this.baseX,0,this.baseZ);let o=[[.78,.76,.72],[.62,.66,.72],[.7,.62,.5],[.5,.56,.66],[.82,.8,.76],[.46,.5,.56],[.72,.5,.42]];for(let a=n-Sc;a<=n+Sc;a++)for(let l=i-Sc;l<=i+Sc;l++)for(let h=0;h<4;h++){let c=a*Gn+(h&1)*Ec+Ec/2,u=l*Gn+(h>>1)*Ec+Ec/2;if(Math.abs(c)<bc+40&&Math.abs(u)<bc+40||Math.abs(c)>Xi||Math.abs(u)>Xi||Math.hypot(c-t,u-e)>Lp)continue;let d=((a+4096)*8192+(l+4096))*4+h;if(this.dead.has(d))continue;let f=M1(c,u),p=ti(a,l,h*3+1),y=ti(a,l,h*3+2),m=ti(a,l,h*3+3);if(p<.1-f*.08)continue;if(r>=zn-2)break;let g=40+y*54,v=40+m*54,U=14+Math.pow(ti(a,l,h+40),2)*(30+f*f*520),C=(ti(a,l,h+50)-.5)*10,z=(ti(a,l,h+60)-.5)*10,A=o[ti(a,l,h+70)*o.length|0],M=.85+ti(a,l,h+80)*.3,_=-1,L=r++;this.bx[L]=c+C,this.bz[L]=u+z,this.bw[L]=g,this.bd[L]=v,this.bh[L]=U,this.by[L]=0,this.key[L]=d,this.gone[L]=0,this.top[L]=-1,this.col.set([A[0]*M,A[1]*M,A[2]*M],L*3),U>90&&r<zn-2&&(_=r++,this.bx[_]=c+C,this.bz[_]=u+z,this.bw[_]=g*.62,this.bd[_]=v*.62,this.bh[_]=U*.35,this.by[_]=U,this.key[_]=d,this.gone[_]=0,this.top[_]=-2,this.col.set([A[0]*M*.9,A[1]*M*.9,A[2]*M],_*3),this.top[L]=_)}this.n=r,this.mesh.count=r,this.falling.length=0;for(let a=0;a<r;a++)this.write(a,1,0),this.mesh.setColorAt(a,this.c.setRGB(this.col[a*3],this.col[a*3+1],this.col[a*3+2]));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}write(t,e,n){this.p.set(this.bx[t]-this.baseX,this.by[t]*(this.top[t]===-2,1),this.bz[t]-this.baseZ),this.s.set(this.bw[t],Math.max(.001,this.bh[t]*e),this.bd[t]),this.q.setFromAxisAngle(this.p.set(1,0,0),0),n&&this.q.setFromEuler(new Cn(n*.12,0,n*.08)),this.p.set(this.bx[t]-this.baseX,this.by[t]*e,this.bz[t]-this.baseZ),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(t,this.m)}kill(t){if(this.gone[t])return;this.gone[t]=1,this.dead.add(this.key[t]),this.killed++;let e=this.top[t];e>=0&&!this.gone[e]&&(this.gone[e]=1),this.shatter(t)?(this.write(t,1e-4,0),e>=0&&this.write(e,1e-4,0),this.mesh.instanceMatrix.needsUpdate=!0):(this.falling.push({i:t,t:0}),e>=0&&this.falling.push({i:e,t:0})),this.fxBudget>0&&(this.fxBudget--,this.fx.dust(this.bx[t],Math.min(30,this.bh[t]*.4),this.bz[t],6,14),Math.random()<.3&&this.fx.addFire(new T(this.bx[t],3,this.bz[t]),7))}scan(t,e,n,i){this.fxBudget=40,this.dustBudget=30;let r=0;for(let o=0;o<this.n;o++){if(this.gone[o]||this.top[o]===-2)continue;let a=this.bx[o]-t,l=this.bz[o]-e;a*a+l*l>(n+70)*(n+70)||i(o,a,l)&&(this.kill(o),r++)}return r}blast(t,e){return this.hit={c:t.clone?t.clone():t,R:e,f:45},this.scan(t.x,t.z,e,(n,i,r)=>{let o=Math.max(0,Math.abs(i)-this.bw[n]/2),a=Math.max(0,Math.abs(r)-this.bd[n]/2),l=Math.max(0,t.y-this.bh[n]*1.2);return o*o+a*a+l*l<e*e*1.1})}band(t,e,n,i){return this.hit={c:t,R:0,f:55},this.scan(t.x,t.z,n,(r,o,a)=>{let l=Math.hypot(o,a);return l>=e-20&&l<=n+20&&this.by[r]<i})}disc(t,e,n){return this.hit={c:t,R:0,f:40},this.scan(t.x,t.z,e,(i,r,o)=>Math.hypot(r,o)<e&&Math.random()<n)}update(t,e){let n=Math.floor(t.x/Gn),i=Math.floor(t.z/Gn);this.land.position.set(Math.round(t.x/Gn)*Gn,-.05,Math.round(t.z/Gn)*Gn),(n!==this.cx||i!==this.cz)&&this.gen(t.x,t.z);for(let r=this.pend.length-1;r>=0;r--){let o=this.pend[r];if(o.t-=e,o.t>0)continue;this.pend[r]=this.pend[this.pend.length-1],this.pend.pop();let a=o.c;this.bs.state[a]!==0||!this.cg[a]||!this.cg[a].alive||this.supportedBlock(a)||this.detach(this.cg[a],a,(Math.random()-.5)*6,-1,(Math.random()-.5)*6,.6)}if(this.pend.length>6e3&&(this.pend.length=6e3),this.bs.update(e),this.falling.length){for(let r=this.falling.length-1;r>=0;r--){let o=this.falling[r];o.t+=e;let a=Math.min(1,o.t/.9);this.write(o.i,1-a*a,a),a>=1&&(this.write(o.i,1e-4,0),this.falling.splice(r,1))}this.mesh.instanceMatrix.needsUpdate=!0}}};function Dp(s){let{fx:t,city:e,sfx:n,P:i,look:r,scene:o,explode:a,later:l,vol:h,gaim:c,gboss:u,aimBoss:d,bossPoint:f,groundPoint:p,hand:y,setInv:m,ups:g,setSlow:v,heal:U,getHero:C,setDist:z,held:A}=s,M=(x,P)=>x>=P&&(!A()||x>=P*3),_=(x,P,R)=>new T(x,P,R),L=x=>g.push(x),D=()=>Math.random()*6.283,F=(x,P,R)=>{let w=u();w&&w.alive&&w.contains(x,P)&&w.damage(R,x)},q=()=>{let x=_(r.x,0,r.z);return x.lengthSq()<1e-4&&x.set(0,0,-1),x.normalize()},k=(x,P=1)=>new ft(x[0]*P,x[1]*P,x[2]*P),V=(x,P=1,R=!0)=>new Ot({color:k(x),transparent:P<1||R,opacity:P,blending:R?ae:wi,depthWrite:!1,side:oe}),K=(x,P,R=.5)=>new $t({color:x,metalness:.7,roughness:.35,emissive:P,emissiveIntensity:R}),ot=(x,P=.9)=>new J(new re(1,1,1,24,1,!0),V(x,P)),Z=(...x)=>x.forEach(P=>o.remove(P)),lt=(x,P,R,w=.04,E=[1,1,1])=>{for(let S=0;S<P;S++)t.smoke.emit(x.x+(Math.random()-.5)*8,x.y+(Math.random()-.5)*8,x.z+(Math.random()-.5)*8,(Math.random()-.5)*12,3+Math.random()*8,(Math.random()-.5)*12,2,R*.4,R,[w*E[0],w*E[1],w*E[2]],[0,0,0],.8,.5,0)},it=(x,P,R,w=20,E=.5,S=3)=>{for(let b=0;b<P;b++)t.add.emit(x.x,x.y,x.z,(Math.random()-.5)*w,(Math.random()-.5)*w,(Math.random()-.5)*w,E,S,.2,R,[R[0]*.2,R[1]*.2,R[2]*.2],.9,1,0)},at=(x,P)=>{for(let R in P)R==="position"?x.position.copy(P[R]):x[R]=P[R];return x},st={};st.legion=()=>{let x=q(),P=[],R=K(3817290,4259728,.4);for(let E=0;E<5;E++){let S=new se,b=new J(new Bt(2.2,3,1.4),R),B=new J(new Bt(1.4,1.4,1.4),R),X=new J(new Bt(1,.2,.2),V([1.2,3.4,1.8]));B.position.y=2.4,X.position.set(0,2.5,.75),S.add(b,B,X),S.scale.setScalar(3.2);let tt=_(-x.z,0,x.x),yt=i.pos.clone().addScaledVector(x,25).addScaledVector(tt,(E-2)*15);yt.y=6,S.position.copy(yt),o.add(S),P.push({g:S,tick:Math.random()*.4})}let w=0;n.charge(.8,.9),L(E=>{w+=E;for(let S of P)if(S.g.position.addScaledVector(x,40*E),S.g.position.y=6+Math.abs(Math.sin(w*7))*1.2,S.g.rotation.y=Math.atan2(x.x,x.z),S.tick-=E,S.tick<=0){S.tick=.4;let b=e.randomTarget(S.g.position,150)||p(S.g.position.x+x.x*90+(Math.random()-.5)*90,S.g.position.z+x.z*90+(Math.random()-.5)*90);t.addBolt(S.g.position.clone().add(_(0,8,0)),b,[1.2,3.4,1.8],.12,0,.04,1.6),a(b.clone(),12,48,"cyan",!1),F(b,12,120)}if(w>=6.5){for(let S of P)a(S.g.position.clone(),24,85,"fire",!1),Z(S.g);return!0}})},st.gauntlet=()=>{let x=c().clone(),P=new se,R=K(2764088,8405247,.6),w=new J(new Bt(22,9,24),R);P.add(w);for(let tt=0;tt<4;tt++){let yt=new J(new Bt(4.6,5,17),R);yt.position.set(-8.4+tt*5.6,0,20),P.add(yt)}let E=new J(new Bt(5,5,14),R);E.position.set(14,0,4),E.rotation.y=.7,P.add(E);let S=new J(new _e(13,.8,8,24),V([2.6,.8,3.6]));S.rotation.x=Math.PI/2,S.position.y=-5,P.add(S),P.scale.setScalar(1.8),P.position.set(x.x,Math.max(x.y,0)+420,x.z),o.add(P);let b=60,B=0,X=!1;n.rumble(2,.9),n.whoosh(1),L(tt=>{if(!X)b+=700*tt,P.position.y-=b*tt,lt(P.position,2,18,.03),P.position.y<=x.y+8&&(X=!0,P.position.y=x.y+8,a(x.clone(),55,135,"violet",!0),t.addRing(_(x.x,2,x.z),11559167,220,1.1),t.addRing(_(x.x,2,x.z),16777215,120,.7),e.shockBand(x,0,130,60,75),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),F(x,70,3500));else if(B+=tt,P.position.y+=tt*4,B>1.2)return Z(P),!0})},st.timeplat=()=>{let x=new J(new qe(1,48).rotateX(-Math.PI/2),V([.6,.3,1.4],.55));x.position.set(i.pos.x,1,i.pos.z),o.add(x);let P=0;v(!0),n.charge(.7,1),t.flash(.4,"#c8a0ff"),t.addRing(i.pos.clone(),11559167,180,1.2),L(R=>{if(P+=R/Math.max(.2,s.timeScale()),x.scale.setScalar(Math.min(150,P*400)),x.material.opacity=.55*Math.max(0,1-P/5)+.05,x.rotation.y+=R,P>5)return v(!1),Z(x),!0})},st.prison=()=>{let x=c().clone(),P=[];for(let w=0;w<8;w++){let E=w/8*6.283,S=ot([2.4,.8,3.6],.8);S.scale.set(4,1,4),S.userData.a=E,o.add(S),P.push(S)}let R=0;n.charge(1.4,1),L(w=>{R+=w;let E=Math.min(1,R/.8),S=R<1.4?0:Math.min(1,(R-1.4)/.5),b=90*(1-S*.95);for(let B of P)B.scale.y=260*E,B.position.set(x.x+Math.cos(B.userData.a)*b,x.y+130*E,x.z+Math.sin(B.userData.a)*b);if(R<.9)for(let B of P)e.blast(_(B.position.x,5,B.position.z),14,40);if(t.doShake(.3+S),R>=1.9)return a(x.clone(),72,135,"violet",!0),t.addRing(_(x.x,2,x.z),11559167,200,1),t.flash(.8,"#e0c8ff"),t.doShake(3.5),n.boom(5,1),F(x,80,3800),Z(...P),!0})},st.mines=()=>{let x=c().clone(),P=[];for(let w=0;w<8;w++){let E=D(),S=22+Math.random()*75,b=p(x.x+Math.cos(E)*S,x.z+Math.sin(E)*S),B=new J(new Nn(2.6,0),V([3.6,.6,.4],1,!1));B.position.set(b.x,b.y+2.6,b.z),o.add(B),P.push({m:B,pt:b,at:1.3+w*.22})}let R=0;n.small(.6),L(w=>{R+=w;let E=0;for(let S of P)S.done||(E++,S.m.scale.setScalar(1+Math.sin(R*22)*.2),R>=S.at&&(S.done=!0,Z(S.m),a(S.pt.clone(),30,92,"fire",!1),t.addRing(_(S.pt.x,S.pt.y+2,S.pt.z),16736320,70,.6),F(S.pt,30,700)));return E===0})},st.cannon=()=>{let x=y(2),P=c().clone(),R=P.clone().sub(x).normalize(),w=new J(new Yt(1,20,14),V([2.6,.8,3.6],.9));w.position.copy(x),o.add(w);let E=0;n.charge(.8,1),L(S=>{E+=S,w.position.addScaledVector(R,210*S),w.scale.setScalar(5+E*9);let b=w.position;for(let X=0;X<6;X++)t.add.emit(b.x+(Math.random()-.5)*w.scale.x,b.y+(Math.random()-.5)*w.scale.x,b.z+(Math.random()-.5)*w.scale.x,0,0,0,.4,6,.5,[2.6,.8,3.6],[.3,.1,.5],.8,.5,0);t.flashLight(b,11559167,350,.1),t.doShake(.3);let B=u();if(b.y<=4||e.solidAt(b.x,b.y,b.z)!==null||B&&B.alive&&B.contains(b,4)||E>6){let X=b.clone();return Z(w),a(X,100,150,"violet",!0),t.addRing(_(X.x,2,X.z),11559167,300,1.4),t.addRing(_(X.x,2,X.z),16777215,170,1),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),e.shockBand(X,0,180,120,80),!0}})},st.hellfire=()=>{let x=c().clone();n.rumble(2,1),[[40,12,0],[90,20,.45],[150,28,.9]].forEach(([P,R,w])=>{for(let E=0;E<R;E++){let S=E/R*6.283+P,b=p(x.x+Math.cos(S)*P,x.z+Math.sin(S)*P);l(w+E*.01,()=>{let B=ot([4,1.4,.3],.85);B.scale.set(6,1,6),B.position.set(b.x,b.y,b.z),o.add(B),a(b.clone(),15,58,"fire",!1),t.addFire(_(b.x,b.y,b.z),12),F(b,15,250);let X=0;L(tt=>{if(X+=tt,B.scale.y=110*Math.min(1,X*5),B.position.y=b.y+B.scale.y/2,B.material.opacity=.85*Math.max(0,1-X/.9),X>.9)return Z(B),!0})})}t.addRing(_(x.x,2,x.z),16736288,P,.5)})},st.bands=()=>{let x=c().clone(),P=[];for(let w=0;w<5;w++){let E=new J(new _e(1,.03,8,64),V([3.4,1.8,.4]));E.rotation.x=Math.PI/2,o.add(E),P.push(E)}let R=0;n.charge(1.5,1),L(w=>{R+=w;let E=Math.min(1,R/1.7),S=70*(1-E*.92);if(P.forEach((b,B)=>{b.scale.set(S,S,S*.04+.1),b.scale.set(S,S,1),b.position.set(x.x,x.y+8+B*16+Math.sin(R*4+B)*3,x.z),b.rotation.z+=w*(B%2?4:-4),b.geometry.dispose}),R<1.7&&Math.random()<.4&&e.blast(_(x.x,x.y+20,x.z),S*.9,40),t.doShake(.3+E),R>=1.9)return a(x.clone(),48,115,"gold",!0),t.addRing(_(x.x,2,x.z),16762960,160,.9),t.flash(.6,"#ffe0a0"),t.doShake(3),n.boom(4,1),F(x,60,3e3),Z(...P),!0})},st.astral=()=>{let x=i.pos.clone().add(_(0,3,0)),P=c().clone().add(_(0,8,0)),R=P.clone().sub(x),w=R.length();R.normalize();let E=new se;E.add(new J(new fr(1.1,3,4,10),V([2.4,2,.8],.5)),at(new J(new Yt(1,12,10),V([3,2.6,1.2],.55)),{position:_(0,3.2,0)})),E.scale.setScalar(2.4),E.position.copy(x),o.add(E);let S=0;n.whoosh(1),n.charge(.6,.8),L(b=>{S+=330*b,E.position.copy(x).addScaledVector(R,S),E.rotation.y=Math.atan2(R.x,R.z);for(let B=0;B<6;B++)t.add.emit(E.position.x+(Math.random()-.5)*4,E.position.y+Math.random()*6,E.position.z+(Math.random()-.5)*4,0,6,0,.7,4,.3,[3,2.2,.8],[.4,.2,.1],.7,.5,0);if(S>=w){Z(E);for(let B=0;B<3;B++)l(B*.18,()=>{a(P.clone(),26+B*14,90+B*15,"gold",B===2),t.addRing(_(P.x,P.y,P.z),16765040,100+B*40,.6)});return F(P,40,2200),!0}})},st.cloak=()=>{let x=[];for(let R=0;R<6;R++){let w=new J(new _e(4,.6,6,14,2.4),V([3.4,2.2,.6]));o.add(w),x.push({m:w,a:R/6*6.283})}let P=0;n.whoosh(1),L(R=>{P+=R;for(let w of x)w.a+=R*6,w.m.position.set(i.pos.x+Math.cos(w.a)*22,i.pos.y+Math.sin(P*3+w.a)*5,i.pos.z+Math.sin(w.a)*22),w.m.rotation.set(Math.PI/2,w.a,P*8),Math.random()<.5&&e.blast(w.m.position,9,55),Math.random()<.2&&t.explosion(w.m.position.clone(),4,"gold",{noRing:!0}),Math.random()<.2&&F(w.m.position,6,80);if(M(P,7))return Z(...x.map(w=>w.m)),!0})},st.gale=()=>{let x=q(),P=0,R=0;n.whoosh(1),n.rumble(2.6,.7),L(w=>{P+=w,R-=w;let E=i.pos;for(let S=0;S<40;S++){let b=20+Math.random()*200,B=(Math.random()-.5)*b*.9,X=_(-x.z,0,x.x);t.add.emit(E.x+x.x*b+X.x*B,E.y+(Math.random()-.3)*30,E.z+x.z*b+X.z*B,x.x*220,10,x.z*220,.5,1.8,.2,[2.6,2.8,3],[.6,.7,.8],.6,.3,0)}if(R<=0){R=.07;let S=40+Math.random()*230,b=(Math.random()-.5)*S*.8,B=_(-x.z,0,x.x),X=_(E.x+x.x*S+B.x*b,12,E.z+x.z*S+B.z*b);e.blast(X,24,48),F(X,20,60)}if(t.doShake(.5),M(P,2.6))return!0})},st.bifrost=()=>{let x=c().clone(),P=[[3,.4,.4],[3,2,.3],[.4,3,.4],[.4,1.6,3],[2,.5,3]].map((E,S)=>{let b=ot(E,.8);return b.scale.set(8-S*1.4,1,8-S*1.4),b.position.set(x.x,x.y+350,x.z),b.visible=!0,o.add(b),b}),R=0,w=!1;n.charge(1,1),n.zap(1),L(E=>{R+=E;let S=Math.min(1,R/.5);if(P.forEach(b=>{b.scale.y=700*S,b.position.y=x.y+350*S,b.rotation.y+=E*3}),!w&&R>.95){w=!0,i.pos.set(x.x,x.y+12,x.z),i.vel.set(0,0,0),a(x.clone(),42,105,"bolt",!0);for(let b=0;b<5;b++)t.addRing(_(x.x,2+b*6,x.z),[16732240,16760896,6356832,6332671,11559167][b],90+b*18,.8);t.flash(.8,"#fff"),t.doShake(3),n.boom(4,1),F(x,50,2500)}if(R>1.8&&P.forEach(b=>b.material.opacity=Math.max(0,.8-(R-1.8)*2)),R>2.4)return Z(...P),!0})},st.web=()=>{let x=c().clone();n.zap(1);let P=[{p:x,d:0}];for(let R=0;R<4;R++){let w=[];for(let E of P)for(let S=0;S<(R===0?3:2);S++){let b=e.randomTarget(E.p,110)||p(E.p.x+(Math.random()-.5)*150,E.p.z+(Math.random()-.5)*150),B=E.p.clone(),X=b.clone();l(R*.2+S*.03,()=>{t.addBolt(B,X,[1.6,2.6,4.4],.4,0,.18,1.4),a(X.clone(),12,50,"bolt",!1),F(X,12,160),n.zap(.3*h(X))}),w.push({p:b,d:R+1})}P=w}},st.twister=()=>{let x=q(),P=i.pos.clone().addScaledVector(x,40),R=[];for(let S=0;S<7;S++){let b=new J(new re(6+S*3,4+S*2.6,16,14,1,!0),V([1.4,1.6,1.9],.35));o.add(b),R.push(b)}let w=0,E=0;n.rumble(6,1),L(S=>{w+=S,P.addScaledVector(x,55*S);let b=p(P.x,P.z);R.forEach((B,X)=>{B.position.set(P.x+Math.sin(w*3+X*.7)*4,b.y+8+X*15,P.z+Math.cos(w*3+X*.7)*4),B.rotation.y+=S*(8-X)});for(let B=0;B<12;B++){let X=D(),tt=Math.random()*100;t.add.emit(P.x+Math.cos(X)*(8+tt*.35),b.y+tt,P.z+Math.sin(X)*(8+tt*.35),-Math.sin(X)*70,18,Math.cos(X)*70,.6,3,.3,[1.8,2,2.3],[.5,.5,.6],.6,.3,0)}if(E-=S,E<=0&&(E=.1,e.pull(_(P.x,b.y+10,P.z),80,.1,1.6,8),e.blast(_(P.x,b.y+14,P.z),28,62),F(P,30,160)),t.doShake(.4),M(w,6.5))return Z(...R),!0})},st.flight=()=>{let x=0,P=0;m(6.2),n.zap(1),n.whoosh(1),L(R=>{x+=R,P-=R;let w=r.clone().normalize(),E=i.pos.clone();if(i.pos.addScaledVector(w,290*R),i.pos.y=Math.max(4,i.pos.y),i.vel.copy(w).multiplyScalar(90),t.addBolt(E,i.pos.clone().addScaledVector(w,-30),[1.6,2.6,4.4],.25,0,.3,1.2),it(i.pos,4,[1.6,2.6,4.4],40,.4,3),P<=0){P=.06;let S=i.pos.clone().add(_(0,-8,0));e.blast(S,22,62),t.explosion(S,6,"bolt",{noRing:!0}),F(i.pos,20,140)}if(t.doShake(.5),M(x,6))return!0})},st.field=()=>{let x=i.pos.clone(),P=85,R=new J(new dn(P-2,P,64).rotateX(-Math.PI/2),V([1.6,2.6,4.4],.8)),w=new J(new qe(P,48).rotateX(-Math.PI/2),V([.3,.6,1.2],.25));R.position.set(x.x,1.2,x.z),w.position.set(x.x,1,x.z),o.add(R,w);let E=0,S=0;n.rumble(8,.6),L(b=>{if(E+=b,S-=b,w.material.opacity=.2+Math.sin(E*20)*.08,S<=0){S=.07;for(let B=0;B<2;B++){let X=D(),tt=Math.random()*P,yt=D(),zt=Math.random()*P,Lt=_(x.x+Math.cos(X)*tt,2,x.z+Math.sin(X)*tt),qt=_(x.x+Math.cos(yt)*zt,22+Math.random()*20,x.z+Math.sin(yt)*zt);t.addBolt(Lt,qt,[1.6,2.6,4.4],.14,0,.2,1.1),e.blast(Lt,11,44),a(Lt.clone(),5,20,"bolt",!1)}F(x,P,90)}if(M(E,8))return Z(R,w),!0})},st.curtain=()=>{let x=q(),P=_(-x.z,0,x.x),R=i.pos.clone().addScaledVector(x,30),w=new J(new Ce(520,240),V([.8,1.6,3.4],.4));w.rotation.y=Math.atan2(x.x,x.z),o.add(w);let E=0,S=0,b=!1;n.rumble(4,1),n.zap(1),L(B=>{E+=B,R.addScaledVector(x,115*B),w.position.set(R.x,120+Math.max(0,i.pos.y-100)*0,R.z),w.material.opacity=.35+Math.sin(E*40)*.08,S-=B;for(let X=0;X<4;X++){let tt=(Math.random()-.5)*500,yt=_(R.x+P.x*tt,0,R.z+P.z*tt);t.addBolt(_(yt.x,220,yt.z),_(yt.x,2,yt.z),[1.8,3,4.6],.1,0,.12,1)}if(S<=0){S=.06;for(let tt=-5;tt<=5;tt++){let yt=_(R.x+P.x*tt*46,14,R.z+P.z*tt*46);e.blast(yt,30,75),Math.random()<.15&&t.explosion(_(yt.x,8,yt.z),8,"bolt",{noRing:!0})}let X=u();X&&X.alive&&!b&&Math.abs((X.pos.x-R.x)*x.x+(X.pos.z-R.z)*x.z)<X.R&&(b=!0,X.damage(3200,X.pos))}if(t.doShake(.6),M(E,4))return Z(w),!0})};let Ct=()=>e.chunks;st.flip=()=>{let x=c().clone();e.fold(x,150),t.addRing(_(x.x,2,x.z),16724064,150,1),n.charge(1,1);let P=0;L(R=>{P+=R;let w=Ct();for(let E of w.active){if(w.state[E]!==1)continue;let S=E*3;Math.hypot(w.p[S]-x.x,w.p[S+2]-x.z)>170||P>.4&&(w.v[S+1]=Math.min(w.v[S+1]+260*R,120),w.p[S+1]>420&&w.kill(E))}for(let E=0;E<8;E++){let S=D(),b=Math.random()*150;t.add.emit(x.x+Math.cos(S)*b,5,x.z+Math.sin(S)*b,0,110,0,1.2,3,.3,[3.6,.5,1.1],[.4,0,.1],.8,.2,0)}if(t.doShake(.5),P>3.2)return!0})},st.roulette=()=>{let x=c().clone(),P=0,R=0;n.charge(.6,.8),L(w=>{if(P+=w,R-=w,R<=0){R=.2;let E=D(),S=Math.random()*140,b=p(x.x+Math.cos(E)*S,x.z+Math.sin(E)*S),B=Math.random()*6|0;if(B===0)a(b.clone(),22,80,"crimson",!1);else if(B===1)t.addBolt(_(b.x,260,b.z),b,[3.6,.5,1.1],.3,0,.1,2),a(b.clone(),16,70,"bolt",!1);else if(B===2)t.addRing(_(b.x,3,b.z),16724064,90,.6),e.shockBand(b,0,60,90,50);else if(B===3)t.addFire(_(b.x,b.y,b.z),12),e.blast(b,24,60);else if(B===4)e.fold(b,50),t.burst(_(b.x,b.y+4,b.z),18,60,"violet",1.5);else for(let X=0;X<5;X++)l(X*.05,()=>a(_(b.x+(Math.random()-.5)*50,b.y,b.z+(Math.random()-.5)*50),9,50,"gold",!1));F(b,20,180),n.zap(.25)}if(t.flashLight(x.clone().setY(40),16724064,150,.1),P>6)return!0})},st.hurl=()=>{let x=c().clone(),P=q();e.fold(x,115);for(let R=0;R<8;R++)t.addBolt(y(R%2),_(x.x+(Math.random()-.5)*90,x.y+30+Math.random()*40,x.z+(Math.random()-.5)*90),[3.6,.5,1.1],.8,R*.05,.2,1.2);n.charge(1,1),l(1,()=>{let R=Ct(),w=0,E=d()&&u()&&u().alive?u().pos.clone():x.clone().addScaledVector(P,220);for(let S of R.active){if(R.state[S]!==1)continue;let b=S*3;if(Math.hypot(R.p[b]-x.x,R.p[b+2]-x.z)>190)continue;let B=E.clone().sub(_(R.p[b],R.p[b+1],R.p[b+2])).normalize();R.v[b]=B.x*300+(Math.random()-.5)*30,R.v[b+1]=B.y*200+30,R.v[b+2]=B.z*300+(Math.random()-.5)*30,w++}t.flash(.4,"#ffb0c0"),t.doShake(2),n.boom(3,1),t.addRing(_(x.x,x.y+20,x.z),16724064,120,.6),F(E,120,1500)})},st.mist=()=>{let x=q(),P=c().clone(),R=0,w=0;n.rumble(7,.6),L(E=>{R+=E,w-=E,P.addScaledVector(x,34*E);let S=50+R*5;for(let b=0;b<16;b++){let B=D(),X=Math.sqrt(Math.random())*S;t.smoke.emit(P.x+Math.cos(B)*X,P.y+6+Math.random()*40,P.z+Math.sin(B)*X,x.x*10,5,x.z*10,2.4,22,48,[.45,.04,.1],[.1,0,.03],.55,.3,0)}if(w<=0){w=.1;let b=D(),B=Math.sqrt(Math.random())*S,X=p(P.x+Math.cos(b)*B,P.z+Math.sin(b)*B);e.blast(_(X.x,X.y+8,X.z),13,42),Math.random()<.3&&t.explosion(X,5,"crimson",{noRing:!0}),F(P,S,90)}if(M(R,7))return!0})},st.shatter=()=>{let x=c().clone().add(_(0,55,0)),P=[],R=new $t({color:16765144,metalness:1,roughness:.05,emissive:16719952,emissiveIntensity:.5,side:oe});for(let E=0;E<26;E++){let S=new J(new Ce(7,11),R);S.position.copy(x).add(_((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)),S.rotation.set(D(),D(),D()),o.add(S),P.push({m:S,v:S.position.clone().sub(x).normalize().multiplyScalar(240),alive:!0})}let w=0;n.charge(.8,.9),t.flashLight(x,16724064,500,.7),L(E=>{w+=E;let S=0;for(let b of P){if(!b.alive)continue;if(S++,w<.8){b.m.rotation.x+=E*5,b.m.rotation.y+=E*4;continue}b.v.y-=120*E,b.m.position.addScaledVector(b.v,E),b.m.rotation.x+=E*9;let B=b.m.position;t.add.emit(B.x,B.y,B.z,0,0,0,.2,2,.2,[3.6,.6,1.2],[.4,0,.1],.9,0,0),(B.y<2||e.solidAt(B.x,B.y,B.z)!==null)&&(b.alive=!1,Z(b.m),a(B.clone(),11,55,"crimson",!1),F(B,10,160))}return S===0||w>5})},st.phoenix=()=>{let x=i.pos.clone().add(_(0,6,0)),P=c().clone(),R=P.clone().sub(x),w=R.length();R.normalize();let E=new se,S=new Ce(14,6),b=V([4,1.4,.3],.8),B=new J(S,b),X=new J(S,b);B.position.x=-8,X.position.x=8,E.add(B,X,new J(new be(2,9,8).rotateX(Math.PI/2),V([4,2,.5])),at(new J(new be(1.5,12,6).rotateX(-Math.PI/2),V([3,.5,.2],.7)),{position:_(0,0,-9)})),E.scale.setScalar(1.8),o.add(E);let tt=0,yt=0;n.whoosh(1),L(zt=>{yt+=zt,tt+=300*zt;let Lt=x.clone().addScaledVector(R,tt);Lt.y+=Math.sin(tt*.03)*14,E.position.copy(Lt),E.rotation.y=Math.atan2(R.x,R.z),B.rotation.z=Math.sin(yt*18)*.7,X.rotation.z=-Math.sin(yt*18)*.7;for(let qt=0;qt<8;qt++)t.add.emit(Lt.x+(Math.random()-.5)*10,Lt.y+(Math.random()-.5)*6,Lt.z+(Math.random()-.5)*10,0,-6,0,.8,4,.3,[4,1.5,.3],[.5,.1,0],.8,.3,0);if(tt>=w){Z(E),a(P.clone(),80,140,"crimson",!0),t.addRing(_(P.x,2,P.z),16736304,220,1.1);for(let qt=0;qt<8;qt++){let De=qt/8*6.283;l(.1+qt*.04,()=>{let xe=p(P.x+Math.cos(De)*60,P.z+Math.sin(De)*60);a(xe,14,60,"fire",!1),t.addFire(_(xe.x,xe.y,xe.z),10)})}return t.flash(.8,"#ffd0a0"),t.doShake(3),n.boom(5,1),F(P,80,3400),!0}})},st.spiral=()=>{let x=c().clone();n.rumble(2,.8);for(let P=0;P<3;P++)for(let R=0;R<16;R++){let w=P*2.094+R*.42,E=10+R*11,S=p(x.x+Math.cos(w)*E,x.z+Math.sin(w)*E);l(R*.07,()=>{a(S.clone(),14,60,"crimson",!1),t.addBolt(x.clone().setY(x.y+40),_(S.x,S.y+20,S.z),[3.6,.5,1.1],.2,0,.1,1),F(S,14,140)})}l(1.2,()=>{a(x.clone(),40,100,"crimson",!0),t.addRing(_(x.x,2,x.z),16724064,200,.9),t.doShake(2)})},st.sentinels=()=>{let x=c().clone(),P=[];for(let w=0;w<4;w++){let E=new se,S=w/4*6.283;E.add(new J(new Yt(3.2,14,12),V([3.4,.4,.9],.9,!1)),at(new J(new Yt(1.5,10,8),V([.1,0,.05],1,!1)),{position:_(0,0,2.6)}),at(new J(new _e(5,.3,6,24),V([3.6,.8,1.2])),{})),E.position.set(x.x+Math.cos(S)*60,x.y+38,x.z+Math.sin(S)*60),o.add(E),P.push({g:E,tick:w*.12}),t.burst(E.position,14,50,"crimson",1.5)}let R=0;n.charge(.8,1),L(w=>{R+=w;for(let E of P)if(E.g.position.y+=Math.sin(R*3)*.05,E.g.children[2].rotation.x+=w*2,E.tick-=w,E.tick<=0&&R<8){E.tick=.45;let S=d()&&u()&&u().alive?f():p(x.x+(Math.random()-.5)*150,x.z+(Math.random()-.5)*150);t.addBolt(E.g.position.clone(),S,[3.6,.5,1.1],.18,0,.08,2),a(S.clone(),14,56,"crimson",!1),F(S,12,180)}if(R>=8.4){for(let E of P)Z(E.g),a(E.g.position.clone(),20,70,"crimson",!1);return!0}})},st.scatter=()=>{let x=i.pos.clone();t.flash(.8,"#ff2050"),n.charge(1.2,1),n.rumble(3,1),t.addRing(_(x.x,2,x.z),16724064,340,1.2),l(1,()=>{let P=e.snap(x,340,.55);for(let[R,w]of P){let E=w*3;R.v[E]=(Math.random()-.5)*220,R.v[E+1]=Math.random()*160+20,R.v[E+2]=(Math.random()-.5)*220}t.flash(1,"#ff6080"),t.doShake(3.5),n.boom(6,1),t.explosion(x.clone().setY(x.y+5),30,"crimson"),F(x,340,4500)})},st.fissure=()=>{let x=q(),P=_(i.pos.x,0,i.pos.z).addScaledVector(x,25),R=430,w=new J(new Bt(7,.6,1),V([.05,.02,.06],1,!1)),E=new J(new Bt(3,.7,1),V([3.4,1.2,.4],.9));o.add(w,E);let S=0;n.rumble(2.5,1),n.boom(3,1),L(b=>{S+=b;let B=R*Math.min(1,S/.9);for(let tt of[w,E])tt.scale.z=B,tt.position.copy(P).addScaledVector(x,B/2).setY(1.2),tt.rotation.y=Math.atan2(x.x,x.z);let X=P.clone().addScaledVector(x,B);if(e.blast(_(X.x,6,X.z),30,75),t.explosion(_(X.x,3,X.z),8,"violet",{noRing:!0}),t.doShake(.8),F(X,25,220),S>3&&(w.material.opacity=Math.max(0,1-(S-3)),S>4))return Z(w,E),!0})},st.harvest=()=>{let x=[];for(let R=0;R<36;R++){let w=e.randomTarget(i.pos,190)||p(i.pos.x+(Math.random()-.5)*280,i.pos.z+(Math.random()-.5)*280);l(R*.05,()=>{e.blast(w,12,46),x.push({p:w.clone().setY(w.y+4),t:0,a:D()}),n.zap(.2*h(w))})}n.charge(2.2,.9),t.flash(.2,"#d8a8ff");let P=0;L(R=>{P+=R;for(let w=x.length-1;w>=0;w--){let E=x[w];E.t+=R;let S=i.pos.clone().add(_(0,5,0)).sub(E.p),b=S.length();S.normalize();let B=_(-S.z,0,S.x).multiplyScalar(Math.sin(E.t*6+E.a)*30);E.p.addScaledVector(S,(120+E.t*160)*R).addScaledVector(B,R);for(let X=0;X<3;X++)t.add.emit(E.p.x,E.p.y,E.p.z,0,0,0,.5,2.6,.2,[3.2,1.2,3.6],[.5,.2,.6],.9,0,0);b<6&&(U(8),t.burst(i.pos,3,20,"violet",.8),x.splice(w,1))}return P>2.5&&x.length===0||P>6})},st.swarm=()=>{let x=c().clone(),P=q(),R=[];n.whoosh(1);for(let E=0;E<34;E++)l(E*.05,()=>{let S=new se;S.add(new J(new Bt(2.6,.9,5),K(2443858,4251856,.8)),at(new J(new Bt(5.4,.3,1.6),K(1716792,4251856,.6)),{position:_(0,0,1)})),S.scale.setScalar(1.7),S.position.copy(i.pos).add(_((Math.random()-.5)*20,4+Math.random()*14,(Math.random()-.5)*20)),o.add(S),R.push({g:S,tgt:p(x.x+(Math.random()-.5)*190,x.z+(Math.random()-.5)*190),v:P.clone().multiplyScalar(90).add(_(0,40,0)),t:0})});let w=0;L(E=>{w+=E;for(let S=R.length-1;S>=0;S--){let b=R[S];b.t+=E;let B=b.tgt.clone().add(_(0,6,0)).sub(b.g.position).normalize().multiplyScalar(250);b.v.lerp(B,Math.min(1,E*1.6)),b.g.position.addScaledVector(b.v,E),b.g.lookAt(b.g.position.clone().add(b.v)),t.add.emit(b.g.position.x,b.g.position.y,b.g.position.z,0,0,0,.3,2.4,.3,[1,3.2,3],[.1,.4,.4],.9,0,0),(b.g.position.distanceTo(b.tgt)<10||b.t>5)&&(a(b.tgt.clone(),13,58,"cyan",!1),F(b.tgt,12,150),Z(b.g),R.splice(S,1))}return w>1.8&&R.length===0})},st.gems=()=>{let x=c().clone(),P=[[3.6,.4,.4],[3.6,3,.4],[.4,3.4,.5],[.5,1.6,3.8],[3.6,1.6,.3],[2.6,.6,3.6]],R=P.map((E,S)=>{let b=new J(new Yt(2.4,12,10),V(E,1,!1)),B=S/6*6.283;return b.userData={a:B,col:E},o.add(b),b}),w=0;n.charge(1.6,1),L(E=>{w+=E;let S=Math.min(1,w/2.2);if(R.forEach(b=>{let B=b.userData.a+S*3.2,X=95*Math.sin(S*Math.PI)+4,tt=20+S*40;b.position.set(x.x+Math.cos(B)*X,x.y+tt,x.z+Math.sin(B)*X),t.add.emit(b.position.x,b.position.y,b.position.z,0,0,0,.6,4,.3,b.userData.col,[.2,.1,.3],.9,0,0),Math.random()<.2&&t.addBolt(b.position.clone(),x.clone().setY(x.y+30),b.userData.col,.1,0,.1,1)}),S>=1)return Z(...R),a(x.clone(),64,128,"gold",!0),P.forEach((b,B)=>t.addRing(_(x.x,2+B*3,x.z),new ft(Math.min(1,b[0]/3.6),Math.min(1,b[1]/3.6),Math.min(1,b[2]/3.6)).getHex(),90+B*25,.8)),t.flash(.9,"#fff"),t.doShake(3.5),n.boom(5,1),F(x,70,3600),!0})},st.spears=()=>{let x=c().clone(),P=[];for(let R=0;R<6;R++){let w=R/6*6.283,E=25+Math.random()*55,S=p(x.x+Math.cos(w)*E,x.z+Math.sin(w)*E),b=new se;b.add(new J(new re(.5,.5,26,8),K(3811930,10502399,.6)),at(new J(new be(1.6,7,8),K(13214266,16760896,.8)),{position:_(0,-16,0)})),b.rotation.z=.35,b.position.set(S.x+90,S.y+400,S.z),o.add(b),P.push({g:b,pt:S,st:0,landed:!1,t:0,n:R})}n.whoosh(1),L(R=>{let w=0;for(let E of P){if(E.dead){w++;continue}E.t+=R,E.landed?(E.g.children[1].material.emissiveIntensity=.8+Math.sin(E.t*20)*.6,E.t>1.2+E.n*.15&&(E.dead=!0,Z(E.g),a(E.pt.clone(),32,98,"violet",!1),t.addRing(_(E.pt.x,E.pt.y+2,E.pt.z),12607743,80,.6),F(E.pt,30,800))):(E.g.position.y-=520*R,E.g.position.x-=120*R,E.g.position.y<=E.pt.y+10&&(E.landed=!0,E.g.position.set(E.pt.x,E.pt.y+10,E.pt.z),t.dust(E.pt.x,E.pt.y+3,E.pt.z,6,14),t.doShake(.6),E.t=0))}return w===P.length})},st.lava=()=>{let x=c().clone(),P=90,R=new J(new qe(P,48).rotateX(-Math.PI/2),V([3,.7,.1],.75));R.position.set(x.x,Math.max(x.y,0)+.8,x.z),o.add(R),e.blast(x,P,55),t.addRing(_(x.x,2,x.z),16736288,P+20,.8),n.rumble(8,1);let w=0,E=0;L(S=>{if(w+=S,E-=S,R.material.opacity=.55+Math.sin(w*5)*.2,lt(_(x.x+(Math.random()-.5)*P,8,x.z+(Math.random()-.5)*P),2,24,.05,[1,.8,.7]),E<=0){E=.22;let b=D(),B=Math.sqrt(Math.random())*P,X=p(x.x+Math.cos(b)*B,x.z+Math.sin(b)*B);a(X.clone(),13,58,"fire",!1),t.addFire(_(X.x,X.y,X.z),10),t.add.emit(X.x,X.y,X.z,0,90,0,1,5,.5,[4,1.4,.3],[.5,.1,0],.9,.2,-60),F(x,P,120)}if(M(w,8))return Z(R),!0})},st.stasis=()=>{let x=i.pos.clone(),P=0;n.charge(1,1),t.addRing(_(x.x,2,x.z),4259712,400,1.2),t.flash(.4,"#b0ffd0"),L(R=>{P+=R;let w=Ct();if(P<3.6){for(let E of w.active){if(w.state[E]!==1)continue;let S=E*3;Math.hypot(w.p[S]-x.x,w.p[S+2]-x.z)>420||(w.v[S]=w.v[S+1]=w.v[S+2]=0,w.w[S]=w.w[S+1]=w.w[S+2]=.2)}for(let E=0;E<3;E++){let S=D(),b=Math.random()*300;t.add.emit(x.x+Math.cos(S)*b,20+Math.random()*120,x.z+Math.sin(S)*b,0,0,0,1,3,.4,[.8,3.2,1.4],[.1,.5,.2],.7,0,0)}Math.random()<.2&&t.addRing(_(x.x,2,x.z),4259712,300,.5)}else{for(let E of w.active){if(w.state[E]!==1)continue;let S=E*3,b=w.p[S]-x.x,B=w.p[S+2]-x.z,X=Math.hypot(b,B)+1;X>420||(w.v[S]=b/X*120+(Math.random()-.5)*20,w.v[S+1]=10+Math.random()*40,w.v[S+2]=B/X*120+(Math.random()-.5)*20)}return t.flash(.5,"#fff"),t.doShake(2.5),n.boom(4,1),F(x,420,1500),!0}})},st.hulk=()=>{let x=C(),P=x.root.scale.x,R=0,w=0;m(8.5),z(46),n.charge(1,1),t.flash(.4,"#aef"),t.addRing(i.pos.clone(),6741503,120,.8),L(E=>{R+=E;let S=Math.min(1,R/.6);if(x.root.scale.setScalar(P*(1+2.4*S)),w-=E,w<=0&&R>.6){w=.75;let b=i.pos.clone();b.y=3,a(b,34,95,"cyan",!1),t.addRing(_(b.x,2,b.z),6741503,110,.5),e.shockBand(b,0,90,40,60),t.doShake(1.6),n.boom(3,.9),F(b,90,700)}if(R>=8)return x.root.scale.setScalar(P),z(17),!0})},st.lockon=()=>{let x=c().clone(),P=[];for(let E=0;E<9;E++)P.push(E===0&&d()&&u()&&u().alive?f():e.randomTarget(x,210)||p(x.x+(Math.random()-.5)*300,x.z+(Math.random()-.5)*300));let R=P.map(E=>{let S=new J(new dn(.85,1,32).rotateX(-Math.PI/2),V([3.6,.4,.4],.9));return S.position.set(E.x,E.y+1.5,E.z),o.add(S),S}),w=0;n.charge(1.3,.9),L(E=>{if(w+=E,R.forEach((S,b)=>{let B=30*Math.max(.3,1-w/1.4)+5;S.scale.set(B,1,B),S.rotation.y+=E*5,S.material.opacity=.5+Math.sin(w*30+b)*.4}),w>=1.4)return Z(...R),P.forEach((S,b)=>{t.addBolt(_(S.x,S.y+420,S.z),S,[1.5,3.4,4.6],.4,0,.02,3.2),a(S.clone(),24,82,"cyan",!1),F(S,14,650)}),n.boom(3,1),t.doShake(2),!0})},st.plunge=()=>{let x=c().clone(),P=0,R=0;m(3),n.charge(.6,1),n.whoosh(1),L(w=>{if(R+=w,P===0)i.pos.y+=520*w,it(i.pos,4,[1.5,3.4,4.6],30,.4,4),t.addBolt(i.pos.clone(),i.pos.clone().add(_(0,-40,0)),[1.5,3.4,4.6],.15,0,.1,2),R>.55&&(P=1,R=0);else if(P===1&&R<.25)i.vel.set(0,0,0);else{P=2;let E=x.clone().add(_(0,10,0)).sub(i.pos),S=E.length();if(E.normalize(),i.pos.addScaledVector(E,Math.min(S,900*w)),t.addBolt(i.pos.clone(),i.pos.clone().addScaledVector(E,-40),[1.5,3.4,4.6],.15,0,.1,2),t.doShake(.6),S<14||R>3)return a(x.clone(),58,135,"cyan",!0),t.addRing(_(x.x,2,x.z),6741503,200,1),e.shockBand(x,0,140,80,80),t.flash(.8,"#fff"),t.doShake(3.5),n.boom(5,1),F(x,60,3300),!0}})},st.flame=()=>{let x=0,P=0;n.rumble(2.8,1),L(R=>{x+=R,P-=R;let w=y(2),E=r.clone().normalize();for(let S=0;S<40;S++){let b=160+Math.random()*90;t.add.emit(w.x,w.y,w.z,E.x*b+(Math.random()-.5)*36,E.y*b+(Math.random()-.5)*36,E.z*b+(Math.random()-.5)*36,.6,3,9,[4,1.8,.4],[.6,.1,0],.8,.8,-8)}if(lt(w.clone().addScaledVector(E,90),2,24,.05),P<=0){P=.06;let S=w.clone().addScaledVector(E,60+Math.random()*100);S.y<4&&(S.y=4),e.blast(S,22,44),Math.random()<.25&&t.addFire(_(S.x,Math.max(0,S.y-3),S.z),9),F(S,20,90)}if(t.doShake(.3),M(x,2.8))return!0})},st.nuke=()=>{let x=c().clone(),P=new J(new dn(40,44,48).rotateX(-Math.PI/2),V([3.6,.3,.3],.9));P.position.set(x.x,Math.max(x.y,0)+1,x.z),o.add(P);let R=0,w=!1,E,S;n.charge(1.6,1),L(b=>{if(R+=b,!w)P.material.opacity=.4+Math.sin(R*24)*.5,P.scale.setScalar(1+R%.4*2),R>=1.6&&(w=!0,R=0,Z(P),a(x.clone(),120,170,"fire",!0),e.shockBand(x,0,280,400,85),t.addRing(_(x.x,2,x.z),16777215,340,1.4),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),F(x,130,6e3),E=new J(new re(1,1.6,1,18,1,!0),V([3.4,1.4,.4],.7)),S=new J(new Yt(1,20,14),V([3.6,1.6,.5],.65)),o.add(E,S));else{let B=Math.min(1,R/2.6);if(E.scale.set(22,220*B,22),E.position.set(x.x,x.y+110*B,x.z),S.scale.set(70*B+8,40*B+6,70*B+8),S.position.set(x.x,x.y+220*B+10,x.z),lt(_(x.x,x.y+220*B,x.z),6,60,.12,[1,.8,.6]),E.material.opacity=S.material.opacity=.7*(1-Math.max(0,(R-2.2)/1.2)),R>3.4)return Z(E,S),!0}})},st.tentacles=()=>{let x=c().clone(),P=[],R=K(460553,6303936,.5);for(let E=0;E<7;E++){let S=E/7*6.283,b=10+Math.random()*40,B=p(x.x+Math.cos(S)*b,x.z+Math.sin(S)*b),X=[];for(let tt=0;tt<12;tt++){let yt=new J(new Yt(3.4-tt*.2,8,6),R);o.add(yt),X.push(yt)}P.push({pt:B,segs:X,ph:Math.random()*6,tick:.3+E*.1})}let w=0;n.rumble(5,1),n.charge(.8,.8),L(E=>{w+=E;let S=Math.min(1,w/.8)*(w>5?Math.max(0,1-(w-5)*2):1);for(let b of P){b.segs.forEach((X,tt)=>{let yt=tt*7*S;X.position.set(b.pt.x+Math.sin(w*3+b.ph+tt*.5)*(4+tt*2.2),b.pt.y+yt,b.pt.z+Math.cos(w*2.4+b.ph+tt*.5)*(4+tt*2.2)),X.scale.setScalar(Math.max(.01,S))});let B=b.segs[11].position;if(b.tick-=E,b.tick<=0&&w<5){b.tick=.3;let X=p(B.x,B.z);t.addBolt(B.clone(),X,[1.2,.6,2.6],.12,0,.2,1.5),a(X.clone(),14,55,"violet",!1),lt(X,3,20,.02),F(X,14,160)}}if(w>5.6){for(let b of P)Z(...b.segs);return!0}})},st.rebirth=()=>{U(9999),m(3.5),t.flash(.7,"#1a0830"),t.addRing(i.pos.clone(),11575551,140,.9),t.addRing(i.pos.clone(),3149920,90,.7,!0),n.charge(1,1),n.boom(3,.9),t.burst(i.pos.clone().add(_(0,4,0)),40,80,"violet",2),e.shockBand(_(i.pos.x,2,i.pos.z),0,70,60,50),lt(i.pos,14,30,.02),F(i.pos,60,800);let x=0;L(P=>(x+=P,lt(i.pos.clone().add(_(0,3,0)),2,16,.02),it(i.pos,2,[2.4,2,3.6],20,.5,2),x>3))},st.hounds=()=>{let x=q(),P=[],R=K(328967,8413439,.6);for(let E=0;E<5;E++){let S=new se;S.add(new J(new Bt(2,2,5),R),at(new J(new Bt(1.6,1.6,2.2),R),{position:_(0,.6,3.4)}),at(new J(new be(.5,3,5).rotateX(-Math.PI/2),R),{position:_(0,.8,-3.6)}),at(new J(new Bt(.9,.2,.2),V([3,3,4.6])),{position:_(0,1.1,4.4)})),S.scale.setScalar(2.2);let b=_(-x.z,0,x.x);S.position.copy(i.pos).addScaledVector(x,14).addScaledVector(b,(E-2)*12),S.position.y=Math.max(2.5,S.position.y-3),S.rotation.y=Math.atan2(x.x,x.z),o.add(S),P.push({g:S,d:0,bite:0,off:(Math.random()-.5)*.6})}let w=0;n.whoosh(1),n.rumble(2,.8),L(E=>{w+=E;for(let S of P){let b=115*E;if(S.g.position.addScaledVector(x,b),S.g.position.x+=Math.sin(w*5+S.off*9)*.6,S.d+=b,S.g.position.y=2.6+Math.abs(Math.sin(w*12+S.off*5))*1.6,lt(S.g.position,2,18,.02),S.bite-=b,S.bite<=0){S.bite=22;let B=_(S.g.position.x,4,S.g.position.z);a(B,13,55,"violet",!1),F(B,14,150)}}if(w>=3.2){for(let S of P)t.burst(S.g.position,16,60,"violet",1.6),lt(S.g.position,8,26,.02),Z(S.g);return!0}})},st.collapse=()=>{let x=c().clone(),P=new se;P.add(new J(new re(260,260,14,48),new Ot({color:0})),at(new J(new _e(262,2.4,8,64).rotateX(Math.PI/2),V([2.6,2.2,4.2])),{position:_(0,7,0)})),P.position.set(x.x,Math.max(x.y,0)+520,x.z),o.add(P);let R=40,w=0,E=!1;n.rumble(3.5,1),n.charge(2,1),t.flash(.3,"#100020"),L(S=>{if(!E)R+=520*S,P.position.y-=R*S,t.doShake(.6),P.position.y<=x.y+10&&(E=!0,P.position.y=x.y+10,a(x.clone(),90,150,"violet",!0),e.shockBand(x,0,320,600,95),e.blast(x,160,120),t.addRing(_(x.x,2,x.z),11575551,380,1.3),t.addRing(_(x.x,2,x.z),16777215,220,.9),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),lt(x,30,80,.03),F(x,260,6e3));else if(w+=S,P.children[0].material.opacity=1,w>1.1)return Z(P),!0})},st.clones=()=>{let x=[],P=V([3.2,2.4,.8],.6);for(let w=0;w<4;w++){let E=new se;E.add(new J(new fr(1.2,3.4,4,10),P),at(new J(new Yt(1.2,12,10),P),{position:_(0,3.3,0)}),at(new J(new _e(2.6,.12,6,28),V([3.6,2.8,1])),{position:_(0,1.5,1.2)})),E.scale.setScalar(2.6);let S=w/4*6.283+.78;E.position.set(i.pos.x+Math.cos(S)*34,i.pos.y+2,i.pos.z+Math.sin(S)*34),o.add(E),x.push({g:E,a:S,tick:.5+w*.25,k:w}),t.burst(E.position,14,40,"gold",1.4)}let R=0;n.charge(.8,1.1),L(w=>{R+=w;for(let E of x)if(E.a+=w*.7,E.g.position.set(i.pos.x+Math.cos(E.a)*34,i.pos.y+2+Math.sin(R*3+E.k)*1.5,i.pos.z+Math.sin(E.a)*34),E.g.rotation.y=-E.a,E.g.children[2].rotation.z+=w*3,E.tick-=w,E.tick<=0&&R<6.5){E.tick=.9;let S=e.randomTarget(i.pos,230)||p(i.pos.x+(Math.random()-.5)*300,i.pos.z+(Math.random()-.5)*300),b=E.g.position.clone().add(_(0,5,0));if(E.k%2===0)t.addBolt(b,S,[3.4,2.4,.7],.25,0,.06,2.2),a(S.clone(),20,72,"gold",!1);else{t.addRing(_(S.x,S.y+2,S.z),16762960,50,.5);for(let B=0;B<3;B++)l(B*.12,()=>a(_(S.x+(Math.random()-.5)*30,S.y,S.z+(Math.random()-.5)*30),12,55,"gold",!1))}F(S,20,260),n.zap(.3*h(S))}if(R>=7.2){for(let E of x)t.burst(E.g.position,20,50,"gold",1.5),Z(E.g);return!0}})},st.rewind=()=>{let P=new J(new _e(120,1.6,8,72).rotateX(Math.PI/2),V([3.4,2.6,.9])),R=new J(new qe(120,48).rotateX(-Math.PI/2),V([1.4,1.1,.4],.18)),w=new J(new Bt(2,.6,120*.9).translate(0,0,-120*.45),V([3.6,3,1.2])),E=new J(new Bt(2.4,.6,120*.6).translate(0,0,-120*.3),V([3.6,3,1.2])),S=new se;S.add(P,R,w,E),o.add(S);let b=0,B=0,X=[];n.charge(1.2,.8),t.flash(.3,"#ffe9a0"),U(200),L(tt=>{b+=tt,B-=tt;let yt=p(i.pos.x,i.pos.z);if(S.position.set(i.pos.x,Math.max(yt.y,0)+1.5,i.pos.z),P.rotation.y-=tt*.8,w.rotation.y+=tt*3.2,E.rotation.y+=tt*.5,R.material.opacity=.14+Math.sin(b*6)*.05,B<=0){B=.18;let zt=e.rewind(_(i.pos.x,0,i.pos.z),120);zt.length&&X.push(zt.length>300?zt.filter((Lt,qt)=>qt%Math.ceil(zt.length/300)===0):zt),U(6),X.length>12&&X.shift()}for(let zt of X)for(let Lt=0;Lt<6&&zt.length;Lt++){let[qt,De]=zt[Math.random()*zt.length|0],xe=De*3;qt.state[De]===4&&t.add.emit(qt.p[xe],qt.p[xe+1],qt.p[xe+2],0,5,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}if(M(b,3))return Z(S),!0})};let le=0;st.g1=x=>{if(le-=x,le>0)return;le=.11;let P=c(),R=D(),w=Math.random()*32,E=p(P.x+Math.cos(R)*w,P.z+Math.sin(R)*w),S=ot([4,1.5,.3],.85);S.scale.set(7,1,7),S.position.set(E.x,E.y,E.z),o.add(S),a(E.clone(),24,100,"fire",!1),t.addFire(_(E.x,E.y,E.z),9),F(E,22,260),n.boom(1,.5*h(E));for(let B=0;B<14;B++)t.add.emit(E.x,E.y+2,E.z,(Math.random()-.5)*60,90+Math.random()*90,(Math.random()-.5)*60,1.1,5,1,[4,1.6,.3],[.6,.1,0],.9,.2,-90);let b=0;L(B=>{if(b+=B,S.scale.y=90*Math.min(1,b*7),S.position.y=E.y+S.scale.y/2,S.material.opacity=.85*Math.max(0,1-b/.5),b>.5)return Z(S),!0})},st.volcano=()=>{let x=p(c().x,c().z),P=K(2756616,16726528,.7),R=new J(new be(1,1,18,1,!0),P),w=[];R.position.set(x.x,x.y,x.z),o.add(R),e.blast(x.clone().setY(5),70,130),t.addRing(_(x.x,2,x.z),16736288,200,1),n.rumble(6,1),t.doShake(2);let E=0,S=0;L(b=>{E+=b;let B=Math.min(1,E/1.5);if(R.scale.set(110*B,90*B,110*B),R.position.y=x.y+45*B,S-=b,E>1.2&&E<7.2&&S<=0){S=.12;let X=D(),tt=90+Math.random()*130,yt=new J(new Yt(3+Math.random()*3,8,6),V([4,1.6,.3],1,!1));yt.position.set(x.x,x.y+95,x.z),o.add(yt),w.push({m:yt,v:_(Math.cos(X)*tt,150+Math.random()*120,Math.sin(X)*tt)}),t.burst(_(x.x,x.y+95,x.z),10,70,"fire",1.2)}for(let X=w.length-1;X>=0;X--){let tt=w[X];tt.v.y-=120*b,tt.m.position.addScaledVector(tt.v,b),t.add.emit(tt.m.position.x,tt.m.position.y,tt.m.position.z,0,0,0,.5,4,.5,[4,1.5,.3],[.5,.1,0],.8,.5,0);let yt=tt.m.position;(yt.y<3||e.solidAt(yt.x,yt.y,yt.z)!==null)&&(a(yt.clone(),30,105,"fire",!1),t.addFire(_(yt.x,2,yt.z),10),F(yt,30,600),Z(tt.m),w.splice(X,1))}if(lt(_(x.x,x.y+95,x.z),2,40,.05,[1,.7,.6]),t.flashLight(_(x.x,x.y+100,x.z),16732192,500,.1),E>8){Z(R);for(let X of w)Z(X.m);return!0}})},st.pyro=()=>{let x=_(i.pos.x,0,i.pos.z),P=new J(new _e(1,.05,8,64).rotateX(Math.PI/2),V([4,1.4,.3],.7));P.position.copy(x).setY(10),o.add(P);let R=0,w=0;n.rumble(4,1),n.boom(4,1),t.flash(.5,"#ff9040"),L(E=>{R+=E;let S=Math.min(300,R*190);P.scale.set(S,S*.3,S),P.material.opacity=.7*(1-S/340),e.shockBand(x,w,S+12,200,85),e.blast(_(x.x+Math.cos(R*9)*S,15,x.z+Math.sin(R*9)*S),24,70);for(let b=0;b<18;b++){let B=D();t.smoke.emit(x.x+Math.cos(B)*S,6+Math.random()*40,x.z+Math.sin(B)*S,Math.cos(B)*60,10,Math.sin(B)*60,2,20,50,[.15,.1,.08],[.05,.03,.02],.7,.3,0),t.add.emit(x.x+Math.cos(B)*S,5+Math.random()*20,x.z+Math.sin(B)*S,Math.cos(B)*80,12,Math.sin(B)*80,.6,12,2,[4,1.5,.3],[.5,.1,0],.8,.5,0)}if(F(x,S,90),w=S-10,t.doShake(1),S>=300)return Z(P),!0})},st.dome=()=>{let x=c().clone(),P=new J(new Yt(1,28,14,0,6.283,0,1.5708),V([4,1.3,.2],.35));P.position.set(x.x,Math.max(x.y,0),x.z),o.add(P),n.charge(1,.8);let R=0,w=0;L(E=>{R+=E,w-=E;let S=R<.6?R/.6:R>4.2?Math.max(0,1-(R-4.2)/.4):1,b=115;if(P.scale.setScalar(b*S+.01),P.rotation.y+=E,R>.6&&R<4.2&&w<=0){w=.045;for(let B=0;B<2;B++){let X=D(),tt=Math.sqrt(Math.random())*b*.95,yt=p(x.x+Math.cos(X)*tt,x.z+Math.sin(X)*tt),zt=_(yt.x,yt.y+140+Math.random()*60,yt.z);t.addBolt(zt,yt,[4,1.5,.3],.12,0,.08,1.8),a(yt.clone(),17,80,"fire",!1)}F(x,b,90)}if(R>=4.6)return Z(P),a(x.clone(),80,150,"fire",!0),e.shockBand(x,0,150,100,80),t.addRing(_(x.x,2,x.z),16736288,240,1),t.flash(.7,"#ffb060"),t.doShake(3.5),n.boom(5,1),F(x,100,3e3),!0})},st.dragon=()=>{let x=q(),P=_(-x.z,0,x.x),R=26,w=[],E=[],S=V([4,1.4,.3],.85);for(let zt=0;zt<R;zt++){let Lt=new J(new Yt(1,10,8),S);Lt.scale.setScalar(Math.max(2,7-zt*.18)),o.add(Lt),w.push(Lt)}let b=new se;b.add(at(new J(new be(4,12,8).rotateX(Math.PI/2),V([4.4,2,.5])),{}),at(new J(new be(1.2,8,6),V([4,1.6,.4])),{position:_(3,4,-2)}),at(new J(new be(1.2,8,6),V([4,1.6,.4])),{position:_(-3,4,-2)})),o.add(b);let B=i.pos.clone().addScaledVector(x,30).add(_(0,45,0)),X=0,tt=0,yt=0;n.rumble(3,1),n.whoosh(1),L(zt=>{X+=zt,yt+=210*zt;let Lt=Math.sin(X*2.2)*90,qt=55+Math.sin(X*3.1)*25;B.copy(i.pos).addScaledVector(x,30+yt).addScaledVector(P,Lt),B.y=qt,E.unshift(B.clone()),E.length>400&&E.pop(),b.position.copy(B);let De=E[Math.min(E.length-1,4)];if(b.lookAt(B.clone().add(B.clone().sub(De).add(x))),w.forEach((xe,Pe)=>{let un=E[Math.min(E.length-1,5+Pe*5)];xe.position.copy(un),Pe%2===0&&t.add.emit(un.x,un.y,un.z,0,-6,0,.7,6,.5,[4,1.5,.3],[.5,.1,0],.8,.3,0)}),tt-=zt,tt<=0){tt=.07;let xe=B.clone().addScaledVector(x,50),Pe=p(xe.x,xe.z);t.addBolt(B.clone(),Pe,[4,1.6,.4],.12,0,.3,2.4),a(Pe.clone(),26,95,"fire",!1),t.addFire(_(Pe.x,Pe.y,Pe.z),9),F(Pe,26,300)}if(t.doShake(.4),X>=5.2)return Z(b,...w),t.burst(B,40,100,"fire",2),!0})},st.fists=()=>{let x=q(),P=_(i.pos.x,0,i.pos.z);n.rumble(2.5,1);for(let R=0;R<8;R++){let w=p(P.x+x.x*(30+R*34),P.z+x.z*(30+R*34)),E=26+R*3.5;l(R*.26,()=>{let S=new J(new Bt(1,.8,1),K(3806216,16730624,.9));S.scale.set(E*.9,E*.7,E*.9),S.position.set(w.x,w.y+140,w.z),o.add(S);let b=0;L(B=>{if(b+=B,b<.14?S.position.y=w.y+140-b/.14*(140-E*.35):b<.15&&(S.position.y=w.y+E*.35,a(w.clone(),E,100+R*7,"fire",!0),t.addRing(_(w.x,2,w.z),16736288,E*3,.7),t.doShake(1.5),n.boom(3,1),e.shockBand(w,0,E*1.6,40,55),F(w,E,700),t.flash(.2,"#ff9040")),b>.7)return Z(S),!0})})}},st.napalm=()=>{let x=c().clone(),P=[];for(let R=0;R<3;R++){let w=R/3*6.283+.4,E=R===0?0:55,S=p(x.x+Math.cos(w)*E,x.z+Math.sin(w)*E),b=y(R%2),B=new J(new re(2,2,6,10),K(3355443,16734720,.8));B.position.copy(b),o.add(B);let X=1.1,tt=S.clone().sub(b).multiplyScalar(1/X);tt.y=(S.y-b.y)/X+.5*90*X,P.push({m:B,v:tt,tg:S})}n.whoosh(1),L(R=>{let w=0;for(let E of P)if(!E.done&&(w++,E.v.y-=90*R,E.m.position.addScaledVector(E.v,R),E.m.rotation.x+=R*8,t.add.emit(E.m.position.x,E.m.position.y,E.m.position.z,0,0,0,.4,3,.4,[4,1.5,.3],[.4,.1,0],.8,.5,0),E.m.position.y<=E.tg.y+3)){E.done=!0,Z(E.m),a(E.tg.clone(),36,110,"fire",!0);let S=new J(new qe(48,32).rotateX(-Math.PI/2),V([4,1.2,.2],.6));S.position.set(E.tg.x,E.tg.y+.8,E.tg.z),o.add(S);let b=0,B=0;L(X=>{if(b+=X,B-=X,S.material.opacity=.5+Math.sin(b*9)*.15,B<=0&&b<5){B=.2;let tt=D(),yt=Math.sqrt(Math.random())*46,zt=p(E.tg.x+Math.cos(tt)*yt,E.tg.z+Math.sin(tt)*yt);a(zt.clone(),16,75,"fire",!1),t.addFire(_(zt.x,zt.y,zt.z),10),F(zt,16,120)}if(b>5.5)return Z(S),!0})}return w===0})},st.star=()=>{let x=i.pos.clone(),P=[];for(let w=0;w<8;w++)P.push({a:w*.7854+.2,d:0});let R=0;n.charge(.5,1.2),n.boom(3,1),t.flash(.4,"#ff9040"),t.addRing(_(x.x,2,x.z),16736288,120,.6),L(w=>{R+=w;for(let E of P){E.d+=360*w;let S=p(x.x+Math.cos(E.a)*E.d,x.z+Math.sin(E.a)*E.d);t.addBolt(_(x.x,x.y,x.z),_(S.x,S.y+6,S.z),[4,1.5,.3],.07,0,.12,3),e.blast(_(S.x,S.y+8,S.z),26,100),t.explosion(_(S.x,S.y+3,S.z),9,"fire",{noRing:!0}),F(S,24,110)}if(t.doShake(1),R>=1.4)return t.addRing(_(x.x,2,x.z),16736288,520,.6),!0})},st.golem=()=>{let x=q(),P=K(3805190,16730624,.9),R=new se,w=(yt,zt,Lt,qt,De,xe)=>{let Pe=new J(new Bt(yt,zt,Lt),P);return Pe.position.set(qt,De,xe),R.add(Pe),Pe};w(9,13,6,0,14,0),w(6,6,6,0,23,0),w(3.6,17,3.6,-6.4,13,0);let E=w(3.6,17,3.6,6.4,13,0),S=w(4,12,4,-2.6,6,0),b=w(4,12,4,2.6,6,0);at(new J(new Bt(5,.8,.5),V([4,2,.5])),{position:_(0,23.5,3.1)}),R.add(at(new J(new Bt(5,.8,.5),V([4,2,.5])),{position:_(0,23.5,3.1)})),R.scale.setScalar(3.2),R.position.copy(i.pos).addScaledVector(x,70).setY(0),R.rotation.y=Math.atan2(x.x,x.z),o.add(R);let B=0,X=0,tt=.9;n.rumble(5,1),t.burst(R.position.clone().setY(20),40,80,"fire",2),L(yt=>{B+=yt,R.position.addScaledVector(x,26*yt);let zt=Math.sin(B*5);if(S.rotation.x=zt*.5,b.rotation.x=-zt*.5,X-=yt,tt-=yt,lt(R.position.clone().setY(60),1,30,.05,[1,.7,.6]),t.add.emit(R.position.x,60+Math.random()*30,R.position.z,0,20,0,.8,8,1,[4,1.5,.3],[.5,.1,0],.7,.3,0),X<=0){X=.62;let Lt=R.position.clone().setY(2);a(Lt,32,105,"fire",!1),t.doShake(1.2),e.shockBand(Lt,0,70,30,40),F(Lt,40,300)}if(tt<=0&&B<7.4){tt=1.5,E.rotation.x=-2.2;let Lt=R.position.clone().addScaledVector(x,55).setY(14);l(.2,()=>{E.rotation.x=0,a(Lt,40,135,"fire",!0),t.addRing(_(Lt.x,2,Lt.z),16736288,110,.6),F(Lt,45,900)})}if(B>=8){let Lt=R.position.clone().setY(15);return Z(R),a(Lt,70,150,"fire",!0),t.addRing(_(Lt.x,2,Lt.z),16736288,200,.9),t.doShake(3),!0}})},st.sun=()=>{let x=c().clone(),P=new J(new Yt(1,28,20),V([5,3,1],1,!1)),R=new J(new Yt(1,20,14),V([4,1.4,.2],.3));P.position.set(x.x,Math.max(x.y,0)+620,x.z),o.add(P,R);let w=0,E=0;n.charge(5,.6),t.flash(.3,"#ffe0a0"),L(S=>{w+=S,E-=S;let b=Math.min(1,w/5),B=620-b*500,X=22+b*48;if(P.position.y=x.y+B,P.scale.setScalar(X),R.position.copy(P.position),R.scale.setScalar(X*1.7+Math.sin(w*9)*4),t.flashLight(P.position,16752720,2e3,.1),t.doShake(.3+b*1.4),E<=0&&b<1){E=.08-b*.04;for(let tt=0;tt<2;tt++){let yt=D(),zt=Math.random()*180,Lt=p(x.x+Math.cos(yt)*zt,x.z+Math.sin(yt)*zt);e.blast(_(Lt.x,Lt.y+10,Lt.z),18+b*12,60+b*40),t.addFire(_(Lt.x,Lt.y,Lt.z),9),t.explosion(_(Lt.x,Lt.y+3,Lt.z),6,"fire",{noRing:!0})}}if(b>=1)return Z(P,R),a(x.clone(),140,175,"fire",!0),e.shockBand(x,0,360,520,92),e.blast(x,190,150),t.addRing(_(x.x,2,x.z),16777215,420,1.4),t.addRing(_(x.x,2,x.z),16744496,300,1),t.flash(1,"#fff"),t.doShake(5),n.boom(8,1),F(x,200,6500),!0})};let ht=0;return st.g2=x=>{if(ht-=x,ht>0)return;ht=.17;let P=c().clone(),R=D(),w=Math.random()*20,E=p(P.x+Math.cos(R)*w,P.z+Math.sin(R)*w),S=y(1);t.addBolt(S,_(E.x,E.y+4,E.z),[1.2,3.4,.7],.2,0,.55,3.2),t.addBolt(S,_(E.x,E.y+4,E.z),[2,3.6,1.2],.14,.03,.25,1.6),a(E.clone(),22,95,"green",!1),t.addRing(_(E.x,E.y+2,E.z),7405408,55,.4);for(let b=0;b<10;b++)t.add.emit(E.x,E.y+3,E.z,(Math.random()-.5)*80,20+Math.random()*50,(Math.random()-.5)*80,.8,4,.5,[1.4,3.6,.8],[.2,.6,.1],.8,.5,-50);F(E,22,260),n.zap(.3*h(E))},st.roots=()=>{let x=c().clone(),P=[],R=K(4861720,2120208,.5);for(let E=0;E<14;E++){let S=E/14*6.283+Math.random()*.4,b=8+Math.random()*75,B=p(x.x+Math.cos(S)*b,x.z+Math.sin(S)*b),X=new J(new re(1.2,6.5,1,9).translate(0,.5,0),R);X.position.set(B.x,B.y,B.z),X.rotation.set((Math.random()-.5)*.7,0,(Math.random()-.5)*.7),o.add(X),P.push({m:X,pt:B,d:E*.07})}let w=0;n.rumble(3,1),n.boom(3,1),L(E=>{w+=E;for(let S of P){let b=Math.max(0,Math.min(1,(w-S.d)/.5));S.m.scale.set(1,150*b,1),S.m.rotation.y+=E*2,b>0&&!S.hit&&(S.hit=!0,e.blast(_(S.pt.x,S.pt.y+6,S.pt.z),30,125),a(S.pt.clone(),24,105,"green",!1),t.dust(S.pt.x,S.pt.y+2,S.pt.z,8,20)),b>0&&b<1&&e.blast(_(S.pt.x,S.pt.y+150*b,S.pt.z),20,70),w>2.6&&(S.m.scale.y=Math.max(.01,150*(1-(w-2.6)/.6)))}if(w%.4<E&&F(x,90,500),t.doShake(.8),w>3.2){for(let S of P)Z(S.m);return!0}})},st.worldtree=()=>{let x=p(c().x,c().z),P=new J(new re(7,11,1,12).translate(0,.5,0),K(4861720,2120208,.4)),R=[];P.position.set(x.x,x.y,x.z),o.add(P);for(let S=0;S<7;S++){let b=new J(new Yt(1,12,10),K(2787882,4247584,.5));b.userData={a:S/7*6.283,r:S===0?0:36},o.add(b),R.push(b)}let w=0,E=!1;n.rumble(5,1),L(S=>{w+=S;let b=Math.min(1,w/1.8),B=260*b;if(P.scale.set(1,B,1),R.forEach(X=>{X.scale.setScalar(Math.max(.1,34*b)),X.position.set(x.x+Math.cos(X.userData.a)*X.userData.r*b,x.y+B+6*(X.userData.r?0:1)-(X.userData.r?10:0),x.z+Math.sin(X.userData.a)*X.userData.r*b)}),w<2&&(e.blast(_(x.x,12,x.z),70*b+20,120),t.doShake(1.5)),!E&&w>=3.3){E=!0;let X=_(x.x,x.y+B,x.z);Z(...R);for(let tt=0;tt<26;tt++){let yt=tt/26*6.283,zt=90+Math.random()*90,Lt=new J(new Yt(3,8,6),V([1.4,3.6,.8],1,!1));Lt.position.copy(X),o.add(Lt);let qt=_(Math.cos(yt)*zt,20+Math.random()*80,Math.sin(yt)*zt);L(De=>{if(qt.y-=90*De,Lt.position.addScaledVector(qt,De),t.add.emit(Lt.position.x,Lt.position.y,Lt.position.z,0,0,0,.5,3,.4,[1.4,3.6,.8],[.2,.5,.1],.8,.5,0),Lt.position.y<3||e.solidAt(Lt.position.x,Lt.position.y,Lt.position.z)!==null)return a(Lt.position.clone(),26,100,"green",!1),F(Lt.position,26,500),Z(Lt),!0})}a(X,50,110,"green",!0),t.flash(.5,"#c0ffa0")}if(E&&(P.scale.y=Math.max(.01,P.scale.y-S*400),w>3.9))return a(x.clone(),90,150,"green",!0),e.shockBand(x,0,150,120,80),t.addRing(_(x.x,2,x.z),7405408,240,1),t.doShake(3.5),n.boom(5,1),F(x,100,3200),Z(P),!0})},st.sink=()=>{let x=c().clone(),P=120,R=new J(new qe(P,40).rotateX(-Math.PI/2),new Ot({color:133634})),w=new J(new dn(P-4,P,48).rotateX(-Math.PI/2),V([1.2,3.4,.7],.8));R.position.set(x.x,Math.max(x.y,0)+.6,x.z),w.position.copy(R.position).setY(R.position.y+.2),o.add(R,w);let E=0,S=0;n.rumble(4,1),L(b=>{if(E+=b,S-=b,R.scale.setScalar(Math.min(1,E*3)),w.scale.copy(R.scale),w.rotation.y+=b,e.slam(x,P,70),S<=0&&(S=.1,e.shockBand(x,0,P,35,30),e.blast(_(x.x+(Math.random()-.5)*P,6,x.z+(Math.random()-.5)*P),28,80),t.dust(x.x+(Math.random()-.5)*P,2,x.z+(Math.random()-.5)*P,6,24),F(x,P,120)),t.doShake(1),E>3)return a(x.clone(),70,120,"green",!0),t.addRing(_(x.x,2,x.z),7405408,200,.9),t.doShake(3),n.boom(4,1),Z(R,w),!0})},st.stampede=()=>{let x=q(),P=_(-x.z,0,x.x),R=[],w=K(6982234,4247584,.5);for(let S=0;S<3;S++){let b=new se,B=(tt,yt,zt,Lt)=>{let qt=new J(tt,w);return qt.position.set(yt,zt,Lt),b.add(qt),qt};B(new Yt(1,12,10),0,3.4,0).scale.set(2.2,1.7,3.2),B(new Yt(1.5,10,8),0,3.8,4.2);for(let tt of[-1,1]){let yt=B(new be(.4,4,6),tt*1.2,2.2,6.2);yt.rotation.x=Math.PI/2-.4,yt.material=V([3.4,3.4,2.4])}let X=[];for(let tt of[-1.4,1.4])for(let yt of[-2,2])X.push(B(new re(.6,.7,3.2,8),tt,1.6,yt));b.userData.legs=X,b.scale.setScalar(4.4),b.position.copy(i.pos).addScaledVector(x,30).addScaledVector(P,(S-1)*48).setY(0),b.rotation.y=Math.atan2(x.x,x.z),o.add(b),R.push({g:b,tk:S*.08}),t.burst(b.position.clone().setY(8),18,60,"green",1.6)}let E=0;n.rumble(4.5,1),L(S=>{E+=S;for(let b of R)if(b.g.position.addScaledVector(x,95*S),b.g.userData.legs.forEach((B,X)=>B.rotation.x=Math.sin(E*11+X*1.6)*.6),b.g.position.y=Math.abs(Math.sin(E*11))*1.4,b.tk-=S,b.tk<=0){b.tk=.22;let B=b.g.position.clone().setY(3),X=B.clone().addScaledVector(x,40);a(B,24,100,"green",!1),e.blast(_(X.x,12,X.z),30,110),t.doShake(.8),F(B,30,260)}if(E>=4.2){for(let b of R)t.burst(b.g.position.clone().setY(8),24,70,"green",2),Z(b.g);return!0}})},st.thorns=()=>{let x=q(),P=_(-x.z,0,x.x),R=_(i.pos.x,0,i.pos.z),w=[];n.rumble(3,1);for(let S=0;S<7;S++)for(let b=-3;b<=3;b++){let B=R.x+x.x*(32+S*30)+P.x*(b*30+(Math.random()-.5)*12),X=R.z+x.z*(32+S*30)+P.z*(b*30+(Math.random()-.5)*12),tt=p(B,X),yt=new J(new be(1,1,8).translate(0,.5,0),K(4876836,6344736,.5));yt.position.set(tt.x,tt.y,tt.z),yt.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),o.add(yt),w.push({m:yt,pt:tt,d:S*.17+Math.random()*.05})}let E=0;L(S=>{E+=S;for(let b of w){let B=Math.max(0,Math.min(1,(E-b.d)/.22)),X=E>2.2?Math.max(0,1-(E-2.2)/.5):1;b.m.scale.set(7*B,95*B*X+.01,7*B),B>0&&!b.hit&&(b.hit=!0,e.blast(_(b.pt.x,b.pt.y+20,b.pt.z),24,110),a(b.pt.clone(),18,90,"green",!1),F(b.pt,16,260))}if(t.doShake(.6),E>2.8){for(let b of w)Z(b.m);return!0}})},st.earthwave=()=>{let x=q(),P=_(-x.z,0,x.x),R=_(i.pos.x,0,i.pos.z).addScaledVector(x,25),w=new J(new Bt(1,1,1),K(5917226,2117648,.3));w.scale.set(210,26,26),w.rotation.y=Math.atan2(x.x,x.z),o.add(w);let E=0,S=0;n.rumble(4,1),n.boom(3,1),L(b=>{E+=b,R.addScaledVector(x,175*b);let B=p(R.x,R.z);if(w.position.set(R.x,B.y+6+Math.sin(E*8)*4,R.z),w.scale.y=26+Math.sin(E*10)*6,S-=b,S<=0){S=.05;for(let X=-3;X<=3;X++){let tt=_(R.x+P.x*X*32,10,R.z+P.z*X*32);e.blast(tt,30,100),Math.random()<.3&&(t.dust(tt.x,4,tt.z,6,26),t.explosion(_(tt.x,5,tt.z),8,"green",{noRing:!0}))}F(R,80,220)}if(t.doShake(1),E>2.6)return Z(w),!0})},st.lens=()=>{let x=c().clone(),P=[0,1,2].map(E=>{let S=new J(new _e(1,.05,8,48).rotateX(Math.PI/2),V([1.6,3.6,1.2]));return S.scale.setScalar(70-E*14),S.position.set(x.x,200+E*38,x.z),o.add(S),S}),R=0,w=0;n.charge(1.2,1),L(E=>{if(R+=E,P.forEach((S,b)=>{S.rotation.y+=E*(3-b),S.scale.setScalar((70-b*14)*(1+Math.sin(R*6+b)*.04))}),R>1.1&&R<4.4){let S=(R-1.1)/3.3;w+=E*6;let b=S*150,B=p(x.x+Math.cos(w)*b,x.z+Math.sin(w)*b),X=_(x.x,290,x.z);for(let tt=0;tt<2;tt++)t.addBolt(X,_(B.x,B.y+2,B.z),[2.6,4,1.6],.08,0,.02,tt?5:2);e.blast(_(B.x,B.y+8,B.z),26,105),t.explosion(_(B.x,B.y+3,B.z),12,"green",{noRing:!0}),t.addFire(_(B.x,B.y,B.z),6),F(B,20,160),t.doShake(.8)}if(R>4.8)return Z(...P),!0})},st.bloom=()=>{let x=p(c().x,c().z),P=new J(new re(1.5,2.5,1,8).translate(0,.5,0),K(2779690,4247584,.4)),R=[];P.position.set(x.x,x.y,x.z),o.add(P);for(let S=0;S<8;S++){let b=new se,B=new J(new Ce(14,44).translate(0,22,0),V([3.4,1.2,2.4],.9));B.rotation.x=-Math.PI/2+.3,b.add(B),b.rotation.y=S/8*6.283,o.add(b),R.push({g:b,a:S/8*6.283,m:B,d:0})}let w=0,E=!1;n.charge(1.6,1.1),L(S=>{w+=S;let b=Math.min(1,w/1.2),B=x.y+70*b;P.scale.set(1,70*b,1);for(let X of R)if(!E)X.g.position.set(x.x,B,x.z),X.m.rotation.x=-Math.PI/2+.3+b*1;else{X.d+=330*S,X.g.position.set(x.x+Math.cos(X.a)*X.d,16+Math.sin(X.d*.1)*6,x.z+Math.sin(X.a)*X.d),X.g.rotation.y+=S*14;let tt=X.g.position;Math.random()<.7&&(e.blast(_(tt.x,12,tt.z),20,95),t.explosion(_(tt.x,6,tt.z),7,"green",{noRing:!0})),F(tt,14,40)}if(!E&&w>1.7&&(E=!0,a(_(x.x,B,x.z),60,125,"green",!0),t.flash(.5,"#e0ffd0"),t.addRing(_(x.x,2,x.z),7405408,160,.8),n.boom(4,1),t.doShake(3)),E&&(P.scale.y=Math.max(.01,P.scale.y-S*150),w>3.2))return Z(P,...R.map(X=>X.g)),!0})},st.overgrowth=()=>{let x=c().clone(),P=[],R=K(2779674,4247584,.5);for(let S=0;S<14;S++){let b=[];for(let B=0;B<11;B++){let X=new J(new Yt(1,8,6),R);X.scale.setScalar(5.5-B*.3),o.add(X),b.push(X)}P.push({a:S/14*6.283,segs:b})}let w=0,E=0;n.rumble(6,1),L(S=>{w+=S,E-=S;let b=Math.min(1,w/2),B=w>2?Math.min(1,(w-2)/1.2):0,X=150*(1-B*.85);for(let tt of P)tt.segs.forEach((yt,zt)=>{let Lt=zt/10*b,qt=X*(1-Lt*.75),De=190*Math.sin(Lt*1.5708)*(1-B*.4),xe=tt.a+Lt*1.8+w*.4;yt.position.set(x.x+Math.cos(xe)*qt,x.y+De,x.z+Math.sin(xe)*qt)});if(E<=0){E=.1;for(let tt=0;tt<3;tt++){let yt=D(),zt=_(x.x+Math.cos(yt)*X,10,x.z+Math.sin(yt)*X);e.blast(zt,30,90+B*50),t.explosion(_(zt.x,6,zt.z),7,"green",{noRing:!0})}B>0&&(e.shockBand(x,X-20,X+10,120,55),F(x,160,200))}if(t.doShake(.6+B),w>3.6)return Z(...P.flatMap(tt=>tt.segs)),a(x.clone(),110,160,"green",!0),e.shockBand(x,0,170,160,85),t.addRing(_(x.x,2,x.z),7405408,300,1.1),t.flash(.8,"#d0ffb0"),t.doShake(4.5),n.boom(6,1),F(x,140,4800),!0})},st}var He=null,Pr=null,Fu=null;function Np(){if(He){He.state==="suspended"&&He.resume();return}let s=window.AudioContext||window.webkitAudioContext;if(!s)return;He=new s,Pr=He.createGain(),Pr.gain.value=.55;let t=He.createDynamicsCompressor();Pr.connect(t),t.connect(He.destination),Fu=He.createBuffer(1,He.sampleRate*2,He.sampleRate);let e=Fu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Fs(s,t,e,n,i="lowpass",r=1){if(!He)return;let o=Math.max(2e-4,n||0),a=He.createBufferSource();a.buffer=Fu,a.loop=!0;let l=He.createBiquadFilter();l.type=i,l.Q.value=r;let h=He.createGain(),c=He.currentTime;l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+s),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(o,c+.015),h.gain.exponentialRampToValueAtTime(1e-4,c+s),a.connect(l),l.connect(h),h.connect(Pr),a.start(c,Math.random()),a.stop(c+s+.05)}function Tc(s,t,e,n,i){if(!He)return;let r=Math.max(2e-4,i||0),o=He.createOscillator();o.type=s;let a=He.createGain(),l=He.currentTime;o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(r,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(a),a.connect(Pr),o.start(l),o.stop(l+n+.05)}var Mt={boom(s=1,t=1){Fs(.5+s*.5,700+s*200,40,.9*t),Tc("sine",90,25,.5+s*.4,.9*t)},small(s=.5){Fs(.25,1500,200,.5*s)},crash(s=.5){Fs(.5,2500,300,.3*s,"bandpass",.7)},zap(s=.6){Fs(.35,6e3,800,.6*s,"highpass",2),Tc("sawtooth",1800,200,.25,.15*s)},whoosh(s=.5){Fs(.9,300,3e3,.5*s,"bandpass",1.5)},charge(s=2,t=.7){Tc("sawtooth",50,400,s,.25*t),Fs(s,200,4e3,.4*t,"bandpass",2)},rumble(s=2,t=.8){Fs(s,200,30,t,"lowpass")},select(){Tc("triangle",500,900,.12,.25)}},qo=null;function Up(s){if(He){if(s&&!qo){let t=He.createOscillator(),e=He.createOscillator(),n=He.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,He.currentTime+.1),t.connect(n),e.connect(n),n.connect(Pr),t.start(),e.start(),qo={o:t,o2:e,g:n}}else if(!s&&qo){let t=qo;qo=null;let e=He.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var he=s=>document.getElementById(s),mn=new rc({antialias:!1,powerPreference:"high-performance"}),Ko=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;Ko&&document.body.classList.add("touch");mn.setPixelRatio(Ko?1:Math.min(window.devicePixelRatio,1.5));mn.setSize(innerWidth,innerHeight);mn.toneMapping=Ps;mn.toneMappingExposure=.95;he("game").appendChild(mn.domElement);var It=new Ts,v1=new T(.5,.2,-.85).normalize();It.fog=new io(15311475,300,4200);var Qe=new _n(66,innerWidth/innerHeight,1,9e3),E1=new Er(mn);It.environment=E1.fromScene(new fc,.04).texture;It.environmentIntensity=.35;var Qu=Ap(It),$o=new Mo(16756848,2.8);$o.position.copy(v1).multiplyScalar(600);It.add($o);var Pc=new go(9085144,4206636,1);It.add(Pc);var vt=new xc(It,void 0,{lite:Ko}),O=new _c(It,Qe,mn),sh=[new jn(It,"king"),new jn(It,"mage"),new jn(It,"storm"),new jn(It,"witch"),new jn(It,"titan"),new jn(It,"tech"),new jn(It,"void"),new jn(It,"fire"),new jn(It,"nature")];sh.forEach((s,t)=>{s.root.visible=t===0});var Re=sh[0],Dn=0,Op=0,jo=new hc(mn);jo.addPass(new uc(It,Qe));var kp=new Tr(new Et(innerWidth/2,innerHeight/2),.85,.65,.92);jo.addPass(kp);jo.addPass(new dc);addEventListener("resize",()=>{mn.setSize(innerWidth,innerHeight),jo.setSize(innerWidth,innerHeight),Qe.aspect=innerWidth/innerHeight,Qe.updateProjectionMatrix(),O.resize(mn)});var pt={pos:new T(0,110,60),vel:new T,yaw:0,pitch:-.18,dist:17},Ze={},ms=!1,Te=!1,Os=!1,Hs=1,Qb=new T,wn=new T,Rc=new T,pe=new T,ju=!1,G=null,Zo=[],cn=(s,t)=>Zo.push({t:s,fn:t}),ni=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]},{name:"PYRRAX",powers:[]},{name:"VERDALUNE",powers:[]}],ei=ni[0].powers,Vn=0,Nr=new Array(10).fill(0),zp=he("powers");function id(){zp.innerHTML="",ei.forEach((s,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${s.icon}</span><small>${s.name}</small>`,e.onclick=()=>Yi(t),zp.appendChild(e)})}function Yi(s){Vn=s,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===s)),he("ptip").textContent=ei[s].th,Mt.select()}function ah(s){Dn=s,sh.forEach((t,e)=>{t.root.visible=e===s}),Re=sh[s],ei=ni[s].powers,Nr.fill(0),je.on=!1,ms=!1,id(),Yi(0),he("heroName").textContent=ni[s].name,mi=0}id();Yi(0);he("dumBtn").onmousedown=s=>s.stopPropagation();he("dumBtn").onclick=s=>{s.stopPropagation(),Te&&ch(6),he("dumBtn").blur()};document.querySelectorAll(".hc").forEach(s=>{s.onclick=()=>{Op=+s.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===s))}});var S1=O.makeGlow(vt.lamps,[2.4,1.6,.8],3.2,.8),b1=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],sd=0,qi=new wc(It,O),Bu=0,Ir=1;function lh(s){sd=s;let t=b1[s],e=new T(...t.sun).normalize();$o.position.copy(e).multiplyScalar(600),$o.color.setHex(t.sunCol),$o.intensity=t.sunI,Pc.color.setHex(t.hs),Pc.groundColor.setHex(t.hg),Pc.intensity=t.hI,It.fog.color.setHex(t.fog),mn.toneMappingExposure=t.exp,vt.sideMat.emissiveIntensity=t.win,qi.setWin(t.win),It.environmentIntensity=t.env,kp.strength=t.bloom,S1.visible=t.lamps,Qu.set({...t.sky,sun:e});let n=he("timeName");n&&(n.textContent=t.name)}lh(0);var Wn=1e3,Ur=1e3,td=!1,hn=!1,mi=0,Ji=0;function Gp(s){if(!(td||Ji>0)){if(mi>0){O.burst(pt.pos,6,40,"gold",1.5);return}Wn-=s,he("vign").style.opacity=Math.min(.85,.35+s/300),Wn<=0&&(Wn=0,td=!0,he("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",he("endT").style.color="#ff6a6a",he("end").style.display="flex")}}var w1={fx:O,city:vt,sfx:Mt,player:pt,hurt:Gp,explode:(...s)=>Je(...s),push:s=>{mi>0&&s.multiplyScalar(.25),pt.pos.add(s),pt.pos.y=Math.max(3,pt.pos.y)},onDeath:()=>{ed("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},ps=[];function ed(s){let t=he("toast");t.textContent=s,t.style.opacity=1,clearTimeout(ed.h),ed.h=setTimeout(()=>{t.style.opacity=0},2500)}function Vp(){let s=null,t=1e12;for(let e of ps){if(!e.alive)continue;let n=e.pos.distanceTo(pt.pos)+(e.dead?5e3:0);n<t&&(t=n,s=e)}G=s}function rd(){if(!Te||ps.filter(t=>t.alive).length>=12)return;let s=new vc(It,w1);s.start(pt.pos,Math.random()*6.28),ps.push(s),Vp(),he("bossbar").style.display="block",Mt.boom(6,1)}he("endB").onclick=()=>location.reload();var Wp=0;vt.dustCb=(s,t,e,n)=>{Wp-- >0&&(O.dust(s,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&Mt.crash(Math.max(0,.4-Qe.position.distanceTo(new T(s,t,e))/500)))};function Pi(s){return Math.max(.05,1-Qe.position.distanceTo(s)/700)}function Je(s,t,e,n="fire",i=!1,r=!1){let o=vt.blast(s,t,e);if(!r)for(let a of ps)a.alive&&!a.dead&&s.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,s),O.burst(s,14,50,"fire",3));return O.explosion(s,t,n),Mt.boom(t/18,Pi(s)),o>3&&t>=7&&Math.random()<(i?1:.35)&&O.addFire(new T(s.x,Math.max(0,s.y-3),s.z),12+Math.random()*8),o}var T1=new T(0,1,0),je={on:!1,core:null,glow:null,tick:0,hit:new T};{let s=new Ot({color:new ft(4,4,4.5),transparent:!0,blending:ae,depthWrite:!1}),t=new Ot({color:new ft(1.6,.4,2.8),transparent:!0,opacity:.55,blending:ae,depthWrite:!1}),e=new re(1,1,1,12,1,!0);je.core=new J(e,s),je.glow=new J(e,t),je.core.visible=je.glow.visible=!1,je.core.frustumCulled=je.glow.frustumCulled=!1,It.add(je.core,je.glow)}function R1(s){let t=je.on&&Te;if(je.core.visible=je.glow.visible=t,Up(t),!t)return;let e=Re.handPos(2),n=pe.clone().sub(e).normalize(),i=vt.raycast(e,n,1400,2.8),r=G&&G.alive?G.rayHit(e,n):null;r!==null&&(!i||r<i.dist)&&(i={point:e.clone().addScaledVector(n,r),dist:r,ground:!1,boss:!0});let o=i?i.point:e.clone().addScaledVector(n,900);je.hit.copy(o);let a=e.distanceTo(o),l=e.clone().add(o).multiplyScalar(.5),h=new nn().setFromUnitVectors(T1,n),c=1+Math.sin(performance.now()*.06)*.15;for(let[u,d]of[[je.core,.55*c],[je.glow,1.7*c]])u.position.copy(l),u.quaternion.copy(h),u.scale.set(d,a,d);for(let u=0;u<40;u++){let d=Math.random()*a,f=e.clone().addScaledVector(n,d),p=Math.random()*6.28,y=1.2+Math.random()*1.4;O.add.emit(f.x+Math.cos(p)*y,f.y+Math.sin(p)*y,f.z+Math.cos(p*2)*y,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(i){je.tick-=s,O.burst(o,8,40,"violet",1.4);for(let u=0;u<3;u++)O.add.emit(o.x,o.y,o.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(O.flashLight(o,11559167,90,.15),je.tick<=0){je.tick=.1,i.boss&&G.damage(65,o);let u=vt.blast(o,8.5,34);O.explosion(o,5.5,"violet",{noRing:!0}),O.doShake(.35),u>4&&Math.random()<.15&&O.addFire(new T(o.x,Math.max(0,o.y-3),o.z),12),i.ground&&O.addDecal(o.x,o.z,5)}}}var Ic=[],Lc=[],Dc=[],Nc=[],Uc=[],A1=new Nn(1,1),C1=new Ot({color:new ft(3.4,1.4,.4)});function P1(){Lc.push({c:pe.clone(),t:0,dur:3.4,acc:0,boss:hn}),O.addRing(new T(pe.x,.6,pe.z),16733474,70,3.4),Mt.whoosh(.7)}function I1(s,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,i=t&&G&&G.alive?G.pos.clone().add(new T((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new T(s.x+Math.cos(e)*n,0,s.z+Math.sin(e)*n),r=new T(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),o=i.clone().addScaledVector(r,-380),a=new J(A1,C1),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(o),It.add(a),Ic.push({m:a,v:r.multiplyScalar(170+Math.random()*40),s:l})}function L1(s){for(let t=Lc.length-1;t>=0;t--){let e=Lc[t];for(e.t+=s,e.acc+=s;e.acc>.17&&e.t<e.dur;)e.acc-=.17,I1(e.c,e.boss);e.t>e.dur&&Lc.splice(t,1)}for(let t=Ic.length-1;t>=0;t--){let e=Ic[t],n=2,i=!1;for(let o=0;o<n&&!i;o++){e.m.position.addScaledVector(e.v,s/n);let a=e.m.position;(a.y<=1||vt.solidAt(a.x,a.y,a.z)!==null||G&&G.alive&&!G.dead&&G.contains(a))&&(i=!0)}let r=e.m.position;for(let o=0;o<6;o++)O.add.emit(r.x+(Math.random()-.5)*2,r.y+(Math.random()-.5)*2,r.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,fi.fire.core,fi.fire.end,.9,0,0);Math.random()<.5&&O.smoke.emit(r.x,r.y,r.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),i&&(It.remove(e.m),Ic.splice(t,1),Je(r.clone(),15+Math.random()*5,62,"fire",!0),O.flash(.2,"#ffb070"))}}function D1(){let s=new T(pt.pos.x,0,pt.pos.z);Dc.push({c:s,t:0,dur:2,R:0,maxR:240}),O.addRing(new T(s.x,1,s.z),7855615,240,2),O.addRing(new T(s.x,1,s.z),16777215,190,1.7),O.addRing(new T(pt.pos.x,pt.pos.y,pt.pos.z),7855615,40,.7,!0),O.explosion(new T(s.x,2,s.z),10,"cyan"),O.doShake(1.6),O.flash(.5,"#bff"),Mt.boom(2.5,1),Mt.rumble(2.2,.9)}function N1(s){for(let t=Dc.length-1;t>=0;t--){let e=Dc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),G&&G.alive&&!e.hitBoss&&Math.abs(Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)-e.R)<G.R&&(e.hitBoss=!0,G.damage(4e3,G.pos),O.explosion(G.pos.clone().setY(G.pos.y-60),30,"cyan"));let i=vt.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let r=0;r<90;r++){let o=Math.random()*6.28,a=e.c.x+Math.cos(o)*e.R,l=e.c.z+Math.sin(o)*e.R;O.add.emit(a,.6,l,Math.cos(o)*20,5+Math.random()*14,Math.sin(o)*20,.5,3.5,.4,fi.cyan.core,fi.cyan.end,.7,2,0),r%6===0&&O.smoke.emit(a,1,l,Math.cos(o)*8,4+Math.random()*6,Math.sin(o)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}O.doShake(.8*(1-e.t/e.dur)+.2),i>0&&Math.random()<.3&&O.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Dc.splice(t,1)}}function U1(){let s=Re.handPos(2),t=pe.clone(),e=vt.randomTarget(t,25);e&&ju&&!hn&&(t=e);let n=15,i=s.clone();Mt.zap(.9);for(let r=0;r<n;r++){let o=r*.07;O.addBolt(i,t,[1.6,2.4,4.2],.32,o,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,O.addBolt(a,t,[2,2.6,4.2],.35,o,.05,1.5);for(let c=0;c<2;c++)O.addBolt(t,t.clone().add(new T((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,o,.15);let l=t.clone();cn(o,()=>{G&&G.alive&&G.contains(l,14)&&G.damage(1100,l),vt.blast(l,10,40),O.explosion(l,8,"bolt"),Mt.zap(.35*Pi(l)),Mt.boom(.6,.5*Pi(l)),O.flashLight(l,8961023,140,.25),Math.random()<.3&&O.addFire(new T(l.x,Math.max(0,l.y-3),l.z),9)}),i=t.clone();let h=vt.randomTarget(t,75);if(hn&&G&&G.alive&&r%5===4){let c=new T(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();h=G.pos.clone().addScaledVector(c,G.R*.95)}if(!h)break;t=h}O.doShake(.6)}function z1(){let s=pe.clone();s.y=Math.max(s.y+10,24);let t=new J(new Yt(1,24,16),new Ot({color:0})),e=new Ot({color:new ft(3.2,1,3.8),transparent:!0,blending:ae,depthWrite:!1,side:oe}),n=new J(new _e(1.5,.12,8,64),e),i=new J(new _e(2.1,.22,8,64),new Ot({color:new ft(2.4,.5,1.2),transparent:!0,opacity:.6,blending:ae,depthWrite:!1})),r=new se;r.add(t,n,i),r.position.copy(s),r.rotation.x=.35,It.add(r),Nc.push({pos:s,t:0,dur:7.5,g:r,sphere:t,ring:n,ring2:i,R:95}),Mt.charge(1.5,.7),Mt.rumble(6,.6)}function F1(s){for(let t=Nc.length-1;t>=0;t--){let e=Nc[t];e.t+=s;let n=e.t/e.dur,i=Math.min(1,e.t/1.2),r=7*i*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(r),e.ring.scale.setScalar(r*1.2),e.ring2.scale.setScalar(r*1.25),e.ring.rotation.z+=s*3,e.ring2.rotation.z-=s*1.6;let o=e.R*Math.min(1,.35+e.t/3),a=vt.pull(e.pos,o,s,1,r*.9,(l,h,c)=>{Math.random()<.3&&O.add.emit(l,h,c,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});G&&G.alive&&e.pos.distanceTo(G.pos)<G.R+90&&G.damage(520*s,e.pos);for(let l=0;l<70;l++){let h=Math.random()*6.28,c=8+Math.random()*o*.75,u=e.pos.x+Math.cos(h)*c,d=e.pos.z+Math.sin(h)*c,f=e.pos.y+(Math.random()-.5)*c*.25,p=25+3e3/(c+15);O.add.emit(u,f,d,-Math.sin(h)*p-Math.cos(h)*8,-2+(e.pos.y-f)*.3,Math.cos(h)*p-Math.sin(h)*8,.5+c*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}O.flashLight(e.pos,9453823,120,.1),O.doShake(.25+.5*i),e.t>=e.dur&&(It.remove(e.g),Nc.splice(t,1),Je(e.pos.clone(),36,80,"violet",!0),O.addRing(e.pos.clone(),12615935,140,1.2),O.addRing(e.pos.clone(),16777215,90,.8),O.addRing(new T(e.pos.x,1,e.pos.z),12615935,110,1.2),O.flash(.8,"#e0c0ff"),O.doShake(3),Mt.boom(4,1))}}var Hu=null;function Xp(s="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=s,n.fillStyle=s,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let i=(a,l,h)=>{n.beginPath();for(let c=0;c<=l;c++){let u=c*h/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(u)*a,Math.sin(u)*a)}n.stroke()};i(330,7,3),i(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(r[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let o=new Hn(e);return o.colorSpace=Ge,o}function B1(){Hu=Hu||Xp();let s=70,t=new T(pe.x,0,pe.z),e=()=>new Ot({map:Hu,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3,3,3),opacity:0}),n=new Ce(1,1).rotateX(-Math.PI/2),i=new J(n,e()),r=new J(n,e());i.position.set(t.x,.4,t.z),r.position.set(t.x,.7,t.z),r.scale.setScalar(.1),It.add(i,r);let o=[],a=new re(1.1,1.1,1,8,1,!0),l=new Ot({color:new ft(3,.8,.4),transparent:!0,opacity:.6,blending:ae,depthWrite:!1,side:oe});for(let h=0;h<12;h++){let c=new J(a,l),u=h/12*6.283;c.position.set(t.x+Math.cos(u)*s*.88,0,t.z+Math.sin(u)*s*.88),c.userData.ang=u,It.add(c),o.push(c)}Uc.push({c:t,t:0,charge:2.6,R:s,a:i,b:r,pillars:o,done:!1,col:null}),Mt.charge(2.6,1),O.doShake(.5)}function H1(s){for(let t=Uc.length-1;t>=0;t--){let e=Uc[t];if(e.t+=s,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let i=30*(1-n*.7);e.col.scale.set(Math.max(1,i),500,Math.max(1,i))}n>=1&&(It.remove(e.a,e.b),e.col&&It.remove(e.col),Uc.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),i=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*i+.1),e.b.scale.setScalar(e.R*1.5*i+.1),e.a.rotation.y+=s*.5,e.b.rotation.y-=s*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(r=>{let o=30+170*n*n;r.scale.set(1,o,1),r.position.y=o/2,r.scale.x=r.scale.z=1+n*2});for(let r=0;r<50;r++){let o=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;O.add.emit(e.c.x+Math.cos(o)*a,1,e.c.z+Math.sin(o)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(O.doShake(.15+n*.7),O.flashLight(new T(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let r=new T(e.c.x,6,e.c.z);G&&G.alive&&Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)<170&&G.damage(5500,G.pos),Je(r,64,100,"crimson",!0),O.addRing(new T(e.c.x,1,e.c.z),16736320,200,1.4),O.addRing(new T(e.c.x,1,e.c.z),16765072,130,1),O.addRing(new T(e.c.x,40,e.c.z),16736320,150,1.1),O.flash(1,"#ffd0a0"),O.doShake(3.5),Mt.boom(5,1),Mt.rumble(3,1);let o=new J(new re(1,1,1,20,1,!0),new Ot({color:new ft(4,1.6,.8),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));o.position.set(e.c.x,250,e.c.z),o.scale.set(30,500,30),It.add(o),e.col=o;for(let a=0;a<9;a++){let l=Math.random()*6.283,h=Math.random()*e.R*1.2,c=new T(e.c.x+Math.cos(l)*h,4+Math.random()*20,e.c.z+Math.sin(l)*h);cn(.1+a*.13,()=>{Je(c,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>It.remove(a))}}}}var Fp={};function Fr(s){return Fp[s]||(Fp[s]=Xp(s))}var qp=!1,Ou=0,Yo=null;function O1(s){Yo||(Yo=new J(new Ce(14,14),new Ot({map:Fr("#ffc850"),transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3.4,2.6,1.1)})),Yo.visible=!1,It.add(Yo));let t=Yo;if(t.visible=qp&&Te&&Dn===1,!t.visible)return;let e=pe.clone().sub(pt.pos).normalize(),n=pt.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),O.flashLight(n,16760912,60,.1),Ou-=s,Ou>0)return;Ou=.11;let i=Math.random()*6.28,r=Math.random()*4.5,o=new T().crossVectors(e,new T(0,1,0)).normalize(),a=new T().crossVectors(o,e),l=n.clone().addScaledVector(o,Math.cos(i)*r).addScaledVector(a,Math.sin(i)*r),h=pe.clone().sub(l).normalize();zr.push({kind:"orb",p:l,v:h.multiplyScalar(560),t:0,life:2.2}),Mt.small(.2),O.burst(l,4,30,"gold",.8)}var zc=[];function k1(){let s=pe.clone(),t=new T(s.x,Math.max(s.y+190,230),s.z),e=Fr("#ffc850"),n=new J(new Ce(1,1).rotateX(-Math.PI/2),new Ot({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),It.add(n);let i=new J(new re(1,1,1,24,1,!0),new Ot({color:new ft(4,3,1.2),transparent:!0,opacity:.8,blending:ae,depthWrite:!1,side:oe})),r=t.y-s.y;i.position.set(s.x,s.y+r/2,s.z),i.scale.set(.1,r,.1),i.visible=!1,It.add(i);let o=Re.handPos(2);O.addRing(o,16762960,14,.6,!0),zc.push({tgt:s,top:t,ring:n,col:i,t:0,tick:0,len:r}),Mt.charge(.9,.8)}function G1(s){for(let t=zc.length-1;t>=0;t--){let e=zc[t];e.t+=s;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=s*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,O.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let i=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(i,e.len,i),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=s,O.doShake(.8),O.flashLight(e.tgt,16760912,300,.1);for(let r=0;r<20;r++){let o=Math.random()*6.28,a=Math.random()*22;O.add.emit(e.tgt.x+Math.cos(o)*a,e.tgt.y+1,e.tgt.z+Math.sin(o)*a,Math.cos(o)*25,15+Math.random()*30,Math.sin(o)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,vt.blast(e.tgt,27,62),O.explosion(e.tgt,11,"gold"),Math.random()<.3&&O.addFire(new T(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),G&&G.alive&&G.contains(e.tgt,28)&&G.damage(1500*s,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(It.remove(e.ring,e.col),zc.splice(t,1))}}var Fc=[];function V1(){let s=pe.clone(),t=120,e=new Ce(10,26),n=new Ot({color:new ft(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:ae,depthWrite:!1,side:oe}),i=[];for(let a=0;a<28;a++){let l=new J(e,n);l.visible=!1,It.add(l),i.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let r=Fr("#9ae8ff"),o=new J(new Ce(1,1).rotateX(-Math.PI/2),new Ot({map:r,transparent:!0,blending:ae,depthWrite:!1,color:new ft(2.4,3,3.4),opacity:0,side:oe}));o.position.set(s.x,Math.max(.6,.5),s.z),o.scale.setScalar(1),It.add(o),O.addRing(new T(s.x,1,s.z),10152191,t*1.6,1),O.addRing(new T(s.x,1,s.z),16765040,t*1.1,.8),Fc.push({c:s,R:t,t:0,lifted:!1,slammed:!1,shards:i,disc:o}),Mt.charge(1.2,.9)}function W1(s){for(let t=Fc.length-1;t>=0;t--){let e=Fc[t];e.t+=s;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=s*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,vt.fold(e.c,e.R*.95),O.doShake(1.4),Mt.boom(2,.8),O.flash(.3,"#bff"),e.shards.forEach(i=>{i.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(i=>{i.a+=s*i.s*2.2,i.y+=s*14;let r=i.r*(1-Math.max(0,e.t-1.5)*.9);i.m.position.set(e.c.x+Math.cos(i.a)*r,20+i.y,e.c.z+Math.sin(i.a)*r),i.m.rotation.set(.3,-i.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let i=0;i<40;i++){let r=Math.random()*6.28,o=Math.random()*e.R;O.add.emit(e.c.x+Math.cos(r)*o,10+Math.random()*80,e.c.z+Math.sin(r)*o,-Math.sin(r)*25,10,Math.cos(r)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,vt.slam(e.c,e.R*1.15,95),O.doShake(2.6),O.flash(.5,"#fff"),Mt.boom(5,1),Mt.rumble(2,1),O.explosion(new T(e.c.x,4,e.c.z),36,"gold"),O.addRing(new T(e.c.x,1,e.c.z),16777215,e.R*2,1),G&&G.alive&&Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)<e.R+60&&G.damage(2600,G.pos),e.shards.forEach(i=>It.remove(i.m))),e.t>3.4&&(It.remove(e.disc),Fc.splice(t,1))}}var Bc=[];function X1(){let s=pe.clone(),t=vt.rewind(s,150);O.addRing(new T(s.x,1,s.z),16765040,150,1.4),O.addRing(new T(s.x,1,s.z),16777215,110,1),O.flash(.35,"#ffe9a0"),Mt.charge(1.4,.8),Wn=Math.min(Ur,Wn+300),Bc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function q1(s){for(let t=Bc.length-1;t>=0;t--){let e=Bc[t];e.t+=s;for(let n=0;n<60&&e.list.length;n++){let[i,r]=e.list[Math.random()*e.list.length|0],o=r*3;i.state[r]===4&&O.add.emit(i.p[o],i.p[o+1],i.p[o+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&Bc.splice(t,1)}}var fs=(()=>{let s=new se,t=new J(new Nn(10,2),new Ot({color:new ft(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:ae,depthWrite:!1})),e=new J(new Ce(26,26),new Ot({color:new ft(3,2.4,1.2),transparent:!0,opacity:.85,blending:ae,depthWrite:!1,side:oe}));return s.add(t,e),s.userData={sph:t,man:e},s.visible=!1,It.add(s),s})(),ku=0;function Y1(){mi=6.5,fs.userData.man.material.map=Fr("#ffc850"),fs.userData.man.material.needsUpdate=!0,O.addRing(pt.pos.clone(),16762960,40,.6),O.flash(.25,"#ffe9a0"),Mt.charge(.8,.8)}function Z1(s){if(mi>0){mi-=s,fs.visible=!0,fs.position.copy(pt.pos);let t=fs.userData,e=new T(-Math.sin(pt.yaw),0,-Math.cos(pt.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,pt.yaw,performance.now()*.0015),t.sph.rotation.y+=s,t.sph.material.opacity=(mi<1?mi:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,mi)*.85,ku-=s,ku<=0&&(ku=.55,O.addRing(pt.pos.clone(),16762960,30,.5)),G&&G.alive)for(let n=G.orbs.length-1;n>=0;n--){let i=G.orbs[n];i.m.position.distanceTo(pt.pos)<34&&(O.explosion(i.m.position.clone(),8,"gold",{noRing:!0}),G.damage(700,G.pos),It.remove(i.m),G.orbs.splice(n,1),Mt.zap(.5))}}else fs.visible=!1}var Hc=[];function J1(){let s=pe.clone(),t=new T(s.x,Math.max(s.y+280,330),s.z),e=Fr("#ffc850"),n=new J(new Ce(1,1).rotateX(-Math.PI/2),new Ot({map:e,transparent:!0,blending:ae,depthWrite:!1,side:oe,color:new ft(3.2,2.6,1.2),opacity:0})),i=new J(new qe(1,40).rotateX(-Math.PI/2),new Ot({color:0,side:oe})),r=new J(new dn(1,1.35,48).rotateX(-Math.PI/2),new Ot({color:new ft(4.2,3,1.1),transparent:!0,blending:ae,depthWrite:!1,side:oe}));[n,i,r].forEach(o=>{o.position.copy(t),It.add(o)}),i.position.y-=.5,Hc.push({c:s,top:t,ring:n,core:i,corona:r,t:0,next:1.2,n:0,onBoss:hn}),Mt.charge(1.4,1),Mt.rumble(5,.8),O.doShake(.6)}function $1(s){for(let t=Hc.length-1;t>=0;t--){let e=Hc[t];e.t+=s;let n=Math.min(1,e.t/1.2),i=1-(1-n)**3;e.ring.scale.setScalar(250*i+1),e.ring.rotation.y+=s*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*i+1),e.corona.scale.setScalar(70*i+1),e.corona.rotation.y-=s*.4,e.corona.material.opacity=e.ring.material.opacity;for(let r=0;r<6;r++){let o=Math.random()*6.28;O.add.emit(e.top.x+Math.cos(o)*72*i,e.top.y,e.top.z+Math.sin(o)*72*i,Math.cos(o)*10,-10,Math.sin(o)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(O.flashLight(new T(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let r;if(e.onBoss&&G&&G.alive){let h=new T(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();r=G.pos.clone().addScaledVector(h,G.R*.9)}else{let h=Math.random()*6.28,c=Math.sqrt(Math.random())*105;r=new T(e.c.x+Math.cos(h)*c,0,e.c.z+Math.sin(h)*c);let u=vt.raycast(new T(r.x,400,r.z),new T(0,-1,0),450,3);u&&r.copy(u.point)}let o=e.top.y-r.y,a=new J(new re(7,7,o,14,1,!0),new Ot({color:new ft(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));a.position.set(r.x,r.y+o/2,r.z),It.add(a),cn(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),Je(r.clone(),23,70,"gold",!0)}if(e.cols)for(let r=e.cols.length-1;r>=0;r--){let o=e.cols[r];o.t+=s,o.m.material.opacity=Math.max(0,.9-o.t*2.8),o.t>.4&&(It.remove(o.m),e.cols.splice(r,1))}if(!e.done&&e.t>4.9){e.done=!0;let r=e.onBoss&&G&&G.alive?G.pos.clone():new T(e.c.x,8,e.c.z);Je(r,60,110,"gold",!0),O.addRing(new T(e.c.x,1,e.c.z),16765040,200,1.4),O.addRing(new T(e.c.x,1,e.c.z),16777215,130,1),O.flash(.9,"#fff3c0"),O.doShake(3),Mt.boom(5,1),e.onBoss&&G&&G.alive&&G.damage(4500,G.pos)}e.t>6.2&&(It.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(r=>It.remove(r.m)),Hc.splice(t,1))}}var Yp=!1,Gu=0,Ii=[2.4,3.2,4.6];function K1(s){if(!Yp||!Te||(Gu-=s,Gu>0))return;Gu=.1;let t;if(hn&&G&&G.alive){let n=new T(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=G.pos.clone().addScaledVector(n,G.R*.95)}else{t=pe.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=vt.raycast(new T(t.x,500,t.z),new T(0,-1,0),520,3);n&&t.copy(n.point)}let e=new T(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);O.addBolt(e,t,Ii,.2,0,.06,1.1),O.addBolt(Re.handPos(Math.random()<.5?0:1),Re.handPos(2).add(new T((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Ii,.12,0,.2,.5),vt.blast(t,9,40),O.explosion(t,6,"bolt",{noRing:!0}),O.flashLight(t,8961023,120,.15),O.doShake(.25),G&&G.alive&&G.contains(t,14)&&G.damage(48,t),Math.random()<.4&&Mt.zap(.35)}var Oc=[];function Q1(){let s=Re.handPos(1),t=pe.clone(),e=t.clone().sub(s),n=e.length();e.normalize();let i=Nu();i.scale.setScalar(2.6),i.position.copy(s),It.add(i),Re.hammer&&(Re.hammer.visible=!1),Oc.push({m:i,dir:e,dist:n,travel:0,back:!1,t:0}),Mt.whoosh(.8)}function j1(s){for(let t=Oc.length-1;t>=0;t--){let e=Oc[t],n=e.m.position;if(e.t+=s,e.back){let i=Re.handPos(1).sub(n),r=i.length();n.addScaledVector(i.normalize(),Math.min(r,520*s)),e.m.rotateY(s*20),O.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),r<4&&(It.remove(e.m),Oc.splice(t,1),Re.hammer&&(Re.hammer.visible=!0),O.burst(Re.handPos(1),12,40,"bolt",1.5))}else{let i=420*s,r=3,o=!1;for(let a=0;a<r&&!o;a++)n.addScaledVector(e.dir,i/r),e.travel+=i/r,(n.y<=1||vt.solidAt(n.x,n.y,n.z)!==null||G&&G.alive&&G.contains(n)||e.travel>=e.dist)&&(o=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new T(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)O.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&O.addBolt(n.clone(),n.clone().add(new T((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Ii,.1,0,.1,.4),o){let a=n.clone();Je(a,30,90,"bolt",!0),O.addRing(new T(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),O.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let h=vt.randomTarget(a,70);h&&(O.addBolt(a,h,Ii,.3,l*.05,.1,1),cn(l*.05,()=>{vt.blast(h,11,45),O.explosion(h,7,"bolt")}))}e.back=!0,Mt.zap(1)}}}}var kc=[];function t_(){kc.push({c:pe.clone(),t:0,dur:6.5,tick:0,boss:hn}),Mt.rumble(6.5,.8),Mt.whoosh(.8)}function e_(s){for(let t=kc.length-1;t>=0;t--){let e=kc[t];e.t+=s,e.tick-=s;let n=Math.max(e.c.y+230,260),i=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let r=0;r<30;r++){let o=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;O.smoke.emit(e.c.x+Math.cos(o)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(o)*a,-Math.sin(o)*18,0,Math.cos(o)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*i,.3,0)}if(Math.random()<.3&&O.flashLight(new T(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let r;if(e.boss&&G&&G.alive&&Math.random()<.6){let o=new T(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();r=G.pos.clone().addScaledVector(o,G.R*.95)}else{let o=Math.random()*6.28,a=Math.sqrt(Math.random())*125;r=new T(e.c.x+Math.cos(o)*a,0,e.c.z+Math.sin(o)*a);let l=vt.raycast(new T(r.x,480,r.z),new T(0,-1,0),500,3);l&&r.copy(l.point)}O.addBolt(new T(r.x+(Math.random()-.5)*40,n,r.z+(Math.random()-.5)*40),r,Ii,.25,0,.07,1.3),Je(r,14,52,"bolt",!1),Mt.zap(.5*Pi(r))}e.t>=e.dur&&kc.splice(t,1)}}var Gc=[];function n_(){let s=pt.pos.clone();Gc.push({c:s,t:0,dur:1.1,R:0,maxR:260,hit:!1}),O.addRing(new T(s.x,1,s.z),13625599,260,1.1),O.addRing(new T(s.x,1,s.z),7842559,200,.9),O.addRing(s.clone(),16777215,120,.7,!0),O.explosion(s.clone(),14,"bolt"),O.flash(.7,"#fff"),O.doShake(2.2),Mt.boom(4,1),Mt.zap(1)}function i_(s){for(let t=Gc.length-1;t>=0;t--){let e=Gc[t];e.t+=s;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),vt.shockBand(e.c,n-3,e.R+5,700,62);for(let i=0;i<80;i++){let r=Math.random()*6.28;O.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*140,e.c.z+Math.sin(r)*e.R,Math.cos(r)*30,6,Math.sin(r)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&O.addBolt(new T(e.c.x,e.c.y,e.c.z),new T(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Ii,.12,0,.12,.8),G&&G.alive&&!e.hit&&Math.abs(Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)-e.R)<G.R&&(e.hit=!0,G.damage(3500,G.pos),O.explosion(G.pos.clone().setY(G.pos.y-60),28,"bolt")),O.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&Gc.splice(t,1)}}var Vc=null;function s_(){Vc={t:0,dur:.38,dir:wn.clone().normalize(),bossHit:!1},Ji=.55,Mt.zap(1),Mt.whoosh(1),O.flash(.35,"#cfe8ff")}function r_(s){if(Ji=Math.max(0,Ji-s),!Vc)return;let t=Vc;t.t+=s;let e=pt.pos.clone();pt.pos.addScaledVector(t.dir,720*s),pt.pos.y=Math.max(3,pt.pos.y),pt.vel.copy(t.dir).multiplyScalar(60),O.addBolt(e,pt.pos.clone(),Ii,.35,0,.1,1.5),O.addBolt(e.clone().add(new T(0,2,0)),pt.pos.clone().add(new T((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Ii,.25,0,.2,1);let n=pt.pos.clone();n.y=Math.max(n.y-6,4),vt.blast(n,18,55),O.explosion(n,8,"bolt",{noRing:!0}),O.doShake(.9),G&&G.alive&&!t.bossHit&&G.contains(pt.pos,10)&&(t.bossHit=!0,G.damage(1800,pt.pos)),t.t>=t.dur&&(Vc=null)}var Wc=[];function o_(){let s=pe.clone(),t=new J(new re(1,1,1,24,1,!0),new Ot({color:new ft(4,5,6),transparent:!0,opacity:.95,blending:ae,depthWrite:!1,side:oe}));t.scale.set(1,700,1),t.position.set(s.x,s.y+350,s.z),t.visible=!1,It.add(t);let e=new J(new dn(48,54,48).rotateX(-Math.PI/2),new Ot({color:new ft(1.6,2.6,4.4),transparent:!0,blending:ae,depthWrite:!1}));e.position.set(s.x,Math.max(s.y,0)+1,s.z),It.add(e),Wc.push({c:s,col:t,mark:e,t:0,done:!1,onBoss:hn}),Mt.charge(1.9,1),Mt.rumble(3,1)}function a_(s){for(let t=Wc.length-1;t>=0;t--){let e=Wc[t];if(e.t+=s,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(It.remove(e.col),Wc.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=s;for(let i=0;i<3;i++){let r=Math.random()*6.28,o=Math.random()*120;O.addBolt(new T(e.c.x+Math.cos(r)*o,380,e.c.z+Math.sin(r)*o),new T(e.c.x+Math.cos(r)*o*.6,e.c.y+250,e.c.z+Math.sin(r)*o*.6),Ii,.12,0,.12,.8)}if(O.flashLight(new T(e.c.x,200,e.c.z),8961023,300*n,.1),O.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,It.remove(e.mark),Je(e.c.clone(),72,125,"bolt",!0),O.addRing(new T(e.c.x,1,e.c.z),13625599,220,1.3),O.addRing(new T(e.c.x,1,e.c.z),16777215,140,.9),O.addRing(new T(e.c.x,60,e.c.z),10079487,160,1),O.flash(1,"#e8f4ff"),O.doShake(3.5),Mt.boom(6,1),Mt.zap(1),e.onBoss&&G&&G.alive&&G.damage(5e3,G.pos);for(let i=0;i<22;i++){let r=vt.randomTarget(e.c,170);r&&(O.addBolt(e.c.clone().setY(e.c.y+6),r,Ii,.4,i*.05,.12,1.4),cn(i*.05,()=>{Je(r.clone(),12,45,"bolt",!1)}))}}}}}var Qo=[3.6,.5,1.1],Zp=!1,Vu=0,Jp=!1,Wu=0;function Br(){let s=new T(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return G.pos.clone().addScaledVector(s,G.R*.95)}function gs(s,t){let e=new T(s,0,t),n=vt.raycast(new T(s,500,t),new T(0,-1,0),520,3);return n&&e.copy(n.point),e}function l_(s){if(!Zp||!Te||(Vu-=s,Vu>0))return;Vu=.3;let t=hn&&G&&G.alive?G.pos.clone():pe.clone();for(let e=0;e<3;e++){let n=Re.handPos(e%2),i=t.clone().sub(n).normalize(),r=e*2.09+Math.random(),o=new T().crossVectors(i,new T(0,1,0)).normalize(),a=new T().crossVectors(o,i);zr.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:i,side:o,up:a,ph:r,t:0,life:2.4,tgt:t})}Mt.whoosh(.25)}var Xc=[];function c_(){let s=pe.clone();s.y=Math.max(s.y,30)+25;let t=new J(new Yt(1,24,16),new Ot({color:new ft(3.6,.3,.9),transparent:!0,opacity:.7,blending:ae,depthWrite:!1}));t.position.copy(s),It.add(t),Xc.push({c:s,m:t,t:0,dur:2.8}),Mt.charge(2,.8),Mt.rumble(3,.6)}function h_(s){for(let t=Xc.length-1;t>=0;t--){let e=Xc[t];e.t+=s;let n=e.t/e.dur;u_(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),vt.pull(e.c,120,s,1.1,12);for(let i=0;i<4;i++){let r=Math.random()*6.28,o=40+Math.random()*70,a=(Math.random()-.5)*60;O.add.emit(e.c.x+Math.cos(r)*o,e.c.y+a,e.c.z+Math.sin(r)*o,-Math.cos(r)*60,-a*.5,-Math.sin(r)*60,.7,3,.3,Qo,[.5,0,.1],.9,.2,0)}O.doShake(.25+n*.5),O.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(It.remove(e.m),Je(e.c.clone(),58,105,"crimson",!0),O.addRing(new T(e.c.x,2,e.c.z),16724064,190,1.1),O.addRing(e.c.clone(),16777215,120,.7,!0),O.flash(.8,"#ffb0c0"),O.doShake(3),Mt.boom(5,1),G&&G.alive&&G.contains(e.c,70)&&G.damage(1500,e.c),Xc.splice(t,1))}}function u_(s,t){s.scale.setScalar(t)}var qc=[];function d_(){qc.push({t:0,tick:0,dur:4.5,c:pe.clone(),onBoss:hn}),Mt.charge(1,.8)}var Ac=[];function f_(s){for(let t=qc.length-1;t>=0;t--){let e=qc[t];if(e.t+=s,e.tick-=s,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&G&&G.alive?Br():gs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),i=Math.random()*6.28,r=pt.pos.clone().add(new T(Math.cos(i)*6,8+Math.random()*5,Math.sin(i)*6));Ac.push({p:r,tgt:n,v:new T(Math.cos(i)*80,120,Math.sin(i)*80),t:0}),Mt.zap(.3)}e.t>=e.dur+3&&qc.splice(t,1)}for(let t=Ac.length-1;t>=0;t--){let e=Ac[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,s*(2+e.t*4))),e.p.addScaledVector(e.v,s);for(let r=0;r<4;r++)O.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,Qo,[.5,0,.1],.9,1,0);(i<10||e.t>4)&&(Je(e.tgt.clone(),18,65,"crimson",!1),G&&G.alive&&G.contains(e.tgt,12)&&G.damage(260,e.tgt),Mt.zap(.4*Pi(e.tgt)),Ac.splice(t,1))}}function p_(){let s=pe.clone();vt.fold(s,135),O.addRing(new T(s.x,2,s.z),16724064,135,.7),O.flash(.3,"#ffb0c0"),O.doShake(1.4),Mt.boom(2,.8);for(let t=0;t<6;t++)O.addBolt(Re.handPos(2),new T(s.x+(Math.random()-.5)*120,s.y+20+Math.random()*40,s.z+(Math.random()-.5)*120),Qo,.4,t*.05,.12,1.2);cn(.9,()=>{vt.slam(s,160,100),O.addRing(new T(s.x,2,s.z),16777215,190,1),O.explosion(new T(s.x,4,s.z),20,"crimson"),O.flash(.5,"#fff"),O.doShake(2.8),Mt.boom(5,1),Mt.rumble(2,1),G&&G.alive&&G.contains(s,100)&&G.damage(1500,s)})}function m_(){mi=5.5,fs.userData.man.material.map=Fr("#ff3060"),fs.userData.man.material.needsUpdate=!0,O.addRing(pt.pos.clone(),16724064,40,.6),O.flash(.25,"#ffb0c0"),Mt.charge(.8,.8)}var Yc=[];function g_(){let s=pt.pos.clone(),t=new J(new Yt(1,32,20),new Ot({color:new ft(3.2,.25,.7),transparent:!0,opacity:.45,blending:ae,depthWrite:!1,side:oe}));t.position.copy(s),It.add(t),vt.blast(new T(s.x,4,s.z),90,110),Yc.push({c:s,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),O.addRing(new T(s.x,1,s.z),16724064,280,1.5),O.addRing(s.clone(),16777215,150,.8,!0),O.explosion(s.clone(),14,"crimson"),O.flash(.9,"#ff9ab0"),O.doShake(3),Mt.boom(6,1),Mt.charge(1.2,1)}function x_(s){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t];e.t+=s;let n=e.R,i=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-i)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-i),vt.shockBand(e.c,n-3,e.R+5,800,64),O.doShake(1.2*(1-i)+.1);for(let r=0;r<60;r++){let o=Math.random()*6.28;O.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*120,e.c.z+Math.sin(o)*e.R,Math.cos(o)*25,8,Math.sin(o)*25,.5,5,.3,Qo,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let r=Math.random()*6.28;O.addBolt(e.c.clone(),new T(e.c.x+Math.cos(r)*e.R,3,e.c.z+Math.sin(r)*e.R),Qo,.15,0,.12,1)}G&&G.alive&&!e.hit&&Math.abs(Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)-e.R)<G.R&&(e.hit=!0,G.damage(5e3,G.pos)),e.t>=e.dur&&(It.remove(e.m),Yc.splice(t,1))}}var $p=[[3.4,1,3.8],[3.6,2.6,.6]];function y_(s){if(!Jp||!Te||(Wu-=s,Wu>0))return;Wu=.38;let t=Re.handPos(2).add(new T(0,1,0)),e=(hn&&G&&G.alive?G.pos.clone():pe.clone()).sub(t).normalize(),n=new T().crossVectors(e,new T(0,1,0)).normalize(),i=new T().crossVectors(n,e);for(let r=-3;r<=3;r++){let o=e.clone().addScaledVector(n,r*.07).addScaledVector(i,(Math.random()-.5)*.08).normalize();zr.push({kind:"shard",p:t.clone(),v:o.multiplyScalar(620),t:0,life:1.6,c:r%2?0:1})}O.burst(t,10,60,"violet",1.2),Mt.boom(.6,.5),O.doShake(.35)}var Zc=[];function M_(){let s=pe.clone(),t=new J(new Nn(16,2),new $t({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(s.x-160,Math.max(s.y,0)+520,s.z-90),It.add(t),Zc.push({m:t,c:s,v:s.clone().sub(t.position).normalize().multiplyScalar(340)}),Mt.rumble(3,.8),Mt.whoosh(1)}function __(s){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t],n=e.m.position;n.addScaledVector(e.v,s),e.m.rotation.x+=s,e.m.rotation.y+=s*.6;for(let i=0;i<8;i++)O.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let i=0;i<2;i++)O.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(O.flashLight(n,16740400,400,.1),n.y<=5||vt.solidAt(n.x,n.y,n.z)!==null||G&&G.alive&&G.contains(n,4)){let i=n.clone();It.remove(e.m),Zc.splice(t,1),Je(i,85,140,"fire",!0),O.addRing(new T(i.x,2,i.z),16752720,260,1.3),O.addRing(new T(i.x,2,i.z),16777215,150,.9),O.flash(1,"#ffe0b0"),O.doShake(4),Mt.boom(6,1),Mt.rumble(3,1)}}}var Jc=[];function v_(){let s=pt.pos.clone();s.y=2,Jc.push({c:s,t:0,dur:.8,R:0,maxR:190,hit:!1}),O.addRing(new T(s.x,1,s.z),12607743,190,.8),O.addRing(new T(s.x,1,s.z),16765024,130,.6),O.explosion(new T(s.x,3,s.z),16,"violet"),O.doShake(3),Mt.boom(5,1),Mt.rumble(2,1),vt.slam(s,120,60)}function E_(s){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t];e.t+=s;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),vt.shockBand(e.c,n-3,e.R+4,400,72);for(let i=0;i<40;i++){let r=Math.random()*6.28;O.dust(e.c.x+Math.cos(r)*e.R,2,e.c.z+Math.sin(r)*e.R,1,10)}G&&G.alive&&!e.hit&&Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)-e.R<G.R&&G.pos.y<260&&(e.hit=!0,G.damage(2500,G.pos)),O.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&Jc.splice(t,1)}}function S_(){let s=0;for(let t=0;t<14;t++){let e=vt.randomTarget(pt.pos,140);e&&(s++,cn(t*.06,()=>{O.addBolt(e,pt.pos.clone().add(new T(0,4,0)),$p[t%2],.4,0,.1,1.2),vt.blast(e,14,50),O.explosion(e,8,"violet"),Mt.zap(.3)}))}Wn=Math.min(Ur,Wn+120+s*22),O.addRing(pt.pos.clone(),12607743,150,.9),O.flash(.35,"#e0b0ff"),Mt.charge(.9,.9),G&&G.alive&&G.contains(pt.pos,160)&&G.damage(900,G.pos)}function b_(){let s=pe.clone();for(let t=0;t<16;t++){let e=gs(s.x+(Math.random()-.5)*210,s.z+(Math.random()-.5)*210),n=new T(e.x+60,e.y+400,e.z+40);cn(t*.12,()=>{O.addBolt(n,e,$p[t%2],.25,0,.03,2),Mt.whoosh(.3)}),cn(t*.12+.25,()=>{Je(e.clone(),24,78,"violet",!1),G&&G.alive&&G.contains(e,10)&&G.damage(350,e)})}}function w_(){Mt.charge(1.4,1),Mt.rumble(2,1),O.flash(.4,"#ffe9a0"),O.addRing(pt.pos.clone(),16765514,60,1.2),cn(1.2,()=>{let s=pt.pos.clone(),t=vt.snap(s,420,.5);O.flash(1,"#fff"),O.doShake(3),Mt.boom(6,1),O.addRing(new T(s.x,2,s.z),16765514,420,1.6),O.addRing(s.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,i]=t[e],r=i*3;O.dust(n.p[r],n.p[r+1],n.p[r+2],1,8),O.add.emit(n.p[r],n.p[r+1],n.p[r+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}cn(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);O.flash(.4,"#ffe9a0")}),G&&G.alive&&G.damage(G.hp*.3+1500,G.pos)})}var Zi=[],Kp=0,Xu=new $t({color:15249482,roughness:.7}),qu=new $t({color:3832789,roughness:.8}),T_=new $t({color:15782576,roughness:.7});function R_(){let s=new se,t=(n,i,r,o,a,l=s)=>{let h=new J(n,i);return h.position.set(r,o,a),l.add(h),h};t(new Bt(2,2.6,1.1),Xu,0,4.1,0),t(new Yt(.8,12,10),T_,0,6,0),t(new Bt(1.7,.3,.2),qu,0,4.6,.58);let e=(n,i,r,o,a)=>{let l=new se;return l.position.set(n,i,0),s.add(l),t(new Bt(r,o,r),a,0,-o/2,0,l),l};return t(new Yt(.35,8,8),new Ot({color:new ft(1,3,1.5)}),0,8.2,0),s.scale.setScalar(1.8),s.userData={armL:e(-1.35,5.2,.6,2.4,Xu),armR:e(1.35,5.2,.6,2.4,Xu),legL:e(-.5,2.8,.75,2.8,qu),legR:e(.5,2.8,.75,2.8,qu)},s}function A_(s,t){for(let e of vt.sets){let n=e.p;for(let i=0;i<e.n;i++){if(e.state[i]!==0)continue;let r=i*3;if(Math.abs(n[r]-s)<9&&Math.abs(n[r+2]-t)<9&&n[r+1]>-5)return!0}}return!1}function ch(s=6){for(let t=0;t<s&&Zi.length<40;t++){let e=null;for(let i=0;i<30&&!e;i++){let r=Math.random()*6.28,o=35+Math.random()*70,a=pt.pos.x+Math.cos(r)*o,l=pt.pos.z+Math.sin(r)*o;(vt.onLand(a,l)||Math.hypot(pt.pos.x,pt.pos.z)>1400)&&vt.solidAt(a,3,l)===null&&vt.solidAt(a,9,l)===null&&!A_(a,l)&&(e=new T(a,0,l))}if(!e)continue;let n=R_();n.position.copy(e),It.add(n),Zi.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new T,spin:new T,rest:0}),O.burst(e.clone().setY(4),14,30,"cyan",1.2),O.addRing(e.clone().setY(.5),6741503,10,.5)}Mt.select(),rh()}function rh(){let s=he("dum");s&&(s.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${Zi.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${Kp}`)}function C_(s,t,e=40){if(s.dead)return;s.dead=!0,Kp++;let n=s.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),s.v.set(n.x*e,25+e*.4,n.z*e),s.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),s.pos.y=Math.max(s.pos.y,1),O.burst(s.pos.clone().setY(s.pos.y+6),16,50,"fire",1.4),Mt.small(.5),rh()}function Lr(s,t){for(let e of Zi)!e.dead&&s(e)&&C_(e,Bs,t)}var Bs=new T;{let s=vt.blast.bind(vt),t=vt.shockBand.bind(vt),e=vt.pull.bind(vt),n=vt.fold.bind(vt),i=vt.slam.bind(vt),r=vt.snap.bind(vt);vt.blast=(o,a,l)=>(Bs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.y+3-o.y,h.pos.z-o.z)<a*1.1+4,l),qi.blast(o,a),s(o,a,l)),vt.shockBand=(o,a,l,h,c)=>(Bs=o,Lr(u=>{let d=Math.hypot(u.pos.x-o.x,u.pos.z-o.z);return d>=a-4&&d<=l+4},c*.6),qi.band(o,a,l,h),t(o,a,l,h,c)),vt.pull=(o,a,l,h,c,u)=>(Bs=o,Lr(d=>Math.hypot(d.pos.x-o.x,d.pos.z-o.z)<a*.8,20),qi.disc(o,a*.8,Math.min(1,l*1.2)),e(o,a,l,h,c,u)),vt.fold=(o,a)=>(Bs=o,Lr(l=>Math.hypot(l.pos.x-o.x,l.pos.z-o.z)<a,30),qi.disc(o,a,.5),n(o,a)),vt.slam=(o,a,l)=>(Bs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.z-o.z)<a,30),qi.disc(o,a,.5),i(o,a,l)),vt.snap=(o,a,l)=>(Bs=o,Lr(h=>Math.hypot(h.pos.x-o.x,h.pos.z-o.z)<a&&Math.random()<l,6),qi.disc(o,a,l),r(o,a,l))}function P_(s){for(let t=Zi.length-1;t>=0;t--){let e=Zi[t],n=e.m.userData;if(e.t+=s,e.dead)e.v.y-=90*s,e.pos.addScaledVector(e.v,s),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*s,e.m.rotation.z+=e.spin.z*s,e.m.position.copy(e.pos),e.rest+=s,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(It.remove(e.m),Zi.splice(t,1),rh());else{e.turn-=s,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let i=9,r=e.pos.x+Math.sin(e.yaw)*i*s,o=e.pos.z+Math.cos(e.yaw)*i*s;(vt.onLand(r,o)||Math.hypot(r,o)>1400)&&vt.solidAt(r,3,o)===null&&vt.solidAt(r,9,o)===null?(e.pos.x=r,e.pos.z=o):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-pt.pos.x,e.pos.z-pt.pos.z)>900&&(It.remove(e.m),Zi.splice(t,1),rh())}}}var hh=[1.5,3.4,4.6],I_=[4,3,1],Qp=!1,Yu=0,Bp=0;function L_(s){if(!Qp||!Te||(Yu-=s,Yu>0))return;Yu=.04,Bp^=1;let t=hn&&G&&G.alive?Br():pe.clone().add(new T((Math.random()-.5)*14,0,(Math.random()-.5)*14));O.addBolt(Re.handPos(Bp),t,I_,.05,0,.004,.7),vt.blast(t,6.5,34),O.burst(t,3,40,"gold",.6),O.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),O.doShake(.08),G&&G.alive&&G.contains(t,14)&&G.damage(30,t),Math.random()<.35&&Mt.small(.25)}var $c=[];function D_(){let s=pe.clone(),t=hn;for(let e=0;e<14;e++)cn(e*.07,()=>{let n=t&&G&&G.alive?Br():gs(s.x+(Math.random()-.5)*150,s.z+(Math.random()-.5)*150),i=e%2?1:-1,r=Re.handPos(e%2).add(new T(0,3,0));$c.push({p:r,tgt:n,v:new T(i*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),Mt.whoosh(.3)})}function N_(s){for(let t=$c.length-1;t>=0;t--){let e=$c[t];e.t+=s;let n=e.tgt.clone().sub(e.p),i=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,s*(1.5+e.t*5))),e.p.addScaledVector(e.v,s),O.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let r=.5;O.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[r,r,r],[r*.6,r*.6,r*.6],.5,.5,0),(i<9||e.t>4||vt.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&(Je(e.p.clone(),17,64,"fire",!1),G&&G.alive&&G.contains(e.p,8)&&G.damage(230,e.p),Mt.small(.5*Pi(e.p)),$c.splice(t,1))}}var Kc=[];function U_(){let s=Math.random()*3.14,t=new T(Math.cos(s),0,Math.sin(s)),e=pe.clone(),n=new J(new re(1,1,1,16,1,!0),new Ot({color:new ft(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:ae,depthWrite:!1,side:oe}));n.scale.set(5,900,5),n.visible=!1,It.add(n);let i=new J(new Ce(1,1).rotateX(-Math.PI/2),new Ot({color:new ft(.4,1.2,1.8),transparent:!0,opacity:.6,blending:ae,depthWrite:!1}));i.scale.set(280,1,10),i.position.set(e.x,Math.max(e.y,0)+1.5,e.z),i.rotation.y=-s,It.add(i),Kc.push({c:e,dir:t,col:n,warn:i,t:0,ph:0,hit:0}),Mt.charge(1,.9)}function z_(s){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];if(e.t+=s,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,It.remove(e.warn),O.flash(.3,"#cfeaff"),Mt.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),i=gs(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(i.x,i.y+450,i.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,vt.blast(i,19,72),Je(i.clone(),12,40,"cyan",!1),O.addBolt(new T(i.x,i.y+25,i.z),i,hh,.1,0,.3,1),O.doShake(.6),O.flashLight(i,6741503,300,.1);for(let r=0;r<6;r++)O.add.emit(i.x+(Math.random()-.5)*14,i.y+1,i.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);G&&G.alive&&G.contains(i,20)&&(e.hit-=s,e.hit<=0&&(e.hit=.1,G.damage(320,i))),e.t>3.4&&(It.remove(e.col),Kc.splice(t,1))}}var Qc=[];function F_(){let s=[];for(let t=0;t<5;t++){let e=new se,n=new J(new Yt(1.1,10,8),new $t({color:14673906,metalness:1,roughness:.2})),i=new J(new Yt(.5,8,8),new Ot({color:new ft(1.5,3.4,4.6)}));i.position.z=.9,e.add(n,i);let r=new J(new _e(1.7,.12,6,20),new Ot({color:new ft(1.5,3.4,4.6)}));r.rotation.x=Math.PI/2,e.add(r),It.add(e),s.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}Qc.push({group:s,t:0,dur:9,c:pe.clone(),onB:hn}),O.addRing(pt.pos.clone(),6741503,40,.6),Mt.charge(.8,.8)}function B_(s){for(let t=Qc.length-1;t>=0;t--){let e=Qc[t];e.t+=s;let n=e.t>e.dur-.6;for(let i of e.group)if(i.a+=s*1.8,i.g.position.set(pt.pos.x+Math.cos(i.a)*16,pt.pos.y+9+Math.sin(i.a*2)*3,pt.pos.z+Math.sin(i.a)*16),i.g.rotation.y+=s*4,i.tick-=s,i.tick<=0&&!n){i.tick=.3+Math.random()*.2;let r=e.onB&&G&&G.alive?Br():gs(pe.x+(Math.random()-.5)*160,pe.z+(Math.random()-.5)*160);O.addBolt(i.g.position.clone(),r,hh,.12,0,.03,1.2),vt.blast(r,10,42),O.explosion(r,6,"cyan",{noRing:!0}),G&&G.alive&&G.contains(r,12)&&G.damage(90,r),Mt.zap(.2*Pi(r))}if(e.t>=e.dur){for(let i of e.group)It.remove(i.g),O.burst(i.g.position,10,30,"cyan",1);Qc.splice(t,1)}}}function H_(){let s=new T(wn.x,0,wn.z).normalize(),t=pe.clone();for(let e=0;e<14;e++){let n=gs(t.x+s.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+s.z*(e-6.5)*20+(Math.random()-.5)*8),i=new T(n.x-s.x*40,n.y+330,n.z-s.z*40);cn(e*.11,()=>{O.addBolt(i,n,[4,2.2,.6],.3,0,.01,1.6),Mt.whoosh(.25)}),cn(e*.11+.3,()=>{Je(n.clone(),28,88,"fire",e===13),G&&G.alive&&G.contains(n,14)&&G.damage(420,n)})}O.addBolt(new T(t.x-s.x*500,t.y+360,t.z-s.z*500),new T(t.x+s.x*500,t.y+360,t.z+s.z*500),hh,1.6,0,0,.8)}var jc=[];function O_(){let s=(n,i)=>new J(new re(n,n,1,16,1,!0),new Ot({color:new ft(1.6,3.4,4.6),transparent:!0,opacity:i,blending:ae,depthWrite:!1,side:oe})),t=s(2.6,.95),e=s(6,.35);t.visible=e.visible=!1,It.add(t,e),jc.push({a:t,b:e,t:0,tick:0,onB:hn}),Mt.charge(1.3,1),O.flash(.2,"#aef")}function k_(s){for(let t=jc.length-1;t>=0;t--){let e=jc[t];e.t+=s;let n=Re.handPos(2).add(new T(0,1.2,0)),i=Math.min(1,e.t/1.3);if(e.t<1.3){O.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+i*3,.5,hh,[.2,.5,1],.9,0,0),O.flashLight(n,6741503,80*i,.1),O.doShake(.2*i);continue}let r=e.onB&&G&&G.alive?G.pos.clone():pe.clone(),o=r.clone().sub(n),a=o.length();o.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(o,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new T(0,1,0),o);e.tick-=s,e.tick<=0&&(e.tick=.05,vt.blast(r,22,80),O.explosion(r,11,"cyan",{noRing:!0}),O.flashLight(r,8969727,400,.1),Math.random()<.4&&O.addRing(new T(r.x,r.y+1,r.z),8969727,40,.4),G&&G.alive&&G.contains(r,20)&&G.damage(150,r)),O.doShake(.9),Math.random()<.15&&Mt.zap(.5),e.t>3.4&&(It.remove(e.a,e.b),jc.splice(t,1))}}var jp=!1,Zu=0,Dr=0;function ks(s,t=3,e=14){for(let n=0;n<t;n++)O.smoke.emit(s.x+(Math.random()-.5)*6,s.y+(Math.random()-.5)*6,s.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Cc=[];function G_(s){for(let e=Cc.length-1;e>=0;e--){let n=Cc[e];n.t+=s;let i=n.R;n.R=44*Math.min(1,n.t/.55),vt.shockBand(n.c,i-2,n.R+3,140,38);for(let r=0;r<6;r++){let o=Math.random()*6.28;ks(new T(n.c.x+Math.cos(o)*n.R,3,n.c.z+Math.sin(o)*n.R),1,12)}n.t>=.55&&Cc.splice(e,1)}if(!jp||!Te||(Zu-=s,Zu>0))return;Zu=.2;let t=pe.clone();t.y=Math.max(t.y,1)+1,Cc.push({c:t,t:0,R:0}),O.addRing(t.clone(),13154559,44,.55),O.addRing(t.clone(),4202656,30,.45),O.doShake(.45),Mt.small(.35),G&&G.alive&&G.contains(t,40)&&G.damage(70,t)}var zr=[];function V_(s){for(let t=zr.length-1;t>=0;t--){let e=zr[t];e.t+=s;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*s);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,s);let i=e.p;if(e.kind==="orb")O.add.emit(i.x,i.y,i.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),O.add.emit(i.x,i.y,i.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)O.add.emit(i.x,i.y,i.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else O.add.emit(i.x,i.y,i.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let r=i.y<=1,o=!r&&vt.solidAt(i.x,i.y,i.z)!==null,a=G&&G.alive&&G.contains(i,2);(r||o||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(vt.blast(i,10,44),O.explosion(i,6,"gold",{noRing:!0}),O.flashLight(i,16760912,90,.1),a&&G.damage(55,i)):e.kind==="wisp"?(vt.blast(i,11,46),O.explosion(i,6,"crimson",{noRing:!0}),O.flashLight(i,16719952,90,.1),a&&G.damage(60,i)):(vt.blast(i,9,52),O.explosion(i,5,"violet",{noRing:!0}),a&&G.damage(42,i)),Math.random()<.4&&Mt.small(.3*Pi(i))),zr.splice(t,1))}}function W_(){let s=new T(wn.x,0,wn.z).normalize(),t=new T(pt.pos.x,0,pt.pos.z).addScaledVector(s,30),e=380,n=Math.atan2(s.x,s.z),i=(c,u)=>{let d=new J(new Ce(e,c),new Ot({color:new ft(u,u*.9,u*1.4),transparent:!0,opacity:1,blending:ae,depthWrite:!1,side:oe}));return d.position.copy(t).addScaledVector(s,e/2).setY(Math.max(pt.pos.y,60)),d.rotation.y=n+Math.PI/2,It.add(d),d},r=i(2.2,3.2),o=i(14,.7);Mt.whoosh(1),O.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let c=(performance.now()-a)/900;if(c>=1){It.remove(r,o);return}r.material.opacity=1-c,o.material.opacity=1-c,o.scale.y=1+c*3,requestAnimationFrame(l)};l();let h=[];for(let c=0;c<=28;c++){let u=t.clone().addScaledVector(s,c*e/28);cn(.35+c*.015,()=>{let d=u.clone().setY(55);vt.blast(d,44,95),ks(new T(u.x,20,u.z),4,20),O.explosion(new T(u.x,10,u.z),9,"violet",{noRing:!0}),O.doShake(.6),G&&G.alive&&G.contains(d,20)&&!h.length&&(h.push(1),G.damage(3200,d))})}cn(.35,()=>{Mt.boom(4,1),O.doShake(2)})}var th=[];function X_(){th.push({c:pt.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),O.addRing(new T(pt.pos.x,1,pt.pos.z),9072895,320,4.5),Mt.rumble(4.5,.9),O.flash(.3,"#b8a8ff")}function q_(s){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=s,e.tick-=s;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,vt.snap(e.c,n,.045);for(let i=0;i<6;i++){let r=Math.random()*6.28,o=Math.random()*n;ks(new T(e.c.x+Math.cos(r)*o,8+Math.random()*40,e.c.z+Math.sin(r)*o),1,22)}O.doShake(.4)}G&&G.alive&&!e.hit&&Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)<n+G.R*.5&&(e.hit=!0,G.damage(1500,G.pos)),e.t>=e.dur&&th.splice(t,1)}}function t0(s){Re.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=s,t.material.opacity=s?.35:1,t.material.needsUpdate=!0)})}function Y_(){Dr=4.5,Ji=4.5,t0(!0),O.flash(.3,"#201030"),O.burst(pt.pos,30,60,"violet",2),ks(pt.pos,12,28),Mt.whoosh(1),Mt.charge(.6,.7)}function Z_(s){Dr<=0||(Dr-=s,Ji=Math.max(Ji,Dr>0?.2:0),Math.random()<.8&&ks(pt.pos,1,14),Math.random()<.3&&O.add.emit(pt.pos.x,pt.pos.y,pt.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Dr<=0&&(t0(!1),O.burst(pt.pos,20,50,"violet",1.6)))}var eh=[];function J_(){let s=pe.clone(),t=new T(s.x,Math.max(s.y,0)+170,s.z),e=new se;e.add(new J(new Yt(20,24,18),new Ot({color:0})));let n=new J(new _e(24,1.6,8,48),new Ot({color:new ft(3.4,3,4.6)}));e.add(n);let i=new J(new _e(31,.8,8,48),new Ot({color:new ft(1.6,1.2,3)}));i.rotation.x=1.2,e.add(i),e.position.copy(t),e.scale.setScalar(.1),It.add(e),eh.push({g:e,ring:n,ring2:i,pos:t,c:s,t:0,dur:6,tick:0,onB:hn}),Mt.charge(1.5,1),Mt.rumble(5,.8)}function $_(s){for(let t=eh.length-1;t>=0;t--){let e=eh[t];if(e.t+=s,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=s*2,e.ring2.rotation.z-=s*3,e.ring.rotation.x=Math.sin(e.t)*.3,O.flashLight(e.pos,11176191,200,.1),ks(e.pos,1,24),O.doShake(.3),e.tick-=s,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&G&&G.alive?Br():gs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);O.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),O.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),Je(n.clone(),16,62,"violet",!1),ks(n,3,18),G&&G.alive&&G.contains(n,12)&&G.damage(380,n),Mt.zap(.3*Pi(n))}e.t>=e.dur&&(It.remove(e.g),eh.splice(t,1))}}var nh=[];function K_(){let s=pt.pos.clone(),t=new J(new Yt(1,36,24),new Ot({color:0,transparent:!0,opacity:.88,side:oe}));t.position.copy(s),It.add(t);let e=new J(new Yt(1,36,24),new Ot({color:new ft(1.2,1,2.4),transparent:!0,opacity:.35,blending:ae,depthWrite:!1,side:Ye}));e.position.copy(s),It.add(e),nh.push({c:s,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),Mt.charge(1.5,1),Mt.rumble(4,1),O.flash(.5,"#150020"),O.doShake(2)}function Q_(s){for(let t=nh.length-1;t>=0;t--){let e=nh[t];e.t+=s;let n=Math.min(1,e.t/e.dur),i=e.maxR*(1-(1-n)**2),r=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,i*.97)),e.rim.scale.setScalar(Math.max(1,i*1.02)),e.m.material.opacity=.88*r,e.rim.material.opacity=.35*r,e.tick-=s,e.tick<=0&&e.t<=e.dur){e.tick=.07;let o=vt.snap(e.c,i,1);cn(.4,()=>{for(let[a,l]of o)a.state[l]===1&&a.kill(l)}),O.addRing(new T(e.c.x,1,e.c.z),11575551,i,.3)}O.doShake(1.2*(1-n)+.2),G&&G.alive&&!e.hit&&Math.hypot(G.pos.x-e.c.x,G.pos.z-e.c.z)<i+G.R*.5&&(e.hit=!0,G.damage(7e3,G.pos)),e.t>=e.dur+.8&&(It.remove(e.m,e.rim),nh.splice(t,1))}}function oh(s){Te&&(Nr[s]>0||(Nr[s]=ei[s].cd,Re.setCasting(!0,ei[s].col),Jo=.7,od[Dn][s]?.()))}var Jo=0,od=[[null,P1,D1,U1,z1,B1],[null,k1,V1,X1,Y1,J1],[null,Q1,t_,n_,s_,o_],[null,c_,d_,p_,m_,g_],[null,M_,v_,S_,b_,w_],[null,D_,U_,F_,H_,O_],[null,W_,X_,Y_,J_,K_],[null],[null]],ih=[],nd=Dp({fx:O,city:vt,sfx:Mt,P:pt,look:wn,scene:It,explode:(...s)=>Je(...s),later:cn,vol:Pi,gaim:()=>pe,gboss:()=>G,aimBoss:()=>hn,bossPoint:Br,groundPoint:gs,hand:s=>Re.handPos(s),setInv:s=>{Ji=Math.max(Ji,s)},ups:ih,setSlow:s=>{Hs=s?.25:1,he("slowmo").style.opacity=s?1:0},timeScale:()=>Hs,heal:s=>{Wn=Math.min(Ur,Wn+s)},getHero:()=>Re,held:()=>ms||Ze["Digit"+(Vn+1)]||Vn===9&&Ze.Digit0,setDist:s=>{pt.dist=s}}),j_=[{col:[2.6,.8,3.6]},{col:[3.4,2.4,.7]},{col:[1.6,2.6,4.4]},{col:[3.6,.5,1]},{col:[3.4,1,3.6]},{col:[1.5,3.4,4.6]},{col:[2.4,2.2,3.6]},{col:[4,1.5,.3]},{col:[1.4,3.6,.9]}],Ae=(s,t)=>{let e=ni[s].powers.findIndex(n=>n.name===t);return{p:ni[s].powers[e],c:od[s][e]}},Vt=(s,t,e,n,i,r)=>({p:{name:e,th:n,icon:i,cd:r,col:j_[s].col},c:nd[t]}),ad=[[Ae(0,"Void Lance"),Vt(0,"legion","Doom Legion","\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E\u0E2B\u0E38\u0E48\u0E19\u0E40\u0E01\u0E23\u0E32\u0E30 5 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u265C",14),Vt(0,"gauntlet","Iron Gauntlet","\u0E01\u0E33\u0E1B\u0E31\u0E49\u0E19\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E25\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u270A",12),Vt(0,"timeplat","Time Dilation","\u0E25\u0E32\u0E19\u0E0A\u0E30\u0E25\u0E2D\u0E40\u0E27\u0E25\u0E32\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u29D7",16),Vt(0,"prison","Light Prison","\u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07 8 \u0E15\u0E49\u0E19\u0E25\u0E49\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E35\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E01\u0E31\u0E19","\u25A5",10),Vt(0,"mines","Proximity Mines","\u0E1D\u0E31\u0E07\u0E17\u0E38\u0E48\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 8 \u0E25\u0E39\u0E01 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07","\u2731",9),Vt(0,"cannon","Plasma Sphere","\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E2D\u0E22\u0E0A\u0E49\u0E32\u0E46 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E0A\u0E19","\u25C9",13),Vt(0,"hellfire","Hellfire Rings","\u0E40\u0E2A\u0E32\u0E44\u0E1F\u0E19\u0E23\u0E01\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19 3 \u0E0A\u0E31\u0E49\u0E19","\u2668",12),Ae(0,"Meteor Storm"),Ae(0,"Cataclysm Rune")],[Ae(1,"Sigil Barrage"),Ae(1,"Gate Strike"),Ae(1,"Mirror Fold"),Vt(1,"rewind","Hourglass Rewind","\u0E27\u0E07\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E14\u0E34\u0E19\u0E44\u0E14\u0E49 \u0E27\u0E07\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E22\u0E49\u0E2D\u0E19\u0E15\u0E36\u0E01\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07","\u29D6",6),Ae(1,"Aegis Mandala"),Vt(1,"bands","Crimson Bands","\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E19\u0E32\u0E01\u0E32\u0E23 5 \u0E0A\u0E31\u0E49\u0E19\u0E23\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u25CC",11),Vt(1,"astral","Astral Projection","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E48\u0E32\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u262F",9),Vt(1,"cloak","Cloak Crescents","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E2A\u0E35\u0E49\u0E22\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E42\u0E04\u0E08\u0E23\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u263D",13),Vt(1,"gale","Gale Chant","\u0E21\u0E19\u0E15\u0E23\u0E4C\u0E1E\u0E32\u0E22\u0E38\u0E1E\u0E31\u0E14\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u224B",8),Vt(1,"clones","Multiplicity","\u0E23\u0E48\u0E32\u0E07\u0E41\u0E22\u0E01\u0E17\u0E2D\u0E07 4 \u0E23\u0E48\u0E32\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E23\u0E48\u0E32\u0E22\u0E40\u0E27\u0E17","\u264A",16)],[Ae(2,"Bolt Volley"),Ae(2,"Hammer Throw"),Ae(2,"Tempest"),Ae(2,"Thunderclap"),Vt(2,"bifrost","Rainbow Bridge","\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E23\u0E38\u0E49\u0E07\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07\u0E44\u0E1B\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E49\u0E32","\u{1F308}",12),Vt(2,"web","Lightning Web","\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E41\u0E15\u0E01\u0E41\u0E02\u0E19\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E43\u0E22\u0E41\u0E21\u0E07\u0E21\u0E38\u0E21","\u{1F578}",8),Vt(2,"twister","Thunder Twister","\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E2D\u0E23\u0E4C\u0E19\u0E32\u0E42\u0E14\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F32A}",11),Vt(2,"flight","Storm Flight","\u0E1A\u0E34\u0E19\u0E14\u0E49\u0E27\u0E22\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35 \u0E2D\u0E21\u0E15\u0E30 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F54A}",14),Vt(2,"field","Static Field","\u0E2A\u0E19\u0E32\u0E21\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E2A\u0E16\u0E34\u0E15\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E2A\u0E38\u0E48\u0E21 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u269B",13),Vt(2,"curtain","Lightning Curtain","\u0E21\u0E48\u0E32\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u25A4",12)],[Ae(3,"Hex Wisps"),Ae(3,"Scarlet Orbs"),Ae(3,"Telekinetic Slam"),Vt(3,"flip","Gravity Flip","\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E42\u0E19\u0E49\u0E21\u0E16\u0E48\u0E27\u0E07 \u0E15\u0E36\u0E01\u0E25\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u21E7",12),Vt(3,"roulette","Probability Roulette","\u0E17\u0E2D\u0E22\u0E25\u0E39\u0E01\u0E40\u0E15\u0E4B\u0E32\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E08\u0E30\u0E40\u0E1B\u0E47\u0E19 \u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C\u0E2A\u0E38\u0E48\u0E21 6 \u0E41\u0E1A\u0E1A","\u{1F3B2}",10),Vt(3,"mist","Crimson Mist","\u0E2B\u0E21\u0E2D\u0E01\u0E41\u0E14\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E31\u0E14\u0E01\u0E23\u0E48\u0E2D\u0E19\u0E15\u0E36\u0E01 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2601",11),Vt(3,"shatter","Mirror Shards","\u0E40\u0E28\u0E29\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E14\u0E07 26 \u0E0A\u0E34\u0E49\u0E19\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E17\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25C7",9),Vt(3,"phoenix","Phoenix Dive","\u0E19\u0E01\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E41\u0E25\u0E49\u0E27\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07","\u{1F525}",15),Vt(3,"sentinels","Hex Sentinels","\u0E14\u0E27\u0E07\u0E15\u0E32\u0E40\u0E27\u0E17 4 \u0E14\u0E27\u0E07\u0E25\u0E2D\u0E22\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1F441}",14),Vt(3,"scatter","Reality Scatter","\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E23\u0E31\u0E28\u0E21\u0E35\u0E01\u0E23\u0E30\u0E40\u0E14\u0E47\u0E19\u0E41\u0E1A\u0E1A\u0E2A\u0E38\u0E48\u0E21","\u2734",20)],[Ae(4,"Crystal Shards"),Ae(4,"The Snap"),Ae(4,"Stone Barrage"),Vt(4,"fissure","Titan Fissure","\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E27\u0E34\u0E48\u0E07\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u2307",8),Vt(4,"harvest","Soul Harvest","\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E08\u0E32\u0E01\u0E15\u0E36\u0E01\u0E44\u0E2B\u0E25\u0E40\u0E02\u0E49\u0E32\u0E15\u0E31\u0E27 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E07","\u2625",12),Vt(4,"swarm","Void Swarm","\u0E1D\u0E39\u0E07\u0E22\u0E32\u0E19\u0E23\u0E1A 34 \u0E25\u0E33\u0E42\u0E08\u0E21\u0E15\u0E35\u0E40\u0E1B\u0E49\u0E32","\u26F4",13),Vt(4,"gems","Six Stones","\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35 6 \u0E2A\u0E35\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E43\u0E2B\u0E0D\u0E48","\u25C8",17),Vt(4,"spears","Titan Spears","\u0E2B\u0E2D\u0E01\u0E44\u0E17\u0E17\u0E31\u0E19\u0E1B\u0E31\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2B\u0E25\u0E31\u0E07","\u21D3",10),Vt(4,"lava","Molten Field","\u0E2A\u0E19\u0E32\u0E21\u0E25\u0E32\u0E27\u0E32\u0E2B\u0E25\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u2668",14),Vt(4,"stasis","Time Stasis","\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E28\u0E29\u0E0B\u0E32\u0E01\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19","\u23F8",16)],[Ae(5,"Gatling Rounds"),Ae(5,"Micro-Missiles"),Ae(5,"Orbital Lance"),Ae(5,"Drone Squad"),Ae(5,"Carpet Bombs"),Ae(5,"Proton Cannon"),Vt(5,"hulk","Heavy Armor","\u0E0A\u0E38\u0E14\u0E40\u0E01\u0E23\u0E32\u0E30\u0E22\u0E31\u0E01\u0E29\u0E4C \u0E40\u0E2B\u0E22\u0E35\u0E22\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E38\u0E01\u0E01\u0E49\u0E32\u0E27","\u26E8",20),Vt(5,"plunge","Rocket Plunge","\u0E1E\u0E38\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E14\u0E34\u0E48\u0E07\u0E0A\u0E19\u0E40\u0E1B\u0E49\u0E32","\u21E9",11),Vt(5,"flame","Flame Jet","\u0E44\u0E1F\u0E1E\u0E48\u0E19\u0E08\u0E32\u0E01\u0E1D\u0E48\u0E32\u0E21\u0E37\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E37\u0E14\u0E40\u0E27\u0E25\u0E32)","\u{1F525}",9),Vt(5,"nuke","Tactical Nuke","\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E19\u0E34\u0E27\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E22\u0E38\u0E17\u0E18\u0E27\u0E34\u0E18\u0E35 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E06\u0E40\u0E2B\u0E47\u0E14","\u2622",24)],[Ae(6,"Void Ripples"),Ae(6,"Reality Cut"),Ae(6,"Entropy"),Ae(6,"Phase Shift"),Ae(6,"Black Sun"),Ae(6,"Oblivion"),Vt(6,"tentacles","Shadow Tendrils","\u0E2B\u0E19\u0E27\u0E14\u0E40\u0E07\u0E32 7 \u0E40\u0E2A\u0E49\u0E19\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1F\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2941",12),Vt(6,"rebirth","Dark Rebirth","\u0E1F\u0E37\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21 \u0E2D\u0E21\u0E15\u0E30 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1C\u0E25\u0E31\u0E01","\u267B",22),Vt(6,"hounds","Shadow Hounds","\u0E2A\u0E38\u0E19\u0E31\u0E02\u0E40\u0E07\u0E32 5 \u0E15\u0E31\u0E27\u0E27\u0E34\u0E48\u0E07\u0E01\u0E31\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F43A}",10),Vt(6,"collapse","Sky Collapse","\u0E08\u0E32\u0E19\u0E14\u0E33\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E23\u0E48\u0E27\u0E07\u0E25\u0E07\u0E21\u0E32\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2B1B",20)]];ad.push([Vt(7,"g1","Magma Geyser","\u0E19\u0E49\u0E33\u0E1E\u0E38\u0E41\u0E21\u0E01\u0E21\u0E32\u0E1B\u0E30\u0E17\u0E38\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2668",0),Vt(7,"volcano","Volcano Birth","\u0E20\u0E39\u0E40\u0E02\u0E32\u0E44\u0E1F\u0E07\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E1E\u0E48\u0E19\u0E25\u0E32\u0E27\u0E32\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14 6 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F30B}",16),Vt(7,"pyro","Pyroclastic Surge","\u0E01\u0E25\u0E38\u0E48\u0E21\u0E40\u0E16\u0E49\u0E32\u0E44\u0E1F\u0E01\u0E27\u0E32\u0E14\u0E23\u0E32\u0E1A\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E44\u0E01\u0E25\u0E2A\u0E38\u0E14 300 \u0E21.","\u2601",12),Vt(7,"dome","Firestorm Dome","\u0E42\u0E14\u0E21\u0E44\u0E1F\u0E04\u0E23\u0E2D\u0E1A\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48 \u0E1D\u0E19\u0E44\u0E1F\u0E02\u0E49\u0E32\u0E07\u0E43\u0E19\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E22\u0E38\u0E1A","\u25D3",14),Vt(7,"dragon","Fire Dragon","\u0E21\u0E31\u0E07\u0E01\u0E23\u0E40\u0E1E\u0E25\u0E34\u0E07\u0E1A\u0E34\u0E19\u0E04\u0E14\u0E40\u0E04\u0E35\u0E49\u0E22\u0E27\u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E15\u0E32\u0E21\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07","\u{1F409}",15),Vt(7,"fists","Crater Fists","\u0E2B\u0E21\u0E31\u0E14\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E38\u0E1A\u0E1E\u0E37\u0E49\u0E19 8 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27","\u{1F44A}",11),Vt(7,"napalm","Napalm Pools","\u0E01\u0E23\u0E30\u0E1B\u0E4B\u0E2D\u0E07\u0E40\u0E19\u0E1B\u0E32\u0E25\u0E4C\u0E21\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2D\u0E48\u0E07\u0E44\u0E1F\u0E25\u0E38\u0E01\u0E44\u0E2B\u0E21\u0E49\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E0B\u0E49\u0E33","\u2604",12),Vt(7,"star","Magma Star","\u0E25\u0E33\u0E41\u0E21\u0E01\u0E21\u0E32 8 \u0E41\u0E09\u0E01\u0E1E\u0E38\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E39\u0E1B\u0E14\u0E32\u0E27","\u2736",13),Vt(7,"golem","Lava Golem","\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E25\u0E32\u0E27\u0E32\u0E40\u0E14\u0E34\u0E19\u0E15\u0E48\u0E2D\u0E22\u0E15\u0E36\u0E01 8 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","\u{1F5FF}",18),Vt(7,"sun","Solar Descent","\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E08\u0E34\u0E4B\u0E27\u0E25\u0E07\u0E21\u0E32\u0E0A\u0E49\u0E32\u0E46 \u0E40\u0E1C\u0E32\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E25\u0E49\u0E32\u0E07\u0E22\u0E48\u0E32\u0E19","\u2600",26)]);ad.push([Vt(8,"g2","Vine Lash","\u0E41\u0E2A\u0E49\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E1F\u0E32\u0E14\u0E23\u0E31\u0E27\u0E17\u0E35\u0E48\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)","\u2766",0),Vt(8,"roots","Colossal Roots","\u0E23\u0E32\u0E01\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E17\u0E30\u0E25\u0E38\u0E1E\u0E37\u0E49\u0E19\u0E09\u0E35\u0E01\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32","\u{1F33F}",12),Vt(8,"worldtree","World Tree","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E07\u0E2D\u0E01\u0E14\u0E31\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E21\u0E25\u0E47\u0E14\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F333}",18),Vt(8,"sink","Gaia Sinkhole","\u0E1E\u0E37\u0E49\u0E19\u0E22\u0E38\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E01\u0E25\u0E37\u0E19\u0E15\u0E36\u0E01","\u2B58",13),Vt(8,"stampede","Mammoth Stampede","\u0E1D\u0E39\u0E07\u0E41\u0E21\u0E21\u0E21\u0E2D\u0E18\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13 3 \u0E15\u0E31\u0E27\u0E1A\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07","\u{1F418}",15),Vt(8,"thorns","Thorn Eruption","\u0E2B\u0E19\u0E32\u0E21\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E16\u0E27\u0E41\u0E17\u0E07\u0E15\u0E36\u0E01","\u25B2",10),Vt(8,"earthwave","Earthwave","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E1C\u0E48\u0E19\u0E14\u0E34\u0E19\u0E21\u0E49\u0E27\u0E19\u0E15\u0E31\u0E27\u0E1E\u0E38\u0E48\u0E07\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u3030",11),Vt(8,"lens","Solar Lens","\u0E40\u0E25\u0E19\u0E2A\u0E4C\u0E1F\u0E49\u0E32\u0E42\u0E1F\u0E01\u0E31\u0E2A\u0E41\u0E2A\u0E07\u0E40\u0E1C\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E22\u0E32\u0E27","\u25CE",14),Vt(8,"bloom","Bloom Nova","\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1A\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E35\u0E1A\u0E21\u0E35\u0E14\u0E1E\u0E38\u0E48\u0E07\u0E1F\u0E31\u0E19\u0E23\u0E2D\u0E1A\u0E17\u0E34\u0E28","\u273F",16),Vt(8,"overgrowth","Overgrowth","\u0E40\u0E16\u0E32\u0E27\u0E31\u0E25\u0E22\u0E4C\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19\u0E23\u0E31\u0E14\u0E1A\u0E35\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E41\u0E16\u0E1A","\u{1F578}",24)]);ad.forEach((s,t)=>{ni[t].powers=s.map(e=>e.p),od[t]=[null,...s.slice(1).map(e=>e.c)]});ni[7].powers[0].hold=!0;ni[8].powers[0].hold=!0;ni[7].powers[0].icon="\u2668";var Hp={7:nd.g1,8:nd.g2};ei=ni[Dn].powers;id();Yi(0);addEventListener("keydown",s=>{Ze[s.code]=!0,s.code>="Digit1"&&s.code<="Digit9"&&Yi(+s.code.slice(5)-1),s.code==="Digit0"&&Yi(9),s.code==="KeyF"&&(Hs=Hs<1?1:.25,he("slowmo").style.opacity=Hs<1?1:0),s.code==="KeyR"&&location.reload(),s.code==="KeyN"&&lh((sd+1)%3),s.code==="KeyB"&&rd(),s.code==="KeyG"&&Te&&ch(6),s.code==="KeyH"&&Te&&ah((Dn+1)%ni.length),s.code==="KeyQ"&&Yi((Vn+ei.length-1)%ei.length),s.code==="KeyE"&&Yi((Vn+1)%ei.length),["Space","ControlLeft"].includes(s.code)&&s.preventDefault()});addEventListener("keyup",s=>{Ze[s.code]=!1});addEventListener("wheel",s=>{pt.dist=vn.clamp(pt.dist+s.deltaY*.02,8,60)});mn.domElement.addEventListener("mousedown",s=>{Te&&(Os||mn.domElement.requestPointerLock?.(),s.button===0&&(ms=!0,Vn!==0&&oh(Vn)),s.button===2&&oh((Vn+1)%6===0?0:Vn))});addEventListener("mouseup",s=>{s.button===0&&(ms=!1)});addEventListener("contextmenu",s=>s.preventDefault());addEventListener("mousemove",s=>{!Te||!Os||(pt.yaw-=s.movementX*.0022,pt.pitch=vn.clamp(pt.pitch-s.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Os=document.pointerLockElement===mn.domElement,Te&&(he("pause").style.display=Os?"none":"flex")});function e0(){if(Np(),ah(Op),Te=!0,Ko){Os=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}he("intro").style.display="none",he("hud").style.display="block",Ko||mn.domElement.requestPointerLock?.()}he("startBtn").onclick=e0;he("resume").onclick=()=>mn.domElement.requestPointerLock?.();var pn={x:0,y:0,id:null,cx:0,cy:0},pi={id:null,x:0,y:0};{let s=he("joy"),t=he("knob"),e={passive:!1},n=l=>{let h=l.clientX-pn.cx,c=l.clientY-pn.cy,u=52,d=Math.hypot(h,c);d>u&&(h*=u/d,c*=u/d),pn.x=h/u,pn.y=c/u,t.style.transform=`translate(${h}px,${c}px)`,Ze.ShiftLeft=Ze.ShiftLeft&&!1,d>u*1.25&&(Ze.ShiftLeft=!0)};s.addEventListener("touchstart",l=>{l.preventDefault();let h=l.changedTouches[0];pn.id=h.identifier;let c=s.getBoundingClientRect();pn.cx=c.left+c.width/2,pn.cy=c.top+c.height/2,n(h)},e),mn.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!Te)return;let h=l.changedTouches[0];pi.id===null&&(pi.id=h.identifier,pi.x=h.clientX,pi.y=h.clientY)},e),addEventListener("touchmove",l=>{for(let h of l.changedTouches)h.identifier===pn.id?(l.preventDefault(),n(h)):h.identifier===pi.id&&(l.preventDefault(),pt.yaw-=(h.clientX-pi.x)*.0055,pt.pitch=vn.clamp(pt.pitch-(h.clientY-pi.y)*.0055,-1.3,1.3),pi.x=h.clientX,pi.y=h.clientY)},e);let r=l=>{for(let h of l.changedTouches)h.identifier===pn.id&&(pn.id=null,pn.x=pn.y=0,t.style.transform="",Ze.ShiftLeft=!1),h.identifier===pi.id&&(pi.id=null)};addEventListener("touchend",r),addEventListener("touchcancel",r);let o=(l,h,c)=>{let u=he(l);u.addEventListener("touchstart",f=>{f.preventDefault(),u.classList.add("down"),h()},e);let d=f=>{f.preventDefault(),u.classList.remove("down"),c()};u.addEventListener("touchend",d,e),u.addEventListener("touchcancel",d,e)};o("bFire",()=>{ms=!0,Vn!==0&&oh(Vn)},()=>{ms=!1}),o("bUp",()=>{Ze.Space=!0},()=>{Ze.Space=!1}),o("bDown",()=>{Ze.KeyC=!0},()=>{Ze.KeyC=!1}),o("bHero",()=>{Te&&ah((Dn+1)%ni.length)},()=>{}),o("bBoss",()=>rd(),()=>{}),o("bDum",()=>{Te&&ch(6)},()=>{}),o("bTime",()=>lh((sd+1)%3),()=>{});let a=!1;o("bSlow",()=>{a=!a,Hs=a?.25:1,he("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Ue=he("mini").getContext("2d");function tv(){Ue.fillStyle="#0d2a40",Ue.fillRect(0,0,180,180);let t=180/1800,e=900,n=i=>(i+e)*t;Ue.fillStyle="#3a3b40";for(let[i,r]of vt.cells)Ue.fillRect(n(i-32),n(r-32),64*t+.6,64*t+.6);Ue.fillStyle="#2d5a28",Ue.fillRect(n(-96),n(-416),192*t,384*t),Ue.fillStyle="#1b4a66";for(let i of vt.ponds)Ue.beginPath(),Ue.ellipse(n(i.x),n(i.z),i.rx*t,i.rz*t,0,0,7),Ue.fill();for(let i of vt.buildings){let r=i.alive/i.count;Ue.fillStyle=r>.95?"#7c8492":r>.5?"#c0603a":r>.05?"#e03a2a":"#2a1c1a",Ue.fillRect(n(i.x0),n(i.z0),Math.max(1.3,i.w*t),Math.max(1.3,i.d*t))}G&&G.alive&&(Ue.fillStyle="#f0f",Ue.beginPath(),Ue.arc(n(G.pos.x),n(G.pos.z),5,0,7),Ue.fill()),Ue.save(),Ue.translate(n(pt.pos.x),n(pt.pos.z)),Ue.rotate(-pt.yaw),Ue.fillStyle="#6ff",Ue.beginPath(),Ue.moveTo(0,-6),Ue.lineTo(4,4),Ue.lineTo(-4,4),Ue.fill(),Ue.restore()}var ev=new vo,Ju=0,$u=60,Ku=0;function n0(){requestAnimationFrame(n0);let s=ev.getDelta(),t=Math.min(s,.05),e=t*(Te||window.__demo?Hs:.3);if(Wp=14,Te){let l=new T(-Math.sin(pt.yaw),0,-Math.cos(pt.yaw)),h=new T(Math.cos(pt.yaw),0,-Math.sin(pt.yaw)),c=new T;if(Ze.KeyW&&c.add(l),Ze.KeyS&&c.sub(l),Ze.KeyD&&c.add(h),Ze.KeyA&&c.sub(h),c.lengthSq()>0&&c.normalize(),pn.id!==null){let p=Math.min(1,Math.hypot(pn.x,pn.y)),y=l.clone().multiplyScalar(-pn.y).addScaledVector(h,pn.x);y.lengthSq()>0&&c.copy(y.normalize().multiplyScalar(p))}let u=Ze.ShiftLeft||Ze.ShiftRight;Bu=u?Bu+t:0,Ir=1+Math.pow(Math.min(1,Math.max(0,Bu-1.5)/5),2)*79;let d=u?120*Ir:42;c.multiplyScalar(d),Ze.Space&&(c.y+=46),(Ze.ControlLeft||Ze.KeyC)&&(c.y-=46),pt.vel.lerp(c,Math.min(1,t*5));let f=pt.pos.clone();for(let p of["x","y","z"]){let y=pt.pos.clone();y[p]+=pt.vel[p]*t,Dr>0||Ir>4||vt.solidAt(y.x,y.y+2,y.z)===null&&vt.solidAt(y.x,y.y+6,y.z)===null?f[p]=y[p]:pt.vel[p]=0}f.y=Math.max(3,Math.min(Ir>4?1500:600,f.y)),f.x=Math.max(-Xi,Math.min(Xi,f.x)),f.z=Math.max(-Xi,Math.min(Xi,f.z)),pt.pos.copy(f)}if(qi.update(pt.pos,t),Te){let l=he("coord");if(l){let h=Math.hypot(pt.pos.x,pt.pos.z)/1e3;l.textContent=`X ${(pt.pos.x/1e3).toFixed(2)} km \xB7 Z ${(pt.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${h.toFixed(1)} km`+(Ir>1.5?` \xB7 WARP ${Math.round(120*Ir)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(pt.pos.x)>Xi-50||Math.abs(pt.pos.z)>Xi-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(pt.pitch);wn.set(-Math.sin(pt.yaw)*n,Math.sin(pt.pitch),-Math.cos(pt.yaw)*n);let i=new T(Math.cos(pt.yaw),0,-Math.sin(pt.yaw));Rc.copy(pt.pos).add(new T(0,5.2,0)).addScaledVector(i,2.2);let r=Te?pt.dist:60,o=Rc.clone().addScaledVector(wn,-r);if(Te){let l=wn.clone().multiplyScalar(-1),h=vt.raycast(Rc,l,r,1.5);h&&!h.ground&&o.copy(Rc).addScaledVector(l,Math.max(3,h.dist-1.5)),o.y=Math.max(1.5,o.y),Qe.position.copy(o);let c=O.shake;Qe.position.x+=(Math.random()-.5)*c,Qe.position.y+=(Math.random()-.5)*c,Qe.position.z+=(Math.random()-.5)*c,Qe.lookAt(Qe.position.clone().add(wn))}else{let l=performance.now()*6e-5;o.set(Math.sin(l)*130,70,120+Math.cos(l)*40),Qe.position.copy(o),Qe.lookAt(0,30,-20)}if(Ku-=t,Te&&Ku<=0){Ku=0;let l=vt.raycast(Qe.position.clone().addScaledVector(wn,r*.8),wn,1800,3),h=Qe.position.clone().addScaledVector(wn,r*.8),c=G&&G.alive?G.rayHit(h,wn):null;hn=!1,c!==null&&(!l||c<l.dist)?(pe=h.clone().addScaledVector(wn,c),ju=!0,hn=!0):(ju=!!l,pe=l?l.point:Qe.position.clone().addScaledVector(wn,500))}if(Te){Nr.forEach((h,c)=>{h>0&&(Nr[c]=Math.max(0,h-e))});let l=ms&&ei[Vn].hold&&Os!==!1;je.on=l&&Dn===0,qp=l&&Dn===1,Yp=l&&Dn===2,Zp=l&&Dn===3,Jp=l&&Dn===4,Qp=l&&Dn===5,jp=l&&Dn===6,window.__demo&&window.__demo.beam&&(je.on=!0),l&&Hp[Dn]&&Hp[Dn](e),Jo>0&&(Jo-=t),Re.castTarget=Jo>0||l?1:0,!l&&Jo<=0&&Re.setCasting(!1),l&&Re.setCasting(!0,ei[Vn].col)}if(Re.root.position.copy(pt.pos).add(new T(0,-3.2,0)),Re.update(e||1e-4,pt.yaw+Math.PI,pt.vel,pe),Re.root.updateMatrixWorld(!0),Te||window.__demo){R1(e),O1(e),K1(e),j1(e),e_(e),i_(e),r_(e),a_(e),l_(e),h_(e),f_(e),x_(e),y_(e),__(e),E_(e),L_(e),V_(e),N_(e),z_(e),B_(e),k_(e),G_(e),q_(e),Z_(e),$_(e),Q_(e),P_(e),G1(e),W1(e),q1(e),Z1(e),$1(e),L1(e),N1(e),F1(e),H1(e);for(let l=ih.length-1;l>=0;l--)ih[l](e)&&ih.splice(l,1);for(let l=Zo.length-1;l>=0;l--)if(Zo[l].t-=e,Zo[l].t<=0){let h=Zo.splice(l,1)[0].fn;h()}}for(let l of vt.fountains)if(Math.hypot(l.x-Qe.position.x,l.z-Qe.position.z)<350)for(let h=0;h<5;h++)O.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(Te){for(let l=ps.length-1;l>=0;l--){let h=ps[l];h.alive?h.update(e):(h.dispose(),ps.splice(l,1))}Vp(),G||(he("bossbar").style.display="none")}Te&&!td&&Wn<Ur&&(Wn=Math.min(Ur,Wn+6*t)),vt.update(e),O.update(e),ei.forEach((l,h)=>{let c=he("slot"+h).firstChild;c.style.height=(l.cd?Nr[h]/l.cd*100:0)+"%"}),$u+=(1/Math.max(s,1e-4)-$u)*.05;let a=vt.stats();he("pct").textContent=(a.pct*100).toFixed(1)+"%",he("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",he("dest").textContent=a.destroyed.toLocaleString(),he("fps").textContent=$u.toFixed(0),he("hpbar").style.width=Wn/Ur*100+"%";{let l=he("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}G&&G.alive&&(he("bhp").style.width=G.hp/G.maxHp*100+"%",he("bwarn").textContent=G.warn),Ju-=t,Ju<=0&&(Ju=.4,tv()),Qu.position.copy(Qe.position),Qu.frustumCulled=!1,jo.render()}n0();window.__g={far:qi,hold(s){ms=s},bosses:ps,spawnDummies:ch,dummies:Zi,setHero:ah,get hero(){return Re},get shield(){return mi},summonBoss:rd,get boss(){return G},hurtPlayer:Gp,applyTime:lh,P:pt,city:vt,fx:O,cast:oh,select:Yi,explode:Je,setView(s,t,e){pt.yaw=s,pt.pitch=t,e&&(pt.dist=e)},start:e0,get aim(){return pe},demo(s){window.__demo=s||{},Te=!0,he("intro").style.display="none",he("hud").style.display="block",Os=!0}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
