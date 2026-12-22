(()=>{var Qd=0,qh=1,jd=2;var _o=1,tf=2,fr=3,ss=0,Oe=1,Jt=2,Oi=0,rs=1,Yt=2,Yh=3,Zh=4,ef=5;var ws=100,nf=101,sf=102,rf=103,of=104,af=200,lf=201,cf=202,hf=203,Jh=204,$h=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,_f=213,yf=214,La=0,Da=1,Na=2,tr=3,Ua=4,Fa=5,Ba=6,Oa=7,yo=0,Mf=1,vf=2,Si=0,Mo=1,vo=2,So=3,Rs=4,Eo=5,bo=6,To=7;var Kh=300,zi=301,os=302,wo=303,Ro=304,Ss=1e3,Gn=1001,za=1002,De=1003,ml=1004;var Qh=1005;var Mn=1006,Sf=1007;var As=1008;var Cn=1009,jh=1010,tu=1011,pr=1012,gl=1013,ri=1014,bn=1015,on=1016,xl=1017,_l=1018,Cs=1020,eu=35902,nu=35899,iu=1021,su=1022,oi=1023,xi=1026,Ei=1027,yl=1028,Ml=1029,as=1030,vl=1031;var Sl=1033,Ao=33776,Co=33777,Io=33778,Po=33779,El=35840,bl=35841,Tl=35842,wl=35843,Rl=36196,Al=37492,Cl=37496,Il=37488,Pl=37489,Lo=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Bl=37812,Ol=37813,zl=37814,Hl=37815,kl=37816,Vl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,Do=36285,Ql=36286;var Yr=2300,Ha=2301,Ia=2302,Bh=2303,Oh=2400,zh=2401,Hh=2402;var Ef=3200;var mr=0,bf=1,Hi="",Pe="srgb",Zr="srgb-linear",Jr="linear",ue="srgb";var Pa=7680;var Tf=519,wf=512,Rf=513,Af=514,ru=515,Cf=516,If=517,ou=518,au=519,Pf=35044,ls=35048;var lu="300 es",Wn=2e3,er=2001;function im(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sm.Float16Array=Float16Array);function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=$r("canvas");return i.style.display="block",i}var pd={},nr=null;function cu(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function Df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Df(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Df(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in pd||(pd[t]=!0,Ut(...i))}function Nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uf={[La]:La,[Na]:Ba,[Ua]:Ua,[tr]:Fa,[Da]:Da,[Ba]:Na,[Oa]:Oa,[Fa]:tr},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,Gr=Math.PI/180,ir=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function om(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function am(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function lm(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function cm(i,t=1){return t-Math.abs(hu(i,t*2)-t)}function hm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fm(i,t){return i+Math.random()*(t-i)}function pm(i){return i*(.5-Math.random())}function mm(i){i!==void 0&&(md=i);let t=md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(i){return i*Gr}function xm(i){return i*ir}function _m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ym(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pn={DEG2RAD:Gr,RAD2DEG:ir,generateUUID:gr,clamp:Qt,euclideanModulo:hu,mapLinear:om,inverseLerp:am,lerp:Wr,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:_m,ceilPowerOfTwo:ym,floorPowerOfTwo:No,setQuaternionFromProperEuler:Mm,normalize:Bf,denormalize:Ff},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new S,gd=new Ye,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],A=s[4],E=s[7],C=s[2],b=s[5],_=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*A+l*b,r[6]=o*g+a*E+l*_,r[1]=c*x+h*M+u*C,r[4]=c*m+h*A+u*b,r[7]=c*g+h*E+u*_,r[2]=d*x+f*M+p*C,r[5]=d*m+f*A+p*b,r[8]=d*g+f*E+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dh=new Xt,xd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ie=vm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=$r("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fh(s[o].image)):r.push(fh(s[o]))}else r=fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Em=0,ph=new S,vn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Mn,o=As,a=oi,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=gr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Kh;vn.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,E=(f+1)/2,C=(g+1)/2,b=(h+d)/4,_=(u+x)/4,v=(p+m)/4;return A>E&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=_/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bm,t,Tm)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Zi.crossVectors(n,Ln),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Zi.crossVectors(n,Ln)),Zi.normalize(),ta.crossVectors(Ln,Zi),s[0]=Zi.x,s[4]=ta.x,s[8]=Ln.x,s[1]=Zi.y,s[5]=ta.y,s[9]=Ln.y,s[2]=Zi.z,s[6]=ta.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],A=n[7],E=n[11],C=n[15],b=s[0],_=s[4],v=s[8],y=s[12],T=s[1],L=s[5],N=s[9],P=s[13],U=s[2],O=s[6],V=s[10],k=s[14],Z=s[3],q=s[7],tt=s[11],_t=s[15];return r[0]=o*b+a*T+l*U+c*Z,r[4]=o*_+a*L+l*O+c*q,r[8]=o*v+a*N+l*V+c*tt,r[12]=o*y+a*P+l*k+c*_t,r[1]=h*b+u*T+d*U+f*Z,r[5]=h*_+u*L+d*O+f*q,r[9]=h*v+u*N+d*V+f*tt,r[13]=h*y+u*P+d*k+f*_t,r[2]=p*b+x*T+m*U+g*Z,r[6]=p*_+x*L+m*O+g*q,r[10]=p*v+x*N+m*V+g*tt,r[14]=p*y+x*P+m*k+g*_t,r[3]=M*b+A*T+E*U+C*Z,r[7]=M*_+A*L+E*O+C*q,r[11]=M*v+A*N+E*V+C*tt,r[15]=M*y+A*P+E*k+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*f-c*d,A=a*f-c*u,E=a*d-l*u,C=o*f-c*h,b=o*d-l*h,_=o*u-a*h;return e*(x*M-m*A+g*E)-n*(p*M-m*C+g*b)+s*(p*A-x*C+g*_)-r*(p*E-x*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*a-n*o,A=e*l-s*o,E=e*c-r*o,C=n*l-s*a,b=n*c-r*a,_=s*c-r*l,v=h*x-u*p,y=h*m-d*p,T=h*g-f*p,L=u*m-d*x,N=u*g-f*x,P=d*g-f*m,U=M*P-A*N+E*L+C*T-b*y+_*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(a*P-l*N+c*L)*O,t[1]=(s*N-n*P-r*L)*O,t[2]=(x*_-m*b+g*C)*O,t[3]=(d*b-u*_-f*C)*O,t[4]=(l*T-o*P-c*y)*O,t[5]=(e*P-s*T+r*y)*O,t[6]=(m*E-p*_-g*A)*O,t[7]=(h*_-d*E+f*A)*O,t[8]=(o*N-a*T+c*v)*O,t[9]=(n*T-e*N-r*v)*O,t[10]=(p*b-x*E+g*M)*O,t[11]=(u*E-h*b-f*M)*O,t[12]=(a*y-o*L-l*v)*O,t[13]=(e*L-n*y+s*v)*O,t[14]=(x*A-p*C-m*M)*O,t[15]=(h*C-u*A+d*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,M=l*c,A=l*h,E=l*u,C=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*C,s[1]=(f+E)*C,s[2]=(p-A)*C,s[3]=0,s[4]=(f-E)*b,s[5]=(1-(d+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+A)*_,s[9]=(m-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===er)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Wn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===er)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new S,jn=new ae,bm=new S(0,0,0),Tm=new S(1,1,1),Zi=new S,ta=new S,Ln=new S,yd=new ae,Md=new Ye,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,vd=new S,ks=new Ye,Ci=new ae,ea=new S,Fr=new S,Rm=new S,Am=new Ye,Sd=new S(1,0,0),Ed=new S(0,1,0),bd=new S(0,0,1),Td={type:"added"},Cm={type:"removed"},Vs={type:"childadded",child:null},mh={type:"childremoved",child:null},gh=!0,xh=!0,tn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new S,e=new Sn,n=new Ye,s=new S(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Xt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=gh,this.matrixWorldAutoUpdate=xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Fr,ea,this.up):Ci.lookAt(ea,Fr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ci),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cm),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh=t}};tn.DEFAULT_UP=new S(0,1,0);var xe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},xs={h:0,s:0,l:0};function _h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=hu(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_h(o,r,t+1/3),this.g=_h(o,r,t),this.b=_h(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ie.workingToColorSpace(dn.copy(this),t),Math.round(Qt(dn.r*255,0,255))*65536+Math.round(Qt(dn.g*255,0,255))*256+Math.round(Qt(dn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Pe){ie.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(xs),ti.s===0&&(ti.h=xs.h),xs.s===0&&(xs.h=ti.h);let n=Wr(ti.h,xs.h,e),s=Wr(ti.s,xs.s,e),r=Wr(ti.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new nt;nt.NAMES=Of;var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new S,Ii=new S,yh=new S,Pi=new S,Gs=new S,Ws=new S,wd=new S,Mh=new S,vh=new S,Sh=new S,Eh=new Me,bh=new Me,Th=new Me,to=class i{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ii.subVectors(n,e),yh.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ii),l=ei.dot(yh),c=Ii.dot(Ii),h=Ii.dot(yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Eh.setScalar(0),bh.setScalar(0),Th.setScalar(0),Eh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(bh,r.y),o.addScaledVector(Th,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),Mh.subVectors(t,n);let l=Gs.dot(Mh),c=Ws.dot(Mh);if(l<=0&&c<=0)return e.copy(n);vh.subVectors(t,s);let h=Gs.dot(vh),u=Ws.dot(vh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);Sh.subVectors(t,r);let f=Gs.dot(Sh),p=Ws.dot(Sh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ws,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return wd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(wd,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),ia.subVectors(this.max,Br),Xs.subVectors(t.a,Br),qs.subVectors(t.b,Br),Ys.subVectors(t.c,Br),!wh(Pm,Xs,qs,Ys,ia)))return!1;Ji.subVectors(qs,Xs),$i.subVectors(Ys,qs),_s.subVectors(Xs,Ys);let e=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-_s.y,_s.x,0];return wh(e,Xs,qs,Ys,ia)?(sa.crossVectors(Ji,$i),e=[sa.x,sa.y,sa.z],wh(e,Xs,qs,Ys,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new S,new S,new S,new S,new S,new S,new S,new S],ni=new S,na=new yi,Xs=new S,qs=new S,Ys=new S,Ji=new S,$i=new S,_s=new S,Br=new S,ia=new S,sa=new S,ys=new S,Pm=[1,0,0,0,1,0,0,0,1];function wh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ve=new S,ra=new ht,Lm=0,Le=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bf(t,this.array)}};var or=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=new yi,Or=new S,Rh=new S,Mi=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Rh)),this.expandByPoint(Or.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nm=0,Vn=new ae,Ah=new tn,Zs=new S,Dn=new yi,zr=new yi,pi=new S,oa=new S,aa=new S,fe=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?ar:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Dn.min),aa.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(Dn.min,zr.min),aa.addVectors(Dn.max,zr.max),Dn.expandByPoint(oa),Dn.expandByPoint(aa)):(Dn.expandByPoint(zr.min),Dn.expandByPoint(zr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),pi.add(Zs)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new S,l[y]=new S;let h=new S,u=new S,d=new S,f=new ht,p=new ht,x=new ht,m=new S,g=new S;function M(y,T,L){c[y]=c[T]=c[L]=1,h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,y),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[y].add(m),a[T].add(m),a[L].add(m),l[y].add(g),l[T].add(g),l[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let y=0,T=A.length;y<T;++y){let L=A[y],N=L.start,P=L.count;for(let U=N,O=Math.min(t.count,N+P);U<O;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new S,C=new S,b=new S,_=new S;function v(y){b.fromBufferAttribute(s,y),_.copy(b);let T=a[y];E.copy(T),E.sub(b.multiplyScalar(b.dot(T))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),C.crossVectors(_,T);let N=C.dot(l[y])<0?-1:1;o.setXYZW(y,E.x,E.y,E.z,N)}for(let y=0,T=n.count;y<T;++y)c[y]&&v(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new S,r=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Le(d,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ch=new S,Um=new S,Fm=new Xt,ii=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ch.subVectors(n,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fm.getNormalMatrix(t),s=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bm=0,Xn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=rs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=$h,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new S,Ih=new S,la=new S,ca=new S,lr=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ih.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(la,d),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,E=Math.abs(l),C=Math.abs(c),b=Math.abs(h),_,v,y,T,L,N,P,U,O,V,k,Z;if(E>=C&&E>=b?(y=l,N=u,O=p,Z=g,l>=0?(_=c,v=h,T=d,L=f,P=x,U=m,V=M,k=A):(_=h,v=c,T=f,L=d,P=m,U=x,V=A,k=M)):C>=b?(y=c,N=d,O=x,Z=M,c>=0?(_=h,v=l,T=f,L=u,P=m,U=p,V=A,k=g):(_=l,v=h,T=u,L=f,P=p,U=m,V=g,k=A)):(y=h,N=f,O=m,Z=A,h>=0?(_=l,v=c,T=u,L=d,P=p,U=x,V=g,k=M):(_=c,v=l,T=d,L=u,P=x,U=p,V=M,k=g)),y===0)return null;let q=_/y,tt=v/y,_t=1/y,Mt=T-q*N,se=L-tt*N,Q=P-q*O,bt=U-tt*O,Ct=V-q*Z,Ft=k-tt*Z,Tt=Ct*bt-Ft*Q,Zt=Mt*Ft-se*Ct,He=Q*se-bt*Mt;if(s){if(Tt<0||Zt<0||He<0)return null}else if((Tt<0||Zt<0||He<0)&&(Tt>0||Zt>0||He>0))return null;let Ot=Tt+Zt+He;if(Ot===0)return null;let me=_t*(Tt*N+Zt*O+He*Z);return(Ot>0?me<0:me>0)?null:this.at(me/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rd=new ae,Ms=new lr,ha=new Mi,Ad=new S,ua=new S,da=new S,fa=new S,Cd=new S,Id=new S,Pd=new S,pa=new ht,ma=new ht,ga=new ht,Ph=new Me,xa=new Me,Ld=new S,_a=new S,et=class extends tn{constructor(t=new fe,e=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ph.fromBufferAttribute(o[c],e),a?xa.addScaledVector(Ph,u):xa.addScaledVector(Ph.sub(n),u))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(ha.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ha,Ad)===null||Ms.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,C=A;E<C;E+=3){let b=a.getX(E),_=a.getX(E+1),v=a.getX(E+2);s=ya(this,g,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),A=a.getX(m+1),E=a.getX(m+2);s=ya(this,o,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,C=A;E<C;E+=3){let b=E,_=E+1,v=E+2;s=ya(this,g,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,A=m+1,E=m+2;s=ya(this,o,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Om(i,t,e,n,s,r,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ss,a),l===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:i}}function ya(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,da),i.getVertexAttribute("position",c,fa);let h=Om(i,t,e,n,ua,da,fa,Ld);if(h){let u=new S;to.getBarycoord(Ld,ua,da,fa,u),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",c,ga),h.uv=new ht().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",c,ga),h.uv1=new ht().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),o&&(i.getVertexAttribute("normal",a,Cd),i.getVertexAttribute("normal",l,Id),i.getVertexAttribute("normal",c,Pd),h.normal=new S().addScaledVector(Cd,u.x).addScaledVector(Id,u.y).addScaledVector(Pd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new S,materialIndex:0};to.getNormal(ua,da,fa,d.normal),h.face=d,h.barycoord=u}return h}var eo=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,h=De,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new ae,Dd=new ae,Ma=[],Nd=new yi,zm=new ae,Hr=new et,kr=new Mi,En=class extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Nd.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),kr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Dd.multiplyMatrices(n,Js),Hr.matrixWorld=Dd,Hr.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let l=Ma[o];l.instanceId=r,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(s*this.count),s,this.count,yl,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Mi,Hm=new ht(.5,.5),va=new S,Qi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],A=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,g-p,C-M).normalize(),s[1].setComponents(c+o,f+h,g+p,C+M).normalize(),s[2].setComponents(c+a,f+u,g+x,C+A).normalize(),s[3].setComponents(c-a,f-u,g-x,C-A).normalize(),n)s[4].setComponents(l,d,m,E).normalize(),s[5].setComponents(c-l,f-d,g-m,C-E).normalize();else if(s[4].setComponents(c-l,f-d,g-m,C-E).normalize(),e===Wn)s[5].setComponents(c+l,f+d,g+m,C+E).normalize();else if(e===er)s[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Hm.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new ae,Wa=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vi=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xa=new S,qa=new S,Fd=new ae,Vr=new lr,Sa=new Mi,Lh=new S,Bd=new S,ji=class extends tn{constructor(t=new fe,e=new vi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xa.fromBufferAttribute(e,s-1),qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);t.setAttribute("lineDistance",new Gt(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Fd.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(Fd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),A=Ea(this,t,Vr,l,g,M,x);A&&e.push(A)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Ea(this,t,Vr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Ea(this,t,Vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Ea(this,t,Vr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Xa,qa,Lh,Bd)>n)return;Lh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lh);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Od=new S,zd=new S,no=class extends ji{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Od.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Od.distanceTo(zd);t.setAttribute("lineDistance",new Gt(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ya=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new ae,kh=new lr,ba=new Mi,Ta=new S,cr=class extends tn{constructor(t=new fe,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Hd.copy(s).invert(),kh.copy(t.ray).applyMatrix4(Hd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ta.fromBufferAttribute(u,m),kd(Ta,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ta.fromBufferAttribute(u,p),kd(Ta,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kd(i,t,e,n,s,r,o){let a=kh.distanceSqToPoint(i);if(a<e){let l=new S;kh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends vn{constructor(t=[],e=zi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nn=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends vn{constructor(t,e,n=ri,s,r,o,a=De,l=De,c,h=xi,u=1){if(h!==xi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends Fi{constructor(t,e=ri,n=zi,s,r,o=De,a=De,l,c=xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ro=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wt=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(x,m,g,M,A,E,C,b,_,v,y){let T=E/_,L=C/v,N=E/2,P=C/2,U=b/2,O=_+1,V=v+1,k=0,Z=0,q=new S;for(let tt=0;tt<V;tt++){let _t=tt*L-P;for(let Mt=0;Mt<O;Mt++){let se=Mt*T-N;q[x]=se*M,q[m]=_t*A,q[g]=U,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(Mt/_),u.push(1-tt/v),k+=1}}for(let tt=0;tt<v;tt++)for(let _t=0;_t<_;_t++){let Mt=d+_t+O*tt,se=d+_t+O*(tt+1),Q=d+(_t+1)+O*(tt+1),bt=d+(_t+1)+O*tt;l.push(Mt,se,bt),l.push(se,Q,bt),Z+=6}a.addGroup(f,Z,y),f+=Z,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wn=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new S,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ce=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function M(){let E=new S,C=new S,b=0,_=(e-t)/n;for(let v=0;v<=r;v++){let y=[],T=v/r,L=T*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,U=P*l+a,O=Math.sin(U),V=Math.cos(U);C.x=L*O,C.y=-T*n+m,C.z=L*V,u.push(C.x,C.y,C.z),E.set(O,_,V).normalize(),d.push(E.x,E.y,E.z),f.push(P,1-T),y.push(p++)}x.push(y)}for(let v=0;v<s;v++)for(let y=0;y<r;y++){let T=x[y][v],L=x[y+1][v],N=x[y+1][v+1],P=x[y][v+1];(t>0||y!==0)&&(h.push(T,L,P),b+=3),(e>0||y!==r-1)&&(h.push(L,N,P),b+=3)}c.addGroup(g,b,0),g+=b}function A(E){let C=p,b=new ht,_=new S,v=0,y=E===!0?t:e,T=E===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let U=N/s*l+a,O=Math.cos(U),V=Math.sin(U);_.x=y*V,_.y=m*T,_.z=y*O,u.push(_.x,_.y,_.z),d.push(0,T,0),b.x=O*.5+.5,b.y=V*.5*T+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let P=C+N,U=L+N;E===!0?h.push(U,U+1,P):h.push(U+1,U,P),v+=3}c.addGroup(g,v,E===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Je=class i extends ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let A=new S,E=new S,C=new S;for(let b=0;b<e.length;b+=3)f(e[b+0],A),f(e[b+1],E),f(e[b+2],C),l(A,E,C,M)}function l(M,A,E,C){let b=C+1,_=[];for(let v=0;v<=b;v++){_[v]=[];let y=M.clone().lerp(E,v/b),T=A.clone().lerp(E,v/b),L=b-v;for(let N=0;N<=L;N++)N===0&&v===b?_[v][N]=y:_[v][N]=y.clone().lerp(T,N/L)}for(let v=0;v<b;v++)for(let y=0;y<2*(b-v)-1;y++){let T=Math.floor(y/2);y%2===0?(d(_[v][T+1]),d(_[v+1][T]),d(_[v][T])):(d(_[v][T+1]),d(_[v+1][T+1]),d(_[v+1][T]))}}function c(M){let A=new S;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(M),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function h(){let M=new S;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let E=m(M)/2/Math.PI+.5,C=g(M)/Math.PI+.5;o.push(E,1-C)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let A=o[M+0],E=o[M+2],C=o[M+4],b=Math.max(A,E,C),_=Math.min(A,E,C);b>.9&&_<.1&&(A<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,A){let E=M*3;A.x=t[E+0],A.y=t[E+1],A.z=t[E+2]}function p(){let M=new S,A=new S,E=new S,C=new S,b=new ht,_=new ht,v=new ht;for(let y=0,T=0;y<r.length;y+=9,T+=6){M.set(r[y+0],r[y+1],r[y+2]),A.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),b.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),C.copy(M).add(A).add(E).divideScalar(3);let L=m(C);x(b,T+0,M,L),x(_,T+2,A,L),x(v,T+4,E,L)}}function x(M,A,E,C){C<0&&M.x===1&&(o[A]=M.x-1),E.x===0&&E.z===0&&(o[A]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new S,s=[],r=[],o=[],a=new S,l=new ae;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new S)}r[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends oo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Vd=new S,Gd=new S,Dh=new du,Nh=new du,Uh=new du,Bi=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new S){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Nh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Uh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Dh.calc(l),Nh.calc(l),Uh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function km(i,t){let e=1-i;return e*e*t}function Vm(i,t){return 2*(1-i)*i*t}function Gm(i,t){return i*i*t}function Xr(i,t,e,n){return km(i,t)+Vm(i,e)+Gm(i,n)}function Wm(i,t){let e=1-i;return e*e*e*t}function Xm(i,t){let e=1-i;return 3*e*e*i*t}function qm(i,t){return 3*(1-i)*i*i*t}function Ym(i,t){return i*i*i*t}function qr(i,t,e,n,s){return Wm(i,t)+Xm(i,e)+qm(i,n)+Ym(i,s)}var $a=class extends qn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends qn{constructor(t=new S,e=new S,n=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new S){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends qn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends qn{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends qn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends qn{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Wd(a,l.x,c.x,h.x,u.x),Wd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Zm=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Bi,CubicBezierCurve:$a,CubicBezierCurve3:Ka,EllipseCurve:oo,LineCurve:Qa,LineCurve3:ja,QuadraticBezierCurve:tl,QuadraticBezierCurve3:ao,SplineCurve:el});var Rn=class i extends Za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},lo=class i extends fe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new S,d=new ht,f=new S,p=new S,x=new S,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let M=0;M<=e;M++){let A=n+M*h*s,E=Math.sin(A),C=Math.cos(A);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*E,u.y=t[b].y,u.z=t[b].x*C,o.push(u.x,u.y,u.z),d.x=M/e,d.y=b/(t.length-1),a.push(d.x,d.y);let _=l[3*b+0]*E,v=l[3*b+1],y=l[3*b+0]*C;c.push(_,v,y)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let E=A+M*t.length,C=E,b=E+t.length,_=E+t.length+1,v=E+1;r.push(C,b,v),r.push(_,v,b)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ne=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*d-o;for(let A=0;A<c;A++){let E=A*u-r;p.push(E,-M,0),x.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let A=M+c*g,E=M+c*(g+1),C=M+1+c*(g+1),b=M+1+c*g;f.push(A,E,b),f.push(E,C,b)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},An=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new S,p=new ht;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,A=M,E=M+n+1,C=M+n+2,b=M+1;a.push(A,E,b),a.push(E,C,b)}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var le=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new S,d=new S,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,E=o+A*a,C=t*Math.cos(E),b=Math.sqrt(t*t-C*C),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let y=v/e,T=s+y*r;u.x=-b*Math.cos(T),u.y=C,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(y+_,1-A),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let A=h[g][M+1],E=h[g][M],C=h[g+1][M],b=h[g+1][M+1];(g!==0||o>0)&&f.push(A,E,b),(g!==n-1||l<Math.PI)&&f.push(E,C,b)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Be=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new S,f=new S,p=new S;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,E=(s+1)*x+m;l.push(g,M,E),l.push(M,A,E)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ts=class i extends fe{constructor(t=new ao(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,l=new S,c=new ht,h=new S,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function x(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),M(),g()}function m(A){h=t.getPointAt(A/e,h);let E=o.normals[A],C=o.binormals[A];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,v=Math.sin(_),y=-Math.cos(_);l.x=y*E.x+v*C.x,l.y=y*E.y+v*C.y,l.z=y*E.z+v*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let A=1;A<=e;A++)for(let E=1;E<=s;E++){let C=(s+1)*(A-1)+(E-1),b=(s+1)*A+(E-1),_=(s+1)*A+E,v=(s+1)*(A-1)+E;p.push(C,b,v),p.push(b,_,v)}}function M(){for(let A=0;A<=e;A++)for(let E=0;E<=s;E++)c.x=A/e,c.y=E/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var ki={clone:Is,merge:mn},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new S().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hr=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mr,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bs=class extends Xn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mr,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var co=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mr,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nl=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-n;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,l=2*n-e;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,E=f*m-f*x;for(let C=0;C!==a;++C)r[C]=g*o[h+C]+M*o[c+C]+A*o[l+C]+E*o[u+C];return r}},rl=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ol=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,M=u[g],A=u[g+1],E=t*d+p*2,C=h[E],b=h[E+1],_=jm(n,e,M,C,s);r[p]=zf(_,x,A,b,m)}return r}};function zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Qm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break;case Bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ha;var ns=class extends Un{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Yr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Un{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Yr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new dl,fl=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fh=new ae,Zd=new S,Jd=new S,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new S,Aa=new Ye,mi=new S,po=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Aa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Aa,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Aa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Aa,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new S,$d=new ht,Kd=new ht,fn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,$d,Kd),e.subVectors(Kd,$d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vh=class extends fo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},si=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ts=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends fo{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,Qs=1,dr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let o=new fn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let a=new fn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let l=new fn(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},go=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=t0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function t0(){this._document.hidden===!1&&this.reset()}var pu="\\[\\]\\.:\\/",e0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",n0="[^"+pu.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",mu),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),a0=new RegExp("^"+i0+s0+r0+o0+"$"),l0=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(t){let e=a0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(s)||Ca.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Wh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var xo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function gu(i,t,e,n){let s=c0(n);switch(e){case iu:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case El:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Al:case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Lo:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(i){switch(i){case Cn:case jh:return{byteLength:1,components:1};case pr:case tu:case on:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case ri:case gl:case bn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:x0,alphahash_pars_fragment:_0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:v0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:b0,batching_pars_vertex:T0,batching_vertex:w0,begin_vertex:R0,beginnormal_vertex:A0,bsdfs:C0,iridescence_fragment:I0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:O0,color_vertex:z0,common:H0,defaultnormal_vertex:k0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:$0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lg,envmap_vertex:Q0,fog_vertex:j0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:Sg,map_fragment:Eg,map_pars_fragment:bg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Ig,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:Jg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:dx,uv_pars_vertex:fx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:vx,depth_vert:Sx,depth_frag:Ex,distance_vert:bx,distance_frag:Tx,equirect_vert:wx,equirect_frag:Rx,linedashed_vert:Ax,linedashed_frag:Cx,meshbasic_vert:Ix,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Dx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Bx,meshphong_vert:Ox,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:kx,meshtoon_vert:Vx,meshtoon_frag:Gx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Jx},Bo=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Oi});r.uniforms.tEquirect.value=e;let o=new et(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=Mn),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new et(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,t,e){return new Bo(i,{minFilter:As,generateMipmaps:t,type:on,colorSpace:Zr,depthBuffer:e})}function yr(i,t,e){return new Te({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Oe,blending:Oi,depthTest:!1,depthWrite:!1})}function kf(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $x=256,Gf=256,Kx=512,yu=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(No(6/r),16),$x),a=Math.min(2*o,Gf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nc(o,!1,!1),n.texture.minFilter=Mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(No(s),Gf),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qx(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ti={basic:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:mn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:mn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:mn([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:mn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:mn([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:mn([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:mn([Et.common,Et.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:mn([Et.lights,Et.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ti.physical={uniforms:mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var jl={r:0,b:0,g:0},jx=new ae,cp=new Xt;cp.set(-1,0,0,0,1,0,0,0,1);function t_(i,t,e,n,s,r){let o=new nt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let _=b.mapping;(_===zi||_===os||_===wo||_===Ro)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=t.get(b)}return b}function m(C){let b=C.background,_=f.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(C,_));let v=C.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==v){let y=b.image;if(!(y&&(b.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;p===null&&(p=new yu(i)),_.renderTarget=p.fromTexture(b,v,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function g(C){let b=!1,_=x(C);_===null?A(o,a):_&&_.isColor&&(A(_,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new et(new Wt(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Is(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new et(new Ne(2,2),new Te({name:"BackgroundMaterial",uniforms:Is(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,b){C.getRGB(jl,fu(i)),e.buffers.color.setClear(jl.r,jl.g,jl.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,A(o,a)},render:g,addToRenderList:M,dispose:E}}function e_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,N,P,U,O){let V=!1,k=u(L,U,P,N);r!==k&&(r=k,c(r.object)),V=f(L,U,P,O),V&&p(L,U,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,E(L,N,P,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,P,U){let O=U.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let k=L.isInstancedMesh===!0?L.id:0,Z=V[k];Z===void 0&&(Z={},V[k]=Z);let q=Z[P.id];q===void 0&&(q={},Z[P.id]=q);let tt=q[O];return tt===void 0&&(tt=d(l()),q[O]=tt),tt}function d(L){let N=[],P=[],U=[];for(let O=0;O<e;O++)N[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,N,P,U){let O=r.attributes,V=N.attributes,k=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let _t=O[q],Mt=V[q];if(Mt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function p(L,N,P,U){let O={},V=N.attributes,k=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let _t=V[q];_t===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),O[q]=Mt,k++}r.attributes=O,r.attributesNum=k,r.index=U}function x(){let L=r.newAttributes;for(let N=0,P=L.length;N<P;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let P=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;P[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),O[L]!==N&&(i.vertexAttribDivisor(L,N),O[L]=N)}function M(){let L=r.newAttributes,N=r.enabledAttributes;for(let P=0,U=N.length;P<U;P++)N[P]!==L[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function A(L,N,P,U,O,V,k){k===!0?i.vertexAttribIPointer(L,N,P,O,V):i.vertexAttribPointer(L,N,P,U,O,V)}function E(L,N,P,U){x();let O=U.attributes,V=P.getAttributes(),k=N.defaultAttributeValues;for(let Z in V){let q=V[Z];if(q.location>=0){let tt=O[Z];if(tt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let _t=tt.normalized,Mt=tt.itemSize,se=t.get(tt);if(se===void 0)continue;let Q=se.buffer,bt=se.type,Ct=se.bytesPerElement,Ft=bt===i.INT||bt===i.UNSIGNED_INT||tt.gpuType===gl;if(tt.isInterleavedBufferAttribute){let Tt=tt.data,Zt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,He=tt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot,Tt.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ot=0;Ot<q.locationSize;Ot++)A(q.location+Ot,Mt/q.locationSize,bt,_t,Zt*Ct,(He+Mt/q.locationSize*Ot)*Ct,Ft)}else{if(tt.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)g(q.location+Tt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)m(q.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Tt=0;Tt<q.locationSize;Tt++)A(q.location+Tt,Mt/q.locationSize,bt,_t,Mt*Ct,Mt/q.locationSize*Tt*Ct,Ft)}}else if(k!==void 0){let _t=k[Z];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(q.location,_t);break;case 3:i.vertexAttrib3fv(q.location,_t);break;case 4:i.vertexAttrib4fv(q.location,_t);break;default:i.vertexAttrib1fv(q.location,_t)}}}}M()}function C(){y();for(let L in n){let N=n[L];for(let P in N){let U=N[P];for(let O in U){let V=U[O];for(let k in V)h(V[k].object),delete V[k];delete U[O]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let P in N){let U=N[P];for(let O in U){let V=U[O];for(let k in V)h(V[k].object),delete V[k];delete U[O]}}delete n[L.id]}function _(L){for(let N in n){let P=n[N];for(let U in P){let O=P[U];if(O[L.id]===void 0)continue;let V=O[L.id];for(let k in V)h(V[k].object),delete V[k];delete O[L.id]}}}function v(L){for(let N in n){let P=n[N],U=L.isInstancedMesh===!0?L.id:0,O=P[U];if(O!==void 0){for(let V in O){let k=O[V];for(let Z in k)h(k[Z].object),delete k[Z];delete O[V]}delete P[U],Object.keys(P).length===0&&delete n[N]}}}function y(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function n_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==oi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let v=_===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==bn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:C,samples:b}}function s_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,A=M*4,E=g.clippingState||null;l.value=E,E=h(p,d,A,f);for(let C=0;C!==A;++C)E[C]=e[C];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,E=f;A!==x;++A,E+=4)o.copy(u[A]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Wf=256,r_=3,o_=20,hp=256,up=16,a_=3,l_=new S,c_=new nt,_r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=l_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(c_));let m=new dr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,No(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===os?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),n=Math.log2(t)-r_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-a_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function h_(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function u_(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function d_(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function f_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===wo||f===Ro)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Bo(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===wo||f===Ro,x=f===zi||f===os;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===wo?d.mapping=zi:f===Ro&&(d.mapping=os),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,A=m.count>=65535?ar:or,E=new A(Math.ceil(M/3)*6,1),C=E.array;if(x!==null){let _=x.array;g=x.version;for(let v=0,y=0;v<M;v+=3){let T=_[v+0],L=_[v+1],N=_[v+2];C[y++]=T,C[y++]=L,C[y++]=L,C[y++]=N,C[y++]=N,C[y++]=T}}else{g=m.version;for(let _=0,v=0;_<M;_+=3){let y=_+0,T=_+1,L=_+2;C[v++]=y,C[v++]=T,C[v++]=T,C[v++]=L,C[v++]=L,C[v++]=y}}E.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,E)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function g_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function __(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let E=a.attributes.position.count*A,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*C*4*u),_=new Kr(b,E,C,u);_.type=bn,_.needsUpdate=!0;let v=A*4;for(let T=0;T<u;T++){let L=m[T],N=g[T],P=M[T],U=E*C*4*T;for(let O=0;O<L.count;O++){let V=O*v;f===!0&&(s.fromBufferAttribute(L,O),b[U+V+0]=s.x,b[U+V+1]=s.y,b[U+V+2]=s.z,b[U+V+3]=0),p===!0&&(s.fromBufferAttribute(N,O),b[U+V+4]=s.x,b[U+V+5]=s.y,b[U+V+6]=s.z,b[U+V+7]=0),x===!0&&(s.fromBufferAttribute(P,O),b[U+V+8]=s.x,b[U+V+9]=s.y,b[U+V+10]=s.z,b[U+V+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ht(E,C)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function y_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[Mo]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[So]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[To]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function v_(i,t,e,n,s,r){let o=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(h,u),f=new Ts(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,A=[],E=!1,C=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let v=0;v<A.length;v++){let y=A[v];y.setSize&&y.setSize(b,_)}},this.setEffects=function(b){A=b,E=A.length>0&&A[0].isRenderPass===!0;let _=o.width,v=o.height;A.length>0&&a===null&&(a=new Ze(_,v,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(_,v,{type:on,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&A.some(T=>T.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Fi(_,v),r===!0&&(c.format=Ei,c.type=Cs)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let T=0;T<A.length;T++){let L=A[T];L.setSize&&L.setSize(_,v),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Si&&A.length===0)return!1;if(M=_,_!==null){let v=_.width,y=_.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return E===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Si,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),v=(_-C)/1e3;C=_;let y=o,T=a;for(let L=0;L<A.length;L++){let N=A[L];N.enabled!==!1&&(N.render(b,T,y,v),N.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ie.getTransfer(p)===ue&&(u.defines.SRGB_TRANSFER="");let L=M_[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(M),b.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dp=new vn,fp=new Fi(1,1),pp=new so(1),mp=new Kr,gp=new Ga,xp=new io,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Ke(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Ke(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Ke(e,n)}}function C_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function rc(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(fp):r=dp,e.setTexture2D(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gp,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(pp):r=xp,e.setTextureCube(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mp,s)}function k_(i){switch(i){case 5126:return S_;case 35664:return E_;case 35665:return b_;case 35666:return T_;case 35674:return w_;case 35675:return R_;case 35676:return A_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function V_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function X_(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function q_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function K_(i,t){i.uniform3iv(this.addr,t)}function Q_(i,t){i.uniform4iv(this.addr,t)}function j_(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rc(fp):o=dp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gp,r[o])}function ry(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rc(pp):o=xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oy(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mp,r[o])}function ay(i){switch(i){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return Q_;case 5125:return j_;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}},vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function $f(i,t){i.seq.push(t),i.map[t.id]=t}function ly(i,t,e){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$f(e,c===void 0?new Mu(a,i,t):new vu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Su(a),$f(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ly(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cy=37297,hy=0;function uy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qf=new Xt;function dy(i){ie._getMatrix(Qf,ie.workingColorSpace,i);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uy(i.getShaderSource(t),a)}else return r}function fy(i,t){let e=dy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var py={[Mo]:"Linear",[vo]:"Reinhard",[So]:"Cineon",[Rs]:"ACESFilmic",[bo]:"AgX",[To]:"Neutral",[Eo]:"Custom"};function my(i,t){let e=py[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new S;function gy(){ie.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function _y(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(My,vy)}function vy(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(Sy,Ey)}function Ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var by={[_o]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return by[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wy={[os]:"ENVMAP_MODE_REFRACTION"};function Ry(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ay={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function Cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ay[i.combine]||"ENVMAP_BLENDING_NONE"}function Iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ty(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ry(e),u=Cy(e),d=xy(e),f=_y(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(x=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?jt.tonemapping_pars_fragment:"",e.toneMapping!==Si?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Eu(o),o=tp(o,e),o=ep(o,e),a=Eu(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,A=g+m+a,E=Kf(s,s.VERTEX_SHADER,M),C=Kf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(C)||"",U=L.trim(),O=N.trim(),V=P.trim(),k=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,C);else{let q=jf(s,E,"vertex"),tt=jf(s,C,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+q+`
`+tt)}else U!==""?Ut("WebGLProgram: Program Info Log:",U):(O===""||V==="")&&(Z=!1);Z&&(T.diagnostics={runnable:k,programLog:U,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(C),_=new xr(s,p),v=yy(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(p,cy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=C,this}var Py=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Ly(i){return i===as||i===Lo||i===Do}function Dy(i,t,e,n,s,r){let o=new Qr,a=new bu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,y,T,L,N){let P=T.fog,U=L.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||O,V),Z=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_t=tt!==void 0?tt.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let se,Q,bt,Ct;if(Z){let St=Ti[Z];se=St.vertexShader,Q=St.fragmentShader}else{se=_.vertexShader,Q=_.fragmentShader;let St=a.getVertexShaderStage(_),Kt=a.getFragmentShaderStage(_);a.update(_,St,Kt),bt=St.id,Ct=Kt.id}let Ft=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Zt=L.isInstancedMesh===!0,He=L.isBatchedMesh===!0,Ot=!!_.map,me=!!_.matcap,Re=!!k,re=Re&&k.isPMREMTexture===!0,sn=!!_.aoMap,Ue=!!_.lightMap,On=!!_.bumpMap&&_.wireframe===!1,Ae=!!_.normalMap,$n=!!_.displacementMap,rn=!!_.emissiveMap,Pn=!!_.metalnessMap,zn=!!_.roughnessMap,Hn=_.anisotropy>0,H=_.clearcoat>0,kn=_.diffuseRoughness>0,Ce=_.dispersion>0,Ie=_.retroreflectivity>0,ft=_.iridescence>0,Xe=_.sheen>0,zt=_.transmission>0,qt=Hn&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,w=H&&!!_.clearcoatNormalMap,G=H&&!!_.clearcoatRoughnessMap,st=kn&&!!_.diffuseRoughnessMap,j=ft&&!!_.iridescenceMap,ut=ft&&!!_.iridescenceThicknessMap,pt=Xe&&!!_.sheenColorMap,$=Xe&&!!_.sheenRoughnessMap,K=!!_.specularMap,dt=!!_.specularColorMap,Rt=!!_.specularIntensityMap,B=zt&&!!_.transmissionMap,J=zt&&!!_.thicknessMap,rt=!!_.gradientMap,lt=!!_.alphaMap,xt=_.alphaTest>0,vt=!!_.alphaHash,Ht=!!_.extensions,ot=Si;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=i.toneMapping);let $t=re?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:Q,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:He,batchingColor:He&&L._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&L.instanceColor!==null,instancingMorph:Zt&&L.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:me,envMap:Re,envMapMode:Re&&k.mapping,envMapPMREM:re,envMapMaxLod:re?$t.length-1:null,envMapSize:re?$t[0].width:null,aoMap:sn,lightMap:Ue,bumpMap:On,normalMap:Ae,displacementMap:$n,emissiveMap:rn,normalMapObjectSpace:Ae&&_.normalMapType===bf,normalMapTangentSpace:Ae&&_.normalMapType===mr,packedNormalMap:Ae&&_.normalMapType===mr&&Ly(_.normalMap.format),metalnessMap:Pn,roughnessMap:zn,anisotropy:Hn,anisotropyMap:qt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:kn,diffuseRoughnessMap:st,dispersion:Ce,retroreflection:Ie,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Xe,sheenColorMap:pt,sheenRoughnessMap:$,specularMap:K,specularColorMap:dt,specularIntensityMap:Rt,transmission:zt,transmissionMap:B,thicknessMap:J,gradientMap:rt,opaque:_.transparent===!1&&_.blending===rs&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:xt,alphaHash:vt,combine:_.combine,mapUv:Ot&&f(_.map.channel),aoMapUv:sn&&f(_.aoMap.channel),lightMapUv:Ue&&f(_.lightMap.channel),bumpMapUv:On&&f(_.bumpMap.channel),normalMapUv:Ae&&f(_.normalMap.channel),displacementMapUv:$n&&f(_.displacementMap.channel),emissiveMapUv:rn&&f(_.emissiveMap.channel),metalnessMapUv:Pn&&f(_.metalnessMap.channel),roughnessMapUv:zn&&f(_.roughnessMap.channel),anisotropyMapUv:qt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:Rt&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:lt&&f(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ae||Hn),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Ot||lt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&Ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:rn&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jt,flipSided:_.side===Oe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let y in _.defines)v.push(y),v.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(m(v,_),g(v,_)),v.push(_.customProgramCacheKey),v.join()}function m(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let v=d[_.type],y;if(v){let T=Ti[v];y=ki.clone(T.uniforms)}else y=_.uniforms;return y}function A(_,v){let y=h.get(v);return y!==void 0?++y.usedTimes:(y=new Iy(i,v,_,s),c.push(y),h.set(v,y)),y}function E(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:b}}function Ny(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),t++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let A=a(d,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||Uy),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new S,color:new nt};break;case"SpotLight":e={position:new S,direction:new S,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":e={color:new nt,position:new S,halfWidth:new S,halfHeight:new S};break}return i[t.id]=e,e}}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function Hy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ky(i){let t=new By,e=Oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new S,r=new ae,o=new ae;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,M=0,A=0,E=0,C=0,b=0,_=0,v=0,y=0;c.sort(Hy);for(let L=0,N=c.length;L<N;L++){let P=c[L],U=P.color,O=P.intensity,V=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===as?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=k;let _t=q.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),n.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=_t,p++}n.sun[f]=Z,f++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=Z,m++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(O),Z.distance=V,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[M]=Z;let q=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,q.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[M]=q.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=k,_++}M++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(U).multiplyScalar(O),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=Z,A++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(O),Z.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[E]=Z,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==A||T.hemiLength!==E||T.numSunShadows!==p||T.numDirectionalShadows!==C||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=M,T.rectAreaLength=A,T.hemiLength=E,T.numSunShadows=p,T.numDirectionalShadows=C,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=v,n.version=zy++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let E=c[M];if(E.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(E.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function op(i){let t=new ky(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Vy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new op(i),t.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`,Xy=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],qy=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],ap=new ae,Uo=new S,_u=new S;function Yy(i,t,e){let n=new Qi,s=new ht,r=new ht,o=new Me,a=new nl,l=new il,c={},h=e.maxTextureSize,u={[ss]:Oe,[Oe]:ss,[Jt]:Jt},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let g=this.type;this.render=function(b,_,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===tf&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let y=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=b.length;U<O;U++){let V=b[U],k=V.shadow;if(k===void 0){Ut("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===fr){if(V.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ze(s.x,s.y,{format:as,type:on,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Fi(s.x,s.y,bn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else V.isPointLight?(k.map=new Bo(s.x),k.map.depthTexture=new so(s.x,ri)):(k.map=new Ze(s.x,s.y),k.map.depthTexture=new Fi(s.x,s.y,ri)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=xi,this.type===_o?(k.map.depthTexture.compareFunction=q?ou:ru,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,v);let _t=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let Mt=0;Mt<tt;Mt++){let se=k.getCamera(Mt);if(V.isPointLight){let Q=k.camera,bt=k.matrix,Ct=V.distance||Q.far;Ct!==Q.far&&(Q.far=Ct,Q.updateProjectionMatrix()),Uo.setFromMatrixPosition(V.matrixWorld),Q.position.copy(Uo),_u.copy(Q.position),_u.add(Xy[Mt]),Q.up.copy(qy[Mt]),Q.lookAt(_u),Q.updateMatrixWorld(),bt.makeTranslation(-Uo.x,-Uo.y,-Uo.z),ap.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ap,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(k.map),i.clear());let Q=k.getViewport(Mt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(o)}n=k.getFrustum(Mt),E(_,v,se,V,_t,this.type)}k.isPointLightShadow!==!0&&this.type===fr&&M(k,v),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,T,L)};function M(b,_){let v=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ze(s.x,s.y,{format:as,type:on}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,v,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,v,f,x,null)}function A(b,_,v,y){let T=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)T=L;else if(T=v.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=T.uuid,P=_.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let O=U[P];O===void 0&&(O=T.clone(),U[P]=O,_.addEventListener("dispose",C)),T=O}if(T.visible=_.visible,T.wireframe=_.wireframe,y===fr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=v}return T}function E(b,_,v,y,T,L){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===fr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let U=t.update(b),O=b.material;if(Array.isArray(O)){let V=U.groups;for(let k=0,Z=V.length;k<Z;k++){let q=V[k],tt=O[q.materialIndex];if(tt&&tt.visible){let _t=A(b,tt,y,L);b.onBeforeShadow(i,b,_,v,U,_t,q),i.renderBufferDirect(v,null,U,_t,b,q),b.onAfterShadow(i,b,_,v,U,_t,q)}}}else if(O.visible){let V=A(b,O,y,L);b.onBeforeShadow(i,b,_,v,U,V,null),i.renderBufferDirect(v,null,U,V,b,null),b.onAfterShadow(i,b,_,v,U,V,null)}}let P=b.children;for(let U=0,O=P.length;U<O;U++)E(P[U],_,v,y,T,L)}function C(b){b.target.removeEventListener("dispose",C);for(let v in c){let y=c[v],T=b.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}function Zy(i,t){function e(){let B=!1,J=new Me,rt=null,lt=new Me(0,0,0,0);return{setMask:function(xt){rt!==xt&&!B&&(i.colorMask(xt,xt,xt,xt),rt=xt)},setLocked:function(xt){B=xt},setClear:function(xt,vt,Ht,ot,$t){$t===!0&&(xt*=ot,vt*=ot,Ht*=ot),J.set(xt,vt,Ht,ot),lt.equals(J)===!1&&(i.clearColor(xt,vt,Ht,ot),lt.copy(J))},reset:function(){B=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let B=!1,J=!1,rt=null,lt=null,xt=null;return{setReversed:function(vt){if(J!==vt){let Ht=t.get("EXT_clip_control");vt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(vt){vt?Tt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!B&&(i.depthMask(vt),rt=vt)},setFunc:function(vt){if(J&&(vt=Uf[vt]),lt!==vt){switch(vt){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=vt}},setLocked:function(vt){B=vt},setClear:function(vt){xt!==vt&&(xt=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){B=!1,rt=null,lt=null,xt=null,J=!1}}}function s(){let B=!1,J=null,rt=null,lt=null,xt=null,vt=null,Ht=null,ot=null,$t=null;return{setTest:function(Dt){B||(Dt?Tt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!B&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,St,Kt){(rt!==Dt||lt!==St||xt!==Kt)&&(i.stencilFunc(Dt,St,Kt),rt=Dt,lt=St,xt=Kt)},setOp:function(Dt,St,Kt){(vt!==Dt||Ht!==St||ot!==Kt)&&(i.stencilOp(Dt,St,Kt),vt=Dt,Ht=St,ot=Kt)},setLocked:function(Dt){B=Dt},setClear:function(Dt){$t!==Dt&&(i.clearStencil(Dt),$t=Dt)},reset:function(){B=!1,J=null,rt=null,lt=null,xt=null,vt=null,Ht=null,ot=null,$t=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,E=null,C=null,b=null,_=null,v=new nt(0,0,0),y=0,T=!1,L=null,N=null,P=null,U=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=Z>=2);let tt=null,_t={},Mt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Q=new Me().fromArray(Mt),bt=new Me().fromArray(se);function Ct(B,J,rt,lt){let xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(B,vt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<rt;Ht++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(J+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}let Ft={};Ft[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(tr),Ae(!1),$n(qh),Tt(i.CULL_FACE),Ue(Oi);function Tt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Zt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function He(B,J){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[B]===J?!1:(i.bindFramebuffer(B,J),d[B]=J,!0)}function Ot(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function me(B,J){let rt=p,lt=!1;if(B){rt=f.get(J),rt===void 0&&(rt=[],f.set(J,rt));let xt=B.textures;if(rt.length!==xt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ht=xt.length;vt<Ht;vt++)rt[vt]=i.COLOR_ATTACHMENT0+vt;rt.length=xt.length,lt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(rt)}function Re(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let re={[ws]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};re[rf]=i.MIN,re[of]=i.MAX;let sn={[af]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[$h]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(B,J,rt,lt,xt,vt,Ht,ot,$t,Dt){if(B===Oi){m===!0&&(Zt(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),B!==ef){if(B!==g||Dt!==T){if((M!==ws||C!==ws)&&(i.blendEquation(i.FUNC_ADD),M=ws,C=ws),Dt)switch(B){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",B);break}else switch(B){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",B);break}A=null,E=null,b=null,_=null,v.set(0,0,0),y=0,g=B,T=Dt}return}xt=xt||J,vt=vt||rt,Ht=Ht||lt,(J!==M||xt!==C)&&(i.blendEquationSeparate(re[J],re[xt]),M=J,C=xt),(rt!==A||lt!==E||vt!==b||Ht!==_)&&(i.blendFuncSeparate(sn[rt],sn[lt],sn[vt],sn[Ht]),A=rt,E=lt,b=vt,_=Ht),(ot.equals(v)===!1||$t!==y)&&(i.blendColor(ot.r,ot.g,ot.b,$t),v.copy(ot),y=$t),g=B,T=!1}function On(B,J){B.side===Jt?Zt(i.CULL_FACE):Tt(i.CULL_FACE);let rt=B.side===Oe;J&&(rt=!rt),Ae(rt),B.blending===rs&&B.transparent===!1?Ue(Oi):Ue(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let lt=B.stencilWrite;a.setTest(lt),lt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Pn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function $n(B){B!==Qd?(Tt(i.CULL_FACE),B!==N&&(B===qh?i.cullFace(i.BACK):B===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),N=B}function rn(B){B!==P&&(k&&i.lineWidth(B),P=B)}function Pn(B,J,rt){B?(Tt(i.POLYGON_OFFSET_FILL),(U!==J||O!==rt)&&(U=J,O=rt,o.getReversed()&&(J=-J,rt=-rt),i.polygonOffset(J,rt))):Zt(i.POLYGON_OFFSET_FILL)}function zn(B){B?Tt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Hn(B){B===void 0&&(B=i.TEXTURE0+V-1),tt!==B&&(i.activeTexture(B),tt=B)}function H(B,J,rt){rt===void 0&&(tt===null?rt=i.TEXTURE0+V-1:rt=tt);let lt=_t[rt];lt===void 0&&(lt={type:void 0,texture:void 0},_t[rt]=lt),(lt.type!==B||lt.texture!==J)&&(tt!==rt&&(i.activeTexture(rt),tt=rt),i.bindTexture(B,J||Ft[B]),lt.type=B,lt.texture=J)}function kn(){let B=_t[tt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function ft(){try{i.texSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function I(){try{i.texStorage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function w(){try{i.texStorage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function G(){try{i.texImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function j(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function ut(B,J){u[B]!==J&&(i.pixelStorei(B,J),u[B]=J)}function pt(B){Q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function $(B){bt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),bt.copy(B))}function K(B,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let lt=rt.get(B);lt===void 0&&(lt=i.getUniformBlockIndex(J,B.name),i.uniformBlockBinding(J,lt,lt),rt.set(B,lt))}function dt(B,J,rt){let xt=c.get(J).get(B);l[xt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,rt),l[xt]=rt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,_t={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,A=null,E=null,C=null,b=null,_=null,v=new nt(0,0,0),y=0,T=!1,L=null,N=null,P=null,U=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Zt,bindFramebuffer:He,getBoundFramebuffer:Ot,drawBuffers:me,useProgram:Re,setBlending:Ue,setMaterial:On,setFlipSided:Ae,setCullFace:$n,setLineWidth:rn,setPolygonOffset:Pn,setScissorTest:zn,activeTexture:Hn,bindTexture:H,unbindTexture:kn,compressedTexImage2D:Ce,compressedTexImage3D:Ie,texImage2D:G,texImage3D:st,pixelStorei:ut,getParameter:j,updateUBOMapping:K,uniformBlockBinding:dt,texStorage2D:I,texStorage3D:w,texSubImage2D:ft,texSubImage3D:Xe,compressedTexSubImage2D:zt,compressedTexSubImage3D:qt,scissor:pt,viewport:$,reset:Rt}}function Jy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):$r("canvas")}function M(I,w,G){let st=1,j=qt(I);if((j.width>G||j.height>G)&&(st=G/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(st*j.width),pt=Math.floor(st*j.height);d===void 0&&(d=g(ut,pt));let $=w?g(ut,pt):d;return $.width=ut,$.height=pt,$.getContext("2d").drawImage(I,0,0,ut,pt),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+pt+")."),$}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function A(I){return I.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function E(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,G,st,j,ut=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&pt&&($=pt.R16_EXT),G===i.SHORT&&pt&&($=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),w===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&pt&&($=pt.RG16_EXT),G===i.SHORT&&pt&&($=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&pt&&($=pt.RGB16_EXT),G===i.SHORT&&pt&&($=pt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let K=ut?Jr:ie.getTransfer(j);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=K===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&pt&&($=pt.RGBA16_EXT),G===i.SHORT&&pt&&($=pt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(I,w){let G;return I?w===null||w===ri||w===Cs?G=i.DEPTH24_STENCIL8:w===bn?G=i.DEPTH32F_STENCIL8:w===pr&&(G=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ri||w===Cs?G=i.DEPTH_COMPONENT24:w===bn?G=i.DEPTH_COMPONENT32F:w===pr&&(G=i.DEPTH_COMPONENT16),G}function v(I,w){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==De&&I.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function y(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),x.register(I,w,w)}function T(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(I){P(I.target)}function N(I){U(I.target)}function P(I){I.removeEventListener("dispose",L),T(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",N),T(I),Z(I)}function O(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):P(w))}p.clear(),u.clear()}function V(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,st=f.get(G);if(st){let j=st[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(I),Object.keys(st).length===0&&f.delete(G)}n.remove(I)}function k(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,st=f.get(G);delete st[w.__cacheKey],o.memory.textures--}function Z(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&P(G),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ut=0;ut<w.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let j=0,ut=st.length;j<ut;j++){let pt=n.get(st[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(st[j])}n.remove(I)}let q=0;function tt(){q=0}function _t(){return q}function Mt(I){q=I}function se(){let I=q;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function Q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function bt(I,w){let G=n.get(I);if(I.isVideoTexture&&Xe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let st=I.image;if(st===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function Ct(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ue(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Ft(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ue(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function Tt(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){On(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Zt={[Ss]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},He={[De]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Qh]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Sf]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Ot={[wf]:i.NEVER,[au]:i.ALWAYS,[Rf]:i.LESS,[ru]:i.LEQUAL,[Af]:i.EQUAL,[ou]:i.GEQUAL,[Cf]:i.GREATER,[If]:i.NOTEQUAL};function me(I,w){let G=w.magFilter,st=w.minFilter;if(w.type===bn&&w.format!==xi&&w.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((G!==De||st!==De&&st!==ml)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,st=st!==De&&st!==Mn&&w.mipmaps.length>0?ml:De),i.texParameteri(I,i.TEXTURE_WRAP_S,Zt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Zt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Zt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,He[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,He[st]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==Qh&&w.minFilter!==As||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Re(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),y(w));let st=w.source,j=f.get(st);j===void 0&&(j={},f.set(st,j));let ut=Q(w);if(ut!==I.__cacheKey){j[ut]===void 0&&(j[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[ut].usedTimes++;let pt=j[I.__cacheKey];pt!==void 0&&(j[I.__cacheKey].usedTimes--,pt.usedTimes===0&&k(w)),I.__cacheKey=ut,I.__webglTexture=j[ut].texture}return G}function re(I,w,G){return Math.floor(Math.floor(I/G)/w)}function sn(I,w,G,st){let ut=I.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,st,w.data);else{ut.sort((Rt,B)=>Rt.start-B.start);let pt=0;for(let Rt=1;Rt<ut.length;Rt++){let B=ut[pt],J=ut[Rt],rt=B.start+B.count,lt=re(J.start,w.width,4),xt=re(B.start,w.width,4);J.start<=rt+1&&lt===xt&&re(J.start+J.count-1,w.width,4)===lt?B.count=Math.max(B.count,J.start+J.count-B.start):(++pt,ut[pt]=J)}ut.length=pt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Rt=0,B=ut.length;Rt<B;Rt++){let J=ut[Rt],rt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),xt=rt%w.width,vt=Math.floor(rt/w.width),Ht=lt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,xt,vt,Ht,ot,G,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Ue(I,w,G){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let j=Re(I,w),ut=w.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+G);let pt=n.get(ut);if(ut.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=ie.getPrimaries(ie.workingColorSpace),$t=w.colorSpace===Hi?null:ie.getPrimaries(w.colorSpace),Dt=w.colorSpace===Hi||ot===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=M(w.image,!1,s.maxTextureSize);K=zt(w,K);let dt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),B=b(w.internalFormat,dt,Rt,w.normalized,w.colorSpace,w.isVideoTexture);me(st,w);let J,rt=w.mipmaps,lt=w.isVideoTexture!==!0,xt=pt.__version===void 0||j===!0,vt=ut.dataReady,Ht=v(w,K);if(w.isDepthTexture)B=_(w.format===Ei,w.type),xt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,B,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,B,K.width,K.height,0,dt,Rt,null));else if(w.isDataTexture)if(rt.length>0){lt&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,B,rt[0].width,rt[0].height);for(let ot=0,$t=rt.length;ot<$t;ot++)J=rt[ot],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,dt,Rt,J.data):e.texImage2D(i.TEXTURE_2D,ot,B,J.width,J.height,0,dt,Rt,J.data);w.generateMipmaps=!1}else lt?(xt&&e.texStorage2D(i.TEXTURE_2D,Ht,B,K.width,K.height),vt&&sn(w,K,dt,Rt)):e.texImage2D(i.TEXTURE_2D,0,B,K.width,K.height,0,dt,Rt,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){lt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,B,rt[0].width,rt[0].height,K.depth);for(let ot=0,$t=rt.length;ot<$t;ot++)if(J=rt[ot],w.format!==oi)if(dt!==null)if(lt){if(vt)if(w.layerUpdates.size>0){let Dt=gu(J.width,J.height,w.format,w.type);for(let St of w.layerUpdates){let Kt=J.data.subarray(St*Dt/J.data.BYTES_PER_ELEMENT,(St+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,J.width,J.height,1,dt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,K.depth,dt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,B,J.width,J.height,K.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,K.depth,dt,Rt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,B,J.width,J.height,K.depth,0,dt,Rt,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{lt&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,B,rt[0].width,rt[0].height);for(let ot=0,$t=rt.length;ot<$t;ot++)J=rt[ot],w.format!==oi?dt!==null?lt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,B,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,dt,Rt,J.data):e.texImage2D(i.TEXTURE_2D,ot,B,J.width,J.height,0,dt,Rt,J.data)}else if(w.isDataArrayTexture)if(lt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,B,K.width,K.height,K.depth),vt)if(w.layerUpdates.size>0){let ot=gu(K.width,K.height,w.format,w.type);for(let $t of w.layerUpdates){let Dt=K.data.subarray($t*ot/K.data.BYTES_PER_ELEMENT,($t+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,dt,Rt,Dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,Rt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,K.width,K.height,K.depth,0,dt,Rt,K.data);else if(w.isData3DTexture)lt?(xt&&e.texStorage3D(i.TEXTURE_3D,Ht,B,K.width,K.height,K.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,Rt,K.data)):e.texImage3D(i.TEXTURE_3D,0,B,K.width,K.height,K.depth,0,dt,Rt,K.data);else if(w.isFramebufferTexture){if(xt)if(lt)e.texStorage2D(i.TEXTURE_2D,Ht,B,K.width,K.height);else{let ot=K.width,$t=K.height;for(let Dt=0;Dt<Ht;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,B,ot,$t,0,dt,Rt,null),ot>>=1,$t>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ot){ot.appendChild(K),u.add(w),ot.onpaint=Kt=>{let ke=Kt.changedElements;for(let Kn of u)ke.includes(Kn.image)&&(Kn.needsUpdate=!0)},ot.requestPaint();return}let $t;try{$t=ot.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;ot.requestPaint();return}let Dt=Math.ceil($t.width),St=Math.ceil($t.height);if(Dt===0||St===0)return;(xt||I.__width!==Dt||I.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Dt,I.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Dt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&xt){let ot=qt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,B,ot.width,ot.height)}for(let ot=0,$t=rt.length;ot<$t;ot++)J=rt[ot],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,Rt,J):e.texImage2D(i.TEXTURE_2D,ot,B,dt,Rt,J);w.generateMipmaps=!1}else if(lt){if(xt){let ot=qt(K);e.texStorage2D(i.TEXTURE_2D,Ht,B,ot.width,ot.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Rt,K)}else e.texImage2D(i.TEXTURE_2D,0,B,dt,Rt,K);A(w)&&w.mipmapsAutoUpdate===!0&&E(st),pt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function On(I,w,G){if(w.image.length!==6)return;let st=Re(I,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ut=n.get(j);if(j.version!==ut.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let pt=ie.getPrimaries(ie.workingColorSpace),$=w.colorSpace===Hi?null:ie.getPrimaries(w.colorSpace),K=w.colorSpace===Hi||pt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,Rt=w.image[0]&&w.image[0].isDataTexture,B=[];for(let St=0;St<6;St++)!dt&&!Rt?B[St]=M(w.image[St],!0,s.maxCubemapSize):B[St]=Rt?w.image[St].image:w.image[St],B[St]=zt(w,B[St]);let J=B[0],rt=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),xt=b(w.internalFormat,rt,lt,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Ht=ut.__version===void 0||st===!0,ot=j.dataReady,$t=v(w,J);me(i.TEXTURE_CUBE_MAP,w);let Dt;if(w.isDepthTexture){if(xt=_(w.format===Ei,w.type),Ht)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,J.width,J.height,0,rt,lt,null)}else if(dt){vt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,xt,J.width,J.height);for(let St=0;St<6;St++){Dt=B[St].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let ke=Dt[Kt];w.format!==oi?rt!==null?vt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,ke.width,ke.height,rt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,ke.width,ke.height,0,ke.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,ke.width,ke.height,rt,lt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,ke.width,ke.height,0,rt,lt,ke.data)}}}else{if(Dt=w.mipmaps,vt&&Ht){Dt.length>0&&$t++;let St=qt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,xt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,B[St].width,B[St].height,rt,lt,B[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,B[St].width,B[St].height,0,rt,lt,B[St].data);for(let Kt=0;Kt<Dt.length;Kt++){let Kn=Dt[Kt].image[St].image;vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,Kn.width,Kn.height,rt,lt,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,Kn.width,Kn.height,0,rt,lt,Kn.data)}}else{vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,lt,B[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,rt,lt,B[St]);for(let Kt=0;Kt<Dt.length;Kt++){let ke=Dt[Kt];vt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,rt,lt,ke.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,rt,lt,ke.image[St])}}}A(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ut.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ae(I,w,G,st,j,ut){let pt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=b(G.internalFormat,pt,$,G.normalized,G.colorSpace),dt=n.get(w),Rt=n.get(G);if(Rt.__renderTarget=w,!dt.__hasExternalTextures){let B=Math.max(1,w.width>>ut),J=Math.max(1,w.height>>ut);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,K,B,J,w.depth,0,pt,$,null):e.texImage2D(j,ut,K,B,J,0,pt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,j,Rt.__webglTexture,0,Ie(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,j,Rt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,j=st&&st.isDepthTexture?st.type:null,ut=_(w.stencilBuffer,j),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),ut,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,I)}else{let st=w.textures;for(let j=0;j<st.length;j++){let ut=st[j],pt=r.convert(ut.format,ut.colorSpace),$=r.convert(ut.type),K=b(ut.internalFormat,pt,$,ut.normalized,ut.colorSpace);ft(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rn(I,w,G){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let ut=st?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||ut.width!==w.width||ut.height!==w.height)&&(ut.width=w.width,ut.height=w.height,w.depthTexture.needsUpdate=!0),st?Tt(w.depthTexture,0):bt(w.depthTexture,0);let pt=j.__webglTexture,$=Ie(w),K=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,dt=w.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===xi)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,pt,0);else if(w.depthTexture.format===Ei)ft(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)rn(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?rn(w.__webglFramebuffer[0],I,0):rn(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),$n(w.__webglDepthbuffer[st],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$n(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(I,w,G){let st=n.get(I);w!==void 0&&Ae(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Pn(I)}function Hn(I){let w=I.texture,G=n.get(I),st=n.get(w);I.addEventListener("dispose",N),y(I);let j=I.textures,ut=I.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++),ut){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[$][K]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let $=0,K=j.length;$<K;$++){let dt=n.get(j[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ft(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let K=j[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let dt=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),B=b(K.internalFormat,dt,Rt,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),J=Ie(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,B,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$n(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),me(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Ae(G.__webglFramebuffer[$][K],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Ae(G.__webglFramebuffer[$],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let $=0,K=j.length;$<K;$++){let dt=j[$],Rt=n.get(dt),B=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Rt.__webglTexture),me(B,dt),Ae(G.__webglFramebuffer,I,dt,i.COLOR_ATTACHMENT0+$,B,0),A(dt)&&E(B)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),me($,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Ae(G.__webglFramebuffer[K],I,w,i.COLOR_ATTACHMENT0,$,K);else Ae(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,$,0);A(w)?E($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Pn(I)}function H(I){let w=I.textures;for(let G=0,st=w.length;G<st;G++){let j=w[G];if(A(j)&&j.mipmapsAutoUpdate===!0){let ut=C(I),pt=n.get(j).__webglTexture;e.bindTexture(ut,pt),E(ut),e.unbindTexture()}}}let kn=[];function Ce(I){if(I.samples>0){if(ft(I)===!1){let w=I.textures,G=I.width,st=I.height,j=i.COLOR_BUFFER_BIT,ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(I),$=w.length>1;if($)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=n.get(w[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,j,i.NEAREST),l===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&kn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=n.get(w[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ie(I){return Math.min(s.maxSamples,I.samples)}function ft(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function zt(I,w){let G=I.colorSpace,st=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Zr&&G!==Hi&&(ie.getTransfer(G)===ue?(st!==oi||j!==Cn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",G)),w}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=bt,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=Tt,this.rebindTextures=zn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ft,this.dispose=O}function $y(i,t){function e(n,s=Hi){let r,o=ie.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===tu)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===oi)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===as)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ao||n===Co||n===Io||n===Po)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===bl||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Al||n===Cl||n===Il||n===Pl||n===Lo||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Al)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Bl||n===Ol||n===zl||n===Hl||n===kl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Kl||n===Do||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:Ky,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new wu,g={},M=e.getContextAttributes(),A=null,E=null,C=[],b=[],_=new ht,v=null,y=null,T=new fn;T.viewport=new Me;let L=new fn;L.viewport=new Me;let N=[T,L],P=new pl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let bt=C[Q];return bt===void 0&&(bt=new rr,C[Q]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Q){let bt=C[Q];return bt===void 0&&(bt=new rr,C[Q]=bt),bt.getGripSpace()},this.getHand=function(Q){let bt=C[Q];return bt===void 0&&(bt=new rr,C[Q]=bt),bt.getHandSpace()};function V(Q){let bt=b.indexOf(Q.inputSource);if(bt===-1)return;let Ct=C[bt];Ct!==void 0&&(Ct.update(Q.inputSource,Q.frame,c||o),Ct.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<C.length;Q++){let bt=b[Q];bt!==null&&(b[Q]=null,C[Q].disconnect(bt))}U=null,O=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,E=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),y!==null){let Q=y.camera;Q.fov=y.fov,Q.zoom=y.zoom,Q.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?Ei:xi,Ft=M.stencil?Cs:ri);let Zt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Ze(d.textureWidth,d.textureHeight,{format:oi,type:Cn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ze(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Q){for(let bt=0;bt<Q.removed.length;bt++){let Ct=Q.removed[bt],Ft=b.indexOf(Ct);Ft>=0&&(b[Ft]=null,C[Ft].disconnect(Ct))}for(let bt=0;bt<Q.added.length;bt++){let Ct=Q.added[bt],Ft=b.indexOf(Ct);if(Ft===-1){for(let Zt=0;Zt<C.length;Zt++)if(Zt>=b.length){b.push(Ct),Ft=Zt;break}else if(b[Zt]===null){b[Zt]=Ct,Ft=Zt;break}if(Ft===-1)break}let Tt=C[Ft];Tt&&Tt.connect(Ct)}}function q(Q,bt){bt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(bt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let bt=Q.near,Ct=Q.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),P.near=L.near=T.near=bt,P.far=L.far=T.far=Ct,(U!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,O=P.far),P.layers.mask=Q.layers.mask|6,T.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ft=Q.parent,Tt=P.cameras;q(P,Ft);for(let Zt=0;Zt<Tt.length;Zt++)q(Tt[Zt],Ft);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),y===null&&Q.isPerspectiveCamera&&(y={camera:Q,fov:Q.fov,zoom:Q.zoom}),tt(Q,P,Ft)};function tt(Q,bt,Ct){Ct===null?Q.matrix.copy(bt.matrixWorld):(Q.matrix.copy(Ct.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(bt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(bt.projectionMatrix),Q.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ir*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Q){return g[Q]};let _t=null;function Mt(Q,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Ft=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Ot=0;Ot<Ct.length;Ot++){let me=Ct[Ot],Re=null;if(f!==null)Re=f.getViewport(me);else{let sn=u.getViewSubImage(d,me);Re=sn.viewport,Ot===0&&(t.setRenderTargetTextures(E,sn.colorTexture,sn.depthStencilTexture),t.setRenderTarget(E))}let re=N[Ot];re===void 0&&(re=new fn,re.layers.enable(Ot),re.viewport=new Me,N[Ot]=re),re.matrix.fromArray(me.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(me.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Re.x,Re.y,Re.width,Re.height),Ot===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(re)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ot=u.getDepthInformation(Ct[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<Ct.length;Ot++){let me=Ct[Ot].camera;if(me){let Re=g[me];Re||(Re=new ro,g[me]=Re);let re=u.getCameraImage(me);Re.sourceTexture=re}}}}for(let Ct=0;Ct<C.length;Ct++){let Ft=b[Ct],Tt=C[Ct];Ft!==null&&Tt!==void 0&&Tt.update(Ft,bt,c||o)}_t&&_t(Q,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let se=new lp;se.setAnimationLoop(Mt),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}},jy=new ae,_p=new Xt;_p.set(-1,0,0,0,1,0,0,0,1);function tM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,A,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Oe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Oe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),A=M.envMap,E=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_p),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Oe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eM(i,t,e,n){let s={},r={};function o(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,A){let E=s[M.id];E===void 0&&(p(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let C=A.program;n.updateUBOMapping(M,C);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let A=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,_=E.length;b<_;b++){let v=E[b];if(Array.isArray(v))for(let y=0,T=v.length;y<T;y++)h(v[y],b,y,C);else h(v,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,E,C){if(d(M,A,E,C)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let v=0;for(let y=0;y<_.length;y++){let T=_[y],L=x(T,!0);u(T,M.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function d(M,A,E,C){let b=M.value,_=A+"_"+E;if(Array.isArray(b)){C[_]===void 0&&(C[_]=[]);let v=C[_],y=!1;for(let T=0;T<b.length;T++)f(b[T],v,T)===!0&&(y=!0);return y}return f(b,C,_)}function f(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let C=A[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let A=M.uniforms,E=0,C=16;for(let _=0,v=A.length;_<v;_++){let y=Array.isArray(A[_])?A[_]:[A[_]];for(let T=0,L=y.length;T<L;T++){let N=y[T],P=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(A[_])||Array.isArray(N.value),O=E;for(let k=0,Z=P.length;k<Z;k++){let q=P[k],tt=x(q,U),_t=E%C,Mt=_t%tt.boundary,se=_t+Mt;E+=Mt,se!==0&&C-se<tt.storage&&(E+=C-se),k===0&&(O=E),E+=tt.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((E-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let b=E%C;return b>0&&(E+=C-b),M.__size=E,M.__cache={},this}function x(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function iM(){return bi===null&&(bi=new eo(nM,16,16,as,on),bi.name="DFG_LUT",bi.minFilter=Mn,bi.magFilter=Mn,bi.wrapS=Gn,bi.wrapT=Gn,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var ic=class{constructor(t={}){let{canvas:e=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Sl,vl,Ml]),g=new Set([Cn,ri,pr,Cs,xl,_l]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,_=[],v=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,N=null,P=null,U=null,O=null;this._outputColorSpace=Pe;let V=0,k=0,Z=null,q=-1,tt=null,_t=new Me,Mt=new Me,se=null,Q=new nt(0),bt=0,Ct=e.width,Ft=e.height,Tt=1,Zt=null,He=null,Ot=new Me(0,0,Ct,Ft),me=new Me(0,0,Ct,Ft),Re=!1,re=new Qi,sn=new Wa,Ue=!1,On=!1,Ae=new ae,$n=new S,rn=new Me,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function Hn(){return Z===null?Tt:1}let H=n;function kn(R,z){return e.getContext(R,z)}let Ce,Ie,ft,Xe,zt,qt,I,w,G,st,j,ut,pt,$,K,dt,Rt,B,J,rt,lt,xt,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let z="webgl2";if(H=kn(z,R),H===null)throw kn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt("WebGLRenderer: "+R.message),R}function Ht(){Ce=new p_(H),Ce.init(),lt=new $y(H,Ce),Ie=new i_(H,Ce,t,lt),ft=new Zy(H,Ce),Ie.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),P=H.createFramebuffer(),U=H.createFramebuffer(),O=H.createFramebuffer(),Xe=new x_(H),zt=new Ny,qt=new Jy(H,Ce,ft,zt,Ie,lt,Xe),I=new f_(T),w=new g0(H),xt=new e_(H,w),G=new m_(H,w,Xe,xt),st=new y_(H,G,w,xt,Xe),B=new __(H,Ie,qt),K=new s_(zt),j=new Dy(T,I,Ce,Ie,xt,K),ut=new tM(T,zt),pt=new Fy,$=new Vy(Ce),Rt=new t_(T,I,ft,st,p,l),dt=new Yy(T,st,Ie),vt=new eM(H,Xe,Ie,ft),J=new n_(H,Ce,Xe),rt=new g_(H,Ce,Xe),Xe.programs=j.programs,T.capabilities=Ie,T.extensions=Ce,T.properties=zt,T.renderLists=pt,T.shadowMap=dt,T.state=ft,T.info=Xe}x!==Cn&&(y=new v_(x,e.width,e.height,a,s,r));let ot=new Ru(T,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(R){R===void 0||R===Tt||(Tt=R,this.setSize(Ct,Ft,!1))},this.getSize=function(R){return R.set(Ct,Ft)},this.setSize=function(R,z,Y=!0){if(ot.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=R,Ft=z,e.width=Math.floor(R*Tt),e.height=Math.floor(z*Tt),Y===!0&&(e.style.width=R+"px",e.style.height=z+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Ct*Tt,Ft*Tt).floor()},this.setDrawingBufferSize=function(R,z,Y){Ct=R,Ft=z,Tt=Y,e.width=Math.floor(R*Y),e.height=Math.floor(z*Y),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Cn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(_t)},this.getViewport=function(R){return R.copy(Ot)},this.setViewport=function(R,z,Y,W){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,z,Y,W),ft.viewport(_t.copy(Ot).multiplyScalar(Hn()).round())},this.getScissor=function(R){return R.copy(me)},this.setScissor=function(R,z,Y,W){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,z,Y,W),ft.scissor(Mt.copy(me).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){ft.setScissorTest(Re=R)},this.setOpaqueSort=function(R){Zt=R},this.setTransparentSort=function(R){He=R},this.getClearColor=function(R){return R.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,Y=!0){let W=0;if(R){let X=!1;if(Z!==null){let mt=Z.texture.format;X=m.has(mt)}if(X){let mt=Z.texture.type,It=g.has(mt),gt=Rt.getClearColor(),wt=Rt.getClearAlpha(),Nt=gt.r,Vt=gt.g,oe=gt.b;It?(M[0]=Nt,M[1]=Vt,M[2]=oe,M[3]=wt,H.clearBufferuiv(H.COLOR,0,M)):(A[0]=Nt,A[1]=Vt,A[2]=oe,A[3]=wt,H.clearBufferiv(H.COLOR,0,A))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),y!==null&&y.dispose(),Rt.dispose(),pt.dispose(),$.dispose(),qt.dispose(),zt.dispose(),I.dispose(),st.dispose(),G.dispose(),xt.dispose(),vt.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",sd),ot.removeEventListener("sessionend",rd),ps.stop()};function $t(R){R.preventDefault(),cu("WebGLRenderer: Context Lost."),L=!0}function Dt(){cu("WebGLRenderer: Context Restored."),L=!1;let R=Xe.autoReset,z=dt.enabled,Y=dt.autoUpdate,W=dt.needsUpdate,X=dt.type;Ht(),Xe.autoReset=R,dt.enabled=z,dt.autoUpdate=Y,dt.needsUpdate=W,dt.type=X}function St(R){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Kt(R){let z=R.target;z.removeEventListener("dispose",Kt),ke(z)}function ke(R){Kn(R),zt.remove(R)}function Kn(R){let z=zt.get(R).programs;z!==void 0&&(z.forEach(function(Y){j.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,Y,W,X,mt){z===null&&(z=Pn);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=tm(R,z,Y,W,X);ft.setMaterial(W,It);let wt=Y.index,Nt=1;if(W.wireframe===!0){if(wt=G.getWireframeAttribute(Y),wt===void 0)return;Nt=2}let Vt=Y.drawRange,oe=Y.attributes.position,Lt=Vt.start*Nt,ne=(Vt.start+Vt.count)*Nt;mt!==null&&(Lt=Math.max(Lt,mt.start*Nt),ne=Math.min(ne,(mt.start+mt.count)*Nt)),wt!==null?(Lt=Math.max(Lt,0),ne=Math.min(ne,wt.count)):oe!=null&&(Lt=Math.max(Lt,0),ne=Math.min(ne,oe.count));let Fe=ne-Lt;if(Fe<0||Fe===1/0)return;xt.setup(X,W,gt,Y,wt);let ve,ye=J;if(wt!==null&&(ve=w.get(wt),ye=rt,ye.setIndex(ve)),X.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*Hn()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(X.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),ft.setLineWidth(cn*Hn()),X.isLineSegments?ye.setMode(H.LINES):X.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else X.isPoints?ye.setMode(H.POINTS):X.isSprite&&ye.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Pt=X._multiDrawCounts,yn=X._multiDrawCount,de=wt?w.get(wt).bytesPerElement:1,ms=zt.get(W).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)ms.setValue(H,"_gl_DrawID",hn),ye.render(cn[hn]/de,Pt[hn])}else if(X.isInstancedMesh)ye.renderInstances(Lt,Fe,X.count);else if(Y.isInstancedBufferGeometry){let cn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,cn);ye.renderInstances(Lt,Fe,Pt)}else ye.render(Lt,Fe)};function id(R,z,Y,W){N!==null&&R.isNodeMaterial&&N.setObject(W,R),Ue===!0&&K.setState(R,Y,!1),R.transparent===!0&&R.side===Jt&&R.forceSinglePass===!1?(R.side=Oe,R.needsUpdate=!0,Ur(R,z,W),R.side=ss,R.needsUpdate=!0,Ur(R,z,W),R.side=Jt):Ur(R,z,W)}this.compile=function(R,z,Y=null){Y===null&&(Y=R),N!==null&&N.renderStart(R,z,Y),b=$.get(Y),b.init(z),v.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),On=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,On),Ue===!0&&K.setGlobalState(this.clippingPlanes,z),N!==null&&dt.render(b.state.shadowsArray,Y,z);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let gt=mt[It];id(gt,Y,z,X),W.add(gt)}else id(mt,Y,z,X),W.add(mt)}),b=v.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(R,z,Y=null){let W=this.compile(R,z,Y);return new Promise(X=>{function mt(){if(W.forEach(function(It){let wt=zt.get(It).currentProgram;(wt===void 0||wt.isReady())&&W.delete(It)}),W.size===0){X(R);return}setTimeout(mt,10)}Ce.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ch=null;function Qp(R){ch&&ch(R)}function sd(){ps.stop()}function rd(){ps.start()}let ps=new lp;ps.setAnimationLoop(Qp),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(R){ch=R,ot.setAnimationLoop(R),R===null?ps.stop():ps.start()},ot.addEventListener("sessionstart",sd),ot.addEventListener("sessionend",rd),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(R,z);let Y=ot.enabled===!0&&ot.isPresenting===!0,W=y!==null&&(Z===null||Y)&&y.begin(T,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,Z),b=$.get(R,v.length),b.init(z),b.state.textureUnits=qt.getTextureUnits(),v.push(b),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?sn.setFromArrayCamera(z):re.setFromProjectionMatrix(Ae,Wn,z.reversedDepth),On=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,On),C=pt.get(R,_.length),C.init(),_.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&hh(It,z,-1/0,T.sortObjects)}hh(R,z,0,T.sortObjects),C.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&C.sort(Zt,He),zn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,zn&&Rt.addToRenderList(C,R),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&K.beginShadows();let X=b.state.shadowsArray;if(dt.render(X,R,z),Ue===!0&&K.endShadows(),(W&&y.hasRenderPass())===!1){let It=C.opaque,gt=C.transmissive;if(b.setupLights(),z.isArrayCamera){let wt=z.cameras;if(gt.length>0)for(let Nt=0,Vt=wt.length;Nt<Vt;Nt++){let oe=wt[Nt];ad(It,gt,R,oe)}zn&&Rt.render(R);for(let Nt=0,Vt=wt.length;Nt<Vt;Nt++){let oe=wt[Nt];od(C,R,oe,oe.viewport)}}else gt.length>0&&ad(It,gt,R,z),zn&&Rt.render(R),od(C,R,z)}Z!==null&&k===0&&(qt.updateMultisampleRenderTarget(Z),qt.updateRenderTargetMipmap(Z)),W&&y.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),xt.resetDefaultState(),q=-1,tt=null,v.pop(),v.length>0?(b=v[v.length-1],qt.setTextureUnits(b.state.textureUnits),Ue===!0&&K.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,N!==null&&N.renderEnd()};function hh(R,z,Y,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let It=z.isArrayCamera?sn:re;if(!R.frustumCulled||R.intersectsFrustum(It)){W&&rn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let gt=st.update(R),wt=R.material;wt.visible&&C.push(R,gt,wt,Y,rn.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let It=z.isArrayCamera?sn:re;if(!R.frustumCulled||R.intersectsFrustum(It)){let gt=st.update(R),wt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),rn.copy(R.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),rn.copy(gt.boundingSphere.center)),rn.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(wt)){let Nt=gt.groups;for(let Vt=0,oe=Nt.length;Vt<oe;Vt++){let Lt=Nt[Vt],ne=wt[Lt.materialIndex];ne&&ne.visible&&C.push(R,gt,ne,Y,rn.z,Lt,z)}}else wt.visible&&C.push(R,gt,wt,Y,rn.z,null,z)}}}let mt=R.children;for(let It=0,gt=mt.length;It<gt;It++)hh(mt[It],z,Y,W)}function od(R,z,Y,W){let{opaque:X,transmissive:mt,transparent:It}=R;b.setupLightsView(Y),Ue===!0&&K.setGlobalState(T.clippingPlanes,Y),W&&ft.viewport(_t.copy(W)),X.length>0&&Qo(X,z,Y),mt.length>0&&Qo(mt,z,Y),It.length>0&&Qo(It,z,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ad(R,z,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Lt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Ze(1,1,{generateMipmaps:!0,type:Lt?on:Cn,minFilter:As,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let mt=b.state.transmissionRenderTarget[W.id],It=W.viewport||_t;mt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let gt=T.getRenderTarget(),wt=T.getActiveCubeFace(),Nt=T.getActiveMipmapLevel();T.setRenderTarget(mt),T.getClearColor(Q),bt=T.getClearAlpha(),bt<1&&T.setClearColor(16777215,.5),T.clear(),zn&&Rt.render(Y);let Vt=T.toneMapping;T.toneMapping=Si;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),Ue===!0&&K.setGlobalState(T.clippingPlanes,W),Qo(R,Y,W),qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ne=0,Fe=z.length;ne<Fe;ne++){let ve=z[ne],{object:ye,geometry:cn,material:Pt,group:yn}=ve;if(Pt.side===Jt&&ye.layers.test(W.layers)){let de=Pt.side;Pt.side=Oe,Pt.needsUpdate=!0,ld(ye,Y,W,cn,Pt,yn),Pt.side=de,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt))}T.setRenderTarget(gt,wt,Nt),T.setClearColor(Q,bt),oe!==void 0&&(W.viewport=oe),T.toneMapping=Vt}function Qo(R,z,Y){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,mt=R.length;X<mt;X++){let It=R[X],{object:gt,geometry:wt,group:Nt}=It,Vt=It.material;Vt.allowOverride===!0&&W!==null&&(Vt=W),gt.layers.test(Y.layers)&&ld(gt,z,Y,wt,Vt,Nt)}}function ld(R,z,Y,W,X,mt){N!==null&&X.isNodeMaterial&&N.setObject(R,X),R.onBeforeRender(T,z,Y,W,X,mt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(T,z,Y,W,R,mt),X.transparent===!0&&X.side===Jt&&X.forceSinglePass===!1?(X.side=Oe,X.needsUpdate=!0,T.renderBufferDirect(Y,z,W,X,R,mt),X.side=ss,X.needsUpdate=!0,T.renderBufferDirect(Y,z,W,X,R,mt),X.side=Jt):T.renderBufferDirect(Y,z,W,X,R,mt),R.onAfterRender(T,z,Y,W,X,mt)}function cd(R){let z=0;for(let Y of R)Y.texture!==null&&z++;return z}function Ur(R,z,Y){z.isScene!==!0&&(z=Pn);let W=zt.get(R),X=b.state.lights,mt=b.state.shadowsArray,It=X.state.version,gt=j.getParameters(R,X.state,mt,z,Y,b.state.lightProbeGridArray),wt=j.getProgramCacheKey(gt),Nt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Vt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=I.get(R.envMap||W.environment,Vt),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Nt===void 0&&(R.addEventListener("dispose",Kt),Nt=new Map,W.programs=Nt,W.programVariants=new Map);let oe=Nt.get(wt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===It)return ud(R,gt),oe}else gt.uniforms=j.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,Y,gt),R.onBeforeCompile(gt,T),oe=j.acquireProgram(gt,wt),Nt.set(wt,oe),W.uniforms=gt.uniforms;let Lt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=K.uniform),ud(R,gt),W.needsLights=nm(R),W.lightsStateVersion=It,W.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=cd(b.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function jp(R,z,Y,W,X){let mt=zt.get(R),It=mt.currentProgram.id+","+W+","+X,gt=mt.programVariants.get(It);return gt===void 0?(gt=Ur(R,z,Y),mt.programVariants.set(It,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=W,mt.toneMapping=X),gt}function hd(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=xr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function ud(R,z){let Y=zt.get(R);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function tm(R,z,Y,W,X){z.isScene!==!0&&(z=Pn),qt.resetTextureUnits();let mt=z.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,gt=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ie.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Nt=I.get(W.envMap||It,wt),Vt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Fe=!!Y.morphAttributes.color,ve=Si;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ve=T.toneMapping);let ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,cn=ye!==void 0?ye.length:0,Pt=zt.get(W),yn=b.state.lights;if(Ue===!0&&(On===!0||R!==tt)){let Ee=R===tt&&W.id===q;K.setState(W,R,Ee)}let de=!1,ms=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==Nt||W.fog===!0&&Pt.fog!==mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Vt||Pt.vertexTangents!==oe||Pt.morphTargets!==Lt||Pt.morphNormals!==ne||Pt.morphColors!==Fe||Pt.morphTargetsCount!==cn||Pt.numLightProbeGrids!==cd(b.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==ve)&&(ms=!0):(de=!0,Pt.__version=W.version);let hn=Pt.currentProgram;(de===!0||ms===!0)&&(hn=ms===!0?jp(W,z,X,gt,ve):Ur(W,z,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,hn,Pt));let jo=!1,Yi=!1,gs=!1,he=hn.getUniforms(),je=Pt.uniforms;if(ft.useProgram(hn.program)&&(jo=!0,Yi=!0,gs=!0),W.id!==q&&(q=W.id,Yi=!0),jo||tt!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(H,"projectionMatrix",R.projectionMatrix),he.setValue(H,"viewMatrix",R.matrixWorldInverse);let qe=he.map.cameraPosition;qe!==void 0&&qe.setValue(H,$n.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&he.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),tt!==R&&(tt=R,Yi=!0,gs=!0)}if(Pt.needsLights&&(yn.state.sunShadowMap.length>0&&he.setValue(H,"sunShadowMap",yn.state.sunShadowMap,qt),yn.state.directionalShadowMap.length>0&&he.setValue(H,"directionalShadowMap",yn.state.directionalShadowMap,qt),yn.state.spotShadowMap.length>0&&he.setValue(H,"spotShadowMap",yn.state.spotShadowMap,qt),yn.state.pointShadowMap.length>0&&he.setValue(H,"pointShadowMap",yn.state.pointShadowMap,qt)),X.isSkinnedMesh){he.setOptional(H,X,"bindMatrix"),he.setOptional(H,X,"bindMatrixInverse");let Ee=X.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),he.setValue(H,"boneTexture",Ee.boneTexture,qt))}X.isBatchedMesh&&(he.setOptional(H,X,"batchingTexture"),he.setValue(H,"batchingTexture",X._matricesTexture,qt),he.setOptional(H,X,"batchingIdTexture"),he.setValue(H,"batchingIdTexture",X._indirectTexture,qt),he.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(H,"batchingColorTexture",X._colorsTexture,qt));let Qn=Y.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&B.update(X,Y,hn),(Yi||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,he.setValue(H,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(je.envMapIntensity.value=z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=iM()),Yi){if(he.setValue(H,"toneMappingExposure",T.toneMappingExposure),Pt.needsLights&&em(je,gs),mt&&W.fog===!0&&ut.refreshFogUniforms(je,mt),ut.refreshMaterialUniforms(je,W,Tt,Ft,b.state.transmissionRenderTarget[R.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ee=E,qe=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Ee.textures[qe]=fi.texture,Ee.min[qe]=fi.boundingBox.min,Ee.max[qe]=fi.boundingBox.max,Ee.resolution[qe]=fi.resolution,Ee.intensity[qe]=fi.intensity,qe++);for(let fi in Ee)Ee[fi].length=qe;je.probesSH.value=Ee.textures,je.probesMin.value=Ee.min,je.probesMax.value=Ee.max,je.probesResolution.value=Ee.resolution,je.probesIntensity.value=Ee.intensity}xr.upload(H,hd(Pt),je,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xr.upload(H,hd(Pt),je,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(H,"center",X.center),he.setValue(H,"modelViewMatrix",X.modelViewMatrix),he.setValue(H,"normalMatrix",X.normalMatrix),he.setValue(H,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ee=W.uniformsGroups;for(let qe=0,fi=Ee.length;qe<fi;qe++){let fd=Ee[qe];vt.update(fd,hn),vt.bind(fd,hn)}}return hn}function em(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function nm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,z,Y){let W=zt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=z,zt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let Y=zt.get(R);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,Y=0){Z=R,V=z,k=Y;let W=null,X=!1,mt=!1;if(R){let gt=zt.get(R);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(H.FRAMEBUFFER,gt.__webglFramebuffer),_t.copy(R.viewport),Mt.copy(R.scissor),se=R.scissorTest,ft.viewport(_t),ft.scissor(Mt),ft.setScissorTest(se),q=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(gt.__hasExternalTextures)qt.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Vt=R.depthTexture;if(gt.__boundDepthTexture!==Vt){if(Vt!==null&&zt.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}let wt=R.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Nt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?W=Nt[z][Y]:W=Nt[z],X=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?W=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Nt)?W=Nt[Y]:W=Nt,_t.copy(R.viewport),Mt.copy(R.scissor),se=R.scissorTest}else _t.copy(Ot).multiplyScalar(Tt).round(),Mt.copy(me).multiplyScalar(Tt).round(),se=Re;if(Y!==0&&(W=P),ft.bindFramebuffer(H.FRAMEBUFFER,W)&&ft.drawBuffers(R,W),ft.viewport(_t),ft.scissor(Mt),ft.setScissorTest(se),X){let gt=zt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,Y)}else if(mt){let gt=z;for(let wt=0;wt<R.textures.length;wt++){let Nt=zt.get(R.textures[wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,Y,gt)}}else if(R!==null&&Y!==0){let gt=zt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,Y)}q=-1};function dd(R){let z=zt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Ie.textureFormatReadable(R.format),z.__typeReadable=Ie.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,Y,W,X,mt,It,gt=0){if(!(R&&R.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let Nt=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,wt);try{let Vt=R.textures[gt],oe=Vt.format,Lt=Vt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+gt);let ne=dd(Vt);if(ne.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&Y>=0&&Y<=R.height-X&&H.readPixels(z,Y,W,X,lt.convert(oe),lt.convert(Lt),mt)}finally{ft.bindFramebuffer(H.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,z,Y,W,X,mt,It,gt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(z>=0&&z<=R.width-W&&Y>=0&&Y<=R.height-X){let Nt=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,wt);let Vt=R.textures[gt],oe=Vt.format,Lt=Vt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+gt);let ne=dd(Vt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Fe),H.bufferData(H.PIXEL_PACK_BUFFER,mt.byteLength,H.STREAM_READ),H.readPixels(z,Y,W,X,lt.convert(oe),lt.convert(Lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);let ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Nf(H,ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Fe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Fe),H.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(R.image.width*W),mt=Math.floor(R.image.height*W),It=z!==null?z.x:0,gt=z!==null?z.y:0;qt.setTexture2D(R,0),ft.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,It,gt,X,mt),ft.unbindTexture()},this.copyTextureToTexture=function(R,z,Y=null,W=null,X=0,mt=0){let It,gt,wt,Nt,Vt,oe,Lt,ne,Fe,ve=R.isCompressedTexture?R.mipmaps[mt]:R.image;if(Y!==null)It=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Nt=Y.min.x,Vt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let he=Math.pow(2,-X);It=Math.floor(R.width*he),gt=Math.floor(R.height*he),R.isDataArrayTexture?wt=ve.depth:R.isData3DTexture?wt=Math.floor(ve.depth*he):wt=1,Nt=0,Vt=0,oe=0}W!==null?(Lt=W.x,ne=W.y,Fe=W.z):(Lt=0,ne=0,Fe=0);let ye=lt.convert(z.format),cn=lt.convert(z.type),Pt;z.isData3DTexture?(qt.setTexture3D(z,0),Pt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qt.setTexture2DArray(z,0),Pt=H.TEXTURE_2D_ARRAY):(qt.setTexture2D(z,0),Pt=H.TEXTURE_2D),ft.activeTexture(H.TEXTURE0),ft.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let yn=ft.getParameter(H.UNPACK_ROW_LENGTH),de=ft.getParameter(H.UNPACK_IMAGE_HEIGHT),ms=ft.getParameter(H.UNPACK_SKIP_PIXELS),hn=ft.getParameter(H.UNPACK_SKIP_ROWS),jo=ft.getParameter(H.UNPACK_SKIP_IMAGES);ft.pixelStorei(H.UNPACK_ROW_LENGTH,ve.width),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve.height),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,Nt),ft.pixelStorei(H.UNPACK_SKIP_ROWS,Vt),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,oe);let Yi=R.isDataArrayTexture||R.isData3DTexture,gs=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let he=zt.get(R),je=zt.get(z),Qn=zt.get(he.__renderTarget),Ee=zt.get(je.__renderTarget);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let qe=0;qe<wt;qe++)Yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,X,oe+qe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(z).__webglTexture,mt,Fe+qe)),H.blitFramebuffer(Nt,Vt,Nt+It,Vt+gt,Lt,ne,Lt+It,ne+gt,H.DEPTH_BUFFER_BIT,H.NEAREST);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||zt.has(R)){let he=zt.get(R),je=zt.get(z);ft.bindFramebuffer(H.READ_FRAMEBUFFER,U),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Qn=0;Qn<wt;Qn++)Yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,he.__webglTexture,X,oe+Qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,he.__webglTexture,X),gs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,mt,Fe+Qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,je.__webglTexture,mt),X!==0?H.blitFramebuffer(Nt,Vt,Nt+It,Vt+gt,Lt,ne,Lt+It,ne+gt,H.COLOR_BUFFER_BIT,H.NEAREST):gs?H.copyTexSubImage3D(Pt,mt,Lt,ne,Fe+Qn,Nt,Vt,It,gt):H.copyTexSubImage2D(Pt,mt,Lt,ne,Nt,Vt,It,gt);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else gs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Pt,mt,Lt,ne,Fe,It,gt,wt,ye,cn,ve.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,mt,Lt,ne,Fe,ve.width,ve.height,wt,ye,ve.data):H.texSubImage3D(Pt,mt,Lt,ne,Fe,It,gt,wt,ye,cn,ve):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,mt,Lt,ne,It,gt,ye,cn,ve.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,mt,Lt,ne,ve.width,ve.height,ye,ve.data):H.texSubImage2D(H.TEXTURE_2D,mt,Lt,ne,It,gt,ye,cn,ve);ft.pixelStorei(H.UNPACK_ROW_LENGTH,yn),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,ms),ft.pixelStorei(H.UNPACK_SKIP_ROWS,hn),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,jo),mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),ft.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){V=0,k=0,Z=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sM=new Ts(-1,1,1,-1,0,1),Au=class extends fe{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},rM=new Au,cs=class{constructor(t){this._mesh=new et(rM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var oc=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ki.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ac=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var lc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(vr),this.copyPass.material.blending=Oi,this.timer=new go}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(o instanceof Oo?n=!0:o instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cc=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new nt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var yp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sr=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ze(r,o,{type:on,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ze(r,o,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=yp;this.highPassUniforms=ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ki.clone(vr.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new nt,this._oldClearAlpha=1,this._basic=new At,this._fsQuad=new cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Te({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Sr.BlurDirectionX=new ht(1,0);Sr.BlurDirectionY=new ht(0,1);var zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hc=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(zo.uniforms),this.material=new hr({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===So?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===To?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uc=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Wt;t.deleteAttribute("uv");let e=new Bt({side:Oe}),n=new Bt,s=new si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new En(t,n,6),a=new tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new et(t,Er(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new et(t,Er(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new et(t,Er(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new et(t,Er(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new et(t,Er(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new et(t,Er(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Er(i){return new co({color:0,emissive:16777215,emissiveIntensity:i})}function Cu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Mp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Mp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var oM=new Float64Array(1),wb=new Int32Array(oM.buffer);var gn=5.5,Ls=4.2,vp=32,dc=Math.PI/2;function fc(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var hs=class{constructor(t,e,n){this.mesh=t,this.n=e,this.rad=n,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.r=new Float32Array(e*3),this.w=new Float32Array(e*3),this.s=new Float32Array(e*3),this.o=new Float32Array(e*3),this.s0=new Float32Array(e*3),this.rs=new Float32Array(e*3),this.ps=new Float32Array(e*3),this.rew=[],this.onRestore=null,this.state=new Uint8Array(e),this.age=new Float32Array(e),this.active=[],this.rubble=[],this.m=new ae,this.q=new Ye,this.e=new Sn,this.vp=new S,this.vs=new S,this.onImpact=null,this.onStep=null}set(t,e,n,s,r,o,a,l,c,h){let u=t*3;this.p[u]=e,this.p[u+1]=n,this.p[u+2]=s,this.r[u]=r,this.r[u+1]=o,this.r[u+2]=a,this.s[u]=l,this.s[u+1]=c,this.s[u+2]=h,this.o[u]=e,this.o[u+1]=n,this.o[u+2]=s,this.s0[u]=l,this.s0[u+1]=c,this.s0[u+2]=h,this.write(t)}write(t){let e=t*3;this.e.set(this.r[e],this.r[e+1],this.r[e+2]),this.q.setFromEuler(this.e),this.vp.set(this.p[e],this.p[e+1],this.p[e+2]),this.vs.set(this.s[e],this.s[e+1],this.s[e+2]),this.m.compose(this.vp,this.q,this.vs),this.mesh.setMatrixAt(t,this.m)}detach(t,e,n,s,r=1){if(this.state[t]!==0)return!1;this.state[t]=1;let o=t*3;return this.v[o]=e,this.v[o+1]=n,this.v[o+2]=s,this.w[o]=(Math.random()-.5)*6*r,this.w[o+1]=(Math.random()-.5)*6*r,this.w[o+2]=(Math.random()-.5)*6*r,this.age[t]=0,this.active.push(t),this.dirty=!0,!0}wake(t){this.state[t]===2&&(this.state[t]=1,this.age[t]=0,this.active.push(t))}kill(t){this.state[t]=3;let e=t*3;this.s[e]=this.s[e+1]=this.s[e+2]=0,this.write(t),this.dirty=!0}rewind(t,e){let n=[],s=e*e;for(let r=0;r<this.n;r++){if(this.state[r]===0||this.state[r]===4)continue;let o=r*3,a=this.o[o]-t.x,l=this.o[o+2]-t.z;a*a+l*l>s||(this.ps[o]=this.p[o],this.ps[o+1]=this.p[o+1],this.ps[o+2]=this.p[o+2],this.rs[o]=this.r[o],this.rs[o+1]=this.r[o+1],this.rs[o+2]=this.r[o+2],this.state[r]===3&&(this.ps[o]=this.o[o],this.ps[o+1]=this.o[o+1]+60,this.ps[o+2]=this.o[o+2]),this.s[o]=this.s0[o],this.s[o+1]=this.s0[o+1],this.s[o+2]=this.s0[o+2],this.state[r]=4,this.age[r]=0,this.rew.push(r),n.push(r))}return n}update(t){let{p:e,v:n,r:s,w:r,active:o}=this,a=!1;for(let l=this.rew.length-1;l>=0;l--){let c=this.rew[l],h=c*3;this.age[c]+=t/1.5,a=!0;let u=Math.min(1,this.age[c]),d=u*u*(3-2*u);e[h]=this.ps[h]+(this.o[h]-this.ps[h])*d,e[h+1]=this.ps[h+1]+(this.o[h+1]-this.ps[h+1])*d,e[h+2]=this.ps[h+2]+(this.o[h+2]-this.ps[h+2])*d,s[h]=this.rs[h]*(1-d),s[h+1]=this.rs[h+1]*(1-d),s[h+2]=this.rs[h+2]*(1-d),u>=1&&(s[h]=s[h+1]=s[h+2]=0,this.state[c]=0,this.rew[l]=this.rew[this.rew.length-1],this.rew.pop(),this.onRestore&&this.onRestore(c)),this.write(c)}for(let l=o.length-1;l>=0;l--){let c=o[l];if(this.state[c]!==1){o[l]=o[o.length-1],o.pop();continue}let h=c*3;if(a=!0,n[h+1]-=vp*t,e[h]+=n[h]*t,e[h+1]+=n[h+1]*t,e[h+2]+=n[h+2]*t,s[h]+=r[h]*t,s[h+1]+=r[h+1]*t,s[h+2]+=r[h+2]*t,this.age[c]+=t,this.onStep&&this.onStep(c),this.state[c]!==1){this.write(c);continue}let u=this.hr?this.hr[c]:this.rad;if(e[h+1]<u){let d=Math.hypot(n[h],n[h+1],n[h+2]);this.onImpact&&-n[h+1]>5&&this.onImpact(c,-n[h+1]),e[h+1]=u,n[h+1]=-n[h+1]*.22,n[h]*=.62,n[h+2]*=.62,r[h]*=.5,r[h+1]*=.5,r[h+2]*=.5,(d<6||this.age[c]>18)&&(this.state[c]=2,this.rubble.push(c),s[h]=Math.round(s[h]/dc)*dc,s[h+2]=Math.round(s[h+2]/dc)*dc,n[h]=n[h+1]=n[h+2]=0,o[l]=o[o.length-1],o.pop())}e[h+1]<-60&&this.kill(c),this.write(c)}(a||this.dirty)&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirty=!1)}slam(t,e,n){let s=0;for(let r of this.active){let o=r*3,a=t.x-this.p[o],l=t.z-this.p[o+2];Math.hypot(a,l)>e||(this.v[o]=a*.6,this.v[o+2]=l*.6,this.v[o+1]=-n,s++)}return s}attract(t,e,n,s,r,o,a){let{p:l,v:c}=this,h=0;for(let u=this.active.length-1;u>=0;u--){let d=this.active[u],f=d*3,p=t.x-l[f],x=t.y-l[f+1],m=t.z-l[f+2],g=Math.hypot(p,x,m);if(g>e)continue;if(g<r){a&&a(l[f],l[f+1],l[f+2]),this.kill(d),h++;continue}let M=n*(1.2-g/e)*s/g;c[f]+=p*M+-m*M*o,c[f+1]+=x*M+vp*s*.9,c[f+2]+=m*M+p*M*o;let A=1-.6*s;c[f]*=A,c[f+2]*=A}return h}};function aM(){let t=fc(7),e=()=>{let c=document.createElement("canvas");return c.width=c.height=128,c},n=e(),s=e(),r=n.getContext("2d"),o=s.getContext("2d");r.fillStyle="#d9d4cb",r.fillRect(0,0,128,128);for(let c=0;c<600;c++)r.fillStyle=`rgba(${t()<.5?0:255},${t()<.5?0:255},${t()<.5?0:255},0.025)`,r.fillRect(t()*128,t()*128,3,3);o.fillStyle="#000",o.fillRect(0,0,128,128),r.fillStyle="rgba(0,0,0,0.18)",r.fillRect(0,0,128,4),r.fillRect(0,0,3,128);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=12+c*60,d=12+h*58,f=44,p=42;r.fillStyle="#222",r.fillRect(u-3,d-3,f+6,p+6);let x=t()<.42;r.fillStyle=x?"#ffd68a":t()<.5?"#1c2a40":"#27384f",r.fillRect(u,d,f,p);let m=r.createLinearGradient(u,d,u+f,d+p);m.addColorStop(0,"rgba(255,255,255,0.28)"),m.addColorStop(.5,"rgba(255,255,255,0)"),r.fillStyle=m,r.fillRect(u,d,f,p),r.fillStyle="#1a1a1a",r.fillRect(u+f/2-1,d,2,p),x&&(o.fillStyle="#ff9a3a",o.fillRect(u,d,f,p))}let a=new Nn(n),l=new Nn(s);return a.colorSpace=Pe,l.colorSpace=Pe,a.anisotropy=8,[a,l]}var Tr=25,Yn=12,Tn=64,pc=12,br=(i,t)=>{let e=i-Yn,n=t-Yn;return i>=0&&t>=0&&i<Tr&&t<Tr&&Math.abs(e)<=pc&&Math.abs(n)<=pc&&Math.abs(e)+Math.abs(n)<=17&&!(n===4||n===5)},xn={x0:-96,x1:96,z0:-416,z1:-32};var Ho=[{x:0,z:-190,rx:42,rz:26},{x:-52,z:-345,rx:20,rz:13}],Iu=[[32,-32],[224,-160],[-224,160],[416,-352],[-480,-224]],Ds=(i,t,e)=>Iu.some(([n,s])=>Math.hypot(i-n,t-s)<e);function lM(i,t){return Math.abs(i)<=1&&t>=-6&&t<=-1?"park":i>=5&&t>=7||i<=-8&&t>=-9&&t<=-3?"indus":Math.abs(i)<=3&&t>=-7&&t<=3||Math.abs(i)<=2&&t>=6&&t<=8?"downtown":Math.hypot(i,t*.9)<8.2?"mid":"resid"}var Sp={downtown:[10791344,8825288,6716050,14932164,14271392,9407106,6122885,13620959],mid:[12098170,10902080,14271392,14932164,10254942,13219488,9407106],resid:[13215115,15260088,12085845,14141088,10467232,12887216,11056841],indus:[9080723,10123866,7305856,11051148]},cM=(i,t)=>Math.floor((i+1024)/32)*128+Math.floor((t+1024)/32),mc=class{constructor(t,e=fc(1337),n={}){this.scene=t,this.rng=e,pc=n.lite?7:12,this.lite=!!n.lite,this.buildings=[],this.hash=new Map,this.destroyed=0,this.total=0,this.pending=[],this.dustCb=null,this.blocks=[],this.paths=[],this.fountains=[],this.lamps=[],this.ponds=Ho,this.overlay=[],this.buildGround(),this.buildBlocks(),this.buildOverlays(),this.buildPark(),this.buildRoundabouts(),this.buildBridges(),this.buildBuildings(),this.buildTrees(),this.buildCars()}isLand(t,e){return br(t,e)}onLand(t,e){return br(Math.floor((t+32)/Tn)+Yn,Math.floor((e+32)/Tn)+Yn)}tileTexture(){let e=512/Tn,n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=fc(5),o=l=>(l+32)*e;s.fillStyle="#2b2c30",s.fillRect(0,0,512,512);for(let l=0;l<1800;l++)s.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${r()*.06})`,s.fillRect(r()*512,r()*512,4,4);s.fillStyle="#a2a19b",s.fillRect(o(-25),o(-25),50*e,50*e),s.fillStyle="#6f6e6a",s.fillRect(o(-23),o(-23),46*e,46*e),s.fillStyle="#c9c8c2",s.fillRect(o(-25),o(-25),50*e,.4*e),s.fillRect(o(-25),o(24.6),50*e,.4*e),s.fillRect(o(-25),o(-25),.4*e,50*e),s.fillRect(o(24.6),o(-25),.4*e,50*e),s.fillStyle="#d6a92a",s.fillRect(0,o(-25),.4*e,50*e),s.fillRect(512-.4*e,o(-25),.4*e,50*e),s.fillRect(o(-25),0,50*e,.4*e),s.fillRect(o(-25),512-.4*e,50*e,.4*e),s.fillStyle="#e8e8e8";for(let l of[-28.4,28.4])for(let c=-22;c<22;c+=8)s.fillRect(o(l-.12),o(c),.25*e,3.5*e),s.fillRect(o(c),o(l-.12),3.5*e,.25*e);for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<4;h++){let u=28.8+h*1;s.fillRect(o(l>0?u:-u-.6),o(c>0?25.8:-28),.6*e,2.2*e),s.fillRect(o(l>0?25.8:-28),o(c>0?u:-u-.6),2.2*e,.6*e)}let a=new Nn(n);return a.colorSpace=Pe,a.anisotropy=8,a.wrapS=a.wrapT=Gn,a}buildGround(){let t=[],e=[],n=[],s=[],r=0;this.cells=[];for(let c=0;c<Tr;c++)for(let h=0;h<Tr;h++){if(!br(c,h))continue;let u=(c-Yn)*Tn,d=(h-Yn)*Tn,f=Tn/2;this.cells.push([u,d]),t.push(u-f,0,d-f,u+f,0,d-f,u+f,0,d+f,u-f,0,d+f),e.push(0,1,1,1,1,0,0,0);for(let p=0;p<4;p++)s.push(0,1,0);n.push(r,r+2,r+1,r,r+3,r+2),r+=4}let o=new fe;o.setAttribute("position",new Gt(t,3)),o.setAttribute("uv",new Gt(e,2)),o.setAttribute("normal",new Gt(s,3)),o.setIndex(n),this.ground=new et(o,new Bt({map:this.tileTexture(),roughness:.93,side:Jt})),this.scene.add(this.ground);let a=new En(new Wt(Tn,6,Tn),new Bt({color:7829103,roughness:1}),this.cells.length),l=new ae;this.cells.forEach(([c,h],u)=>{l.makeTranslation(c,-3.05,h),a.setMatrixAt(u,l)}),this.scene.add(a),this.ocean=new et(new Ne(14e3,14e3).rotateX(-Math.PI/2),new bs({color:1787750,shininess:160,specular:16760960})),this.ocean.position.y=-.8,this.scene.add(this.ocean)}ov(t,e,n,s,r,o=.06){this.overlay.push({x:t,z:e,sx:n,sz:s,color:r,y:o})}buildBlocks(){let t=this.rng;for(let e=0;e<Tr;e++)for(let n=0;n<Tr;n++){if(!br(e,n))continue;let s=e-Yn,r=n-Yn,o=s*Tn,a=r*Tn,l=lM(s,r);if(this.blocks.push({bx:o,bz:a,kind:l,u:s,v:r}),l!=="park")if(l==="resid"){this.ov(o,a,46,46,new nt().setHSL(.25+t()*.05,.4,.28+t()*.06));for(let c of[-8.4,8.4])this.ov(o,a+c,46,3.4,3158068,.08),this.ov(o+c,a,3.4,46,3158068,.08)}else if(l==="indus"){if(this.ov(o,a,46,46,8092277),r===9){this.ov(o,a,Tn,9,5722956,.09);for(let c of[-1.7,1.7])this.ov(o,a+c,Tn,.35,10132122,.11)}}else this.ov(o,a+0,46,6,3026482,.08),this.ov(o,a,6,46,3026482,.08)}}buildOverlays(){let t=new Ne(1,1).rotateX(-Math.PI/2),e=new Bt({roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n=new En(t,e,this.overlay.length),s=new ae,r=new nt;this.overlay.forEach((o,a)=>{s.compose(new S(o.x,o.y,o.z),new Ye,new S(o.sx,1,o.sz)),n.setMatrixAt(a,s),n.setColorAt(a,r.set(o.color))}),n.frustumCulled=!1,this.scene.add(n)}buildPark(){let t=xn.x1-xn.x0,e=xn.z1-xn.z0,n=5.3,s=document.createElement("canvas");s.width=Math.round(t*n),s.height=Math.round(e*n);let r=s.getContext("2d"),o=fc(21),a=f=>(f-xn.x0)*n,l=f=>(f-xn.z0)*n;r.fillStyle="#3d6a2c",r.fillRect(0,0,s.width,s.height);for(let f=0;f<2600;f++)r.fillStyle=`rgba(${o()<.5?"70,120,50":"30,80,30"},0.2)`,r.beginPath(),r.arc(o()*s.width,o()*s.height,(3+o()*14)*n*.5,0,7),r.fill();r.fillStyle="rgba(130,170,80,0.35)";for(let[f,p,x,m]of[[-55,-110,30,40],[58,-300,32,36],[50,-80,20,26],[-60,-250,24,30]])r.beginPath(),r.ellipse(a(f),l(p),x*n,m*n,.3,0,7),r.fill();let c=f=>{this.paths.push(f),r.strokeStyle="#cdbd97",r.lineWidth=3.4*n,r.lineCap=r.lineJoin="round",r.beginPath(),f.forEach(([p,x],m)=>m?r.lineTo(a(p),l(x)):r.moveTo(a(p),l(x))),r.stroke()};for(let f of Ho){let p=[];for(let x=0;x<=6.4;x+=.25)p.push([f.x+Math.cos(x)*(f.rx+6),f.z+Math.sin(x)*(f.rz+6)]);c(p)}c([[-94,-412],[-60,-330],[-52,-270],[-30,-220],[-10,-190]]),c([[94,-412],[60,-330],[48,-270],[34,-220],[20,-190]]),c([[-94,-36],[-60,-100],[-40,-160],[-30,-190]]),c([[94,-36],[60,-100],[40,-160],[30,-190]]),c([[0,-412],[0,-330],[0,-260],[0,-215]]),c([[0,-36],[0,-100],[0,-150]]),c([[-94,-190],[-60,-190],[-42,-190]]),c([[94,-190],[60,-190],[42,-190]]);for(let f of Ho)r.fillStyle="#2a4f66",r.beginPath(),r.ellipse(a(f.x),l(f.z),f.rx*n,f.rz*n,0,0,7),r.fill(),r.strokeStyle="#8a8a7c",r.lineWidth=n,r.stroke();let h=new Nn(s);h.colorSpace=Pe,h.anisotropy=8;let u=new Ne(t,e).rotateX(-Math.PI/2),d=new et(u,new Bt({map:h,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));d.position.set((xn.x0+xn.x1)/2,.1,(xn.z0+xn.z1)/2),this.scene.add(d);for(let f of Ho){let p=new et(new wn(1,48).rotateX(-Math.PI/2),new bs({color:2779788,shininess:160,specular:16760960,transparent:!0,opacity:.85}));p.scale.set(f.rx,1,f.rz),p.position.set(f.x,.2,f.z),this.scene.add(p)}}distToPath(t,e){let n=1e9;for(let s of this.paths)for(let r=0;r<s.length-1;r++){let[o,a]=s[r],[l,c]=s[r+1],h=l-o,u=c-a,d=Math.max(0,Math.min(1,((t-o)*h+(e-a)*u)/(h*h+u*u||1)));n=Math.min(n,Math.hypot(t-o-h*d,e-a-u*d))}return n}buildRoundabouts(){let t=new Bt({color:2829360,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),e=new Bt({color:4160048,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10}),n=new At({color:14540253,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});Iu.forEach(([s,r],o)=>{if(!this.onLand(s,r)||!this.onLand(s+20,r+20)||!this.onLand(s-20,r-20))return;let a=new et(new wn(23,48).rotateX(-Math.PI/2),t);a.position.set(s,.12,r);let l=new et(new An(14.5,14.8,48).rotateX(-Math.PI/2),n);l.position.set(s,.14,r);let c=new et(new wn(9.5,40).rotateX(-Math.PI/2),e);if(c.position.set(s,.16,r),this.scene.add(a,l,c),o===0||o===2){let h=new et(new ce(6.5,7,1.3,24),new Bt({color:12104614,roughness:.8}));h.position.set(s,.7,r);let u=new et(new wn(5.8,24).rotateX(-Math.PI/2),new bs({color:3837112,shininess:120,specular:16777215}));u.position.set(s,1.3,r);let d=new et(new ce(.6,1.1,5,10),h.material);d.position.set(s,3.4,r),this.scene.add(h,u,d),this.fountains.push({x:s,z:r})}})}buildBridges(){this.bridges=[];let r=new Bt({color:3487291,roughness:.85}),o=new Bt({color:12172482,roughness:.6,metalness:.4}),a=new Bt({color:12600879,roughness:.5,metalness:.5});for(let l=-13;l<=12;l++){let c=l*Tn+32,h=p=>br(l+Yn,p+Yn)||br(l+1+Yn,p+Yn);if(!h(3)||!h(6))continue;let u=l===0;if(!u&&(l+13)%3!==0)continue;let d=new et(new Wt(14,1.4,134),r);d.position.set(c,.4,288),this.scene.add(d);let f=new et(new Wt(.4,.05,134),new At({color:14068010}));f.position.set(c,1.12,288),this.scene.add(f);for(let p of[-1,1]){let x=new et(new Wt(.6,1.4,134),o);x.position.set(c+p*6.8,1.6,288),this.scene.add(x)}for(let p=0;p<4;p++){let x=new et(new Wt(5,8,3),o);x.position.set(c,-3,224+(p+.5)*128/4),this.scene.add(x)}if(this.bridges.push(c),u){for(let E of[-1,1])for(let C of[250,326]){for(let b of[-1,1]){let _=new et(new Wt(3,84,3),a);_.position.set(c+E*10,84/2,C+b*2.5),this.scene.add(_)}for(let b of[30,58,82]){let _=new et(new Wt(2.6,2.4,8),a);_.position.set(c+E*10,b,C),this.scene.add(_)}}for(let E of[80])for(let C of[250,326]){let b=new et(new Wt(23,2.6,2.6),a);b.position.set(c,E,C),this.scene.add(b)}let g=new Bt({color:14211292,metalness:.6,roughness:.4}),M=[];for(let E of[-1,1]){let C=[];for(let b=0;b<=24;b++){let _=b/24;C.push(new S(c+E*10,6+74*(2*_-1)**2,250+76*_))}this.scene.add(new et(new ts(new Bi(C),60,.5,6),g));for(let b=1;b<24;b++)M.push(C[b].x,C[b].y,C[b].z,C[b].x,1.8,C[b].z);for(let[b,_]of[[250,-1],[326,1]]){let v=[];for(let y=0;y<=8;y++){let T=y/8;v.push(new S(c+E*10,80-78*T,b+_*40*T))}this.scene.add(new et(new ts(new Bi(v),20,.4,5),g))}}let A=new fe;A.setAttribute("position",new Gt(M,3)),this.scene.add(new no(A,new vi({color:13619158})))}}}buildBuildings(){let t=this.rng,e=[],n=(h,u,d,f,p,x)=>e.push({x0:u,z0:d,nx:f,nz:p,nf:x,kind:h,col:Sp[h][t()*Sp[h].length|0]});for(let h of this.blocks){let{bx:u,bz:d,kind:f,u:p,v:x}=h;if(f==="park")continue;let m=Math.hypot(p,x+2),g=Math.max(0,1-m/9);if(f==="downtown"||f==="mid")for(let[M,A]of[[-14,-14],[14,-14],[-14,14],[14,14]]){if(t()<.04)continue;let E=u+M,C=d+A;if(Ds(E,C,38))continue;let b=t()<.7?3:4,_=t()<.7?3:4,v;f==="downtown"?(v=6+Math.floor(Math.pow(t(),1.3)*(8+34*Math.pow(g,1.1))),g>.5&&t()<.16&&(v=42+(t()*14|0),b=_=4)):(v=3+Math.floor(t()*9),t()<.2&&(v=2+(t()*2|0),b=3,_=3));let y=b*gn,T=_*gn;n(f,E-y/2+(t()-.5)*(22-y),C-T/2+(t()-.5)*(22-T),b,_,v)}else if(f==="resid")for(let M of[-16.7,0,16.7])for(let A of[-16.7,0,16.7]){if(t()<.22)continue;let E=u+M+(t()-.5)*2,C=d+A+(t()-.5)*2;Ds(E,C,34)||n("resid",E-gn,C-gn,2,2,1+(t()*(t()<.15?5:3)|0))}else for(let M of[-13,13]){if(t()<.1)continue;let A=t()<.5?3:4,E=u+(t()-.5)*10,C=d+M;Ds(E,C,40)||x===9&&Math.abs(M)<8||(n("indus",E-3*gn,C-A*gn/2,6,A,2+(t()*2|0)),t()<.35&&n("indus",u+(t()<.5?-20:20),C+(M>0?9:-9)*0,1,1,10+(t()*8|0)))}}let s=0;for(let h of e){h.f1=h.nf,h.f2=h.nf,h.nf>13&&h.nx>=3&&h.nz>=3&&(h.f1=Math.floor(h.nf*(.55+t()*.15)),h.nf>26&&(h.f2=Math.floor(h.nf*.86))),h.mx=h.nx-1>>1,h.mz=h.nz-1>>1,h.idx=new Int32Array(h.nx*h.nz*h.nf).fill(-1),h.base=s;let u=0;for(let d=0;d<h.nx;d++)for(let f=0;f<h.nz;f++)for(let p=0;p<h.nf;p++){let x=p<h.f1?0:p<h.f2?1:2,m=!0;x===1&&(m=d>=1&&d<=h.nx-2&&f>=1&&f<=h.nz-2),x===2&&(m=d===h.mx&&f===h.mz),m&&(h.idx[(d*h.nz+f)*h.nf+p]=s+u,u++)}h.count=u,s+=u,h.alive=u}this.total=s;let[r,o]=aM();this.sideMat=new Bt({map:r,emissiveMap:o,emissive:16777215,emissiveIntensity:1.1,roughness:.7,metalness:.1});let a=new Bt({color:12434877,roughness:.9}),l=new En(new Wt(1,1,1),[this.sideMat,this.sideMat,a,a,this.sideMat,this.sideMat],s);l.frustumCulled=!1,this.chunkMesh=l,this.chunks=new hs(l,s,Ls*.5),this.cb=new Int32Array(s),this.cix=new Int16Array(s),this.ciz=new Int16Array(s),this.ciy=new Int16Array(s);let c=new nt;e.forEach((h,u)=>{h.id=u,h.w=h.nx*gn,h.d=h.nz*gn,h.h=h.nf*Ls,h.cx=h.x0+h.w/2,h.cz=h.z0+h.d/2,h.r=Math.hypot(h.w,h.d)/2;let d=new nt(h.col);for(let f=0;f<h.nx;f++)for(let p=0;p<h.nz;p++)for(let x=0;x<h.nf;x++){let m=h.idx[(f*h.nz+p)*h.nf+x];m<0||(this.cb[m]=u,this.cix[m]=f,this.ciz[m]=p,this.ciy[m]=x,this.chunks.set(m,h.x0+(f+.5)*gn,(x+.5)*Ls,h.z0+(p+.5)*gn,0,0,0,gn,Ls,gn),c.copy(d).multiplyScalar(.9+t()*.2),l.setColorAt(m,c))}for(let f=Math.floor((h.x0+1024)/32);f<=Math.floor((h.x0+h.w+1024)/32);f++)for(let p=Math.floor((h.z0+1024)/32);p<=Math.floor((h.z0+h.d+1024)/32);p++){let x=f*128+p,m=this.hash.get(x);m||this.hash.set(x,m=[]),m.push(h)}}),this.buildings=e,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),this.scene.add(l),this.chunks.onImpact=(h,u)=>{let d=h*3;this.dustCb&&this.dustCb(this.chunks.p[d],1,this.chunks.p[d+2],u)},this.chunks.onStep=h=>this.crush(h),this.chunks.onRestore=h=>{this.destroyed--,this.buildings[this.cb[h]].alive++}}cell(t,e,n,s){return e<0||n<0||s<0||e>=t.nx||n>=t.nz||s>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+s]}alive(t,e,n,s){let r=this.cell(t,e,n,s);return r>=0&&this.chunks.state[r]===0}queueCheck(t,e){this.pending.push({c:t,t:e})}afterDetach(t){this.destroyed++;let e=this.buildings[this.cb[t]];e.alive--;let n=this.cix[t],s=this.ciz[t],r=this.ciy[t],o=.1+Math.random()*.15;for(let[a,l,c]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let h=this.cell(e,n+a,s+l,r+c);h>=0&&this.chunks.state[h]===0&&this.queueCheck(h,o)}}detachChunk(t,e,n,s,r=1){return this.chunks.detach(t,e,n,s,r)?(this.afterDetach(t),!0):!1}supported(t){let e=this.buildings[this.cb[t]],n=this.cix[t],s=this.ciz[t],r=this.ciy[t];if(r===0||this.alive(e,n,s,r-1))return!0;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.alive(e,n+o,s+a,r)&&this.alive(e,n+o,s+a,r-1))return!0;return!1}crush(t){let e=this.chunks,n=t*3;if(e.v[n+1]>-7)return;let s=this.buildings[this.cb[t]],r=this.cell(s,Math.floor((e.p[n]-s.x0)/gn),Math.floor((e.p[n+2]-s.z0)/gn),Math.floor((e.p[n+1]-Ls*.5-.2)/Ls));r>=0&&e.state[r]===0&&(this.detachChunk(r,e.v[n]*.55,e.v[n+1]*.55,e.v[n+2]*.55,1),this.dustCb&&Math.random()<.5&&this.dustCb(e.p[n],e.p[n+1],e.p[n+2],6),e.v[n+1]*=.7)}update(t){for(let e=this.pending.length-1;e>=0;e--){let n=this.pending[e];if(n.t-=t,n.t>0)continue;this.pending[e]=this.pending[this.pending.length-1],this.pending.pop();let s=n.c;if(this.chunks.state[s]===0){if(!this.supported(s)){let r=s*3,o=this.chunks;this.detachChunk(s,(Math.random()-.5)*5,-1,(Math.random()-.5)*5,.6),this.dustCb&&Math.random()<.3&&this.dustCb(o.p[r],o.p[r+1],o.p[r+2],5)}this.pending.length>8e3&&(this.pending.length=8e3)}}this.chunks.update(t),this.trees.update(t),this.cars.update(t),this.trains.update(t)}solidAt(t,e,n){let s=this.hash.get(cM(t,n));if(!s)return null;for(let r of s){if(t<r.x0||n<r.z0||t>r.x0+r.w||n>r.z0+r.d||e>r.h||e<0)continue;let o=this.cell(r,Math.floor((t-r.x0)/gn),Math.floor((n-r.z0)/gn),Math.floor(e/Ls));if(o>=0&&this.chunks.state[o]===0)return o}return null}raycast(t,e,n=700,s=2.2){let r=new S,o=0;for(let a=s;a<=n;a+=s){if(r.copy(t).addScaledVector(e,a),r.y<=0){let l=e.y<0?t.y/-e.y:a;return{point:t.clone().addScaledVector(e,Math.min(l,a)),dist:l,ground:!0}}if(this.solidAt(r.x,r.y,r.z)!==null){let l=o,c=a;for(let h=0;h<4;h++){let u=(l+c)/2;r.copy(t).addScaledVector(e,u),this.solidAt(r.x,r.y,r.z)!==null?c=u:l=u}return{point:t.clone().addScaledVector(e,c),dist:c,ground:!1}}o=a}return null}randomTarget(t,e){let n=[];for(let o of this.buildings)o.alive>0&&Math.hypot(o.cx-t.x,o.cz-t.z)<e+o.r&&n.push(o);if(!n.length)return null;let s=n[Math.random()*n.length|0],r=null;for(let o=0;o<10;o++){let a=s.base+(Math.random()*s.count|0);if(this.chunks.state[a]!==0||this.cb[a]!==s.id)continue;let l=this.chunks.p[a*3+1];(!r||l>r.y)&&(r=new S(this.chunks.p[a*3],l,this.chunks.p[a*3+2]))}return r}get sets(){return[this.trees,this.cars,this.trains]}blast(t,e,n){let s=this.chunks,r=0,o=e*e;for(let a of this.buildings){if(a.alive<=0)continue;let l=Math.max(a.x0-t.x,0,t.x-(a.x0+a.w)),c=Math.max(a.z0-t.z,0,t.z-(a.z0+a.d)),h=Math.max(0,t.y-a.h);if(l*l+c*c+h*h>o)continue;let u=a.base+a.count;for(let d=a.base;d<u;d++){if(s.state[d]!==0)continue;let f=d*3,p=s.p[f]-t.x,x=s.p[f+1]-t.y,m=s.p[f+2]-t.z,g=p*p+x*x+m*m;if(g>o)continue;let M=Math.sqrt(g);if(M>e*.7&&Math.random()>1-(M/e-.7)/.3*.95)continue;let A=1-M/e,E=1/(M+.001),C=n*(.3+.7*A)*(.55+Math.random()*.9);this.detachChunk(d,p*E*C,x*E*C*.8+n*.25*A+Math.random()*6,m*E*C,1.4)&&r++}}for(let a of this.sets){let l=a.p;for(let c=0;c<a.n;c++){if(a.state[c]!==0)continue;let h=c*3,u=l[h]-t.x,d=l[h+1]-t.y,f=l[h+2]-t.z,p=Math.hypot(u,d,f);if(p>e*1.25)continue;let x=1/(p+.01),m=n*.6*(1.2-p/(e*1.25));a.detach(c,u*x*m,Math.max(d*x,.3)*m+8,f*x*m,1.5)}}return r}shockBand(t,e,n,s,r){let o=this.chunks,a=0;for(let l of this.buildings){if(l.alive<=0)continue;let c=Math.hypot(l.cx-t.x,l.cz-t.z);if(c+l.r<e||c-l.r>n)continue;let h=l.base+l.count;for(let u=l.base;u<h;u++){if(o.state[u]!==0)continue;let d=u*3;if(o.p[d+1]>s)continue;let f=o.p[d]-t.x,p=o.p[d+2]-t.z,x=Math.hypot(f,p);if(x<e||x>n)continue;let m=1/(x+.01),g=.6+Math.random()*.8;this.detachChunk(u,f*m*r*.6,r*g*(1.2-o.p[d+1]/s*.6),p*m*r*.6,1.4)&&a++}}for(let l of this.sets)for(let c=0;c<l.n;c++){if(l.state[c]!==0)continue;let h=c*3,u=l.p[h]-t.x,d=l.p[h+2]-t.z,f=Math.hypot(u,d);if(f<e||f>n)continue;let p=1/(f+.01);l.detach(c,u*p*r*.7,r*.9,d*p*r*.7,2)}return a}pull(t,e,n,s,r,o){let a=this.chunks,l=0;for(let c of this.buildings){if(c.alive<=0||Math.hypot(c.cx-t.x,c.cz-t.z)-c.r>e)continue;let h=c.base+c.count;for(let u=c.base;u<h;u++){if(a.state[u]!==0)continue;let d=u*3,f=t.x-a.p[d],p=t.y-a.p[d+1],x=t.z-a.p[d+2],m=Math.hypot(f,p,x);if(!(m>e)&&Math.random()<n*(1.2+5*(1-m/e))*s){let g=1/(m+.01);this.detachChunk(u,f*g*12+(Math.random()-.5)*6,8+Math.random()*10,x*g*12+(Math.random()-.5)*6,1.5)}}}for(let c of this.sets){for(let h=0;h<c.n;h++){if(c.state[h]!==0)continue;let u=h*3,d=t.x-c.p[u],f=t.z-c.p[u+2];Math.hypot(d,f)<e&&Math.random()<n*3*s&&c.detach(h,d*.1,12,f*.1,2)}for(let h of c.rubble)if(c.state[h]===2){let u=h*3;Math.hypot(t.x-c.p[u],t.z-c.p[u+2])<e*.8&&Math.random()<n*2&&(c.wake(h),c.v[u+1]=6)}l+=c.attract(t,e,260*s,n,r,.55,o)}for(let c of a.rubble)if(a.state[c]===2){let h=c*3;Math.hypot(t.x-a.p[h],t.z-a.p[h+2])<e*.8&&Math.random()<n*2.5&&(a.wake(c),a.v[h+1]=7)}return a.rubble.length>6e3&&Math.random()<.05&&(a.rubble=a.rubble.filter(c=>a.state[c]===2)),l+=a.attract(t,e,300*s,n,r,.55,o),l}buildTrees(){let t=this.rng,e=[],n=this.lite?650:1300;for(let h=0;h<6e3&&e.length<n;h++){let u=xn.x0+4+t()*(xn.x1-xn.x0-8),d=xn.z0+4+t()*(xn.z1-xn.z0-8);Ho.some(p=>((u-p.x)/(p.rx+5))**2+((d-p.z)/(p.rz+5))**2<1)||Math.sin(u*.045)*Math.cos(d*.05)+Math.sin(u*.11+d*.07)*.5<-.25&&t()<.8||this.distToPath(u,d)<3.4||e.push([u,d])}for(let h of this.blocks)if(h.kind!=="park"){if(h.kind==="resid"){for(let u of[-16.7,0,16.7])for(let d of[-16.7,0,16.7])for(let[f,p]of[[1,1],[-1,-1]])if(t()<.3){let x=h.bx+u+f*8.3,m=h.bz+d+p*8.3;Ds(x,m,26)||e.push([x,m])}}else for(let u=-22;u<=22;u+=11)for(let d of[-1,1])if(!(t()<.5))for(let[f,p]of[[h.bx+u,h.bz+d*26.4],[h.bx+d*26.4,h.bz+u]])Ds(f,p,24)||e.push([f,p])}Iu.forEach(([h,u])=>{if(!(!this.onLand(h,u)||!this.onLand(h+20,u+20)))for(let d=0;d<6;d++)e.push([h+Math.cos(d*1.05)*6.5,u+Math.sin(d*1.05)*6.5])});let s=new ce(.35,.5,4,6).toNonIndexed();s.translate(0,2,0);let r=new Rn(3.2,1);r.scale(1,1.25,1),r.translate(0,6.4,0);let o=(h,u)=>{let d=new nt(u),f=new Float32Array(h.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f[p]=d.r,f[p+1]=d.g,f[p+2]=d.b;h.setAttribute("color",new Le(f,3))};o(s,5913894),o(r,5212730);let a=new En(Cu([s,r]),new Bt({vertexColors:!0,roughness:.9,flatShading:!0}),e.length);a.frustumCulled=!1;let l=new hs(a,e.length,2.5),c=new nt;e.forEach(([h,u],d)=>{let f=.8+t()*.9;l.set(d,h,.1,u,0,t()*6,0,f,f*(.9+t()*.4),f),c.setHSL(.24-t()*.1+(t()<.12?-.12:0),.45+t()*.2,.45+t()*.15),a.setColorAt(d,c.multiplyScalar(2.1))}),a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.trees=l}buildCars(){let t=this.rng,e=Math.PI/2,n=(g,M)=>{let A=new nt(M),E=new Float32Array(g.attributes.position.count*3);for(let C=0;C<E.length;C+=3)E[C]=A.r,E[C+1]=A.g,E[C+2]=A.b;g.setAttribute("color",new Le(E,3))},s=new Wt(4.4,.9,2).toNonIndexed();s.translate(0,.75,0);let r=new Wt(2.3,.75,1.75).toNonIndexed();r.translate(-.2,1.55,0),n(s,16777215),n(r,3160648);let o=this.lite?300:900,a=new En(Cu([s,r]),new Bt({vertexColors:!0,roughness:.4,metalness:.5}),o);a.frustumCulled=!1;let l=new hs(a,o,.8),c=new nt,h=[12597547,2912187,15263976,2236962,14858031,8028038,3050327,14711578],u=(pc+.5)*Tn;for(let g=0;g<o;g++){let M=0,A=0,E=0;for(let C=0;C<40;C++){let b=(Math.floor(t()*26)-13)*Tn+32,_=(t()*2-1)*u,v=(t()<.5?-1:1)*(2+t()*3.2),y=t()<.5;if(M=y?_:b+v,A=y?b+v:_,E=(y?0:e)+(v>0?0:Math.PI),this.onLand(M,A)&&!Ds(M,A,24))break;M=99999}M===99999&&(M=0,A=99999),l.set(g,M,.1,A,0,E,0,1,1,1),c.setHex(h[t()*h.length|0]),a.setColorAt(g,c)}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,this.scene.add(a),this.cars=l;let d=new Wt(12,3.2,3).toNonIndexed();d.translate(0,2.4,0);let f=new En(d,new Bt({roughness:.6,metalness:.3}),40);f.frustumCulled=!1;let p=new hs(f,40,1.6),x=this.blocks.filter(g=>g.kind==="indus"&&g.v===9);for(let g=0;g<40;g++){if(!x.length){p.set(g,0,.1,99999,0,0,0,1,1,1);continue}let M=x[g/4|0%x.length]||x[0];p.set(g,M.bx-28+g%4*15,.5,M.bz+(g%2?1.7:-1.7)*0,0,0,0,1,1,1),f.setColorAt(g,c.setHex([11680298,3824266,6974042,13144618][g%4]))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),this.scene.add(f),this.trains=p;let m=[];for(let g of this.blocks)for(let[M,A]of[[-24.5,-24.5],[24.5,-24.5],[-24.5,24.5],[24.5,24.5],[0,-26],[0,26],[-26,0],[26,0]])Ds(g.bx+M,g.bz+A,24)||m.push(g.bx+M,3.6,g.bz+A);this.lamps=new Float32Array(m)}fold(t,e){let n=0,s=this.chunks;for(let r of this.buildings){if(r.alive<=0||Math.hypot(r.cx-t.x,r.cz-t.z)-r.r>e)continue;let o=r.base+r.count;for(let a=r.base;a<o;a++){if(s.state[a]!==0)continue;let l=a*3,c=s.p[l]-t.x,h=s.p[l+2]-t.z,u=Math.hypot(c,h);if(u>e)continue;let d=1/(u+1);this.detachChunk(a,-h*d*14+(Math.random()-.5)*8,26+Math.random()*22,c*d*14+(Math.random()-.5)*8,2)&&n++}}for(let r of this.sets)for(let o=0;o<r.n;o++){if(r.state[o]!==0)continue;let a=o*3;Math.hypot(r.p[a]-t.x,r.p[a+2]-t.z)<e&&r.detach(o,0,30+Math.random()*15,0,2)}return n}slam(t,e,n){for(let s of[this.chunks,...this.sets])s.slam(t,e,n)}snap(t,e,n){let s=[],r=this.chunks;for(let o of this.buildings){if(o.alive<=0||Math.hypot(o.cx-t.x,o.cz-t.z)-o.r>e)continue;let a=o.base+o.count;for(let l=o.base;l<a;l++){if(r.state[l]!==0||Math.random()>n)continue;let c=l*3;Math.hypot(r.p[c]-t.x,r.p[c+2]-t.z)>e||this.detachChunk(l,0,1.5,0,.2)&&s.push([r,l])}}for(let o of this.sets)for(let a=0;a<o.n;a++){if(o.state[a]!==0||Math.random()>n)continue;let l=a*3;Math.hypot(o.p[l]-t.x,o.p[l+2]-t.z)<e&&o.detach(a,0,1.5,0,.2)&&s.push([o,a])}return s}rewind(t,e){let n=[];for(let s of[this.chunks,...this.sets])for(let r of s.rewind(t,e))n.push([s,r]);return n}stats(){return{destroyed:this.destroyed,total:this.total,pct:this.total?this.destroyed/this.total:0}}};function Ep(i){let t={sun:{value:new S(.5,.2,-.85)},horizon:{value:new S(1,.62,.36)},mid:{value:new S(.55,.38,.58)},top:{value:new S(.08,.12,.3)},cloudA:{value:new S(.95,.5,.35)},cloudB:{value:new S(.4,.28,.45)},stars:{value:.7},sunGlow:{value:1}},e=new Te({side:Oe,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
      }`}),n=new et(new le(6e3,32,24),e);return n.renderOrder=-10,i.add(n),n.set=s=>{t.sun.value.copy(s.sun),t.horizon.value.set(...s.horizon),t.mid.value.set(...s.mid),t.top.value.set(...s.top),t.cloudA.value.set(...s.cloudA),t.cloudB.value.set(...s.cloudB),t.stars.value=s.stars,t.sunGlow.value=s.sunGlow},n}var bp=`
attribute float size; attribute vec4 col;
varying vec4 vCol;
uniform float uScale;
void main(){
  vCol = col;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = clamp(size * uScale / max(-mv.z, 0.1), 0.0, 900.0);
  gl_Position = projectionMatrix * mv;
}`,Tp=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = pow(1.0 - d, 1.6);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,hM=`
varying vec4 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if(d > 1.0) discard;
  float a = smoothstep(1.0, 0.15, d);
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`,xc=class{constructor(t,e,n,s){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e),this.additive=n;let r=new fe;this.gp=new Le(this.pos,3).setUsage(ls),this.gc=new Le(this.col,4).setUsage(ls),this.gs=new Le(this.size,1).setUsage(ls),r.setAttribute("position",this.gp),r.setAttribute("col",this.gc),r.setAttribute("size",this.gs),this.uniforms={uScale:{value:s}};let o=new Te({uniforms:this.uniforms,vertexShader:bp,fragmentShader:n?Tp:hM,transparent:!0,depthWrite:!1,blending:n?Yt:rs});this.points=new cr(r,o),this.points.frustumCulled=!1,this.points.renderOrder=n?5:4,t.add(this.points)}emit(t,e,n,s,r,o,a,l,c,h,u,d,f=.5,p=0){let x=this.i;this.i=(x+1)%this.n;let m=x*3;this.pos[m]=t,this.pos[m+1]=e,this.pos[m+2]=n,this.vel[m]=s,this.vel[m+1]=r,this.vel[m+2]=o,this.life[x]=a,this.max[x]=a,this.s0[x]=l,this.s1[x]=c,this.c0[m]=h[0],this.c0[m+1]=h[1],this.c0[m+2]=h[2],this.c1[m]=u[0],this.c1[m+1]=u[1],this.c1[m+2]=u[2],this.a0[x]=d,this.drag[x]=f,this.grav[x]=p}update(t){let{pos:e,vel:n,life:s,max:r,col:o,size:a,s0:l,s1:c,c0:h,c1:u,a0:d,drag:f,grav:p}=this;for(let x=0;x<this.n;x++){if(s[x]<=0){a[x]=0;continue}s[x]-=t;let m=1-Math.max(s[x],0)/r[x],g=x*3,M=x*4,A=Math.max(0,1-f[x]*t);n[g]*=A,n[g+1]=n[g+1]*A-p[x]*t,n[g+2]*=A,e[g]+=n[g]*t,e[g+1]+=n[g+1]*t,e[g+2]+=n[g+2]*t,e[g+1]<.2&&p[x]>0&&(e[g+1]=.2,n[g+1]*=-.3,n[g]*=.8,n[g+2]*=.8),a[x]=l[x]+(c[x]-l[x])*m,o[M]=h[g]+(u[g]-h[g])*m,o[M+1]=h[g+1]+(u[g+1]-h[g+1])*m,o[M+2]=h[g+2]+(u[g+2]-h[g+2])*m,o[M+3]=d[x]*Math.min(1,m*12)*(1-m)}this.gp.needsUpdate=this.gc.needsUpdate=this.gs.needsUpdate=!0}},ai={fire:{core:[3.2,1.6,.4],mid:[2.4,.55,.08],end:[.5,.06,0],spark:[3,2.2,.8],light:16742946,ring:16752704},violet:{core:[2.6,1,3.4],mid:[1.5,.3,2.4],end:[.25,.02,.5],spark:[2.8,1.4,3.4],light:11555071,ring:12615935},cyan:{core:[1.6,3,3.6],mid:[.5,1.6,3],end:[.05,.2,.6],spark:[2.4,3.2,3.6],light:5623039,ring:7855615},bolt:{core:[2.6,3.2,4],mid:[1,1.8,3.6],end:[.1,.2,.8],spark:[3,3.4,4],light:8961023,ring:10079487},gold:{core:[3.6,2.6,.9],mid:[2.6,1.3,.25],end:[.45,.18,0],spark:[3.6,3,1.4],light:16760912,ring:16765040},crimson:{core:[3.4,1.2,.6],mid:[2.6,.2,.25],end:[.5,0,.05],spark:[3.4,2,1],light:16726576,ring:16736320}},_c=class{constructor(t,e,n){this.scene=t,this.camera=e;let r=n.domElement.height/2/Math.tan(pn.degToRad(e.fov)/2);this.add=new xc(t,14e3,!0,r),this.smoke=new xc(t,5e3,!1,r),this.uScale=r,this.rings=[],this.lights=[];for(let a=0;a<4;a++){let l=new si(16777215,0,300,1.6);t.add(l),this.lights.push({l,t:0,dur:1,peak:0})}this.shake=0,this.glows=[],this.fires=[],this.bolts=[],this.decals=[],this.flashEl=document.getElementById("flash"),this._ringGeo=new An(.82,1,64,1),this._ringGeo.rotateX(-Math.PI/2);let o=new wn(1,24);o.rotateX(-Math.PI/2),this._decalGeo=o,this._decalMat=new At({color:328707,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}resize(t){let e=t.domElement.height;this.uScale=e/2/Math.tan(pn.degToRad(this.camera.fov)/2),this.add.uniforms.uScale.value=this.uScale,this.smoke.uniforms.uScale.value=this.uScale;for(let n of this.glows)n.material.uniforms.uScale.value=this.uScale}makeGlow(t,e,n,s=.9){let r=t.length/3,o=new fe,a=new Float32Array(r*4),l=new Float32Array(r).fill(n);for(let u=0;u<r;u++)a[u*4]=e[0],a[u*4+1]=e[1],a[u*4+2]=e[2],a[u*4+3]=s;o.setAttribute("position",new Le(t,3)),o.setAttribute("col",new Le(a,4)),o.setAttribute("size",new Le(l,1));let c=new Te({uniforms:{uScale:{value:this.uScale}},vertexShader:bp,fragmentShader:Tp,transparent:!0,depthWrite:!1,blending:Yt}),h=new cr(o,c);return h.frustumCulled=!1,h.visible=!1,this.scene.add(h),this.glows.push(h),h}flashLight(t,e,n,s){let r=this.lights[0];for(let o of this.lights)if(o.t<=0){r=o;break}else o.t<r.t&&(r=o);r.l.position.copy(t),r.l.color.set(e),r.peak=n,r.dur=s,r.t=s}addRing(t,e,n,s,r=!1,o=1){let a=new At({color:e,transparent:!0,opacity:1,blending:Yt,depthWrite:!1,side:Jt});a.color.multiplyScalar(2.2);let l=new et(this._ringGeo,a);l.position.copy(t),r&&(l.rotation.x=Math.PI/2),l.scale.setScalar(.1),this.scene.add(l),this.rings.push({m:l,t:0,dur:s,maxR:n,thick:o})}addDecal(t,e,n){if(this.decals.length>90){let r=this.decals.shift();this.scene.remove(r)}let s=new et(this._decalGeo,this._decalMat);s.position.set(t,.12,e),s.scale.setScalar(n),s.rotation.y=Math.random()*6,this.scene.add(s),this.decals.push(s)}doShake(t){this.shake=Math.min(3.5,Math.max(this.shake,t))}flash(t,e="#fff"){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.style.opacity=String(Math.min(1,t)))}explosion(t,e,n="fire",s={}){let r=ai[n]||ai.fire,{add:o,smoke:a}=this,l=e,c=Math.min(90,14+l*2.2)|0;for(let f=0;f<c;f++){let p=gc(),x=l*(.5+Math.random()*1.6);o.emit(t.x+p[0]*l*.15,t.y+p[1]*l*.15,t.z+p[2]*l*.15,p[0]*x,p[1]*x*.9+l*.4,p[2]*x,.5+Math.random()*.7,l*(.45+Math.random()*.5),l*1.5,Math.random()<.4?r.core:r.mid,r.end,.95,2.4,-2)}o.emit(t.x,t.y,t.z,0,0,0,.25,l*1.2,l*3.4,[4,4,4],r.core,1,0,0);let h=Math.min(150,20+l*4)|0;for(let f=0;f<h;f++){let p=gc(),x=l*(2+Math.random()*4);o.emit(t.x,t.y,t.z,p[0]*x,Math.abs(p[1])*x+l,p[2]*x,.6+Math.random()*1.2,.5+l*.04,.05,r.spark,r.mid,1,.8,30)}let u=Math.min(50,8+l*1.2)|0;for(let f=0;f<u;f++){let p=gc(),x=l*(.2+Math.random()*.6),m=.06+Math.random()*.08;a.emit(t.x+p[0]*l*.3,t.y+Math.abs(p[1])*l*.3,t.z+p[2]*l*.3,p[0]*x,Math.abs(p[1])*x+l*.5+Math.random()*l*.4,p[2]*x,2.5+Math.random()*3,l*.5,l*(1.6+Math.random()),[m*1.6,m*1.4,m*1.3],[m,m,m],.8,.9,-1.2)}this.flashLight(t,r.light,40+l*14,.5+l*.02),t.y<l*2.2&&!s.noRing&&(this.addRing(new S(t.x,Math.max(.5,t.y*.2),t.z),r.ring,l*2.4,.6+l*.02),this.addDecal(t.x,t.z,l*.9));let d=this.camera.position.distanceTo(t);return this.doShake(Math.min(2.6,l*.09*(1/(1+d*.01)))),l>30&&this.flash(.55,"#fff"),r}burst(t,e,n,s,r=1){let o=ai[s]||ai.fire;for(let a=0;a<e;a++){let l=gc(),c=n*(.3+Math.random());this.add.emit(t.x,t.y,t.z,l[0]*c,l[1]*c,l[2]*c,.3+Math.random()*.6,r*(.6+Math.random()),.05,o.spark,o.mid,1,1.2,10)}}dust(t,e,n,s=4,r=5){for(let o=0;o<s;o++){let a=.18+Math.random()*.1;this.smoke.emit(t+(Math.random()-.5)*3,e,n+(Math.random()-.5)*3,(Math.random()-.5)*8,2+Math.random()*5,(Math.random()-.5)*8,1.5+Math.random()*1.8,r*.5,r*(1.4+Math.random()),[a*1.2,a*1.1,a],[a,a*.95,a*.9],.55,1.2,-.5)}}addFire(t,e=14){this.fires.length>34&&this.fires.shift(),this.fires.push({p:t.clone(),t:e,acc:0,s:1+Math.random()*1.5})}addBolt(t,e,n=[1.6,2.2,4],s=.28,r=0,o=.07,a=1){let l=Math.max(6,Math.min(40,t.distanceTo(e)/3|0)),c=[],h=new S().subVectors(e,t),u=h.length();for(let f=0;f<=l;f++){let p=f/l,x=t.clone().addScaledVector(h,p);if(f>0&&f<l){let m=u*o*Math.sin(p*Math.PI)*.6+.3;x.x+=(Math.random()-.5)*m*2,x.y+=(Math.random()-.5)*m*2,x.z+=(Math.random()-.5)*m*2}c.push(x)}let d=[];for(let f=0;f<3;f++){let p=new fe().setFromPoints(c.map(g=>f===0?g:g.clone().add(new S((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6).multiplyScalar(a)))),x=new vi({color:new nt(n[0],n[1],n[2]).multiplyScalar(f===0?1.6:.8),transparent:!0,blending:Yt,depthWrite:!1}),m=new ji(p,x);m.visible=r<=0,m.frustumCulled=!1,this.scene.add(m),d.push(m)}return this.bolts.push({lines:d,t:s,life:s,delay:r,pts:c,color:n}),c}update(t){this.add.update(t),this.smoke.update(t);for(let e of this.lights)e.t>0?(e.t-=t,e.l.intensity=e.peak*Math.max(0,e.t/e.dur)**2):e.l.intensity=0;for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.t+=t;let s=n.t/n.dur;if(s>=1){this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(e,1);continue}let r=1-(1-s)**3;n.m.scale.setScalar(Math.max(.1,n.maxR*r)),n.m.material.opacity=(1-s)**1.5}for(let e=this.fires.length-1;e>=0;e--){let n=this.fires[e];if(n.t-=t,n.t<=0){this.fires.splice(e,1);continue}for(n.acc+=t*26;n.acc>1;){n.acc-=1;let s=n.s,r=Math.min(1,n.t/3);this.add.emit(n.p.x+(Math.random()-.5)*5*s,n.p.y+Math.random()*2,n.p.z+(Math.random()-.5)*5*s,(Math.random()-.5)*2,8+Math.random()*8,(Math.random()-.5)*2,.7+Math.random()*.5,3.5*s*r,.6,ai.fire.mid,ai.fire.end,.7,.5,0),Math.random()<.35&&this.smoke.emit(n.p.x+(Math.random()-.5)*4,n.p.y+3,n.p.z+(Math.random()-.5)*4,(Math.random()-.5)*3,9+Math.random()*5,(Math.random()-.5)*3,3+Math.random()*2,3*s,10*s,[.07*1.5,.07*1.3,.07*1.2],[.07,.07,.07],.6*r,.3,-2)}}for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e];if(n.delay>0){n.delay-=t,n.delay<=0&&n.lines.forEach(o=>o.visible=!0);continue}if(n.t-=t,n.t<=0){n.lines.forEach(o=>{this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}),this.bolts.splice(e,1);continue}let s=n.t/n.life,r=.6+.4*Math.random();n.lines.forEach(o=>{o.material.opacity=s*r})}if(this.shake*=Math.max(0,1-t*3.2),this.flashEl){let e=parseFloat(this.flashEl.style.opacity||"0");this.flashEl.style.opacity=String(Math.max(0,e-t*2.2))}}};function gc(){let i=Math.random()*2-1,t=Math.random()*Math.PI*2,e=Math.sqrt(1-i*i);return[e*Math.cos(t),i,e*Math.sin(t)]}function Lu(){let i=new xe,t=new Bt({color:4870496,metalness:.6,roughness:.4}),e=new At({color:new nt(1.4,2.6,4.4)}),n=new et(new ce(.09,.09,2.6,8),t);n.position.y=.4,i.add(n);let s=new et(new ce(.55,.55,1.5,14),t);s.rotation.z=Math.PI/2,s.position.y=1.7,i.add(s);for(let o of[-1,1]){let a=new et(new Je(.4,.5,10),t);a.rotation.z=-o*Math.PI/2,a.position.set(o*1,1.7,0),i.add(a);let l=new et(new Be(.57,.05,6,20),e);l.rotation.y=Math.PI/2,l.position.set(o*.5,1.7,0),i.add(l)}let r=new et(new le(.16,8,8),e);return r.position.y=-.95,i.add(r),i}var wi=class{constructor(t,e="king"){let n=e==="mage",s=e==="storm",r=e==="witch",o=e==="titan",a=e==="tech",l=e==="void",c=n||s||r||o||a||l;this.root=new xe,t.add(this.root),this.body=new xe,this.root.add(this.body);let h=new Bt({color:2829622,metalness:.9,roughness:.32}),u=new Bt({color:4869980,metalness:.9,roughness:.28}),d=new Bt({color:3808368,roughness:.85,side:Jt}),f=new Bt({color:1904445,roughness:.9,side:Jt}),p=new Bt({color:5234896,emissive:2146480,emissiveIntensity:1.2,metalness:.5,roughness:.3});this.glow=new At({color:new nt(2.5,.8,3.6)});let x=r?new Bt({color:2754320,roughness:.8}):o?h:s?new Bt({color:14672874,roughness:.9}):d;s&&(h.color.set(5858426),u.color.set(9082026),d.color.set(2371662),f.color.set(1383474),p.color.set(6737151),p.emissive.set(2792191),this.glow.color.setRGB(1.3,2.6,4.4)),r&&(h.color.set(5902108),u.color.set(10099760),d.color.set(11538480),f.color.set(4851220),p.color.set(16734842),p.emissive.set(16715840),this.glow.color.setRGB(3.6,.4,.9)),o&&(h.color.set(6965910),u.color.set(13214266),d.color.set(3811930),f.color.set(2364736),p.color.set(16765514),p.emissive.set(16752656),this.glow.color.setRGB(3.4,1,3.6),this.root.scale.setScalar(1.3)),a&&(h.color.set(2767442),u.color.set(14673906),u.metalness=1,u.roughness=.18,d.color.set(1920922),f.color.set(1189962),p.color.set(7268607),p.emissive.set(2144511),this.glow.color.setRGB(1.5,3.4,4.6)),l&&(h.color.set(328968),u.color.set(1447454),h.metalness=.3,u.metalness=.4,d.color.set(460555),f.color.set(197381),p.color.set(16777215),p.emissive.set(13156607),p.emissiveIntensity=1.6,this.glow.color.setRGB(3.6,3.4,4.4)),n&&(h.color.set(13482112),u.color.set(15852733),d.color.set(15722194),f.color.set(2915462),p.color.set(16762960),p.emissive.set(16752672),this.glow.color.setRGB(3.4,2.4,.7));let m=(_,v,y,T=0,L=0,N=0)=>{let P=new et(v,y);return P.position.set(T,L,N),_.add(P),P},g=[[0,0],[.95,0],[1.15,.5],[.95,1.4],[.7,2],[.55,2.5]].map(([_,v])=>new ht(_,v)),M=m(this.body,new lo(g,14),d,0,.1,0);M.scale.set(1,1,.8),m(this.body,new ce(.62,.55,.28,12),h,0,2.55,0).scale.z=.8,m(this.body,new Wt(.34,.3,.12),p,0,2.55,.5);let A=m(this.body,new ce(.78,.6,1.5,10),u,0,3.3,0);A.scale.z=.7,m(this.body,new Wt(.5,1,.12),p,0,3.35,.5).material=p,m(this.body,new Be(.72,.06,6,18),h,0,3.95,0).rotation.x=Pu();for(let _ of[-1,1]){let v=new xe;if(v.position.set(_*.98,3.95,0),this.body.add(v),m(v,new le(.5,12,8,0,Math.PI*2,0,Math.PI*.6),h).scale.set(1.15,1,1),s&&m(v,new le(.62,10,8),new Bt({color:13225688,roughness:1}),0,.1,0).scale.set(1.2,.8,1.1),!c){let y=m(v,new Je(.16,.9,6),u,_*.25,.45,0);y.rotation.z=-_*.5}m(v,new Be(.42,.045,6,16),p,0,.05,0).rotation.x=Pu()}this.head=new xe,this.head.position.set(0,4.55,0),this.body.add(this.head);let E=m(this.head,new le(.62,16,12),x,0,.1,-.05);E.scale.set(1.05,1.15,1.05),!s&&!r&&!o&&!a&&(m(this.head,new Je(.55,.9,12),d,0,.9,-.2).rotation.x=-.35);let C=m(this.head,new le(.42,16,12),r?new Bt({color:15320754,roughness:.7}):h,0,.05,.22);C.scale.set(.9,1.1,.9),m(this.head,new Wt(.5,.28,.2),u,0,-.22,.43),m(this.head,new Wt(.08,.5,.1),u,0,.05,.6);for(let _ of[-1,1]){let v=m(this.head,new Wt(.2,.055,.06),this.glow,_*.17,.12,.6);if(v.rotation.z=-_*.28,!c){let y=m(this.head,new Je(.1,.9,6),u,_*.46,.65,.05);y.rotation.z=-_*.7,y.rotation.x=-.2}}m(this.head,new Be(.46,.04,6,16),p,0,.5,.2).rotation.x=Pu()-.2,this.arms=[];for(let _ of[-1,1]){let v=new xe;v.position.set(_*1,3.9,0),this.body.add(v);let y=m(v,new ce(.2,.17,.95,8),d,0,-.45,0),T=new xe;T.position.set(0,-.95,0),v.add(T),m(T,new ce(.2,.15,.9,8),u,0,-.42,0),m(T,new le(.2,8,6),h,0,0,0);let L=new xe;L.position.set(0,-.95,0),T.add(L),m(L,new Wt(.3,.34,.2),h,0,-.12,0);for(let P=0;P<4;P++)m(L,new Wt(.055,.26,.06),u,-.1+P*.067,-.38,0);let N=m(L,new le(.14,8,8),this.glow,0,-.2,.14);N.name="orb",this.arms.push({sh:v,el:T,hand:L,s:_,up:y})}let b=new Ne(2.2,3.7,8,12);if(b.translate(0,-1.85,0),this.cape=new et(b,f),this.cape.position.set(0,4.15,-.5),this.body.add(this.cape),this.capeBase=b.attributes.position.array.slice(),s){let _=m(this.head,new Je(.36,.95,8),x,0,-.6,.38);_.rotation.x=Math.PI-.15;for(let y of[-1,1]){let T=m(this.head,new Je(.2,1.5,6),x,y*.25,-.85,-.5);T.rotation.x=Math.PI}m(this.head,new Be(.5,.05,6,20),p,0,.45,.15).rotation.x=Math.PI/2,this.hammer=Lu(),this.hammer.scale.setScalar(.85),this.arms[1].hand.add(this.hammer),this.hammer.position.set(0,-.2,.05),this.hammer.rotation.set(Math.PI/2+.3,0,0)}if(a){M.visible=!1,this.cape.visible=!1,E.visible=!1,C.visible=!1;for(let v of[-1,1]){m(this.body,new ce(.34,.26,1.3,10),u,v*.38,1.85,0),m(this.body,new ce(.26,.22,1.2,10),h,v*.38,.65,0),m(this.body,new Wt(.5,.3,.85),u,v*.38,.1,.12),m(this.body,new le(.27,8,8),p,v*.38,1.2,.1);let y=m(this.body,new Je(.12,.5,8),this.glow,v*.38,-.2,0);y.rotation.x=Math.PI}let _=m(this.body,new ce(.34,.34,.12,20),this.glow,0,3.55,.5);_.rotation.x=Math.PI/2,_.scale.set(1,1,1),m(this.body,new Be(.4,.06,8,24),u,0,3.55,.52);for(let v=0;v<3;v++)m(this.body,new Wt(.14,.7,.1),u,(v-1)*.3,3,.52).rotation.z=(v-1)*.2;m(this.head,new Wt(.86,.9,.9),u,0,.05,.05),m(this.head,new Wt(.62,.62,.1),h,0,.12,.52),m(this.head,new Wt(.4,.5,.1),u,0,-.15,.55);for(let v of[-1,1])m(this.head,new Wt(.2,.07,.06),this.glow,v*.17,.2,.585),m(this.head,new Wt(.09,.8,.85),u,v*.47,.05,.05);for(let v of this.arms){let y=v.hand.getObjectByName("orb");y&&y.scale.setScalar(2.2),m(v.hand,new ce(.17,.2,.1,12),this.glow,0,-.52,0)}}if(l){this.halo=new xe,this.halo.position.set(0,4.3,-1.6),this.body.add(this.halo);let _=new Bt({color:197382,roughness:.3,metalness:.6});for(let v=0;v<14;v++){let y=v/14*Math.PI*2,T=2.3+v%3*.5,L=m(this.halo,new Je(.22,1.5+v%4*.35,5),_,Math.cos(y)*T,Math.sin(y)*T,v%2*.4);L.rotation.z=y-Math.PI/2}m(this.halo,new Be(2,.05,6,64),this.glow),m(this.head,new le(.2,8,8),this.glow,0,.42,.52),m(this.body,new Be(.7,.08,6,18),this.glow,0,3,0).rotation.x=Math.PI/2}if(r){for(let y of[-1,1]){let T=m(this.head,new Je(.1,1.1,6),p,y*.4,.8,.05);T.rotation.z=-y*.55;let L=m(this.head,new Je(.08,.7,6),p,y*.18,.9,.1);L.rotation.z=-y*.25}m(this.head,new Je(.1,.9,6),p,0,.95,.1),m(this.head,new le(.6,12,10),x,0,0,-.25).scale.set(1.05,1.4,1);for(let y of[-1,1]){let T=m(this.head,new Je(.22,1.7,6),x,y*.45,-.6,-.1);T.rotation.x=Math.PI}let v=m(this.head,new le(.09,8,8),this.glow,0,.45,.5);for(let y of this.arms){let T=y.hand.getObjectByName("orb");T&&T.scale.setScalar(1.8)}}if(o){m(this.head,new Wt(.75,.55,.5),h,0,-.25,.3);for(let y of[-1,1]){let T=m(this.head,new Wt(.12,.5,.1),u,y*.3,.45,.45);T.rotation.z=y*.4}m(this.head,new ce(.55,.62,.35,12),u,0,.55,-.05);let _=this.arms[0].hand;m(_,new Wt(.46,.5,.34),u,0,-.2,0),[16722496,16769072,4259680,4235519,16744496,11550975].forEach((y,T)=>m(_,new le(.07,8,8),new At({color:new nt(y).multiplyScalar(2.2)}),-.17+T%3*.17,-.05-Math.floor(T/3)*.17,.19))}if(n){m(this.head,new le(.09,10,8),this.glow,0,.42,.58),this.halo=new xe,this.halo.position.set(0,4.3,-1.3),this.body.add(this.halo);for(let[_,v]of[[2.7,.08],[2.05,.05]])m(this.halo,new Be(_,v,8,64),p);for(let _=0;_<12;_++){let v=_/12*Math.PI*2,y=m(this.halo,new Wt(.26,.5,.08),this.glow,Math.cos(v)*2.4,Math.sin(v)*2.4,0);y.rotation.z=v}m(this.body,new Be(.66,.1,6,18),p,0,3,0).rotation.x=Math.PI/2}this.t=0,this.cast=0,this.castTarget=0,this.lean=new ht,this.vel=new S,this.aimDir=new S(0,0,-1),this._v=new S,this.light=new si(11163135,0,30,2),this.body.add(this.light),this.light.position.set(0,3.5,1.5)}setCasting(t,e){this.castTarget=t?1:0,e&&(this.glow.color.setRGB(...e),this.light.color.setRGB(e[0]/3,e[1]/3,e[2]/3))}handPos(t=2){if(t===2){let n=this.handPos(0),s=this.handPos(1);return n.add(s).multiplyScalar(.5)}let e=this.arms[t].hand;return e.updateWorldMatrix(!0,!1),e.getWorldPosition(new S).add(new S(0,0,0))}update(t,e,n,s){this.t+=t,this.cast+=(this.castTarget-this.cast)*Math.min(1,t*10);let r=e-this.root.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),this.root.rotation.y+=r*Math.min(1,t*9),this.body.position.y=Math.sin(this.t*2)*.18;let o=Math.cos(-this.root.rotation.y),a=Math.sin(-this.root.rotation.y),l=n.x*o-n.z*a,c=n.x*a+n.z*o;this.lean.x+=(-c/90-this.lean.x)*Math.min(1,t*6),this.lean.y+=(-l/90-this.lean.y)*Math.min(1,t*6),this.body.rotation.x=this.lean.x*.9+0,this.body.rotation.z=this.lean.y*.9;let h=this.cast;for(let p of this.arms){let x=Math.sin(this.t*2+p.s)*.06;p.sh.rotation.z=pn.lerp(p.s*.25+x,p.s*.12,h),p.sh.rotation.x=pn.lerp(.1,-1.45,h),p.el.rotation.x=pn.lerp(-.25,-.15,h)}let u=this.cape.geometry.attributes.position,d=this.capeBase,f=Math.min(1,n.length()/60);for(let p=0;p<u.count;p++){let x=d[p*3],m=d[p*3+1],g=Math.min(1,-m/3.7);u.array[p*3+2]=d[p*3+2]+g*(.35+f*1.4)+Math.sin(this.t*3+m*1.6+x)*.16*g,u.array[p*3]=x+Math.sin(this.t*2+m)*.08*g}u.needsUpdate=!0,this.cape.geometry.computeVertexNormals(),this.light.intensity=this.cast*40,this.halo&&(this.halo.rotation.z+=t*(.5+this.cast*2.5))}};function Pu(){return Math.PI/2}var uM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",dM=`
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
}`,ko=pn.lerp,Du=pn.clamp;function fM(i,t,e,n){let s=i.clone().sub(e),r=s.dot(t),o=s.dot(s)-n*n,a=r*r-o;if(a<0)return null;let l=-r-Math.sqrt(a);return l>0?l:-r+Math.sqrt(a)>0?.01:null}var yc=class{constructor(t,e){this.scene=t,this.ctx=e,this.maxHp=3e4,this.hp=this.maxHp,this.R=105,this.alive=!0,this.dead=!1,this.pos=new S,this.state="intro",this.t=0,this.time=0,this.cd=3,this.attack=null,this.last=-1,this.warn="",this.hurt=0,this.yaw=0,this.orbs=[],this.marks=[],this.glow=.35,this.dying=0,this.build()}build(){let t=this.group=new xe;this.scene.add(t);let e=new Bt({color:1511967,roughness:.4,metalness:.7,flatShading:!0}),n=new Bt({color:2761270,roughness:.35,metalness:.8,flatShading:!0}),s=new Bt({color:14274496,roughness:.5,metalness:.1,emissive:4198432,emissiveIntensity:.6}),r=new Rn(70,4),o=r.attributes.position,a=new S;for(let d=0;d<o.count;d++){a.fromBufferAttribute(o,d);let f=1+.05*Math.sin(a.x*.11)*Math.cos(a.y*.13+a.z*.09)+.03*Math.sin(a.z*.31+a.x*.17);a.multiplyScalar(f),o.setXYZ(d,a.x,a.y,a.z)}r.computeVertexNormals(),this.core=new et(r,e),t.add(this.core),this.veinMat=new At({color:new nt(3,.8,.5)}),this.veinBase=new nt(3,.8,.5);for(let d=0;d<22;d++){let f=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),p=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),x=[];for(let m=0;m<=26;m++){let g=m/26,M=f.clone().lerp(p,g).normalize();M.x+=Math.sin(g*19+d)*.04,M.y+=Math.cos(g*23+d)*.04,M.normalize().multiplyScalar(71.2),M.z>52&&Math.hypot(M.x,M.y)<55&&(M.z=52),x.push(M)}t.add(new et(new ts(new Bi(x),26,.7,4),this.veinMat))}for(let d=0;d<60;d++){let f=new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();if(f.z>.5&&Math.hypot(f.x,f.y)<.8)continue;let p=10+Math.random()*22,x=new et(new Je(3+Math.random()*4,p,5),n);x.geometry.rotateX(Math.PI/2),x.position.copy(f).multiplyScalar(68),x.lookAt(f.clone().multiplyScalar(200)),t.add(x)}let l=new et(new ce(56,50,26,40,1,!0).rotateX(Math.PI/2),new Bt({color:1182746,roughness:.5,metalness:.6,side:Jt}));l.position.z=58,t.add(l);let c=new et(new Be(56,9,12,56),n);c.position.z=71,t.add(c),this.mawU={time:{value:0},glow:{value:.35}};let h=new et(new wn(50,48),new Te({uniforms:this.mawU,vertexShader:uM,fragmentShader:dM}));h.position.z=52,t.add(h),this.rings=[];for(let[d,f,p,x,m]of[[30,49,68,22,1],[22,38,62,20,-1],[14,26,56,17,1]]){let g=new xe;g.position.z=p,t.add(g);for(let M=0;M<d;M++){let A=M/d*Math.PI*2,E=new et(new Je(3.8,x,6).rotateX(Math.PI/2),s);E.position.set(Math.cos(A)*f,Math.sin(A)*f,0),E.lookAt(0,0,p-0+x*2.2+30),g.add(E)}this.rings.push({g,dir:m,spd:.25+.1*Math.abs(m)})}this.eyes=[];let u=new At({color:new nt(3.4,.4,2.2)});for(let d of[[-.55,.62,.3],[.55,.62,.3],[-.3,.85,.2],[.3,.85,.2],[0,.96,.05],[-.82,.3,.1],[.82,.3,.1]]){let f=new S(...d).normalize().multiplyScalar(69),p=new et(new le(6,14,10),u);p.position.copy(f),p.scale.set(1,.7,1),p.lookAt(f.clone().multiplyScalar(2)),t.add(p),this.eyes.push(p)}this.tent=[];for(let d=0;d<6;d++){let f=d/6*Math.PI*2+.3,p=new S(Math.cos(f),Math.sin(f),-.55).normalize(),x=[];for(let M=0;M<18;M++){let A=new et(new le(1,10,8),M%3===2?n:e),E=ko(11,2.2,M/17);A.scale.setScalar(E),t.add(A),x.push(A)}let m=new S().crossVectors(p,new S(0,1,.2)).normalize(),g=new S().crossVectors(p,m).normalize();this.tent.push({base:p,side:m,up:g,segs:x,ph:d*1.3})}this.rocks=[];for(let d=0;d<30;d++){let f=new et(new Rn(2+Math.random()*6,0),e);t.add(f),this.rocks.push({m:f,a:Math.random()*6.28,r:120+Math.random()*60,y:(Math.random()-.5)*40,s:.15+Math.random()*.3})}this.light=new si(16726688,0,900,1.4),this.light.position.set(0,0,110),t.add(this.light),t.scale.setScalar(1.45)}mouth(){return this.group.localToWorld(new S(0,0,76))}contains(t,e=0){return t.distanceTo(this.pos)<this.R+e}rayHit(t,e){return this.dead?null:fM(t,e,this.pos,this.R)}damage(t,e){if(this.dead||this.state==="intro")return;let n=1;e&&e.distanceTo(this.mouth())<70&&this.glow>.8&&(n=1.6),this.hp=Math.max(0,this.hp-t*n),this.hurt=.12,this.hp<=0&&(this.dead=!0,this.state="dying",this.dying=0,this.attack=null,this.warn="",this.clearMarks(),this.ctx.sfx.rumble(5,1))}clearMarks(){for(let t of this.marks)this.scene.remove(t);this.marks=[]}start(t,e=.4){let n=new S(Math.sin(e),0,-Math.cos(e));this.pos.copy(t).addScaledVector(n,1e3),this.pos.y=520,this.state="intro",this.t=0,this.ctx.fx.flash(.7,"#ff9af0"),this.ctx.sfx.rumble(4,1)}update(t){let e=this.ctx,n=e.fx,s=e.player;this.time+=t,this.t+=t,this.mawU.time.value=this.time;let r=s.pos.x-this.pos.x,o=s.pos.z-this.pos.z,a=Math.hypot(r,o),c=Math.atan2(r,o)-this.yaw;if(c=Math.atan2(Math.sin(c),Math.cos(c)),this.yaw+=c*Math.min(1,t*1.6),this.state!=="dying"){let x=this.attack&&this.attack.kind===1?380:this.attack&&this.attack.kind===0?640:540,m=230+Math.sin(this.time*.6)*14,g=Math.min(1,t*.5),M=a>1?-r/a:0,A=a>1?-o/a:1,E=s.pos.x+M*x,C=s.pos.z+A*x,b=this.state==="intro"?.9:.35;this.pos.x=ko(this.pos.x,E,Math.min(1,t*b*.6)),this.pos.z=ko(this.pos.z,C,Math.min(1,t*b*.6)),this.pos.y=ko(this.pos.y,m,g)}let h=this.state==="dying"?1:0;this.group.position.copy(this.pos),h&&this.group.position.add(new S((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.group.rotation.y=this.yaw,this.group.rotation.x=Math.sin(this.time*.5)*.04,this.group.updateMatrixWorld(!0);let u=this.attack&&this.attack.kind===1?4:1;this.rings.forEach(x=>{x.g.rotation.z+=t*x.dir*x.spd*u*(1+this.glow*2)}),this.tent.forEach(x=>{let m=x.base.clone().multiplyScalar(60);for(let g=0;g<x.segs.length;g++){let M=g/(x.segs.length-1),A=22*M*M+4*M,E=x.base.clone().addScaledVector(x.side,Math.sin(this.time*1.4+x.ph+g*.35)*.55*M).addScaledVector(x.up,Math.cos(this.time*1.1+x.ph*.7+g*.3)*.45*M).normalize();m.addScaledVector(E,11.5-4*M),x.segs[g].position.copy(m)}}),this.rocks.forEach(x=>{x.a+=t*x.s,x.m.position.set(Math.cos(x.a)*x.r,x.y,Math.sin(x.a)*x.r*.7),x.m.rotation.x+=t,x.m.rotation.y+=t*.7}),this.hurt=Math.max(0,this.hurt-t);let d=this.hp/this.maxHp<.4?1:0;this.veinMat.color.copy(this.veinBase).multiplyScalar(.7+this.hurt*6+d*.5+Math.sin(this.time*3)*.15);for(let x of this.eyes)x.material.color.setRGB(3.4+d*2,.4,2.2-d*1.2);let f=this.attack?this.attack.glow??1:.35;this.glow=ko(this.glow,f,Math.min(1,t*2.5)),this.mawU.glow.value=this.glow,this.light.intensity=300+this.glow*900;let p=this.mouth();if(Math.random()<.7&&n.add.emit(p.x+(Math.random()-.5)*40,p.y+(Math.random()-.5)*40,p.z+(Math.random()-.5)*40,(Math.random()-.5)*20,10+Math.random()*20,(Math.random()-.5)*20,2,5,.5,[3,1,1.2],[.5,.05,.3],.8,.2,0),this.state==="intro"){this.warn="",(this.t>5.5||a<900)&&(this.state="idle",this.t=0,this.cd=2.5);return}if(this.state==="dying")return this.updateDying(t);this.attack?this.runAttack(t,p,s):(this.warn="",this.cd-=t,this.cd<=0&&this.begin());for(let x=this.orbs.length-1;x>=0;x--){let m=this.orbs[x];m.m.position.addScaledVector(m.v,t),m.life-=t;let g=m.m.position;n.add.emit(g.x,g.y,g.z,0,0,0,.5,14,1,[3,1,1.6],[.6,.05,.3],.8,0,0);let M=g.distanceTo(s.pos)<12,A=g.y<=1||e.city.solidAt(g.x,g.y,g.z)!==null;(M||A||m.life<=0)&&(this.scene.remove(m.m),this.orbs.splice(x,1),e.explode(g.clone(),26,75,"crimson",!0,!0),g.distanceTo(s.pos)<38&&e.hurt(170))}for(let x of this.marks)x.material.opacity=.5+Math.sin(this.time*14)*.3}begin(){let t;do t=Math.random()*3|0;while(t===this.last);this.last=t,this.t=0,this.attack={kind:t,phase:0,t:0,tick:0,shots:0,glow:1};let e=this.ctx;if(t===0){this.warn="\u26A0 MAW CANNON \u2014 \u0E2B\u0E25\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E14\u0E07 / \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E41\u0E19\u0E27\u0E25\u0E33\u0E41\u0E2A\u0E07",e.sfx.charge(2.4,1);let n=e.player.pos,s=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(s,r)||1,a=-r/o,l=s/o,c=150;this.attack.T0=new S(n.x-a*c,0,n.z-l*c),this.attack.T1=new S(n.x+a*c,0,n.z+l*c);for(let d of[this.attack.T0,this.attack.T1]){let f=new et(new An(12,16,32).rotateX(-Math.PI/2),new At({color:new nt(3,.3,.3),transparent:!0,blending:Yt,depthWrite:!1}));f.position.set(d.x,1,d.z),this.scene.add(f),this.marks.push(f)}let h=new fe().setFromPoints([this.attack.T0,this.attack.T1]),u=new ji(h,new vi({color:new nt(3,.3,.3),transparent:!0}));u.position.y=1,u.material.opacity=.8,this.scene.add(u),this.marks.push(u),this.beam=this.beam||{core:new et(new ce(1,1,1,16,1,!0),new At({color:new nt(5,3.5,4),transparent:!0,blending:Yt,depthWrite:!1})),glow:new et(new ce(1,1,1,16,1,!0),new At({color:new nt(3,.35,1.2),transparent:!0,opacity:.5,blending:Yt,depthWrite:!1}))};for(let d of[this.beam.core,this.beam.glow])d.frustumCulled=!1,d.visible=!1,this.scene.add(d)}else t===1?(this.warn="\u26A0 DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E21\u0E2B\u0E32\u0E28\u0E32\u0E25! \u0E1A\u0E34\u0E19\u0E2B\u0E19\u0E35\u0E43\u0E2B\u0E49\u0E44\u0E01\u0E25",e.sfx.charge(1.2,1)):(this.warn="\u26A0 STARFALL \u2014 \u0E25\u0E39\u0E01\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E43\u0E2A\u0E48 \u0E23\u0E30\u0E27\u0E31\u0E07!",e.sfx.whoosh(1))}runAttack(t,e,n){let s=this.attack,r=this.ctx,o=r.fx;if(s.t+=t,s.kind===0){if(s.phase===0){for(let a=0;a<12;a++){let l=Math.random()*6.28,c=60+Math.random()*80,h=new S(e.x+Math.cos(l)*c,e.y+Math.sin(l)*c,e.z+(Math.random()-.5)*c),u=e.clone().sub(h).multiplyScalar(2.2);o.add.emit(h.x,h.y,h.z,u.x,u.y,u.z,.45,5,1,[3,1,2],[1,.1,.5],.9,0,0)}o.doShake(.3+s.t*.25),o.flashLight(e,16726688,400*s.t,.12),s.t>2.4&&(s.phase=1,s.t=0,this.warn="\u{1F525} MAW CANNON",this.clearMarks(),r.sfx.boom(5,1),r.sfx.rumble(3.4,1),o.flash(.5,"#ff7ac0"),this.beam.core.visible=this.beam.glow.visible=!0)}else if(s.phase===1){let a=Du(s.t/3.4,0,1),l=a*a*(3-2*a),c=s.T0.clone().lerp(s.T1,l),h=c.clone().sub(e).normalize(),u=r.city.raycast(e,h,2200,3),d=u?u.point:c.clone(),f=e.distanceTo(d),p=e.clone().add(d).multiplyScalar(.5),x=new Ye().setFromUnitVectors(new S(0,1,0),h.clone()),m=1+Math.sin(this.time*40)*.12;for(let[E,C]of[[this.beam.core,3.2*m],[this.beam.glow,9*m]])E.position.copy(p),E.quaternion.copy(x),E.scale.set(C,f,C);s.tick-=t,o.doShake(1),o.flashLight(d,16726656,600,.12);for(let E=0;E<36;E++){let C=Math.random()*f,b=e.clone().addScaledVector(h,C);o.add.emit(b.x+(Math.random()-.5)*8,b.y+(Math.random()-.5)*8,b.z+(Math.random()-.5)*8,h.x*120,h.y*120,h.z*120,.3,5,.5,[3,1.2,2.4],[1,.1,.5],.8,0,0)}for(let E=0;E<6;E++)o.add.emit(d.x,d.y,d.z,(Math.random()-.5)*60,20+Math.random()*50,(Math.random()-.5)*60,.7,7,.5,[3.4,1.8,.6],[1,.1,.1],.9,.5,20);s.tick<=0&&(s.tick=.09,r.city.blast(d,20,52),o.explosion(d,10,Math.random()<.5?"crimson":"violet",{noRing:!1}),Math.random()<.25&&o.addFire(new S(d.x,Math.max(0,d.y-3),d.z),14));let g=d.clone().sub(e),M=Du(n.pos.clone().sub(e).dot(g)/g.lengthSq(),0,1);e.clone().addScaledVector(g,M).distanceTo(n.pos)<20&&r.hurt(260*t),s.t>3.4&&(this.beam.core.visible=this.beam.glow.visible=!1,this.finish())}}else if(s.kind===1)if(s.phase===0)s.glow=1,s.t>1&&(s.phase=1,s.t=0,this.warn="\u{1F300} DEVOUR \u2014 \u0E41\u0E23\u0E07\u0E14\u0E39\u0E14\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14!",r.sfx.rumble(5,1),r.sfx.charge(4.5,1));else{let l=Du(s.t/1.2,0,1);r.city.pull(e,520,t,1.3*l,45,(u,d,f)=>{Math.random()<.2&&o.add.emit(u,d,f,0,0,0,.3,6,.3,[3,1.2,2],[.5,.05,.3],.9,0,0)});for(let u=0;u<90;u++){let d=Math.random()*6.28,f=(Math.random()-.3)*1.2,p=120+Math.random()*380,x=new S(e.x+Math.cos(d)*Math.cos(f)*p,e.y+Math.sin(f)*p*.8,e.z+Math.sin(d)*Math.cos(f)*p),m=e.clone().sub(x).multiplyScalar(.9);o.add.emit(x.x,Math.max(2,x.y),x.z,m.x,m.y,m.z,.9,5,1,[2.6,.8,1.8],[.6,.05,.4],.5,0,0)}o.doShake(.6),o.flashLight(e,16726688,500,.1);let c=e.clone().sub(n.pos),h=c.length();if(h<640){let u=150*Math.pow(1-h/640,.75)*l;r.push(c.normalize().multiplyScalar(u*t))}h<55&&r.hurt(420*t),s.t>5.2&&(r.explode(e.clone(),40,90,"crimson",!0,!0),this.finish())}else{if(s.glow=.9,s.tick-=t,s.tick<=0&&s.shots<9){s.tick=.3,s.shots++,r.sfx.whoosh(.7);let a=n.pos.clone().addScaledVector(n.vel,1.5);a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,s.shots%3===0&&a.copy(n.pos);let l=a.clone().sub(e).normalize(),c=new et(new le(8,14,10),new At({color:new nt(3.6,.8,1.8)}));c.position.copy(e),this.scene.add(c),this.orbs.push({m:c,v:l.multiplyScalar(190),life:9}),o.burst(e,20,60,"crimson",3)}s.shots>=9&&s.t>3.6&&this.finish()}}finish(){this.attack=null,this.cd=this.hp/this.maxHp<.4?1.6:2.8,this.warn="",this.clearMarks()}updateDying(t){let e=this.ctx,n=e.fx;if(this.dying+=t,this.glow=1,this.warn="",Math.random()<t*9){let s=this.pos.clone().add(new S((Math.random()-.5)*190,(Math.random()-.5)*150,(Math.random()-.5)*190));e.explode(s,24+Math.random()*20,30,Math.random()<.5?"crimson":"fire",!1,!0),n.doShake(1.5)}if(this.pos.y-=t*8,this.dying>5){let s=this.pos.clone();e.explode(s,110,120,"crimson",!0,!0),n.addRing(s,16736320,700,2.4),n.addRing(s,16777215,500,1.8),n.flash(1,"#ffffff"),n.doShake(3.5),e.sfx.boom(8,1),this.group.visible=!1,this.alive=!1,this.state="gone",this.ctx.onDeath&&this.ctx.onDeath()}}dispose(){this.scene.remove(this.group),this.clearMarks();for(let t of this.orbs)this.scene.remove(t.m);this.beam&&this.scene.remove(this.beam.core,this.beam.glow)}};var Vi=5e5,Bn=256,Mc=128,Rp=3900,vc=Math.ceil(Rp/Bn),Sc=1340,In=9e3;function Zn(i,t,e){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1103515245),n^=n>>>16,(n>>>0)/4294967296}function Nu(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=Zn(n,s,e),h=Zn(n+1,s,e),u=Zn(n,s+1,e),d=Zn(n+1,s+1,e);return c+(h-c)*a+(u-c)*l+(c-h-u+d)*a*l}function pM(i,t){return .55*Nu(i/14e3,t/14e3,7)+.3*Nu(i/4200,t/4200,11)+.15*Nu(i/1300,t/1300,13)}function wp(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.fillStyle=i?"#000":"#d8d4cc",e.fillRect(0,0,64,64),[[6,6],[38,6],[6,38],[38,38]].forEach(([r,o],a)=>{e.fillStyle=i?a===2?"#000":"#ffc070":"#24313f",e.fillRect(r,o,20,20)});let s=new Nn(t);return s.wrapS=s.wrapT=Ss,s.anisotropy=4,i?s.colorSpace=Pe:s.colorSpace=Pe,s}function mM(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#7d7f7a",e.fillRect(0,0,512,512);for(let s=0;s<1600;s++){let r=105+Math.random()*40;e.fillStyle=`rgb(${r},${r+2},${r-4})`,e.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*10,3+Math.random()*10)}e.fillStyle="#2b2d31";for(let s of[0,256])e.fillRect(s-14,0,28,512),e.fillRect(0,s-14,512,28),e.fillRect(s-14+512,0,28,512),e.fillRect(0,s-14+512,512,28);e.fillStyle="#d8c060";for(let s of[0,256])for(let r=0;r<512;r+=32)e.fillRect(s-1,r,2,16),e.fillRect(r,s-1,16,2);e.fillStyle="#5a5c60";for(let s of[0,256])e.fillRect(s-18,0,4,512),e.fillRect(s+14,0,4,512),e.fillRect(0,s-18,512,4),e.fillRect(0,s+14,512,4);let n=new Nn(t);return n.wrapS=n.wrapT=Ss,n.colorSpace=Pe,n.anisotropy=8,n.repeat.set(36,36),n}var Ec=class{constructor(t,e){this.scene=t,this.fx=e,this.dead=new Set,this.falling=[],this.cx=1e9,this.cz=1e9,this.n=0,this.killed=0,this.bx=new Float32Array(In),this.bz=new Float32Array(In),this.bw=new Float32Array(In),this.bd=new Float32Array(In),this.bh=new Float32Array(In),this.by=new Float32Array(In),this.cg=new Array(6e3),this.cc=new Int16Array(6e3*3),this.cb=new Uint8Array(6e3),this.key=new Float64Array(In),this.top=new Int32Array(In),this.col=new Float32Array(In*3),this.gone=new Uint8Array(In);let n=wp(!1),s=wp(!0);this.mat=new Bt({map:n,emissiveMap:s,emissive:16777215,emissiveIntensity:.6,roughness:.7,metalness:.25}),this.mat.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float hz = abs(normal.x) > 0.5 ? isc.z : isc.x;
        vec2 wuv = abs(normal.y) > 0.5 ? vec2(0.02) : vec2(uv.x * hz / 8.0, uv.y * isc.y / 8.4);
        #ifdef USE_MAP
        vMapUv = wuv;
        #endif
        #ifdef USE_EMISSIVEMAP
        vEmissiveMapUv = wuv;
        #endif`)},this.mesh=new En(new Wt(1,1,1).translate(0,.5,0),this.mat,In),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceColor=new Ui(new Float32Array(In*3),3),this.mesh.instanceMatrix.setUsage(ls),t.add(this.mesh);let r=mM();this.land=new et(new Ne(9216,9216).rotateX(-Math.PI/2),new Bt({map:r,roughness:.95,metalness:0})),this.land.material.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("void main() {",`void main() { if (abs(vWp.x) < ${Sc.toFixed(1)} && abs(vWp.z) < ${Sc.toFixed(1)}) discard;`)},this.land.position.y=-.05,this.land.receiveShadow=!1,t.add(this.land),this.m=new ae,this.q=new Ye,this.s=new S,this.p=new S,this.c=new nt;let o=6e3;this.MC=o,this.cmesh=new En(new Wt(1,1,1),this.mat,o),this.cmesh.frustumCulled=!1,this.cmesh.count=o,this.cmesh.instanceColor=new Ui(new Float32Array(o*3),3),this.cmesh.instanceMatrix.setUsage(ls),this.bs=new hs(this.cmesh,o,4),this.bs.hr=new Float32Array(o);for(let a=0;a<o;a++)this.bs.state[a]=3,this.bs.set(a,0,-9999,0,0,0,0,0,0,0);this.free=[];for(let a=o-1;a>=0;a--)this.free.push(a);this.groups=[],this.pend=[],this.ax=0,this.az=0,this.cmesh.position.set(0,0,0),t.add(this.cmesh),this.bs.onImpact=(a,l)=>{if(l>22&&this.dustBudget>0&&Math.random()<.12){this.dustBudget--;let c=a*3;this.fx.dust(this.bs.p[c]+this.ax,2,this.bs.p[c+2]+this.az,5,12)}},this.dustBudget=0,this.hit=null}shatter(t){let e=this.bw[t],n=this.bd[t],s=this.bh[t],r=this.top[t],o=r>=0?this.bh[r]:0,a=Math.max(2,Math.min(4,Math.round(e/16))),l=Math.max(2,Math.min(4,Math.round(n/16))),c=Math.max(3,Math.min(11,Math.ceil(s/13))),h=o>0?2:0,u=c+h,d=a*l*c+h;if(d>this.free.length){let P=this.groups.shift();if(P)for(let U of P.ids)this.bs.kill(U),this.free.push(U),P.alive=!1}if(d>this.free.length)return!1;let f=this.bx[t],p=this.bz[t];if(this.groups.length===0&&Math.hypot(f-this.ax,p-this.az)>3e3)this.ax=f,this.az=p,this.cmesh.position.set(this.ax,0,this.az);else if(Math.hypot(f-this.ax,p-this.az)>3e4)return!1;let x={nx:a,nz:l,nf:u,nfm:c,ids:[],idx:new Int32Array(a*l*u).fill(-1),alive:!0,nxt:0,hit:this.hit},m=e/a,g=n/l,M=s/c,A=o/Math.max(1,h),E=this.bs,C=this.c.setRGB(this.col[t*3],this.col[t*3+1],this.col[t*3+2]),b=(P,U,O,V,k,Z,q,tt,_t)=>{let Mt=this.free.pop();x.idx[(P*l+U)*u+O]=Mt,x.ids.push(Mt),E.state[Mt]=0,E.hr[Mt]=tt/2,E.set(Mt,V-this.ax,k,Z-this.az,0,0,0,q,tt,_t),this.cmesh.setColorAt(Mt,C.clone().multiplyScalar(.92+Math.random()*.16)),this.cb[Mt]=0,this.cg[Mt]=x,this.cc[Mt*3]=P,this.cc[Mt*3+1]=U,this.cc[Mt*3+2]=O};for(let P=0;P<a;P++)for(let U=0;U<l;U++)for(let O=0;O<c;O++)b(P,U,O,f-e/2+(P+.5)*m,(O+.5)*M,p-n/2+(U+.5)*g,m,M,g);let _=a-1>>1,v=l-1>>1;for(let P=0;P<h;P++)b(_,v,c+P,f,s+(P+.5)*A,p,e*.62,A,n*.62);this.cmesh.instanceMatrix.needsUpdate=!0,this.cmesh.instanceColor.needsUpdate=!0,this.groups.push(x);let y=this.hit,T=this.bs,L=0,N=(P,U)=>{let O=P*3,V=T.p[O]+this.ax-(y?y.c.x:f),k=T.p[O+2]+this.az-(y?y.c.z:p),Z=Math.hypot(V,k)+.01,q=(y?y.f:30)*U*(.5+Math.random()*.8);this.detach(x,P,V/Z*q,6+Math.random()*14+q*.25,k/Z*q,1.2)};for(let P of x.ids){let U=P*3;y&&y.c.distanceTo(this.p.set(T.p[U]+this.ax,T.p[U+1],T.p[U+2]+this.az))<y.R*.55&&(N(P,1),L++)}if(!L)for(let P of x.ids)this.cc[P*3+2]===0&&Math.random()<.6&&(N(P,.25),L++);return!0}detach(t,e,n,s,r,o){if(!this.bs.detach(e,n,s,r,o))return!1;let a=this.cc[e*3],l=this.cc[e*3+1],c=this.cc[e*3+2];for(let[h,u,d]of[[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]){let f=this.cell(t,a+h,l+u,c+d);f>=0&&this.bs.state[f]===0&&this.pend.push({c:f,t:.12+Math.random()*.2})}return!0}cell(t,e,n,s){return e<0||n<0||s<0||e>=t.nx||n>=t.nz||s>=t.nf?-1:t.idx[(e*t.nz+n)*t.nf+s]}live(t,e,n,s){let r=this.cell(t,e,n,s);return r>=0&&this.bs.state[r]===0}supportedBlock(t){let e=this.cg[t],n=this.cc[t*3],s=this.cc[t*3+1],r=this.cc[t*3+2];if(r===0||this.live(e,n,s,r-1))return!0;if(r>=e.nfm)return!1;for(let[o,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(this.live(e,n+o,s+a,r)&&this.live(e,n+o,s+a,r-1))return!0;return!1}setWin(t){this.mat.emissiveIntensity=t*.55}gen(t,e){let n=Math.floor(t/Bn),s=Math.floor(e/Bn);this.cx=n,this.cz=s;let r=0;this.baseX=n*Bn,this.baseZ=s*Bn,this.mesh.position.set(this.baseX,0,this.baseZ);let o=[[.78,.76,.72],[.62,.66,.72],[.7,.62,.5],[.5,.56,.66],[.82,.8,.76],[.46,.5,.56],[.72,.5,.42]];for(let a=n-vc;a<=n+vc;a++)for(let l=s-vc;l<=s+vc;l++)for(let c=0;c<4;c++){let h=a*Bn+(c&1)*Mc+Mc/2,u=l*Bn+(c>>1)*Mc+Mc/2;if(Math.abs(h)<Sc+40&&Math.abs(u)<Sc+40||Math.abs(h)>Vi||Math.abs(u)>Vi||Math.hypot(h-t,u-e)>Rp)continue;let d=((a+4096)*8192+(l+4096))*4+c;if(this.dead.has(d))continue;let f=pM(h,u),p=Zn(a,l,c*3+1),x=Zn(a,l,c*3+2),m=Zn(a,l,c*3+3);if(p<.1-f*.08)continue;if(r>=In-2)break;let g=40+x*54,M=40+m*54,A=14+Math.pow(Zn(a,l,c+40),2)*(30+f*f*520),E=(Zn(a,l,c+50)-.5)*10,C=(Zn(a,l,c+60)-.5)*10,b=o[Zn(a,l,c+70)*o.length|0],_=.85+Zn(a,l,c+80)*.3,v=-1,y=r++;this.bx[y]=h+E,this.bz[y]=u+C,this.bw[y]=g,this.bd[y]=M,this.bh[y]=A,this.by[y]=0,this.key[y]=d,this.gone[y]=0,this.top[y]=-1,this.col.set([b[0]*_,b[1]*_,b[2]*_],y*3),A>90&&r<In-2&&(v=r++,this.bx[v]=h+E,this.bz[v]=u+C,this.bw[v]=g*.62,this.bd[v]=M*.62,this.bh[v]=A*.35,this.by[v]=A,this.key[v]=d,this.gone[v]=0,this.top[v]=-2,this.col.set([b[0]*_*.9,b[1]*_*.9,b[2]*_],v*3),this.top[y]=v)}this.n=r,this.mesh.count=r,this.falling.length=0;for(let a=0;a<r;a++)this.write(a,1,0),this.mesh.setColorAt(a,this.c.setRGB(this.col[a*3],this.col[a*3+1],this.col[a*3+2]));this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}write(t,e,n){this.p.set(this.bx[t]-this.baseX,this.by[t]*(this.top[t]===-2,1),this.bz[t]-this.baseZ),this.s.set(this.bw[t],Math.max(.001,this.bh[t]*e),this.bd[t]),this.q.setFromAxisAngle(this.p.set(1,0,0),0),n&&this.q.setFromEuler(new Sn(n*.12,0,n*.08)),this.p.set(this.bx[t]-this.baseX,this.by[t]*e,this.bz[t]-this.baseZ),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(t,this.m)}kill(t){if(this.gone[t])return;this.gone[t]=1,this.dead.add(this.key[t]),this.killed++;let e=this.top[t];e>=0&&!this.gone[e]&&(this.gone[e]=1),this.shatter(t)?(this.write(t,1e-4,0),e>=0&&this.write(e,1e-4,0),this.mesh.instanceMatrix.needsUpdate=!0):(this.falling.push({i:t,t:0}),e>=0&&this.falling.push({i:e,t:0})),this.fxBudget>0&&(this.fxBudget--,this.fx.dust(this.bx[t],Math.min(30,this.bh[t]*.4),this.bz[t],6,14),Math.random()<.3&&this.fx.addFire(new S(this.bx[t],3,this.bz[t]),7))}scan(t,e,n,s){this.fxBudget=40,this.dustBudget=30;let r=0;for(let o=0;o<this.n;o++){if(this.gone[o]||this.top[o]===-2)continue;let a=this.bx[o]-t,l=this.bz[o]-e;a*a+l*l>(n+70)*(n+70)||s(o,a,l)&&(this.kill(o),r++)}return r}blast(t,e){return this.hit={c:t.clone?t.clone():t,R:e,f:45},this.scan(t.x,t.z,e,(n,s,r)=>{let o=Math.max(0,Math.abs(s)-this.bw[n]/2),a=Math.max(0,Math.abs(r)-this.bd[n]/2),l=Math.max(0,t.y-this.bh[n]*1.2);return o*o+a*a+l*l<e*e*1.1})}band(t,e,n,s){return this.hit={c:t,R:0,f:55},this.scan(t.x,t.z,n,(r,o,a)=>{let l=Math.hypot(o,a);return l>=e-20&&l<=n+20&&this.by[r]<s})}disc(t,e,n){return this.hit={c:t,R:0,f:40},this.scan(t.x,t.z,e,(s,r,o)=>Math.hypot(r,o)<e&&Math.random()<n)}update(t,e){let n=Math.floor(t.x/Bn),s=Math.floor(t.z/Bn);this.land.position.set(Math.round(t.x/Bn)*Bn,-.05,Math.round(t.z/Bn)*Bn),(n!==this.cx||s!==this.cz)&&this.gen(t.x,t.z);for(let r=this.pend.length-1;r>=0;r--){let o=this.pend[r];if(o.t-=e,o.t>0)continue;this.pend[r]=this.pend[this.pend.length-1],this.pend.pop();let a=o.c;this.bs.state[a]!==0||!this.cg[a]||!this.cg[a].alive||this.supportedBlock(a)||this.detach(this.cg[a],a,(Math.random()-.5)*6,-1,(Math.random()-.5)*6,.6)}if(this.pend.length>6e3&&(this.pend.length=6e3),this.bs.update(e),this.falling.length){for(let r=this.falling.length-1;r>=0;r--){let o=this.falling[r];o.t+=e;let a=Math.min(1,o.t/.9);this.write(o.i,1-a*a,a),a>=1&&(this.write(o.i,1e-4,0),this.falling.splice(r,1))}this.mesh.instanceMatrix.needsUpdate=!0}}};function Ap(i){let{fx:t,city:e,sfx:n,P:s,look:r,scene:o,explode:a,later:l,vol:c,gaim:h,gboss:u,aimBoss:d,bossPoint:f,groundPoint:p,hand:x,setInv:m}=i,g=(y,T,L)=>new S(y,T,L),M=i.ups,A=y=>M.push(y),E=(y,T,L)=>{let N=u();N&&N.alive&&N.contains(y,T)&&N.damage(L,y)},C=()=>{let y=g(r.x,0,r.z);return y.lengthSq()<1e-4&&y.set(0,0,-1),y.normalize()},b=(y,T=1)=>new nt(y[0]*T,y[1]*T,y[2]*T),_=(y,T,L=.9)=>new et(new ce(1,1,1,20,1,!0),new At({color:b(y),transparent:!0,opacity:L,blending:Yt,depthWrite:!1,side:Jt})),v={};return v.pillar=y=>()=>{let T=h().clone(),L=d(),N=_(y.col,1);N.scale.set(1,800,1),N.position.set(T.x,T.y+400,T.z),N.visible=!1,o.add(N);let P=new et(new An(y.R*.7,y.R*.78,48).rotateX(-Math.PI/2),new At({color:b(y.col,.6),transparent:!0,blending:Yt,depthWrite:!1}));P.position.set(T.x,Math.max(T.y,0)+1,T.z),o.add(P);let U=0,O=!1;n.charge(y.chg,1),A(V=>{if(U+=V,O){let k=U/1.1;if(N.scale.x=N.scale.z=Math.max(1,y.R*.55*(1-k*.7)),N.material.opacity=Math.max(0,.95-k),k>=1)return o.remove(N),!0}else{P.material.opacity=.5+Math.sin(U*18)*.4,P.rotation.y+=V,t.doShake(.2+.7*U/y.chg);for(let k=0;k<2;k++){let Z=Math.random()*6.28,q=Math.random()*y.R*2;t.addBolt(g(T.x+Math.cos(Z)*q,380,T.z+Math.sin(Z)*q),g(T.x+Math.cos(Z)*q*.6,T.y+220,T.z+Math.sin(Z)*q*.6),y.col,.12,0,.12,.8)}if(U>=y.chg){O=!0,U=0,N.visible=!0,o.remove(P),a(T.clone(),y.R,y.F,y.pal,!0),t.addRing(g(T.x,1,T.z),y.hex,y.R*3,1.2),t.addRing(g(T.x,40,T.z),16777215,y.R*2,.9),t.flash(1,"#fff"),t.doShake(3.5),n.boom(6,1),L&&E(u().pos,9999,y.dmg);for(let k=0;k<14;k++){let Z=e.randomTarget(T,y.R*2.4)||p(T.x+(Math.random()-.5)*y.R*4,T.z+(Math.random()-.5)*y.R*4);t.addBolt(T.clone().setY(T.y+6),Z,y.col,.4,k*.05,.12,1.4),l(k*.05,()=>a(Z.clone(),12,45,y.pal,!1))}}}})},v.vortex=y=>()=>{let T=h().clone(),L=0,N=0;t.addRing(g(T.x,2,T.z),y.hex,y.R,.8),n.charge(1,.9),n.rumble(y.dur,.7),A(P=>{L+=P,N-=P,e.pull(T,y.R,P,y.str,12),N<=0&&(N=.5,e.fold(T,y.R*.5),t.addRing(g(T.x,2,T.z),y.hex,y.R,.6));for(let U=0;U<14;U++){let O=Math.random()*6.28+L*3,V=Math.random()*y.R,k=Math.random()*y.R*1.6;t.add.emit(T.x+Math.cos(O)*V,T.y+k,T.z+Math.sin(O)*V,-Math.sin(O)*90-Math.cos(O)*25,30+k*.3,Math.cos(O)*90-Math.sin(O)*25,.8,3.5,.3,y.col,[.2,.1,.4],.9,.3,0)}if(t.doShake(.4+L/y.dur*.6),t.flashLight(g(T.x,T.y+30,T.z),y.hex,200,.1),L>=y.dur)return a(T.clone(),y.R*.6,105,y.pal,!0),t.addRing(g(T.x,2,T.z),16777215,y.R*1.6,1),t.flash(.6,"#fff"),t.doShake(3),n.boom(5,1),E(T,y.R,1800),!0})},v.dash=y=>()=>{let T=r.clone().normalize(),L=0;m(y.dur+.3),n.whoosh(1),n.zap(.8),t.flash(.3,"#fff");let N=!1;A(P=>{L+=P;let U=s.pos.clone();s.pos.addScaledVector(T,y.spd*P),s.pos.y=Math.max(3,s.pos.y),s.vel.copy(T).multiplyScalar(60),t.addBolt(U,s.pos.clone(),y.col,.35,0,.1,1.6);let O=s.pos.clone();if(O.y=Math.max(O.y-6,4),a(O,y.R,y.F,y.pal,!1),t.doShake(.9),!N&&u()&&u().alive&&u().contains(s.pos,10)&&(N=!0,E(s.pos,99999,y.dmg)),L>=y.dur)return!0})},v.line=y=>()=>{let T=C(),L=g(s.pos.x,0,s.pos.z).addScaledVector(T,28);n.rumble(2,.9);let N=!1;for(let P=0;P<y.n;P++){let U=p(L.x+T.x*P*y.gap,L.z+T.z*P*y.gap);l(P*.045,()=>{t.addBolt(g(U.x,U.y+120,U.z),U,y.col,.35,0,.03,3),a(U.clone(),y.R,y.F,y.pal,P%5===4),t.addRing(g(U.x,U.y+2,U.z),y.hex,y.R*1.3,.5),!N&&u()&&u().alive&&u().contains(U,30)&&(N=!0,E(U,999,y.dmg))})}},v.rain=y=>()=>{let T=h().clone();n.whoosh(.8);for(let L=0;L<y.n;L++){let N=d()&&u()&&u().alive&&L%3===0?f():p(T.x+(Math.random()-.5)*y.rad*2,T.z+(Math.random()-.5)*y.rad*2),P=g(N.x+50,N.y+420,N.z+30);l(L*y.dur/y.n,()=>t.addBolt(P,N,y.col,.3,0,.03,2.2)),l(L*y.dur/y.n+.26,()=>{a(N.clone(),y.R,y.F,y.pal,!1),E(N,10,y.dmg)})}},v.seekers=y=>()=>{let T=h().clone(),L=d(),N=[];for(let U=0;U<y.n;U++)l(U*.06,()=>{let O=L&&u()&&u().alive?f():p(T.x+(Math.random()-.5)*160,T.z+(Math.random()-.5)*160),V=U%2?1:-1;N.push({p:x(U%2).add(g(0,3,0)),tgt:O,v:g(V*70+(Math.random()-.5)*40,120+Math.random()*60,(Math.random()-.5)*70),t:0}),n.whoosh(.25)});let P=0;A(U=>{P+=U;for(let O=N.length-1;O>=0;O--){let V=N[O];V.t+=U;let k=V.tgt.clone().sub(V.p),Z=k.length();k.normalize().multiplyScalar(y.spd),V.v.lerp(k,Math.min(1,U*(1.5+V.t*5))),V.p.addScaledVector(V.v,U);for(let q=0;q<3;q++)t.add.emit(V.p.x,V.p.y,V.p.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,y.col,[.3,.1,.4],.9,1,0);(Z<9||V.t>4)&&(a(V.p.clone(),y.R,y.F,y.pal,!1),E(V.p,9,y.dmg),N.splice(O,1))}return P>.5+y.n*.06&&N.length===0})},v.nova=y=>()=>{let T=s.pos.clone(),L=0,N=0,P=!1;t.addRing(g(T.x,1,T.z),y.hex,y.maxR,y.dur),t.addRing(g(T.x,1,T.z),16777215,y.maxR*.7,y.dur*.8),t.explosion(T.clone(),12,y.pal),t.flash(.6,"#fff"),t.doShake(2.4),n.boom(4,1),n.zap(1),A(U=>{L+=U;let O=N;N=y.maxR*(1-(1-Math.min(1,L/y.dur))**2),e.shockBand(T,O-3,N+4,600,y.F);for(let k=0;k<70;k++){let Z=Math.random()*6.28;t.add.emit(T.x+Math.cos(Z)*N,Math.random()*130,T.z+Math.sin(Z)*N,Math.cos(Z)*30,6,Math.sin(Z)*30,.4,5,.4,y.col,[.2,.2,.6],.7,1,0)}let V=u();return V&&V.alive&&!P&&Math.abs(Math.hypot(V.pos.x-T.x,V.pos.z-T.z)-N)<V.R&&(P=!0,V.damage(y.dmg,V.pos)),t.doShake(.7*(1-L/y.dur)+.1),L>=y.dur})},v.orbit=y=>()=>{let T=[];for(let U=0;U<y.n;U++){let O=new et(new le(1.4,12,10),new At({color:b(y.col)}));o.add(O),T.push({m:O,a:U/y.n*6.28,tick:Math.random()*.4})}let L=0,N=h().clone(),P=d();t.addRing(s.pos.clone(),y.hex,40,.6),n.charge(.8,.8),A(U=>{L+=U;for(let O of T)if(O.a+=U*2,O.m.position.set(s.pos.x+Math.cos(O.a)*y.rad,s.pos.y+7+Math.sin(O.a*2)*3,s.pos.z+Math.sin(O.a)*y.rad),t.add.emit(O.m.position.x,O.m.position.y,O.m.position.z,0,0,0,.3,3,.3,y.col,[.2,.2,.5],.9,0,0),O.tick-=U,O.tick<=0&&L<y.dur-.5){O.tick=y.period;let V=P&&u()&&u().alive?f():p(N.x+(Math.random()-.5)*170,N.z+(Math.random()-.5)*170);t.addBolt(O.m.position.clone(),V,y.col,.12,0,.05,1.4),a(V.clone(),y.R,y.F,y.pal,!1),E(V,12,y.dmg)}if(L>=y.dur){for(let O of T)o.remove(O.m),t.burst(O.m.position,10,30,y.pal,1);return!0}})},v.sweep=y=>()=>{let T=_(y.col,1,.95),L=_(y.col,.4,.35);T.visible=L.visible=!1,o.add(T,L);let N=0,P=0,U=d();n.charge(y.chg,1),A(O=>{N+=O;let V=x(2).add(g(0,1.2,0));if(N<y.chg){t.add.emit(V.x+(Math.random()-.5)*8,V.y+(Math.random()-.5)*8,V.z+(Math.random()-.5)*8,0,0,0,.3,4,.5,y.col,[.2,.2,.6],.9,0,0),t.doShake(.2);return}let k=U&&u()&&u().alive?u().pos.clone():h().clone(),Z=k.clone().sub(V),q=Z.length();Z.normalize();for(let[tt,_t]of[[T,y.w],[L,y.w*2.3]])tt.visible=!0,tt.position.copy(V).addScaledVector(Z,q/2),tt.scale.set(_t*(1+Math.sin(N*50)*.1),q,_t*(1+Math.sin(N*50)*.1)),tt.quaternion.setFromUnitVectors(g(0,1,0),Z);if(P-=O,P<=0&&(P=.05,a(k.clone(),y.R,y.F,y.pal,!1),t.flashLight(k,y.hex,300,.1),E(k,y.R,y.dmg)),t.doShake(.9),N>=y.chg+y.dur)return o.remove(T,L),!0})},v.chain=y=>()=>{let T=h().clone(),L=d();n.zap(1);for(let N=0;N<y.hops;N++){let P=L&&u()&&u().alive&&N%4===3?f():e.randomTarget(T,y.rad)||p(T.x+(Math.random()-.5)*y.rad*1.4,T.z+(Math.random()-.5)*y.rad*1.4),U=T.clone(),O=P.clone();l(N*.08,()=>{t.addBolt(U,O,y.col,.35,0,.14,1.4),a(O.clone(),y.R,y.F,y.pal,!1),E(O,12,y.dmg),n.zap(.35*c(O))}),T=P}},v.comet=y=>()=>{let T=h().clone(),L=new et(new Rn(y.size,2),new Bt({color:3354680,roughness:1,emissive:new nt(y.col[0]*.3,y.col[1]*.3,y.col[2]*.3)}));L.position.set(T.x-150,Math.max(T.y,0)+520,T.z-80),o.add(L);let N=T.clone().sub(L.position).normalize().multiplyScalar(y.spd);n.rumble(3,.8),n.whoosh(1),A(P=>{let U=L.position;U.addScaledVector(N,P),L.rotation.x+=P,L.rotation.y+=P*.7;for(let V=0;V<8;V++)t.add.emit(U.x+(Math.random()-.5)*y.size,U.y+(Math.random()-.5)*y.size,U.z+(Math.random()-.5)*y.size,-N.x*.2,-N.y*.2,-N.z*.2,.7,y.size*.7,2,[y.col[0]*1.2,y.col[1]*1.2,y.col[2]*1.2],[.3,.1,.3],.9,.5,0);t.flashLight(U,y.hex,400,.1);let O=u();if(U.y<=5||e.solidAt(U.x,U.y,U.z)!==null||O&&O.alive&&O.contains(U,4)){let V=U.clone();return o.remove(L),a(V,y.R,y.F,y.pal,!0),t.addRing(g(V.x,2,V.z),y.hex,y.R*3,1.3),t.addRing(g(V.x,2,V.z),16777215,y.R*1.8,.9),t.flash(1,"#fff"),t.doShake(4),n.boom(6,1),!0}})},v.cone=y=>()=>{let T=C(),L=s.pos.clone();n.boom(3,1),n.whoosh(1),t.flash(.35,"#fff");for(let N=28;N<=y.len;N+=24)for(let P=-2;P<=2;P++){let U=P*y.half/2,O=T.x*Math.cos(U)-T.z*Math.sin(U),V=T.x*Math.sin(U)+T.z*Math.cos(U),k=p(L.x+O*N,L.z+V*N);l(N*.0016,()=>{e.blast(g(k.x,k.y+12,k.z),y.R+N*.05,y.F),P%2===0&&(t.explosion(k.clone(),7+N*.02,y.pal,{noRing:!0}),t.flashLight(k,y.hex,150,.15)),t.doShake(.4),E(k,14,y.dmg)})}t.addBolt(L.clone().setY(L.y+3),L.clone().addScaledVector(T,y.len).setY(L.y),y.col,.4,0,.1,3)},v}var we=null,wr=null,Uu=null;function Cp(){if(we){we.state==="suspended"&&we.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;we=new i,wr=we.createGain(),wr.gain.value=.55;let t=we.createDynamicsCompressor();wr.connect(t),t.connect(we.destination),Uu=we.createBuffer(1,we.sampleRate*2,we.sampleRate);let e=Uu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Ns(i,t,e,n,s="lowpass",r=1){if(!we)return;let o=Math.max(2e-4,n||0),a=we.createBufferSource();a.buffer=Uu,a.loop=!0;let l=we.createBiquadFilter();l.type=s,l.Q.value=r;let c=we.createGain(),h=we.currentTime;l.frequency.setValueAtTime(t,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(o,h+.015),c.gain.exponentialRampToValueAtTime(1e-4,h+i),a.connect(l),l.connect(c),c.connect(wr),a.start(h,Math.random()),a.stop(h+i+.05)}function bc(i,t,e,n,s){if(!we)return;let r=Math.max(2e-4,s||0),o=we.createOscillator();o.type=i;let a=we.createGain(),l=we.currentTime;o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),a.gain.setValueAtTime(r,l),a.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(a),a.connect(wr),o.start(l),o.stop(l+n+.05)}var at={boom(i=1,t=1){Ns(.5+i*.5,700+i*200,40,.9*t),bc("sine",90,25,.5+i*.4,.9*t)},small(i=.5){Ns(.25,1500,200,.5*i)},crash(i=.5){Ns(.5,2500,300,.3*i,"bandpass",.7)},zap(i=.6){Ns(.35,6e3,800,.6*i,"highpass",2),bc("sawtooth",1800,200,.25,.15*i)},whoosh(i=.5){Ns(.9,300,3e3,.5*i,"bandpass",1.5)},charge(i=2,t=.7){bc("sawtooth",50,400,i,.25*t),Ns(i,200,4e3,.4*t,"bandpass",2)},rumble(i=2,t=.8){Ns(i,200,30,t,"lowpass")},select(){bc("triangle",500,900,.12,.25)}},Vo=null;function Ip(i){if(we){if(i&&!Vo){let t=we.createOscillator(),e=we.createOscillator(),n=we.createGain();t.type="sawtooth",t.frequency.value=70,e.type="square",e.frequency.value=142,n.gain.value=1e-4,n.gain.exponentialRampToValueAtTime(.12,we.currentTime+.1),t.connect(n),e.connect(n),n.connect(wr),t.start(),e.start(),Vo={o:t,o2:e,g:n}}else if(!i&&Vo){let t=Vo;Vo=null;let e=we.currentTime;t.g.gain.exponentialRampToValueAtTime(1e-4,e+.15),t.o.stop(e+.2),t.o2.stop(e+.2)}}}var te=i=>document.getElementById(i),ln=new ic({antialias:!1,powerPreference:"high-performance"}),Jo=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;Jo&&document.body.classList.add("touch");ln.setPixelRatio(Jo?1:Math.min(window.devicePixelRatio,1.5));ln.setSize(innerWidth,innerHeight);ln.toneMapping=Rs;ln.toneMappingExposure=.95;te("game").appendChild(ln.domElement);var yt=new Es,gM=new S(.5,.2,-.85).normalize();yt.fog=new jr(15311475,300,4200);var Ge=new fn(66,innerWidth/innerHeight,1,9e3),xM=new _r(ln);yt.environment=xM.fromScene(new uc,.04).texture;yt.environmentIntensity=.35;var $u=Ep(yt),qo=new mo(16756848,2.8);qo.position.copy(gM).multiplyScalar(600);yt.add(qo);var Ac=new uo(9085144,4206636,1);yt.add(Ac);var ct=new mc(yt,void 0,{lite:Jo}),D=new _c(yt,Ge,ln),nh=[new wi(yt,"king"),new wi(yt,"mage"),new wi(yt,"storm"),new wi(yt,"witch"),new wi(yt,"titan"),new wi(yt,"tech"),new wi(yt,"void")];nh.forEach((i,t)=>{i.root.visible=t===0});var ge=nh[0],Jn=0,Np=0,Ko=new lc(ln);Ko.addPass(new cc(yt,Ge));var Up=new Sr(new ht(innerWidth/2,innerHeight/2),.85,.65,.92);Ko.addPass(Up);Ko.addPass(new hc);addEventListener("resize",()=>{ln.setSize(innerWidth,innerHeight),Ko.setSize(innerWidth,innerHeight),Ge.aspect=innerWidth/innerHeight,Ge.updateProjectionMatrix(),D.resize(ln)});var it={pos:new S(0,110,60),vel:new S,yaw:0,pitch:-.18,dist:17},Qe={},Fs=!1,pe=!1,Bs=!1,Yo=1,Jb=new S,_n=new S,Tc=new S,ee=new S,Ku=!1,F=null,Wo=[],en=(i,t)=>Wo.push({t:i,fn:t}),Lr=[{name:"HOLLOW KING",powers:[{name:"Void Lance",th:"\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2726",cd:0,col:[2.6,.8,3.6],hold:!0},{name:"Meteor Storm",th:"\u0E1D\u0E19\u0E2D\u0E38\u0E01\u0E01\u0E32\u0E1A\u0E32\u0E15",icon:"\u2604",cd:5,col:[3.4,1.4,.3]},{name:"Quake Nova",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19",icon:"\u25CE",cd:4,col:[.8,2.6,3.6]},{name:"Storm Chain",th:"\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u03DF",cd:2.2,col:[1.6,2.4,4]},{name:"Singularity",th:"\u0E2B\u0E25\u0E38\u0E21\u0E14\u0E33\u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CF",cd:9,col:[2.4,.5,3.4]},{name:"Cataclysm Rune",th:"\u0E23\u0E39\u0E19\u0E21\u0E2B\u0E32\u0E27\u0E34\u0E1A\u0E31\u0E15\u0E34",icon:"\u2738",cd:12,col:[3.6,.7,.5]}]},{name:"AURELIS",powers:[{name:"Sigil Barrage",th:"\u0E27\u0E07\u0E40\u0E27\u0E17\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E41\u0E2A\u0E07\u0E2D\u0E2D\u0E01\u0E21\u0E32\u0E23\u0E31\u0E27 (\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07)",icon:"\u2727",cd:0,col:[3.4,2.4,.7],hold:!0},{name:"Gate Strike",th:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E21\u0E34\u0E15\u0E34 \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E1A\u0E19\u0E1F\u0E49\u0E32\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E25\u0E33\u0E1E\u0E25\u0E31\u0E07\u0E25\u0E07\u0E21\u0E32",icon:"\u26E9",cd:6,col:[3.4,2.4,.7]},{name:"Mirror Fold",th:"\u0E1E\u0E31\u0E1A\u0E21\u0E34\u0E15\u0E34\u0E01\u0E23\u0E30\u0E08\u0E01 \u2014 \u0E22\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27\u0E1A\u0E14\u0E2D\u0E31\u0E14\u0E25\u0E07\u0E21\u0E32",icon:"\u25C8",cd:8,col:[1.6,3,3.4]},{name:"Hourglass Rewind",th:"\u0E22\u0E49\u0E2D\u0E19\u0E40\u0E27\u0E25\u0E32 \u2014 \u0E1F\u0E37\u0E49\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E07\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E15\u0E31\u0E27\u0E40\u0E2D\u0E07",icon:"\u29D6",cd:10,col:[3.4,2.8,1.2]},{name:"Aegis Mandala",th:"\u0E42\u0E25\u0E48\u0E21\u0E13\u0E11\u0E25 \u2014 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E1A\u0E2D\u0E2A",icon:"\u2742",cd:14,col:[3.4,2.4,.7]},{name:"Eclipse Ring",th:"\u0E27\u0E07\u0E41\u0E2B\u0E27\u0E19\u0E2A\u0E38\u0E23\u0E34\u0E22\u0E38\u0E1B\u0E23\u0E32\u0E04\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E41\u0E2A\u0E07\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u2600",cd:16,col:[3.6,2.6,.8]}]},{name:"TORVYN",powers:[{name:"Bolt Volley",th:"\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E23\u0E31\u0E27 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E23\u0E35\u0E22\u0E01\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E25\u0E07\u0E15\u0E23\u0E07\u0E40\u0E1B\u0E49\u0E32",icon:"\u26A1",cd:0,col:[1.6,2.6,4.4],hold:!0},{name:"Hammer Throw",th:"\u0E02\u0E27\u0E49\u0E32\u0E07\u0E04\u0E49\u0E2D\u0E19\u0E28\u0E36\u0E01 \u2014 \u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E41\u0E25\u0E49\u0E27\u0E04\u0E49\u0E2D\u0E19\u0E1A\u0E34\u0E19\u0E01\u0E25\u0E31\u0E1A",icon:"\u{1F528}",cd:3.5,col:[1.6,2.6,4.4]},{name:"Tempest",th:"\u0E40\u0E21\u0E06\u0E1E\u0E32\u0E22\u0E38 \u2014 \u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u26C8",cd:9,col:[1.2,2,3.6]},{name:"Thunderclap",th:"\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1F\u0E49\u0E32\u0E23\u0E49\u0E2D\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E1C\u0E25\u0E31\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E39\u0E07",icon:"\u25C9",cd:6,col:[2.4,3.2,4.4]},{name:"Storm Dash",th:"\u0E1E\u0E38\u0E48\u0E07\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27 \u0E2D\u0E21\u0E15\u0E30\u0E0A\u0E31\u0E48\u0E27\u0E02\u0E13\u0E30",icon:"\u27A4",cd:4.5,col:[2.4,3.2,4.4]},{name:"Heaven's Wrath",th:"\u0E1E\u0E34\u0E1E\u0E32\u0E01\u0E29\u0E32\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32 \u2014 \u0E40\u0E2A\u0E32\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E41\u0E25\u0E30\u0E25\u0E39\u0E01\u0E42\u0E0B\u0E48",icon:"\u2604",cd:15,col:[2.8,3.4,4.4]}]},{name:"VESHA",powers:[{name:"Hex Wisps",th:"\u0E27\u0E34\u0E2A\u0E1B\u0E4C\u0E41\u0E14\u0E07\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27\u0E2B\u0E21\u0E38\u0E19 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E1B\u0E25\u0E48\u0E2D\u0E22\u0E17\u0E35\u0E25\u0E30 3 \u0E14\u0E27\u0E07",icon:"\u2726",cd:0,col:[3.6,.5,1],hold:!0},{name:"Gravity Hex",th:"\u0E17\u0E23\u0E07\u0E01\u0E25\u0E21\u0E2A\u0E32\u0E1B\u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",icon:"\u25CD",cd:6,col:[3.6,.5,1]},{name:"Scarlet Orbs",th:"\u0E25\u0E39\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E14\u0E07\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1E\u0E38\u0E48\u0E07\u0E16\u0E25\u0E48\u0E21\u0E23\u0E31\u0E27",icon:"\u2742",cd:8,col:[3.6,.5,1]},{name:"Telekinetic Slam",th:"\u0E22\u0E01\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E17\u0E38\u0E48\u0E21\u0E25\u0E07\u0E21\u0E32",icon:"\u270B",cd:7,col:[3.6,.5,1]},{name:"Chaos Ward",th:"\u0E42\u0E25\u0E48\u0E40\u0E04\u0E2D\u0E2D\u0E2A \u2014 \u0E01\u0E31\u0E19\u0E14\u0E32\u0E40\u0E21\u0E08\u0E41\u0E25\u0E30\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19\u0E1A\u0E2D\u0E2A",icon:"\u2B21",cd:12,col:[3.6,.5,1]},{name:"Reality Break",th:"\u0E17\u0E25\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u2014 \u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E14\u0E07\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E01\u0E27\u0E32\u0E14\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u263E",cd:18,col:[3.6,.5,1]}]},{name:"MAGRUS",powers:[{name:"Crystal Shards",th:"\u0E25\u0E39\u0E01\u0E0B\u0E2D\u0E07\u0E40\u0E28\u0E29\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14 7 \u0E40\u0E25\u0E48\u0E21",icon:"\u25C6",cd:0,col:[3.4,1,3.6],hold:!0},{name:"Moonfall",th:"\u0E40\u0E23\u0E35\u0E22\u0E01\u0E14\u0E27\u0E07\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E22\u0E48\u0E2D\u0E21\u0E46 \u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22",icon:"\u25CF",cd:7,col:[3.4,1,3.6]},{name:"Titan Quake",th:"\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E2A\u0E30\u0E17\u0E49\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u25BC",cd:6,col:[3.4,1,3.6]},{name:"Soul Siphon",th:"\u0E14\u0E39\u0E14\u0E27\u0E34\u0E0D\u0E0D\u0E32\u0E13\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",icon:"\u2625",cd:10,col:[3.4,1,3.6]},{name:"Stone Barrage",th:"\u0E1D\u0E19\u0E2B\u0E34\u0E19\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E16\u0E25\u0E48\u0E21\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32",icon:"\u25B2",cd:6,col:[3.4,1,3.6]},{name:"The Snap",th:"\u0E14\u0E35\u0E14\u0E19\u0E34\u0E49\u0E27 \u2014 \u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1C\u0E38\u0E22\u0E1C\u0E07",icon:"\u273A",cd:22,col:[3.4,1,3.6]}]},{name:"ARCLIGHT",powers:[{name:"Gatling Rounds",th:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E1E\u0E25\u0E32\u0E2A\u0E21\u0E32\u0E2A\u0E2D\u0E07\u0E21\u0E37\u0E2D \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E22\u0E34\u0E07\u0E23\u0E31\u0E27\u0E40\u0E23\u0E47\u0E27\u0E08\u0E31\u0E14",icon:"\u205E",cd:0,col:[1.5,3.4,4.6],hold:!0},{name:"Micro-Missiles",th:"\u0E02\u0E35\u0E1B\u0E19\u0E32\u0E27\u0E38\u0E18\u0E08\u0E34\u0E4B\u0E27\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35 14 \u0E25\u0E39\u0E01\u0E08\u0E32\u0E01\u0E44\u0E2B\u0E25\u0E48",icon:"\u27B6",cd:6,col:[1.5,3.4,4.6]},{name:"Orbital Lance",th:"\u0E40\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E32\u0E01\u0E14\u0E32\u0E27\u0E40\u0E17\u0E35\u0E22\u0E21\u0E01\u0E27\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27",icon:"\u2301",cd:9,col:[1.5,3.4,4.6]},{name:"Drone Squad",th:"\u0E42\u0E14\u0E23\u0E19 5 \u0E15\u0E31\u0E27\u0E1A\u0E34\u0E19\u0E27\u0E19\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 9 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u2707",cd:12,col:[1.5,3.4,4.6]},{name:"Carpet Bombs",th:"\u0E17\u0E34\u0E49\u0E07\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E15\u0E23\u0E07\u0E15\u0E32\u0E21\u0E17\u0E34\u0E28\u0E17\u0E35\u0E48\u0E21\u0E2D\u0E07",icon:"\u21CA",cd:8,col:[1.5,3.4,4.6]},{name:"Proton Cannon",th:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E42\u0E1B\u0E23\u0E15\u0E2D\u0E19\u0E08\u0E32\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1B\u0E0F\u0E34\u0E01\u0E23\u0E13\u0E4C\u0E01\u0E25\u0E32\u0E07\u0E2D\u0E01 \u0E01\u0E27\u0E32\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07",icon:"\u25CE",cd:20,col:[1.5,3.4,4.6]}]},{name:"VOIDBORN",powers:[{name:"Void Ripples",th:"\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E07\u0E32\u0E01\u0E23\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E08\u0E32\u0E01\u0E08\u0E38\u0E14\u0E40\u0E25\u0E47\u0E07 \u2014 \u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E0B\u0E49\u0E33\u0E46",icon:"\u274B",cd:0,col:[2.4,2.2,3.6],hold:!0},{name:"Reality Cut",th:"\u0E1F\u0E31\u0E19\u0E09\u0E35\u0E01\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E22\u0E32\u0E27 \u0E15\u0E36\u0E01\u0E02\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E2D\u0E07\u0E17\u0E48\u0E2D\u0E19",icon:"\u2571",cd:5,col:[2.4,2.2,3.6]},{name:"Entropy",th:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E2A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E25\u0E32\u0E22\u0E41\u0E1C\u0E48\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27 \u0E15\u0E36\u0E01\u0E1C\u0E38\u0E1E\u0E31\u0E07\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19",icon:"\u2620",cd:9,col:[2.4,2.2,3.6]},{name:"Phase Shift",th:"\u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E32 \u2014 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E44\u0E14\u0E49 \u0E2D\u0E21\u0E15\u0E30 4.5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35",icon:"\u25CC",cd:10,col:[2.4,2.2,3.6]},{name:"Black Sun",th:"\u0E14\u0E27\u0E07\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E14\u0E33\u0E25\u0E2D\u0E22\u0E1F\u0E49\u0E32 \u0E22\u0E34\u0E07\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E21\u0E37\u0E14\u0E25\u0E07\u0E21\u0E32\u0E01\u0E23\u0E30\u0E2B\u0E19\u0E48\u0E33",icon:"\u2600",cd:12,col:[2.4,2.2,3.6]},{name:"Oblivion",th:"\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E01\u0E25\u0E37\u0E19\u0E01\u0E34\u0E19\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E27\u0E07\u0E01\u0E27\u0E49\u0E32\u0E07",icon:"\u2B24",cd:24,col:[2.4,2.2,3.6]}]}],di=Lr[0].powers,hi=0,Ir=new Array(10).fill(0),Pp=te("powers");function td(){Pp.innerHTML="",di.forEach((i,t)=>{let e=document.createElement("div");e.className="slot",e.id="slot"+t,e.innerHTML=`<div class="cdm"></div><b>${t+1}</b><span class="ic">${i.icon}</span><small>${i.name}</small>`,e.onclick=()=>Wi(t),Pp.appendChild(e)})}function Wi(i){hi=i,document.querySelectorAll(".slot").forEach((t,e)=>t.classList.toggle("on",e===i)),te("ptip").textContent=di[i].th,at.select()}function rh(i){Jn=i,nh.forEach((t,e)=>{t.root.visible=e===i}),ge=nh[i],di=Lr[i].powers,Ir.fill(0),We.on=!1,Fs=!1,td(),Wi(0),te("heroName").textContent=Lr[i].name,ci=0}td();Wi(0);te("dumBtn").onmousedown=i=>i.stopPropagation();te("dumBtn").onclick=i=>{i.stopPropagation(),pe&&ah(6),te("dumBtn").blur()};document.querySelectorAll(".hc").forEach(i=>{i.onclick=()=>{Np=+i.dataset.h,document.querySelectorAll(".hc").forEach(t=>t.classList.toggle("on",t===i))}});var _M=D.makeGlow(ct.lamps,[2.4,1.6,.8],3.2,.8),yM=[{name:"\u0E1E\u0E23\u0E30\u0E2D\u0E32\u0E17\u0E34\u0E15\u0E22\u0E4C\u0E15\u0E01",sun:[.5,.2,-.85],sunCol:16756848,sunI:2.8,hs:9085144,hg:4206636,hI:1,fog:15311475,exp:.95,win:1.1,env:.35,bloom:.85,lamps:!0,sky:{horizon:[1,.62,.36],mid:[.55,.38,.58],top:[.08,.12,.3],cloudA:[.95,.5,.35],cloudB:[.4,.28,.45],stars:.7,sunGlow:1}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19",sun:[-.4,.5,-.7],sunCol:8035071,sunI:.55,hs:2767472,hg:1052698,hI:.6,fog:725040,exp:1,win:.95,env:.08,bloom:.6,lamps:!0,sky:{horizon:[.12,.14,.3],mid:[.04,.05,.15],top:[.01,.015,.05],cloudA:[.14,.16,.3],cloudB:[.06,.07,.15],stars:1.2,sunGlow:.25}},{name:"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19",sun:[.4,.75,-.5],sunCol:16773853,sunI:3.2,hs:12375295,hg:6974048,hI:1.2,fog:12374760,exp:.9,win:.2,env:.5,bloom:.5,lamps:!1,sky:{horizon:[.75,.85,.95],mid:[.4,.62,.9],top:[.12,.35,.78],cloudA:[1,1,1],cloudB:[.7,.78,.9],stars:0,sunGlow:1}}],ed=0,Gi=new Ec(yt,D),Fu=0,Rr=1;function oh(i){ed=i;let t=yM[i],e=new S(...t.sun).normalize();qo.position.copy(e).multiplyScalar(600),qo.color.setHex(t.sunCol),qo.intensity=t.sunI,Ac.color.setHex(t.hs),Ac.groundColor.setHex(t.hg),Ac.intensity=t.hI,yt.fog.color.setHex(t.fog),ln.toneMappingExposure=t.exp,ct.sideMat.emissiveIntensity=t.win,Gi.setWin(t.win),yt.environmentIntensity=t.env,Up.strength=t.bloom,_M.visible=t.lamps,$u.set({...t.sky,sun:e});let n=te("timeName");n&&(n.textContent=t.name)}oh(0);var ui=1e3,Zo=1e3,Qu=!1,nn=!1,ci=0,qi=0;function Fp(i){if(!(Qu||qi>0)){if(ci>0){D.burst(it.pos,6,40,"gold",1.5);return}ui-=i,te("vign").style.opacity=Math.min(.85,.35+i/300),ui<=0&&(ui=0,Qu=!0,te("endT").textContent="\u0E1E\u0E48\u0E32\u0E22\u0E41\u0E1E\u0E49",te("endT").style.color="#ff6a6a",te("end").style.display="flex")}}var MM={fx:D,city:ct,sfx:at,player:it,hurt:Fp,explode:(...i)=>ze(...i),push:i=>{ci>0&&i.multiplyScalar(.25),it.pos.add(i),it.pos.y=Math.max(3,it.pos.y)},onDeath:()=>{ju("ORBIVORE \u0E16\u0E39\u0E01\u0E01\u0E33\u0E08\u0E31\u0E14!")}},ds=[];function ju(i){let t=te("toast");t.textContent=i,t.style.opacity=1,clearTimeout(ju.h),ju.h=setTimeout(()=>{t.style.opacity=0},2500)}function Bp(){let i=null,t=1e12;for(let e of ds){if(!e.alive)continue;let n=e.pos.distanceTo(it.pos)+(e.dead?5e3:0);n<t&&(t=n,i=e)}F=i}function nd(){if(!pe||ds.filter(t=>t.alive).length>=12)return;let i=new yc(yt,MM);i.start(it.pos,Math.random()*6.28),ds.push(i),Bp(),te("bossbar").style.display="block",at.boom(6,1)}te("endB").onclick=()=>location.reload();var Op=0;ct.dustCb=(i,t,e,n)=>{Op-- >0&&(D.dust(i,Math.max(1,t),e,2,4+n*.2),Math.random()<.1&&at.crash(Math.max(0,.4-Ge.position.distanceTo(new S(i,t,e))/500)))};function Ri(i){return Math.max(.05,1-Ge.position.distanceTo(i)/700)}function ze(i,t,e,n="fire",s=!1,r=!1){let o=ct.blast(i,t,e);if(!r)for(let a of ds)a.alive&&!a.dead&&i.distanceTo(a.pos)<a.R+t*.5&&(a.damage(t*45,i),D.burst(i,14,50,"fire",3));return D.explosion(i,t,n),at.boom(t/18,Ri(i)),o>3&&t>=7&&Math.random()<(s?1:.35)&&D.addFire(new S(i.x,Math.max(0,i.y-3),i.z),12+Math.random()*8),o}var vM=new S(0,1,0),We={on:!1,core:null,glow:null,tick:0,hit:new S};{let i=new At({color:new nt(4,4,4.5),transparent:!0,blending:Yt,depthWrite:!1}),t=new At({color:new nt(1.6,.4,2.8),transparent:!0,opacity:.55,blending:Yt,depthWrite:!1}),e=new ce(1,1,1,12,1,!0);We.core=new et(e,i),We.glow=new et(e,t),We.core.visible=We.glow.visible=!1,We.core.frustumCulled=We.glow.frustumCulled=!1,yt.add(We.core,We.glow)}function SM(i){let t=We.on&&pe;if(We.core.visible=We.glow.visible=t,Ip(t),!t)return;let e=ge.handPos(2),n=ee.clone().sub(e).normalize(),s=ct.raycast(e,n,1400,2.8),r=F&&F.alive?F.rayHit(e,n):null;r!==null&&(!s||r<s.dist)&&(s={point:e.clone().addScaledVector(n,r),dist:r,ground:!1,boss:!0});let o=s?s.point:e.clone().addScaledVector(n,900);We.hit.copy(o);let a=e.distanceTo(o),l=e.clone().add(o).multiplyScalar(.5),c=new Ye().setFromUnitVectors(vM,n),h=1+Math.sin(performance.now()*.06)*.15;for(let[u,d]of[[We.core,.55*h],[We.glow,1.7*h]])u.position.copy(l),u.quaternion.copy(c),u.scale.set(d,a,d);for(let u=0;u<40;u++){let d=Math.random()*a,f=e.clone().addScaledVector(n,d),p=Math.random()*6.28,x=1.2+Math.random()*1.4;D.add.emit(f.x+Math.cos(p)*x,f.y+Math.sin(p)*x,f.z+Math.cos(p*2)*x,n.x*60,n.y*60,n.z*60,.25,.9,.1,[1.5,.5,3],[.4,.1,1],.8,.5,0)}if(s){We.tick-=i,D.burst(o,8,40,"violet",1.4);for(let u=0;u<3;u++)D.add.emit(o.x,o.y,o.z,(Math.random()-.5)*10,8+Math.random()*14,(Math.random()-.5)*10,.5,4,.5,[3,1.4,3.6],[1,.1,1.4],.9,1,-2);if(D.flashLight(o,11559167,90,.15),We.tick<=0){We.tick=.1,s.boss&&F.damage(65,o);let u=ct.blast(o,8.5,34);D.explosion(o,5.5,"violet",{noRing:!0}),D.doShake(.35),u>4&&Math.random()<.15&&D.addFire(new S(o.x,Math.max(0,o.y-3),o.z),12),s.ground&&D.addDecal(o.x,o.z,5)}}}var Cc=[],Ic=[],Pc=[],Lc=[],Dc=[],EM=new Rn(1,1),bM=new At({color:new nt(3.4,1.4,.4)});function TM(){Ic.push({c:ee.clone(),t:0,dur:3.4,acc:0,boss:nn}),D.addRing(new S(ee.x,.6,ee.z),16733474,70,3.4),at.whoosh(.7)}function wM(i,t){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*55,s=t&&F&&F.alive?F.pos.clone().add(new S((Math.random()-.5)*120,(Math.random()-.5)*60,(Math.random()-.5)*120)):new S(i.x+Math.cos(e)*n,0,i.z+Math.sin(e)*n),r=new S(-.35-Math.random()*.2,-1,-.25+Math.random()*.2).normalize(),o=s.clone().addScaledVector(r,-380),a=new et(EM,bM),l=2.5+Math.random()*2;a.scale.setScalar(l),a.position.copy(o),yt.add(a),Cc.push({m:a,v:r.multiplyScalar(170+Math.random()*40),s:l})}function RM(i){for(let t=Ic.length-1;t>=0;t--){let e=Ic[t];for(e.t+=i,e.acc+=i;e.acc>.17&&e.t<e.dur;)e.acc-=.17,wM(e.c,e.boss);e.t>e.dur&&Ic.splice(t,1)}for(let t=Cc.length-1;t>=0;t--){let e=Cc[t],n=2,s=!1;for(let o=0;o<n&&!s;o++){e.m.position.addScaledVector(e.v,i/n);let a=e.m.position;(a.y<=1||ct.solidAt(a.x,a.y,a.z)!==null||F&&F.alive&&!F.dead&&F.contains(a))&&(s=!0)}let r=e.m.position;for(let o=0;o<6;o++)D.add.emit(r.x+(Math.random()-.5)*2,r.y+(Math.random()-.5)*2,r.z+(Math.random()-.5)*2,0,0,0,.5,e.s*1.6,.2,ai.fire.core,ai.fire.end,.9,0,0);Math.random()<.5&&D.smoke.emit(r.x,r.y,r.z,0,0,0,1.6,e.s,e.s*3,[.12*1.5,.12,.12*.8],[.12,.12,.12],.5,0,0),s&&(yt.remove(e.m),Cc.splice(t,1),ze(r.clone(),15+Math.random()*5,62,"fire",!0),D.flash(.2,"#ffb070"))}}function AM(){let i=new S(it.pos.x,0,it.pos.z);Pc.push({c:i,t:0,dur:2,R:0,maxR:240}),D.addRing(new S(i.x,1,i.z),7855615,240,2),D.addRing(new S(i.x,1,i.z),16777215,190,1.7),D.addRing(new S(it.pos.x,it.pos.y,it.pos.z),7855615,40,.7,!0),D.explosion(new S(i.x,2,i.z),10,"cyan"),D.doShake(1.6),D.flash(.5,"#bff"),at.boom(2.5,1),at.rumble(2.2,.9)}function CM(i){for(let t=Pc.length-1;t>=0;t--){let e=Pc[t];e.t+=i;let n=e.R;e.R=e.maxR*(1-(1-e.t/e.dur)**2),F&&F.alive&&!e.hitBoss&&Math.abs(Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)-e.R)<F.R&&(e.hitBoss=!0,F.damage(4e3,F.pos),D.explosion(F.pos.clone().setY(F.pos.y-60),30,"cyan"));let s=ct.shockBand(e.c,n-3,e.R+4,28+(1-e.t/e.dur)*30,34+(1-e.t/e.dur)*22);for(let r=0;r<90;r++){let o=Math.random()*6.28,a=e.c.x+Math.cos(o)*e.R,l=e.c.z+Math.sin(o)*e.R;D.add.emit(a,.6,l,Math.cos(o)*20,5+Math.random()*14,Math.sin(o)*20,.5,3.5,.4,ai.cyan.core,ai.cyan.end,.7,2,0),r%6===0&&D.smoke.emit(a,1,l,Math.cos(o)*8,4+Math.random()*6,Math.sin(o)*8,2,4,12,[.25*1.2,.25,.25*.9],[.25,.25,.25],.5,1,-1)}D.doShake(.8*(1-e.t/e.dur)+.2),s>0&&Math.random()<.3&&D.dust(e.c.x+(Math.random()-.5)*2*e.R*.7,2,e.c.z+(Math.random()-.5)*2*e.R*.7,2,6),e.t>=e.dur&&Pc.splice(t,1)}}function IM(){let i=ge.handPos(2),t=ee.clone(),e=ct.randomTarget(t,25);e&&Ku&&!nn&&(t=e);let n=15,s=i.clone();at.zap(.9);for(let r=0;r<n;r++){let o=r*.07;D.addBolt(s,t,[1.6,2.4,4.2],.32,o,.08,1);let a=t.clone();a.y+=260,a.x+=(Math.random()-.5)*60,a.z+=(Math.random()-.5)*60,D.addBolt(a,t,[2,2.6,4.2],.35,o,.05,1.5);for(let h=0;h<2;h++)D.addBolt(t,t.clone().add(new S((Math.random()-.5)*60,(Math.random()-.3)*40,(Math.random()-.5)*60)),[1,1.8,4],.25,o,.15);let l=t.clone();en(o,()=>{F&&F.alive&&F.contains(l,14)&&F.damage(1100,l),ct.blast(l,10,40),D.explosion(l,8,"bolt"),at.zap(.35*Ri(l)),at.boom(.6,.5*Ri(l)),D.flashLight(l,8961023,140,.25),Math.random()<.3&&D.addFire(new S(l.x,Math.max(0,l.y-3),l.z),9)}),s=t.clone();let c=ct.randomTarget(t,75);if(nn&&F&&F.alive&&r%5===4){let h=new S(Math.random()-.5,Math.random()*.5-.2,Math.random()-.5).normalize();c=F.pos.clone().addScaledVector(h,F.R*.95)}if(!c)break;t=c}D.doShake(.6)}function PM(){let i=ee.clone();i.y=Math.max(i.y+10,24);let t=new et(new le(1,24,16),new At({color:0})),e=new At({color:new nt(3.2,1,3.8),transparent:!0,blending:Yt,depthWrite:!1,side:Jt}),n=new et(new Be(1.5,.12,8,64),e),s=new et(new Be(2.1,.22,8,64),new At({color:new nt(2.4,.5,1.2),transparent:!0,opacity:.6,blending:Yt,depthWrite:!1})),r=new xe;r.add(t,n,s),r.position.copy(i),r.rotation.x=.35,yt.add(r),Lc.push({pos:i,t:0,dur:7.5,g:r,sphere:t,ring:n,ring2:s,R:95}),at.charge(1.5,.7),at.rumble(6,.6)}function LM(i){for(let t=Lc.length-1;t>=0;t--){let e=Lc[t];e.t+=i;let n=e.t/e.dur,s=Math.min(1,e.t/1.2),r=7*s*(n>.9?(1-n)/.1+.3:1);e.sphere.scale.setScalar(r),e.ring.scale.setScalar(r*1.2),e.ring2.scale.setScalar(r*1.25),e.ring.rotation.z+=i*3,e.ring2.rotation.z-=i*1.6;let o=e.R*Math.min(1,.35+e.t/3),a=ct.pull(e.pos,o,i,1,r*.9,(l,c,h)=>{Math.random()<.3&&D.add.emit(l,c,h,0,0,0,.3,3,.2,[2.5,.8,3.2],[.3,0,.6],.9,0,0)});F&&F.alive&&e.pos.distanceTo(F.pos)<F.R+90&&F.damage(520*i,e.pos);for(let l=0;l<70;l++){let c=Math.random()*6.28,h=8+Math.random()*o*.75,u=e.pos.x+Math.cos(c)*h,d=e.pos.z+Math.sin(c)*h,f=e.pos.y+(Math.random()-.5)*h*.25,p=25+3e3/(h+15);D.add.emit(u,f,d,-Math.sin(c)*p-Math.cos(c)*8,-2+(e.pos.y-f)*.3,Math.cos(c)*p-Math.sin(c)*8,.5+h*.01,1.8,.2,[1.8,.6,2.8],[.4,.1,1.2],.7,.2,0)}D.flashLight(e.pos,9453823,120,.1),D.doShake(.25+.5*s),e.t>=e.dur&&(yt.remove(e.g),Lc.splice(t,1),ze(e.pos.clone(),36,80,"violet",!0),D.addRing(e.pos.clone(),12615935,140,1.2),D.addRing(e.pos.clone(),16777215,90,.8),D.addRing(new S(e.pos.x,1,e.pos.z),12615935,110,1.2),D.flash(.8,"#e0c0ff"),D.doShake(3),at.boom(4,1))}}var Bu=null;function zp(i="#ff6a40"){let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(1024/2,1024/2),n.strokeStyle=i,n.fillStyle=i,n.lineWidth=8,n.lineCap="round";for(let[a,l]of[[490,10],[440,5],[330,6],[250,4]])n.lineWidth=l,n.beginPath(),n.arc(0,0,a,0,7),n.stroke();n.lineWidth=5;let s=(a,l,c)=>{n.beginPath();for(let h=0;h<=l;h++){let u=h*c/l*Math.PI*2-Math.PI/2;n.lineTo(Math.cos(u)*a,Math.sin(u)*a)}n.stroke()};s(330,7,3),s(250,5,2),n.font="bold 44px serif",n.textAlign="center",n.textBaseline="middle";let r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let a=0;a<24;a++){let l=a/24*6.283;n.save(),n.rotate(l),n.translate(0,-465),n.fillText(r[a],0,0),n.restore(),n.save(),n.rotate(l),n.translate(0,-392),n.fillRect(-2,-14,4,28),n.restore()}let o=new Nn(e);return o.colorSpace=Pe,o}function DM(){Bu=Bu||zp();let i=70,t=new S(ee.x,0,ee.z),e=()=>new At({map:Bu,transparent:!0,blending:Yt,depthWrite:!1,side:Jt,color:new nt(3,3,3),opacity:0}),n=new Ne(1,1).rotateX(-Math.PI/2),s=new et(n,e()),r=new et(n,e());s.position.set(t.x,.4,t.z),r.position.set(t.x,.7,t.z),r.scale.setScalar(.1),yt.add(s,r);let o=[],a=new ce(1.1,1.1,1,8,1,!0),l=new At({color:new nt(3,.8,.4),transparent:!0,opacity:.6,blending:Yt,depthWrite:!1,side:Jt});for(let c=0;c<12;c++){let h=new et(a,l),u=c/12*6.283;h.position.set(t.x+Math.cos(u)*i*.88,0,t.z+Math.sin(u)*i*.88),h.userData.ang=u,yt.add(h),o.push(h)}Dc.push({c:t,t:0,charge:2.6,R:i,a:s,b:r,pillars:o,done:!1,col:null}),at.charge(2.6,1),D.doShake(.5)}function NM(i){for(let t=Dc.length-1;t>=0;t--){let e=Dc[t];if(e.t+=i,e.done){let n=e.t/1.6;if(e.a.material.opacity=e.b.material.opacity=Math.max(0,.9-n*1.2),e.col){e.col.material.opacity=Math.max(0,.9-n*1.1);let s=30*(1-n*.7);e.col.scale.set(Math.max(1,s),500,Math.max(1,s))}n>=1&&(yt.remove(e.a,e.b),e.col&&yt.remove(e.col),Dc.splice(t,1))}else{let n=Math.min(1,e.t/e.charge),s=1-(1-n)**2;e.a.scale.setScalar(e.R*2.1*s+.1),e.b.scale.setScalar(e.R*1.5*s+.1),e.a.rotation.y+=i*.5,e.b.rotation.y-=i*.9,e.a.material.opacity=e.b.material.opacity=.35+.6*n,e.pillars.forEach(r=>{let o=30+170*n*n;r.scale.set(1,o,1),r.position.y=o/2,r.scale.x=r.scale.z=1+n*2});for(let r=0;r<50;r++){let o=Math.random()*6.283,a=Math.sqrt(Math.random())*e.R;D.add.emit(e.c.x+Math.cos(o)*a,1,e.c.z+Math.sin(o)*a,0,20+Math.random()*40*n,0,1+Math.random(),2,.3,[3,.9,.4],[1,.1,.1],.7,0,0)}if(D.doShake(.15+n*.7),D.flashLight(new S(e.c.x,10,e.c.z),16728096,60+200*n,.1),e.t>=e.charge){e.done=!0,e.t=0;let r=new S(e.c.x,6,e.c.z);F&&F.alive&&Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)<170&&F.damage(5500,F.pos),ze(r,64,100,"crimson",!0),D.addRing(new S(e.c.x,1,e.c.z),16736320,200,1.4),D.addRing(new S(e.c.x,1,e.c.z),16765072,130,1),D.addRing(new S(e.c.x,40,e.c.z),16736320,150,1.1),D.flash(1,"#ffd0a0"),D.doShake(3.5),at.boom(5,1),at.rumble(3,1);let o=new et(new ce(1,1,1,20,1,!0),new At({color:new nt(4,1.6,.8),transparent:!0,opacity:.9,blending:Yt,depthWrite:!1,side:Jt}));o.position.set(e.c.x,250,e.c.z),o.scale.set(30,500,30),yt.add(o),e.col=o;for(let a=0;a<9;a++){let l=Math.random()*6.283,c=Math.random()*e.R*1.2,h=new S(e.c.x+Math.cos(l)*c,4+Math.random()*20,e.c.z+Math.sin(l)*c);en(.1+a*.13,()=>{ze(h,20+Math.random()*8,70,Math.random()<.5?"crimson":"fire",!0)})}e.pillars.forEach(a=>yt.remove(a))}}}}var Lp={};function Dr(i){return Lp[i]||(Lp[i]=zp(i))}var Hp=!1,Ou=0,Go=null;function UM(i){Go||(Go=new et(new Ne(14,14),new At({map:Dr("#ffc850"),transparent:!0,blending:Yt,depthWrite:!1,side:Jt,color:new nt(3.4,2.6,1.1)})),Go.visible=!1,yt.add(Go));let t=Go;if(t.visible=Hp&&pe&&Jn===1,!t.visible)return;let e=ee.clone().sub(it.pos).normalize(),n=it.pos.clone().addScaledVector(e,11);if(n.y+=1.5,t.position.copy(n),t.lookAt(n.clone().add(e)),t.rotateZ(performance.now()*.0018),D.flashLight(n,16760912,60,.1),Ou-=i,Ou>0)return;Ou=.11;let s=Math.random()*6.28,r=Math.random()*4.5,o=new S().crossVectors(e,new S(0,1,0)).normalize(),a=new S().crossVectors(o,e),l=n.clone().addScaledVector(o,Math.cos(s)*r).addScaledVector(a,Math.sin(s)*r),c=ee.clone().sub(l).normalize();Pr.push({kind:"orb",p:l,v:c.multiplyScalar(560),t:0,life:2.2}),at.small(.2),D.burst(l,4,30,"gold",.8)}var Nc=[];function FM(){let i=ee.clone(),t=new S(i.x,Math.max(i.y+190,230),i.z),e=Dr("#ffc850"),n=new et(new Ne(1,1).rotateX(-Math.PI/2),new At({map:e,transparent:!0,blending:Yt,depthWrite:!1,side:Jt,color:new nt(3,2.6,1.4),opacity:0}));n.position.copy(t),n.scale.setScalar(1),yt.add(n);let s=new et(new ce(1,1,1,24,1,!0),new At({color:new nt(4,3,1.2),transparent:!0,opacity:.8,blending:Yt,depthWrite:!1,side:Jt})),r=t.y-i.y;s.position.set(i.x,i.y+r/2,i.z),s.scale.set(.1,r,.1),s.visible=!1,yt.add(s);let o=ge.handPos(2);D.addRing(o,16762960,14,.6,!0),Nc.push({tgt:i,top:t,ring:n,col:s,t:0,tick:0,len:r}),at.charge(.9,.8)}function BM(i){for(let t=Nc.length-1;t>=0;t--){let e=Nc[t];e.t+=i;let n=Math.min(1,e.t/.8);if(e.ring.scale.setScalar(2+95*(1-(1-n)**2)),e.ring.rotation.y+=i*1.2,e.ring.material.opacity=e.t>3.4?Math.max(0,1-(e.t-3.4)*3):.95*n,D.add.emit(e.top.x+(Math.random()-.5)*80*n,e.top.y,e.top.z+(Math.random()-.5)*80*n,0,-60,0,1,3,.3,[3.4,2.4,.8],[1,.4,0],.8,0,0),e.t>.8&&e.t<3.2){e.col.visible=!0;let s=15*Math.min(1,(e.t-.8)/.25)*(1+Math.sin(e.t*40)*.08);e.col.scale.set(s,e.len,s),e.col.material.opacity=.7+Math.sin(e.t*30)*.15,e.tick-=i,D.doShake(.8),D.flashLight(e.tgt,16760912,300,.1);for(let r=0;r<20;r++){let o=Math.random()*6.28,a=Math.random()*22;D.add.emit(e.tgt.x+Math.cos(o)*a,e.tgt.y+1,e.tgt.z+Math.sin(o)*a,Math.cos(o)*25,15+Math.random()*30,Math.sin(o)*25,.7,5,.5,[3.4,2.2,.6],[1,.2,0],.8,.3,20)}e.tick<=0&&(e.tick=.08,ct.blast(e.tgt,27,62),D.explosion(e.tgt,11,"gold"),Math.random()<.3&&D.addFire(new S(e.tgt.x,Math.max(0,e.tgt.y-3),e.tgt.z),12)),F&&F.alive&&F.contains(e.tgt,28)&&F.damage(1500*i,e.tgt)}else e.t>=3.2&&(e.col.material.opacity=Math.max(0,.7-(e.t-3.2)*3));e.t>4&&(yt.remove(e.ring,e.col),Nc.splice(t,1))}}var Uc=[];function OM(){let i=ee.clone(),t=120,e=new Ne(10,26),n=new At({color:new nt(1.4,2.6,3.4),transparent:!0,opacity:.55,blending:Yt,depthWrite:!1,side:Jt}),s=[];for(let a=0;a<28;a++){let l=new et(e,n);l.visible=!1,yt.add(l),s.push({m:l,a:a/28*6.283,r:20+Math.random()*t,y:Math.random()*60,s:.5+Math.random()*1.2})}let r=Dr("#9ae8ff"),o=new et(new Ne(1,1).rotateX(-Math.PI/2),new At({map:r,transparent:!0,blending:Yt,depthWrite:!1,color:new nt(2.4,3,3.4),opacity:0,side:Jt}));o.position.set(i.x,Math.max(.6,.5),i.z),o.scale.setScalar(1),yt.add(o),D.addRing(new S(i.x,1,i.z),10152191,t*1.6,1),D.addRing(new S(i.x,1,i.z),16765040,t*1.1,.8),Uc.push({c:i,R:t,t:0,lifted:!1,slammed:!1,shards:s,disc:o}),at.charge(1.2,.9)}function zM(i){for(let t=Uc.length-1;t>=0;t--){let e=Uc[t];e.t+=i;let n=Math.min(1,e.t/.5);if(e.disc.scale.setScalar(e.R*2.2*(1-(1-n)**2)),e.disc.rotation.y+=i*1.5,e.disc.material.opacity=e.slammed?Math.max(0,.9-(e.t-2.2)*2):.9*n,!e.lifted&&e.t>.5&&(e.lifted=!0,ct.fold(e.c,e.R*.95),D.doShake(1.4),at.boom(2,.8),D.flash(.3,"#bff"),e.shards.forEach(s=>{s.m.visible=!0})),e.lifted&&!e.slammed&&e.shards.forEach(s=>{s.a+=i*s.s*2.2,s.y+=i*14;let r=s.r*(1-Math.max(0,e.t-1.5)*.9);s.m.position.set(e.c.x+Math.cos(s.a)*r,20+s.y,e.c.z+Math.sin(s.a)*r),s.m.rotation.set(.3,-s.a,.2)}),e.lifted&&!e.slammed&&e.t<2.2)for(let s=0;s<40;s++){let r=Math.random()*6.28,o=Math.random()*e.R;D.add.emit(e.c.x+Math.cos(r)*o,10+Math.random()*80,e.c.z+Math.sin(r)*o,-Math.sin(r)*25,10,Math.cos(r)*25,.8,3,.3,[1.4,2.6,3.4],[.2,.5,1],.7,0,0)}!e.slammed&&e.t>2.2&&(e.slammed=!0,ct.slam(e.c,e.R*1.15,95),D.doShake(2.6),D.flash(.5,"#fff"),at.boom(5,1),at.rumble(2,1),D.explosion(new S(e.c.x,4,e.c.z),36,"gold"),D.addRing(new S(e.c.x,1,e.c.z),16777215,e.R*2,1),F&&F.alive&&Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)<e.R+60&&F.damage(2600,F.pos),e.shards.forEach(s=>yt.remove(s.m))),e.t>3.4&&(yt.remove(e.disc),Uc.splice(t,1))}}var Fc=[];function HM(){let i=ee.clone(),t=ct.rewind(i,150);D.addRing(new S(i.x,1,i.z),16765040,150,1.4),D.addRing(new S(i.x,1,i.z),16777215,110,1),D.flash(.35,"#ffe9a0"),at.charge(1.4,.8),ui=Math.min(Zo,ui+300),Fc.push({list:t.length>900?t.filter((e,n)=>n%Math.ceil(t.length/900)===0):t,t:0})}function kM(i){for(let t=Fc.length-1;t>=0;t--){let e=Fc[t];e.t+=i;for(let n=0;n<60&&e.list.length;n++){let[s,r]=e.list[Math.random()*e.list.length|0],o=r*3;s.state[r]===4&&D.add.emit(s.p[o],s.p[o+1],s.p[o+2],0,4,0,.5,2.6,.2,[3.4,2.6,.9],[1,.4,.05],.8,0,0)}e.t>1.7&&Fc.splice(t,1)}}var us=(()=>{let i=new xe,t=new et(new Rn(10,2),new At({color:new nt(2.4,1.7,.5),wireframe:!0,transparent:!0,opacity:.35,blending:Yt,depthWrite:!1})),e=new et(new Ne(26,26),new At({color:new nt(3,2.4,1.2),transparent:!0,opacity:.85,blending:Yt,depthWrite:!1,side:Jt}));return i.add(t,e),i.userData={sph:t,man:e},i.visible=!1,yt.add(i),i})(),zu=0;function VM(){ci=6.5,us.userData.man.material.map=Dr("#ffc850"),us.userData.man.material.needsUpdate=!0,D.addRing(it.pos.clone(),16762960,40,.6),D.flash(.25,"#ffe9a0"),at.charge(.8,.8)}function GM(i){if(ci>0){ci-=i,us.visible=!0,us.position.copy(it.pos);let t=us.userData,e=new S(-Math.sin(it.yaw),0,-Math.cos(it.yaw));if(t.man.position.copy(e).multiplyScalar(11),t.man.position.y=1,t.man.rotation.set(0,it.yaw,performance.now()*.0015),t.sph.rotation.y+=i,t.sph.material.opacity=(ci<1?ci:1)*.35+Math.sin(performance.now()*.02)*.05,t.man.material.opacity=Math.min(1,ci)*.85,zu-=i,zu<=0&&(zu=.55,D.addRing(it.pos.clone(),16762960,30,.5)),F&&F.alive)for(let n=F.orbs.length-1;n>=0;n--){let s=F.orbs[n];s.m.position.distanceTo(it.pos)<34&&(D.explosion(s.m.position.clone(),8,"gold",{noRing:!0}),F.damage(700,F.pos),yt.remove(s.m),F.orbs.splice(n,1),at.zap(.5))}}else us.visible=!1}var Bc=[];function WM(){let i=ee.clone(),t=new S(i.x,Math.max(i.y+280,330),i.z),e=Dr("#ffc850"),n=new et(new Ne(1,1).rotateX(-Math.PI/2),new At({map:e,transparent:!0,blending:Yt,depthWrite:!1,side:Jt,color:new nt(3.2,2.6,1.2),opacity:0})),s=new et(new wn(1,40).rotateX(-Math.PI/2),new At({color:0,side:Jt})),r=new et(new An(1,1.35,48).rotateX(-Math.PI/2),new At({color:new nt(4.2,3,1.1),transparent:!0,blending:Yt,depthWrite:!1,side:Jt}));[n,s,r].forEach(o=>{o.position.copy(t),yt.add(o)}),s.position.y-=.5,Bc.push({c:i,top:t,ring:n,core:s,corona:r,t:0,next:1.2,n:0,onBoss:nn}),at.charge(1.4,1),at.rumble(5,.8),D.doShake(.6)}function XM(i){for(let t=Bc.length-1;t>=0;t--){let e=Bc[t];e.t+=i;let n=Math.min(1,e.t/1.2),s=1-(1-n)**3;e.ring.scale.setScalar(250*s+1),e.ring.rotation.y+=i*.6,e.ring.material.opacity=e.t>5.2?Math.max(0,1-(e.t-5.2)*2):.95*n,e.core.scale.setScalar(70*s+1),e.corona.scale.setScalar(70*s+1),e.corona.rotation.y-=i*.4,e.corona.material.opacity=e.ring.material.opacity;for(let r=0;r<6;r++){let o=Math.random()*6.28;D.add.emit(e.top.x+Math.cos(o)*72*s,e.top.y,e.top.z+Math.sin(o)*72*s,Math.cos(o)*10,-10,Math.sin(o)*10,1,8,.5,[4,2.8,1],[1,.4,0],.7,0,0)}if(D.flashLight(new S(e.c.x,60,e.c.z),16760912,200,.1),e.t>e.next&&e.n<15&&e.t<4.6){e.next+=.2,e.n++;let r;if(e.onBoss&&F&&F.alive){let c=new S(Math.random()-.5,Math.random()*.6-.3,Math.random()-.5).normalize();r=F.pos.clone().addScaledVector(c,F.R*.9)}else{let c=Math.random()*6.28,h=Math.sqrt(Math.random())*105;r=new S(e.c.x+Math.cos(c)*h,0,e.c.z+Math.sin(c)*h);let u=ct.raycast(new S(r.x,400,r.z),new S(0,-1,0),450,3);u&&r.copy(u.point)}let o=e.top.y-r.y,a=new et(new ce(7,7,o,14,1,!0),new At({color:new nt(4.2,3.2,1.2),transparent:!0,opacity:.9,blending:Yt,depthWrite:!1,side:Jt}));a.position.set(r.x,r.y+o/2,r.z),yt.add(a),en(0,()=>{});let l={m:a,t:0};(e.cols=e.cols||[]).push(l),ze(r.clone(),23,70,"gold",!0)}if(e.cols)for(let r=e.cols.length-1;r>=0;r--){let o=e.cols[r];o.t+=i,o.m.material.opacity=Math.max(0,.9-o.t*2.8),o.t>.4&&(yt.remove(o.m),e.cols.splice(r,1))}if(!e.done&&e.t>4.9){e.done=!0;let r=e.onBoss&&F&&F.alive?F.pos.clone():new S(e.c.x,8,e.c.z);ze(r,60,110,"gold",!0),D.addRing(new S(e.c.x,1,e.c.z),16765040,200,1.4),D.addRing(new S(e.c.x,1,e.c.z),16777215,130,1),D.flash(.9,"#fff3c0"),D.doShake(3),at.boom(5,1),e.onBoss&&F&&F.alive&&F.damage(4500,F.pos)}e.t>6.2&&(yt.remove(e.ring,e.core,e.corona),(e.cols||[]).forEach(r=>yt.remove(r.m)),Bc.splice(t,1))}}var kp=!1,Hu=0,Ai=[2.4,3.2,4.6];function qM(i){if(!kp||!pe||(Hu-=i,Hu>0))return;Hu=.1;let t;if(nn&&F&&F.alive){let n=new S(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();t=F.pos.clone().addScaledVector(n,F.R*.95)}else{t=ee.clone(),t.x+=(Math.random()-.5)*22,t.z+=(Math.random()-.5)*22;let n=ct.raycast(new S(t.x,500,t.z),new S(0,-1,0),520,3);n&&t.copy(n.point)}let e=new S(t.x+(Math.random()-.5)*40,Math.max(t.y+260,300),t.z+(Math.random()-.5)*40);D.addBolt(e,t,Ai,.2,0,.06,1.1),D.addBolt(ge.handPos(Math.random()<.5?0:1),ge.handPos(2).add(new S((Math.random()-.5)*10,4+Math.random()*6,(Math.random()-.5)*10)),Ai,.12,0,.2,.5),ct.blast(t,9,40),D.explosion(t,6,"bolt",{noRing:!0}),D.flashLight(t,8961023,120,.15),D.doShake(.25),F&&F.alive&&F.contains(t,14)&&F.damage(48,t),Math.random()<.4&&at.zap(.35)}var Oc=[];function YM(){let i=ge.handPos(1),t=ee.clone(),e=t.clone().sub(i),n=e.length();e.normalize();let s=Lu();s.scale.setScalar(2.6),s.position.copy(i),yt.add(s),ge.hammer&&(ge.hammer.visible=!1),Oc.push({m:s,dir:e,dist:n,travel:0,back:!1,t:0}),at.whoosh(.8)}function ZM(i){for(let t=Oc.length-1;t>=0;t--){let e=Oc[t],n=e.m.position;if(e.t+=i,e.back){let s=ge.handPos(1).sub(n),r=s.length();n.addScaledVector(s.normalize(),Math.min(r,520*i)),e.m.rotateY(i*20),D.add.emit(n.x,n.y,n.z,0,0,0,.3,3,.2,[1.6,2.6,4.4],[.2,.4,1],.8,0,0),r<4&&(yt.remove(e.m),Oc.splice(t,1),ge.hammer&&(ge.hammer.visible=!0),D.burst(ge.handPos(1),12,40,"bolt",1.5))}else{let s=420*i,r=3,o=!1;for(let a=0;a<r&&!o;a++)n.addScaledVector(e.dir,s/r),e.travel+=s/r,(n.y<=1||ct.solidAt(n.x,n.y,n.z)!==null||F&&F.alive&&F.contains(n)||e.travel>=e.dist)&&(o=!0);e.m.rotation.set(e.t*22,0,0),e.m.quaternion.setFromUnitVectors(new S(0,1,0),e.dir),e.m.rotateY(e.t*25);for(let a=0;a<6;a++)D.add.emit(n.x,n.y,n.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.35,3,.2,[1.6,2.6,4.4],[.2,.4,1],.9,1,0);if(Math.random()<.5&&D.addBolt(n.clone(),n.clone().add(new S((Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22)),Ai,.1,0,.1,.4),o){let a=n.clone();ze(a,30,90,"bolt",!0),D.addRing(new S(a.x,Math.max(1,a.y*.2),a.z),10079487,80,.8),D.flash(.4,"#cfe8ff");for(let l=0;l<7;l++){let c=ct.randomTarget(a,70);c&&(D.addBolt(a,c,Ai,.3,l*.05,.1,1),en(l*.05,()=>{ct.blast(c,11,45),D.explosion(c,7,"bolt")}))}e.back=!0,at.zap(1)}}}}var zc=[];function JM(){zc.push({c:ee.clone(),t:0,dur:6.5,tick:0,boss:nn}),at.rumble(6.5,.8),at.whoosh(.8)}function $M(i){for(let t=zc.length-1;t>=0;t--){let e=zc[t];e.t+=i,e.tick-=i;let n=Math.max(e.c.y+230,260),s=Math.min(1,e.t/.8)*Math.min(1,(e.dur-e.t)/.8+.2);for(let r=0;r<30;r++){let o=Math.random()*6.28,a=Math.sqrt(Math.random())*150,l=.05+Math.random()*.05;D.smoke.emit(e.c.x+Math.cos(o)*a,n+(Math.random()-.5)*20,e.c.z+Math.sin(o)*a,-Math.sin(o)*18,0,Math.cos(o)*18,2.2,45,70,[l*1.2,l*1.3,l*1.8],[l,l*1.1,l*1.5],.9*s,.3,0)}if(Math.random()<.3&&D.flashLight(new S(e.c.x,n-20,e.c.z),8961023,500,.12),e.t<e.dur-.3&&e.tick<=0){e.tick=.13;let r;if(e.boss&&F&&F.alive&&Math.random()<.6){let o=new S(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();r=F.pos.clone().addScaledVector(o,F.R*.95)}else{let o=Math.random()*6.28,a=Math.sqrt(Math.random())*125;r=new S(e.c.x+Math.cos(o)*a,0,e.c.z+Math.sin(o)*a);let l=ct.raycast(new S(r.x,480,r.z),new S(0,-1,0),500,3);l&&r.copy(l.point)}D.addBolt(new S(r.x+(Math.random()-.5)*40,n,r.z+(Math.random()-.5)*40),r,Ai,.25,0,.07,1.3),ze(r,14,52,"bolt",!1),at.zap(.5*Ri(r))}e.t>=e.dur&&zc.splice(t,1)}}var Hc=[];function KM(){let i=it.pos.clone();Hc.push({c:i,t:0,dur:1.1,R:0,maxR:260,hit:!1}),D.addRing(new S(i.x,1,i.z),13625599,260,1.1),D.addRing(new S(i.x,1,i.z),7842559,200,.9),D.addRing(i.clone(),16777215,120,.7,!0),D.explosion(i.clone(),14,"bolt"),D.flash(.7,"#fff"),D.doShake(2.2),at.boom(4,1),at.zap(1)}function QM(i){for(let t=Hc.length-1;t>=0;t--){let e=Hc[t];e.t+=i;let n=e.R;e.R=e.maxR*(1-(1-Math.min(1,e.t/e.dur))**2),ct.shockBand(e.c,n-3,e.R+5,700,62);for(let s=0;s<80;s++){let r=Math.random()*6.28;D.add.emit(e.c.x+Math.cos(r)*e.R,Math.random()*140,e.c.z+Math.sin(r)*e.R,Math.cos(r)*30,6,Math.sin(r)*30,.4,5,.4,[2.4,3.2,4.4],[.2,.4,1],.7,1,0)}Math.random()<.5&&D.addBolt(new S(e.c.x,e.c.y,e.c.z),new S(e.c.x+Math.cos(Math.random()*6.28)*e.R,2,e.c.z+Math.sin(Math.random()*6.28)*e.R),Ai,.12,0,.12,.8),F&&F.alive&&!e.hit&&Math.abs(Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)-e.R)<F.R&&(e.hit=!0,F.damage(3500,F.pos),D.explosion(F.pos.clone().setY(F.pos.y-60),28,"bolt")),D.doShake(.7*(1-e.t/e.dur)+.1),e.t>=e.dur&&Hc.splice(t,1)}}var kc=null;function jM(){kc={t:0,dur:.38,dir:_n.clone().normalize(),bossHit:!1},qi=.55,at.zap(1),at.whoosh(1),D.flash(.35,"#cfe8ff")}function tv(i){if(qi=Math.max(0,qi-i),!kc)return;let t=kc;t.t+=i;let e=it.pos.clone();it.pos.addScaledVector(t.dir,720*i),it.pos.y=Math.max(3,it.pos.y),it.vel.copy(t.dir).multiplyScalar(60),D.addBolt(e,it.pos.clone(),Ai,.35,0,.1,1.5),D.addBolt(e.clone().add(new S(0,2,0)),it.pos.clone().add(new S((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),Ai,.25,0,.2,1);let n=it.pos.clone();n.y=Math.max(n.y-6,4),ct.blast(n,18,55),D.explosion(n,8,"bolt",{noRing:!0}),D.doShake(.9),F&&F.alive&&!t.bossHit&&F.contains(it.pos,10)&&(t.bossHit=!0,F.damage(1800,it.pos)),t.t>=t.dur&&(kc=null)}var Vc=[];function ev(){let i=ee.clone(),t=new et(new ce(1,1,1,24,1,!0),new At({color:new nt(4,5,6),transparent:!0,opacity:.95,blending:Yt,depthWrite:!1,side:Jt}));t.scale.set(1,700,1),t.position.set(i.x,i.y+350,i.z),t.visible=!1,yt.add(t);let e=new et(new An(48,54,48).rotateX(-Math.PI/2),new At({color:new nt(1.6,2.6,4.4),transparent:!0,blending:Yt,depthWrite:!1}));e.position.set(i.x,Math.max(i.y,0)+1,i.z),yt.add(e),Vc.push({c:i,col:t,mark:e,t:0,done:!1,onBoss:nn}),at.charge(1.9,1),at.rumble(3,1)}function nv(i){for(let t=Vc.length-1;t>=0;t--){let e=Vc[t];if(e.t+=i,e.done){let n=e.t/1;e.col.scale.x=e.col.scale.z=Math.max(1,46*(1-n*.7)),e.col.material.opacity=Math.max(0,.95-n),n>=1&&(yt.remove(e.col),Vc.splice(t,1))}else{let n=e.t/1.9;e.mark.material.opacity=.5+Math.sin(e.t*18)*.4,e.mark.rotation.y+=i;for(let s=0;s<3;s++){let r=Math.random()*6.28,o=Math.random()*120;D.addBolt(new S(e.c.x+Math.cos(r)*o,380,e.c.z+Math.sin(r)*o),new S(e.c.x+Math.cos(r)*o*.6,e.c.y+250,e.c.z+Math.sin(r)*o*.6),Ai,.12,0,.12,.8)}if(D.flashLight(new S(e.c.x,200,e.c.z),8961023,300*n,.1),D.doShake(.2+n*.8),e.t>=1.9){e.done=!0,e.t=0,e.col.visible=!0,yt.remove(e.mark),ze(e.c.clone(),72,125,"bolt",!0),D.addRing(new S(e.c.x,1,e.c.z),13625599,220,1.3),D.addRing(new S(e.c.x,1,e.c.z),16777215,140,.9),D.addRing(new S(e.c.x,60,e.c.z),10079487,160,1),D.flash(1,"#e8f4ff"),D.doShake(3.5),at.boom(6,1),at.zap(1),e.onBoss&&F&&F.alive&&F.damage(5e3,F.pos);for(let s=0;s<22;s++){let r=ct.randomTarget(e.c,170);r&&(D.addBolt(e.c.clone().setY(e.c.y+6),r,Ai,.4,s*.05,.12,1.4),en(s*.05,()=>{ze(r.clone(),12,45,"bolt",!1)}))}}}}}var $o=[3.6,.5,1.1],Vp=!1,ku=0,Gp=!1,Vu=0;function Nr(){let i=new S(Math.random()-.5,Math.random()*.6-.2,Math.random()-.5).normalize();return F.pos.clone().addScaledVector(i,F.R*.95)}function fs(i,t){let e=new S(i,0,t),n=ct.raycast(new S(i,500,t),new S(0,-1,0),520,3);return n&&e.copy(n.point),e}function iv(i){if(!Vp||!pe||(ku-=i,ku>0))return;ku=.3;let t=nn&&F&&F.alive?F.pos.clone():ee.clone();for(let e=0;e<3;e++){let n=ge.handPos(e%2),s=t.clone().sub(n).normalize(),r=e*2.09+Math.random(),o=new S().crossVectors(s,new S(0,1,0)).normalize(),a=new S().crossVectors(o,s);Pr.push({kind:"wisp",base:n.clone(),p:n.clone(),dir:s,side:o,up:a,ph:r,t:0,life:2.4,tgt:t})}at.whoosh(.25)}var Gc=[];function sv(){let i=ee.clone();i.y=Math.max(i.y,30)+25;let t=new et(new le(1,24,16),new At({color:new nt(3.6,.3,.9),transparent:!0,opacity:.7,blending:Yt,depthWrite:!1}));t.position.copy(i),yt.add(t),Gc.push({c:i,m:t,t:0,dur:2.8}),at.charge(2,.8),at.rumble(3,.6)}function rv(i){for(let t=Gc.length-1;t>=0;t--){let e=Gc[t];e.t+=i;let n=e.t/e.dur;ov(e.m,6+16*Math.min(1,n*3)+Math.sin(e.t*20)*1.5),ct.pull(e.c,120,i,1.1,12);for(let s=0;s<4;s++){let r=Math.random()*6.28,o=40+Math.random()*70,a=(Math.random()-.5)*60;D.add.emit(e.c.x+Math.cos(r)*o,e.c.y+a,e.c.z+Math.sin(r)*o,-Math.cos(r)*60,-a*.5,-Math.sin(r)*60,.7,3,.3,$o,[.5,0,.1],.9,.2,0)}D.doShake(.25+n*.5),D.flashLight(e.c,16719952,150+150*n,.1),e.t>=e.dur&&(yt.remove(e.m),ze(e.c.clone(),58,105,"crimson",!0),D.addRing(new S(e.c.x,2,e.c.z),16724064,190,1.1),D.addRing(e.c.clone(),16777215,120,.7,!0),D.flash(.8,"#ffb0c0"),D.doShake(3),at.boom(5,1),F&&F.alive&&F.contains(e.c,70)&&F.damage(1500,e.c),Gc.splice(t,1))}}function ov(i,t){i.scale.setScalar(t)}var Wc=[];function av(){Wc.push({t:0,tick:0,dur:4.5,c:ee.clone(),onBoss:nn}),at.charge(1,.8)}var wc=[];function lv(i){for(let t=Wc.length-1;t>=0;t--){let e=Wc[t];if(e.t+=i,e.tick-=i,e.tick<=0&&e.t<e.dur){e.tick=.22;let n=e.onBoss&&F&&F.alive?Nr():fs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220),s=Math.random()*6.28,r=it.pos.clone().add(new S(Math.cos(s)*6,8+Math.random()*5,Math.sin(s)*6));wc.push({p:r,tgt:n,v:new S(Math.cos(s)*80,120,Math.sin(s)*80),t:0}),at.zap(.3)}e.t>=e.dur+3&&Wc.splice(t,1)}for(let t=wc.length-1;t>=0;t--){let e=wc[t];e.t+=i;let n=e.tgt.clone().sub(e.p),s=n.length();n.normalize().multiplyScalar(300),e.v.lerp(n,Math.min(1,i*(2+e.t*4))),e.p.addScaledVector(e.v,i);for(let r=0;r<4;r++)D.add.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.4,3.5,.2,$o,[.5,0,.1],.9,1,0);(s<10||e.t>4)&&(ze(e.tgt.clone(),18,65,"crimson",!1),F&&F.alive&&F.contains(e.tgt,12)&&F.damage(260,e.tgt),at.zap(.4*Ri(e.tgt)),wc.splice(t,1))}}function cv(){let i=ee.clone();ct.fold(i,135),D.addRing(new S(i.x,2,i.z),16724064,135,.7),D.flash(.3,"#ffb0c0"),D.doShake(1.4),at.boom(2,.8);for(let t=0;t<6;t++)D.addBolt(ge.handPos(2),new S(i.x+(Math.random()-.5)*120,i.y+20+Math.random()*40,i.z+(Math.random()-.5)*120),$o,.4,t*.05,.12,1.2);en(.9,()=>{ct.slam(i,160,100),D.addRing(new S(i.x,2,i.z),16777215,190,1),D.explosion(new S(i.x,4,i.z),20,"crimson"),D.flash(.5,"#fff"),D.doShake(2.8),at.boom(5,1),at.rumble(2,1),F&&F.alive&&F.contains(i,100)&&F.damage(1500,i)})}function hv(){ci=5.5,us.userData.man.material.map=Dr("#ff3060"),us.userData.man.material.needsUpdate=!0,D.addRing(it.pos.clone(),16724064,40,.6),D.flash(.25,"#ffb0c0"),at.charge(.8,.8)}var Xc=[];function uv(){let i=it.pos.clone(),t=new et(new le(1,32,20),new At({color:new nt(3.2,.25,.7),transparent:!0,opacity:.45,blending:Yt,depthWrite:!1,side:Jt}));t.position.copy(i),yt.add(t),ct.blast(new S(i.x,4,i.z),90,110),Xc.push({c:i,m:t,t:0,dur:1.5,R:0,maxR:270,hit:!1}),D.addRing(new S(i.x,1,i.z),16724064,280,1.5),D.addRing(i.clone(),16777215,150,.8,!0),D.explosion(i.clone(),14,"crimson"),D.flash(.9,"#ff9ab0"),D.doShake(3),at.boom(6,1),at.charge(1.2,1)}function dv(i){for(let t=Xc.length-1;t>=0;t--){let e=Xc[t];e.t+=i;let n=e.R,s=Math.min(1,e.t/e.dur);e.R=e.maxR*(1-(1-s)**2),e.m.scale.setScalar(Math.max(1,e.R)),e.m.material.opacity=.45*(1-s),ct.shockBand(e.c,n-3,e.R+5,800,64),D.doShake(1.2*(1-s)+.1);for(let r=0;r<60;r++){let o=Math.random()*6.28;D.add.emit(e.c.x+Math.cos(o)*e.R,Math.random()*120,e.c.z+Math.sin(o)*e.R,Math.cos(o)*25,8,Math.sin(o)*25,.5,5,.3,$o,[.5,0,.1],.7,1,0)}if(Math.random()<.6){let r=Math.random()*6.28;D.addBolt(e.c.clone(),new S(e.c.x+Math.cos(r)*e.R,3,e.c.z+Math.sin(r)*e.R),$o,.15,0,.12,1)}F&&F.alive&&!e.hit&&Math.abs(Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)-e.R)<F.R&&(e.hit=!0,F.damage(5e3,F.pos)),e.t>=e.dur&&(yt.remove(e.m),Xc.splice(t,1))}}var Wp=[[3.4,1,3.8],[3.6,2.6,.6]];function fv(i){if(!Gp||!pe||(Vu-=i,Vu>0))return;Vu=.38;let t=ge.handPos(2).add(new S(0,1,0)),e=(nn&&F&&F.alive?F.pos.clone():ee.clone()).sub(t).normalize(),n=new S().crossVectors(e,new S(0,1,0)).normalize(),s=new S().crossVectors(n,e);for(let r=-3;r<=3;r++){let o=e.clone().addScaledVector(n,r*.07).addScaledVector(s,(Math.random()-.5)*.08).normalize();Pr.push({kind:"shard",p:t.clone(),v:o.multiplyScalar(620),t:0,life:1.6,c:r%2?0:1})}D.burst(t,10,60,"violet",1.2),at.boom(.6,.5),D.doShake(.35)}var qc=[];function pv(){let i=ee.clone(),t=new et(new Rn(16,2),new Bt({color:7035477,roughness:1,emissive:16728080,emissiveIntensity:.7}));t.position.set(i.x-160,Math.max(i.y,0)+520,i.z-90),yt.add(t),qc.push({m:t,c:i,v:i.clone().sub(t.position).normalize().multiplyScalar(340)}),at.rumble(3,.8),at.whoosh(1)}function mv(i){for(let t=qc.length-1;t>=0;t--){let e=qc[t],n=e.m.position;n.addScaledVector(e.v,i),e.m.rotation.x+=i,e.m.rotation.y+=i*.6;for(let s=0;s<8;s++)D.add.emit(n.x+(Math.random()-.5)*20,n.y+(Math.random()-.5)*20,n.z+(Math.random()-.5)*20,-e.v.x*.2,-e.v.y*.2,-e.v.z*.2,.7,12,2,[4,1.8,.4],[.6,.1,0],.9,.5,0);for(let s=0;s<2;s++)D.smoke.emit(n.x,n.y,n.z,-e.v.x*.1,-e.v.y*.1,-e.v.z*.1,2.5,14,40,[.12,.12,.12],[.12,.12,.12],.6,.5,0);if(D.flashLight(n,16740400,400,.1),n.y<=5||ct.solidAt(n.x,n.y,n.z)!==null||F&&F.alive&&F.contains(n,4)){let s=n.clone();yt.remove(e.m),qc.splice(t,1),ze(s,85,140,"fire",!0),D.addRing(new S(s.x,2,s.z),16752720,260,1.3),D.addRing(new S(s.x,2,s.z),16777215,150,.9),D.flash(1,"#ffe0b0"),D.doShake(4),at.boom(6,1),at.rumble(3,1)}}}var Yc=[];function gv(){let i=it.pos.clone();i.y=2,Yc.push({c:i,t:0,dur:.8,R:0,maxR:190,hit:!1}),D.addRing(new S(i.x,1,i.z),12607743,190,.8),D.addRing(new S(i.x,1,i.z),16765024,130,.6),D.explosion(new S(i.x,3,i.z),16,"violet"),D.doShake(3),at.boom(5,1),at.rumble(2,1),ct.slam(i,120,60)}function xv(i){for(let t=Yc.length-1;t>=0;t--){let e=Yc[t];e.t+=i;let n=e.R;e.R=e.maxR*Math.min(1,e.t/e.dur),ct.shockBand(e.c,n-3,e.R+4,400,72);for(let s=0;s<40;s++){let r=Math.random()*6.28;D.dust(e.c.x+Math.cos(r)*e.R,2,e.c.z+Math.sin(r)*e.R,1,10)}F&&F.alive&&!e.hit&&Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)-e.R<F.R&&F.pos.y<260&&(e.hit=!0,F.damage(2500,F.pos)),D.doShake(.9*(1-e.t/e.dur)+.1),e.t>=e.dur&&Yc.splice(t,1)}}function _v(){let i=0;for(let t=0;t<14;t++){let e=ct.randomTarget(it.pos,140);e&&(i++,en(t*.06,()=>{D.addBolt(e,it.pos.clone().add(new S(0,4,0)),Wp[t%2],.4,0,.1,1.2),ct.blast(e,14,50),D.explosion(e,8,"violet"),at.zap(.3)}))}ui=Math.min(Zo,ui+120+i*22),D.addRing(it.pos.clone(),12607743,150,.9),D.flash(.35,"#e0b0ff"),at.charge(.9,.9),F&&F.alive&&F.contains(it.pos,160)&&F.damage(900,F.pos)}function yv(){let i=ee.clone();for(let t=0;t<16;t++){let e=fs(i.x+(Math.random()-.5)*210,i.z+(Math.random()-.5)*210),n=new S(e.x+60,e.y+400,e.z+40);en(t*.12,()=>{D.addBolt(n,e,Wp[t%2],.25,0,.03,2),at.whoosh(.3)}),en(t*.12+.25,()=>{ze(e.clone(),24,78,"violet",!1),F&&F.alive&&F.contains(e,10)&&F.damage(350,e)})}}function Mv(){at.charge(1.4,1),at.rumble(2,1),D.flash(.4,"#ffe9a0"),D.addRing(it.pos.clone(),16765514,60,1.2),en(1.2,()=>{let i=it.pos.clone(),t=ct.snap(i,420,.5);D.flash(1,"#fff"),D.doShake(3),at.boom(6,1),D.addRing(new S(i.x,2,i.z),16765514,420,1.6),D.addRing(i.clone(),16777215,260,1,!0);for(let e=0;e<t.length;e+=6){let[n,s]=t[e],r=s*3;D.dust(n.p[r],n.p[r+1],n.p[r+2],1,8),D.add.emit(n.p[r],n.p[r+1],n.p[r+2],(Math.random()-.5)*8,10+Math.random()*12,(Math.random()-.5)*8,1.6,3,.3,[3.4,2.4,.6],[.3,.1,0],.9,.6,-6)}en(.9,()=>{for(let[e,n]of t)e.state[n]===1&&e.kill(n);D.flash(.4,"#ffe9a0")}),F&&F.alive&&F.damage(F.hp*.3+1500,F.pos)})}var Xi=[],Xp=0,Gu=new Bt({color:15249482,roughness:.7}),Wu=new Bt({color:3832789,roughness:.8}),vv=new Bt({color:15782576,roughness:.7});function Sv(){let i=new xe,t=(n,s,r,o,a,l=i)=>{let c=new et(n,s);return c.position.set(r,o,a),l.add(c),c};t(new Wt(2,2.6,1.1),Gu,0,4.1,0),t(new le(.8,12,10),vv,0,6,0),t(new Wt(1.7,.3,.2),Wu,0,4.6,.58);let e=(n,s,r,o,a)=>{let l=new xe;return l.position.set(n,s,0),i.add(l),t(new Wt(r,o,r),a,0,-o/2,0,l),l};return t(new le(.35,8,8),new At({color:new nt(1,3,1.5)}),0,8.2,0),i.scale.setScalar(1.8),i.userData={armL:e(-1.35,5.2,.6,2.4,Gu),armR:e(1.35,5.2,.6,2.4,Gu),legL:e(-.5,2.8,.75,2.8,Wu),legR:e(.5,2.8,.75,2.8,Wu)},i}function Ev(i,t){for(let e of ct.sets){let n=e.p;for(let s=0;s<e.n;s++){if(e.state[s]!==0)continue;let r=s*3;if(Math.abs(n[r]-i)<9&&Math.abs(n[r+2]-t)<9&&n[r+1]>-5)return!0}}return!1}function ah(i=6){for(let t=0;t<i&&Xi.length<40;t++){let e=null;for(let s=0;s<30&&!e;s++){let r=Math.random()*6.28,o=35+Math.random()*70,a=it.pos.x+Math.cos(r)*o,l=it.pos.z+Math.sin(r)*o;(ct.onLand(a,l)||Math.hypot(it.pos.x,it.pos.z)>1400)&&ct.solidAt(a,3,l)===null&&ct.solidAt(a,9,l)===null&&!Ev(a,l)&&(e=new S(a,0,l))}if(!e)continue;let n=Sv();n.position.copy(e),yt.add(n),Xi.push({m:n,pos:e,yaw:Math.random()*6.28,turn:0,t:Math.random()*10,dead:!1,v:new S,spin:new S,rest:0}),D.burst(e.clone().setY(4),14,30,"cyan",1.2),D.addRing(e.clone().setY(.5),6741503,10,.5)}at.select(),ih()}function ih(){let i=te("dum");i&&(i.textContent=`\u0E14\u0E31\u0E21\u0E21\u0E35\u0E48 ${Xi.filter(t=>!t.dead).length} \u0E15\u0E31\u0E27 \xB7 \u0E25\u0E49\u0E21\u0E41\u0E25\u0E49\u0E27 ${Xp}`)}function bv(i,t,e=40){if(i.dead)return;i.dead=!0,Xp++;let n=i.pos.clone().sub(t);n.y=0,n.lengthSq()<.01&&n.set(Math.random()-.5,0,Math.random()-.5),n.normalize(),i.v.set(n.x*e,25+e*.4,n.z*e),i.spin.set((Math.random()-.5)*14,0,(Math.random()-.5)*14),i.pos.y=Math.max(i.pos.y,1),D.burst(i.pos.clone().setY(i.pos.y+6),16,50,"fire",1.4),at.small(.5),ih()}function Ar(i,t){for(let e of Xi)!e.dead&&i(e)&&bv(e,Us,t)}var Us=new S;{let i=ct.blast.bind(ct),t=ct.shockBand.bind(ct),e=ct.pull.bind(ct),n=ct.fold.bind(ct),s=ct.slam.bind(ct),r=ct.snap.bind(ct);ct.blast=(o,a,l)=>(Us=o,Ar(c=>Math.hypot(c.pos.x-o.x,c.pos.y+3-o.y,c.pos.z-o.z)<a*1.1+4,l),Gi.blast(o,a),i(o,a,l)),ct.shockBand=(o,a,l,c,h)=>(Us=o,Ar(u=>{let d=Math.hypot(u.pos.x-o.x,u.pos.z-o.z);return d>=a-4&&d<=l+4},h*.6),Gi.band(o,a,l,c),t(o,a,l,c,h)),ct.pull=(o,a,l,c,h,u)=>(Us=o,Ar(d=>Math.hypot(d.pos.x-o.x,d.pos.z-o.z)<a*.8,20),Gi.disc(o,a*.8,Math.min(1,l*1.2)),e(o,a,l,c,h,u)),ct.fold=(o,a)=>(Us=o,Ar(l=>Math.hypot(l.pos.x-o.x,l.pos.z-o.z)<a,30),Gi.disc(o,a,.5),n(o,a)),ct.slam=(o,a,l)=>(Us=o,Ar(c=>Math.hypot(c.pos.x-o.x,c.pos.z-o.z)<a,30),Gi.disc(o,a,.5),s(o,a,l)),ct.snap=(o,a,l)=>(Us=o,Ar(c=>Math.hypot(c.pos.x-o.x,c.pos.z-o.z)<a&&Math.random()<l,6),Gi.disc(o,a,l),r(o,a,l))}function Tv(i){for(let t=Xi.length-1;t>=0;t--){let e=Xi[t],n=e.m.userData;if(e.t+=i,e.dead)e.v.y-=90*i,e.pos.addScaledVector(e.v,i),e.pos.y<=.5&&e.v.y<0&&(e.pos.y=.5,e.v.y*=-.25,e.v.x*=.6,e.v.z*=.6,e.spin.multiplyScalar(.5),Math.abs(e.v.y)<4&&(e.v.set(0,0,0),e.spin.set(0,0,0))),e.m.rotation.x+=e.spin.x*i,e.m.rotation.z+=e.spin.z*i,e.m.position.copy(e.pos),e.rest+=i,e.rest>4&&(e.m.position.y-=(e.rest-4)*4),e.rest>6&&(yt.remove(e.m),Xi.splice(t,1),ih());else{e.turn-=i,e.turn<=0&&(e.turn=1.5+Math.random()*3,e.yaw+=(Math.random()-.5)*2.5);let s=9,r=e.pos.x+Math.sin(e.yaw)*s*i,o=e.pos.z+Math.cos(e.yaw)*s*i;(ct.onLand(r,o)||Math.hypot(r,o)>1400)&&ct.solidAt(r,3,o)===null&&ct.solidAt(r,9,o)===null?(e.pos.x=r,e.pos.z=o):(e.yaw+=2.2+Math.random(),e.turn=1);let a=Math.sin(e.t*8)*.7;n.legL.rotation.x=a,n.legR.rotation.x=-a,n.armL.rotation.x=-a,n.armR.rotation.x=a,e.m.position.copy(e.pos),e.m.rotation.set(0,e.yaw,0),Math.hypot(e.pos.x-it.pos.x,e.pos.z-it.pos.z)>900&&(yt.remove(e.m),Xi.splice(t,1),ih())}}}var lh=[1.5,3.4,4.6],wv=[4,3,1],qp=!1,Xu=0,Dp=0;function Rv(i){if(!qp||!pe||(Xu-=i,Xu>0))return;Xu=.04,Dp^=1;let t=nn&&F&&F.alive?Nr():ee.clone().add(new S((Math.random()-.5)*14,0,(Math.random()-.5)*14));D.addBolt(ge.handPos(Dp),t,wv,.05,0,.004,.7),ct.blast(t,6.5,34),D.burst(t,3,40,"gold",.6),D.add.emit(t.x,t.y,t.z,0,0,0,.08,6,1,[4,3,1],[1,.4,0],1,0,0),D.doShake(.08),F&&F.alive&&F.contains(t,14)&&F.damage(30,t),Math.random()<.35&&at.small(.25)}var Zc=[];function Av(){let i=ee.clone(),t=nn;for(let e=0;e<14;e++)en(e*.07,()=>{let n=t&&F&&F.alive?Nr():fs(i.x+(Math.random()-.5)*150,i.z+(Math.random()-.5)*150),s=e%2?1:-1,r=ge.handPos(e%2).add(new S(0,3,0));Zc.push({p:r,tgt:n,v:new S(s*60+(Math.random()-.5)*40,130+Math.random()*60,(Math.random()-.5)*60),t:0}),at.whoosh(.3)})}function Cv(i){for(let t=Zc.length-1;t>=0;t--){let e=Zc[t];e.t+=i;let n=e.tgt.clone().sub(e.p),s=n.length();n.normalize().multiplyScalar(340),e.v.lerp(n,Math.min(1,i*(1.5+e.t*5))),e.p.addScaledVector(e.v,i),D.add.emit(e.p.x,e.p.y,e.p.z,0,0,0,.12,3,.5,[4,2.4,.8],[1,.3,0],1,0,0);let r=.5;D.smoke.emit(e.p.x,e.p.y,e.p.z,(Math.random()-.5)*4,(Math.random()-.5)*4,(Math.random()-.5)*4,1.4,2,8,[r,r,r],[r*.6,r*.6,r*.6],.5,.5,0),(s<9||e.t>4||ct.solidAt(e.p.x,e.p.y,e.p.z)!==null)&&(ze(e.p.clone(),17,64,"fire",!1),F&&F.alive&&F.contains(e.p,8)&&F.damage(230,e.p),at.small(.5*Ri(e.p)),Zc.splice(t,1))}}var Jc=[];function Iv(){let i=Math.random()*3.14,t=new S(Math.cos(i),0,Math.sin(i)),e=ee.clone(),n=new et(new ce(1,1,1,16,1,!0),new At({color:new nt(1.6,3.4,4.6),transparent:!0,opacity:.9,blending:Yt,depthWrite:!1,side:Jt}));n.scale.set(5,900,5),n.visible=!1,yt.add(n);let s=new et(new Ne(1,1).rotateX(-Math.PI/2),new At({color:new nt(.4,1.2,1.8),transparent:!0,opacity:.6,blending:Yt,depthWrite:!1}));s.scale.set(280,1,10),s.position.set(e.x,Math.max(e.y,0)+1.5,e.z),s.rotation.y=-i,yt.add(s),Jc.push({c:e,dir:t,col:n,warn:s,t:0,ph:0,hit:0}),at.charge(1,.9)}function Pv(i){for(let t=Jc.length-1;t>=0;t--){let e=Jc[t];if(e.t+=i,e.t<1){e.warn.material.opacity=.3+Math.sin(e.t*30)*.3;continue}e.col.visible||(e.col.visible=!0,yt.remove(e.warn),D.flash(.3,"#cfeaff"),at.boom(3,1));let n=Math.min(1,(e.t-1)/2.2),s=fs(e.c.x+e.dir.x*(n-.5)*280,e.c.z+e.dir.z*(n-.5)*280);e.col.position.set(s.x,s.y+450,s.z),e.col.scale.x=e.col.scale.z=4+Math.sin(e.t*40)*1,ct.blast(s,19,72),ze(s.clone(),12,40,"cyan",!1),D.addBolt(new S(s.x,s.y+25,s.z),s,lh,.1,0,.3,1),D.doShake(.6),D.flashLight(s,6741503,300,.1);for(let r=0;r<6;r++)D.add.emit(s.x+(Math.random()-.5)*14,s.y+1,s.z+(Math.random()-.5)*14,(Math.random()-.5)*40,15+Math.random()*25,(Math.random()-.5)*40,.8,3,.2,[1.5,3.4,4.6],[.2,.5,1],.9,.5,30);F&&F.alive&&F.contains(s,20)&&(e.hit-=i,e.hit<=0&&(e.hit=.1,F.damage(320,s))),e.t>3.4&&(yt.remove(e.col),Jc.splice(t,1))}}var $c=[];function Lv(){let i=[];for(let t=0;t<5;t++){let e=new xe,n=new et(new le(1.1,10,8),new Bt({color:14673906,metalness:1,roughness:.2})),s=new et(new le(.5,8,8),new At({color:new nt(1.5,3.4,4.6)}));s.position.z=.9,e.add(n,s);let r=new et(new Be(1.7,.12,6,20),new At({color:new nt(1.5,3.4,4.6)}));r.rotation.x=Math.PI/2,e.add(r),yt.add(e),i.push({g:e,a:t/5*6.28,tick:Math.random()*.4})}$c.push({group:i,t:0,dur:9,c:ee.clone(),onB:nn}),D.addRing(it.pos.clone(),6741503,40,.6),at.charge(.8,.8)}function Dv(i){for(let t=$c.length-1;t>=0;t--){let e=$c[t];e.t+=i;let n=e.t>e.dur-.6;for(let s of e.group)if(s.a+=i*1.8,s.g.position.set(it.pos.x+Math.cos(s.a)*16,it.pos.y+9+Math.sin(s.a*2)*3,it.pos.z+Math.sin(s.a)*16),s.g.rotation.y+=i*4,s.tick-=i,s.tick<=0&&!n){s.tick=.3+Math.random()*.2;let r=e.onB&&F&&F.alive?Nr():fs(ee.x+(Math.random()-.5)*160,ee.z+(Math.random()-.5)*160);D.addBolt(s.g.position.clone(),r,lh,.12,0,.03,1.2),ct.blast(r,10,42),D.explosion(r,6,"cyan",{noRing:!0}),F&&F.alive&&F.contains(r,12)&&F.damage(90,r),at.zap(.2*Ri(r))}if(e.t>=e.dur){for(let s of e.group)yt.remove(s.g),D.burst(s.g.position,10,30,"cyan",1);$c.splice(t,1)}}}function Nv(){let i=new S(_n.x,0,_n.z).normalize(),t=ee.clone();for(let e=0;e<14;e++){let n=fs(t.x+i.x*(e-6.5)*20+(Math.random()-.5)*8,t.z+i.z*(e-6.5)*20+(Math.random()-.5)*8),s=new S(n.x-i.x*40,n.y+330,n.z-i.z*40);en(e*.11,()=>{D.addBolt(s,n,[4,2.2,.6],.3,0,.01,1.6),at.whoosh(.25)}),en(e*.11+.3,()=>{ze(n.clone(),28,88,"fire",e===13),F&&F.alive&&F.contains(n,14)&&F.damage(420,n)})}D.addBolt(new S(t.x-i.x*500,t.y+360,t.z-i.z*500),new S(t.x+i.x*500,t.y+360,t.z+i.z*500),lh,1.6,0,0,.8)}var Kc=[];function Uv(){let i=(n,s)=>new et(new ce(n,n,1,16,1,!0),new At({color:new nt(1.6,3.4,4.6),transparent:!0,opacity:s,blending:Yt,depthWrite:!1,side:Jt})),t=i(2.6,.95),e=i(6,.35);t.visible=e.visible=!1,yt.add(t,e),Kc.push({a:t,b:e,t:0,tick:0,onB:nn}),at.charge(1.3,1),D.flash(.2,"#aef")}function Fv(i){for(let t=Kc.length-1;t>=0;t--){let e=Kc[t];e.t+=i;let n=ge.handPos(2).add(new S(0,1.2,0)),s=Math.min(1,e.t/1.3);if(e.t<1.3){D.add.emit(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,n.z+(Math.random()-.5)*8,0,0,0,.3,2+s*3,.5,lh,[.2,.5,1],.9,0,0),D.flashLight(n,6741503,80*s,.1),D.doShake(.2*s);continue}let r=e.onB&&F&&F.alive?F.pos.clone():ee.clone(),o=r.clone().sub(n),a=o.length();o.normalize();for(let l of[e.a,e.b])l.visible=!0,l.position.copy(n).addScaledVector(o,a/2),l.scale.set(1+Math.sin(e.t*50)*.12,a,1+Math.sin(e.t*50)*.12),l.quaternion.setFromUnitVectors(new S(0,1,0),o);e.tick-=i,e.tick<=0&&(e.tick=.05,ct.blast(r,22,80),D.explosion(r,11,"cyan",{noRing:!0}),D.flashLight(r,8969727,400,.1),Math.random()<.4&&D.addRing(new S(r.x,r.y+1,r.z),8969727,40,.4),F&&F.alive&&F.contains(r,20)&&F.damage(150,r)),D.doShake(.9),Math.random()<.15&&at.zap(.5),e.t>3.4&&(yt.remove(e.a,e.b),Kc.splice(t,1))}}var Yp=!1,qu=0,Cr=0;function Os(i,t=3,e=14){for(let n=0;n<t;n++)D.smoke.emit(i.x+(Math.random()-.5)*6,i.y+(Math.random()-.5)*6,i.z+(Math.random()-.5)*6,(Math.random()-.5)*14,4+Math.random()*12,(Math.random()-.5)*14,2.2,e*.4,e,[.015,.015,.015*1.6],[0,0,0],.95,.5,0)}var Rc=[];function Bv(i){for(let e=Rc.length-1;e>=0;e--){let n=Rc[e];n.t+=i;let s=n.R;n.R=44*Math.min(1,n.t/.55),ct.shockBand(n.c,s-2,n.R+3,140,38);for(let r=0;r<6;r++){let o=Math.random()*6.28;Os(new S(n.c.x+Math.cos(o)*n.R,3,n.c.z+Math.sin(o)*n.R),1,12)}n.t>=.55&&Rc.splice(e,1)}if(!Yp||!pe||(qu-=i,qu>0))return;qu=.2;let t=ee.clone();t.y=Math.max(t.y,1)+1,Rc.push({c:t,t:0,R:0}),D.addRing(t.clone(),13154559,44,.55),D.addRing(t.clone(),4202656,30,.45),D.doShake(.45),at.small(.35),F&&F.alive&&F.contains(t,40)&&F.damage(70,t)}var Pr=[];function Ov(i){for(let t=Pr.length-1;t>=0;t--){let e=Pr[t];e.t+=i;let n=e.t>e.life;if(e.kind==="wisp"){e.base.addScaledVector(e.dir,380*i);let l=Math.max(0,5-e.t*2.5)+1.2;e.p.copy(e.base).addScaledVector(e.side,Math.cos(e.t*14+e.ph)*l).addScaledVector(e.up,Math.sin(e.t*14+e.ph)*l)}else e.p.addScaledVector(e.v,i);let s=e.p;if(e.kind==="orb")D.add.emit(s.x,s.y,s.z,0,0,0,.22,4.5,.5,[4,3,1.2],[1,.5,.1],1,0,0),D.add.emit(s.x,s.y,s.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.3,1.5,.1,[3.4,2.4,.8],[1,.4,0],.9,1,0);else if(e.kind==="wisp")for(let l=0;l<2;l++)D.add.emit(s.x,s.y,s.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,.35,3,.2,[3.6,.5,1.1],[.5,0,.1],.9,1,0);else D.add.emit(s.x,s.y,s.z,0,0,0,.18,2.6,.3,e.c?[3.6,2.6,.6]:[3.4,1,3.8],[.4,.1,.6],1,0,0);let r=s.y<=1,o=!r&&ct.solidAt(s.x,s.y,s.z)!==null,a=F&&F.alive&&F.contains(s,2);(r||o||a||n)&&((!n||e.kind==="wisp")&&(e.kind==="orb"?(ct.blast(s,10,44),D.explosion(s,6,"gold",{noRing:!0}),D.flashLight(s,16760912,90,.1),a&&F.damage(55,s)):e.kind==="wisp"?(ct.blast(s,11,46),D.explosion(s,6,"crimson",{noRing:!0}),D.flashLight(s,16719952,90,.1),a&&F.damage(60,s)):(ct.blast(s,9,52),D.explosion(s,5,"violet",{noRing:!0}),a&&F.damage(42,s)),Math.random()<.4&&at.small(.3*Ri(s))),Pr.splice(t,1))}}function zv(){let i=new S(_n.x,0,_n.z).normalize(),t=new S(it.pos.x,0,it.pos.z).addScaledVector(i,30),e=380,n=Math.atan2(i.x,i.z),s=(h,u)=>{let d=new et(new Ne(e,h),new At({color:new nt(u,u*.9,u*1.4),transparent:!0,opacity:1,blending:Yt,depthWrite:!1,side:Jt}));return d.position.copy(t).addScaledVector(i,e/2).setY(Math.max(it.pos.y,60)),d.rotation.y=n+Math.PI/2,yt.add(d),d},r=s(2.2,3.2),o=s(14,.7);at.whoosh(1),D.flash(.25,"#e0d8ff");let a=performance.now(),l=()=>{let h=(performance.now()-a)/900;if(h>=1){yt.remove(r,o);return}r.material.opacity=1-h,o.material.opacity=1-h,o.scale.y=1+h*3,requestAnimationFrame(l)};l();let c=[];for(let h=0;h<=28;h++){let u=t.clone().addScaledVector(i,h*e/28);en(.35+h*.015,()=>{let d=u.clone().setY(55);ct.blast(d,44,95),Os(new S(u.x,20,u.z),4,20),D.explosion(new S(u.x,10,u.z),9,"violet",{noRing:!0}),D.doShake(.6),F&&F.alive&&F.contains(d,20)&&!c.length&&(c.push(1),F.damage(3200,d))})}en(.35,()=>{at.boom(4,1),D.doShake(2)})}var Qc=[];function Hv(){Qc.push({c:it.pos.clone(),t:0,dur:4.5,tick:0,hit:!1}),D.addRing(new S(it.pos.x,1,it.pos.z),9072895,320,4.5),at.rumble(4.5,.9),D.flash(.3,"#b8a8ff")}function kv(i){for(let t=Qc.length-1;t>=0;t--){let e=Qc[t];e.t+=i,e.tick-=i;let n=320*Math.min(1,e.t/e.dur);if(e.tick<=0){e.tick=.12,ct.snap(e.c,n,.045);for(let s=0;s<6;s++){let r=Math.random()*6.28,o=Math.random()*n;Os(new S(e.c.x+Math.cos(r)*o,8+Math.random()*40,e.c.z+Math.sin(r)*o),1,22)}D.doShake(.4)}F&&F.alive&&!e.hit&&Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)<n+F.R*.5&&(e.hit=!0,F.damage(1500,F.pos)),e.t>=e.dur&&Qc.splice(t,1)}}function Zp(i){ge.root.traverse(t=>{t.isMesh&&t.material&&t.material.isMeshStandardMaterial&&(t.material.transparent=i,t.material.opacity=i?.35:1,t.material.needsUpdate=!0)})}function Vv(){Cr=4.5,qi=4.5,Zp(!0),D.flash(.3,"#201030"),D.burst(it.pos,30,60,"violet",2),Os(it.pos,12,28),at.whoosh(1),at.charge(.6,.7)}function Gv(i){Cr<=0||(Cr-=i,qi=Math.max(qi,Cr>0?.2:0),Math.random()<.8&&Os(it.pos,1,14),Math.random()<.3&&D.add.emit(it.pos.x,it.pos.y,it.pos.z,(Math.random()-.5)*20,(Math.random()-.5)*20,(Math.random()-.5)*20,.5,2,.2,[1.6,1.4,3],[.2,.1,.6],.8,1,0),Cr<=0&&(Zp(!1),D.burst(it.pos,20,50,"violet",1.6)))}var jc=[];function Wv(){let i=ee.clone(),t=new S(i.x,Math.max(i.y,0)+170,i.z),e=new xe;e.add(new et(new le(20,24,18),new At({color:0})));let n=new et(new Be(24,1.6,8,48),new At({color:new nt(3.4,3,4.6)}));e.add(n);let s=new et(new Be(31,.8,8,48),new At({color:new nt(1.6,1.2,3)}));s.rotation.x=1.2,e.add(s),e.position.copy(t),e.scale.setScalar(.1),yt.add(e),jc.push({g:e,ring:n,ring2:s,pos:t,c:i,t:0,dur:6,tick:0,onB:nn}),at.charge(1.5,1),at.rumble(5,.8)}function Xv(i){for(let t=jc.length-1;t>=0;t--){let e=jc[t];if(e.t+=i,e.g.scale.setScalar(Math.min(1,e.t/.8)*(e.t>e.dur-.6?Math.max(0,(e.dur-e.t)/.6):1)+.001),e.ring.rotation.z+=i*2,e.ring2.rotation.z-=i*3,e.ring.rotation.x=Math.sin(e.t)*.3,D.flashLight(e.pos,11176191,200,.1),Os(e.pos,1,24),D.doShake(.3),e.tick-=i,e.tick<=0&&e.t>.8&&e.t<e.dur-.6){e.tick=.1;let n=e.onB&&F&&F.alive?Nr():fs(e.c.x+(Math.random()-.5)*220,e.c.z+(Math.random()-.5)*220);D.addBolt(e.pos,n,[3.2,2.6,4.6],.18,0,.02,3),D.addBolt(e.pos,n,[.4,.2,1.2],.3,0,.1,5),ze(n.clone(),16,62,"violet",!1),Os(n,3,18),F&&F.alive&&F.contains(n,12)&&F.damage(380,n),at.zap(.3*Ri(n))}e.t>=e.dur&&(yt.remove(e.g),jc.splice(t,1))}}var th=[];function qv(){let i=it.pos.clone(),t=new et(new le(1,36,24),new At({color:0,transparent:!0,opacity:.88,side:Jt}));t.position.copy(i),yt.add(t);let e=new et(new le(1,36,24),new At({color:new nt(1.2,1,2.4),transparent:!0,opacity:.35,blending:Yt,depthWrite:!1,side:Oe}));e.position.copy(i),yt.add(e),th.push({c:i,m:t,rim:e,t:0,dur:2.8,maxR:360,tick:0,hit:!1}),at.charge(1.5,1),at.rumble(4,1),D.flash(.5,"#150020"),D.doShake(2)}function Yv(i){for(let t=th.length-1;t>=0;t--){let e=th[t];e.t+=i;let n=Math.min(1,e.t/e.dur),s=e.maxR*(1-(1-n)**2),r=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.8):1;if(e.m.scale.setScalar(Math.max(1,s*.97)),e.rim.scale.setScalar(Math.max(1,s*1.02)),e.m.material.opacity=.88*r,e.rim.material.opacity=.35*r,e.tick-=i,e.tick<=0&&e.t<=e.dur){e.tick=.07;let o=ct.snap(e.c,s,1);en(.4,()=>{for(let[a,l]of o)a.state[l]===1&&a.kill(l)}),D.addRing(new S(e.c.x,1,e.c.z),11575551,s,.3)}D.doShake(1.2*(1-n)+.2),F&&F.alive&&!e.hit&&Math.hypot(F.pos.x-e.c.x,F.pos.z-e.c.z)<s+F.R*.5&&(e.hit=!0,F.damage(7e3,F.pos)),e.t>=e.dur+.8&&(yt.remove(e.m,e.rim),th.splice(t,1))}}function sh(i){pe&&(Ir[i]>0||(Ir[i]=di[i].cd,ge.setCasting(!0,di[i].col),Xo=.7,Jp[Jn][i]?.()))}var Xo=0,Jp=[[null,TM,AM,IM,PM,DM],[null,FM,OM,HM,VM,WM],[null,YM,JM,KM,jM,ev],[null,sv,av,cv,hv,uv],[null,pv,gv,_v,yv,Mv],[null,Av,Iv,Lv,Nv,Uv],[null,zv,Hv,Vv,Wv,qv]],eh=[],Zv=Ap({fx:D,city:ct,sfx:at,P:it,look:_n,scene:yt,explode:(...i)=>ze(...i),later:en,vol:Ri,gaim:()=>ee,gboss:()=>F,aimBoss:()=>nn,bossPoint:Nr,groundPoint:fs,hand:i=>ge.handPos(i),setInv:i=>{qi=Math.max(qi,i)},ups:eh}),Jv=[{col:[2.6,.8,3.6],hex:11559167,pal:"violet"},{col:[3.4,2.4,.7],hex:16762960,pal:"gold"},{col:[1.6,2.6,4.4],hex:8961023,pal:"bolt"},{col:[3.6,.5,1.1],hex:16724064,pal:"crimson"},{col:[3.4,1,3.6],hex:12607743,pal:"violet"},{col:[1.5,3.4,4.6],hex:6741503,pal:"cyan"},{col:[1.6,1,3.2],hex:11575551,pal:"violet"}],_e=(i,t,e,n,s,r,o)=>{let a=Jv[i];Lr[i].powers.push({name:e,th:n,icon:s,cd:r,col:a.col}),Jp[i].push(Zv[t]({...a,...o}))};_e(0,"vortex","Abyss Maelstrom","\u0E1E\u0E32\u0E22\u0E38\u0E27\u0E31\u0E07\u0E27\u0E19\u0E41\u0E2B\u0E48\u0E07\u0E40\u0E2B\u0E27\u0E25\u0E36\u0E01 \u0E14\u0E39\u0E14\u0E15\u0E36\u0E01\u0E02\u0E36\u0E49\u0E19\u0E1F\u0E49\u0E32\u0E41\u0E25\u0E49\u0E27\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14","\u{1F300}",12,{R:120,dur:4.2,str:1.2});_e(0,"dash","Shadow Step","\u0E1E\u0E38\u0E48\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E40\u0E07\u0E32 \u0E17\u0E30\u0E25\u0E38\u0E15\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E19\u0E27\u0E22\u0E32\u0E27","\u27A4",5,{spd:760,dur:.38,R:16,F:62,dmg:1800});_e(0,"comet","Void Comet","\u0E14\u0E32\u0E27\u0E2B\u0E32\u0E07\u0E41\u0E2B\u0E48\u0E07\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E15\u0E01\u0E43\u0E2A\u0E48\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22","\u2604",14,{R:90,F:145,spd:380,size:17});_e(0,"cone","Rift Wave","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E23\u0E2D\u0E22\u0E41\u0E22\u0E01\u0E1E\u0E38\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07\u0E15\u0E23\u0E07\u0E2B\u0E19\u0E49\u0E32","\u25E2",8,{len:320,half:.9,R:24,F:88,dmg:1500});_e(1,"seekers","Dimension Blades","\u0E43\u0E1A\u0E21\u0E35\u0E14\u0E21\u0E34\u0E15\u0E34 14 \u0E40\u0E25\u0E48\u0E21\u0E19\u0E33\u0E27\u0E34\u0E16\u0E35\u0E1F\u0E31\u0E19\u0E40\u0E1B\u0E49\u0E32","\u2702",7,{n:14,R:17,F:62,dmg:240,spd:340});_e(1,"dash","Astral Step","\u0E27\u0E32\u0E23\u0E4C\u0E1B\u0E1C\u0E48\u0E32\u0E19\u0E2D\u0E27\u0E01\u0E32\u0E28 \u0E1E\u0E38\u0E48\u0E07\u0E1F\u0E31\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2A\u0E49\u0E19\u0E41\u0E2A\u0E07\u0E17\u0E2D\u0E07","\u27A4",5,{spd:760,dur:.38,R:16,F:62,dmg:1800});_e(1,"orbit","Cosmic Orrery","\u0E14\u0E32\u0E27\u0E40\u0E04\u0E23\u0E32\u0E30\u0E2B\u0E4C\u0E08\u0E33\u0E25\u0E2D\u0E07 6 \u0E14\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23\u0E22\u0E34\u0E07\u0E40\u0E1B\u0E49\u0E32","\u{1FA90}",13,{n:6,dur:9,period:.32,R:11,F:46,dmg:90,rad:16});_e(1,"rain","Starfall Rain","\u0E1D\u0E19\u0E14\u0E32\u0E27\u0E15\u0E01\u0E17\u0E2D\u0E07\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19","\u2726",9,{n:28,rad:200,dur:2.8,R:22,F:76,dmg:300});_e(2,"line","Lightning Road","\u0E16\u0E19\u0E19\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E1C\u0E48\u0E32\u0E22\u0E32\u0E27\u0E44\u0E1B\u0E02\u0E49\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32","\u26A1",7,{n:24,gap:15,R:26,F:90,dmg:1500});_e(2,"comet","Valkyrie Strike","\u0E2B\u0E2D\u0E01\u0E1F\u0E49\u0E32\u0E02\u0E19\u0E32\u0E14\u0E22\u0E31\u0E01\u0E29\u0E4C\u0E1B\u0E31\u0E01\u0E25\u0E07\u0E08\u0E32\u0E01\u0E2A\u0E27\u0E23\u0E23\u0E04\u0E4C","\u2727",14,{R:85,F:140,spd:420,size:14});_e(2,"orbit","Static Orbs","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25\u0E44\u0E1F\u0E1F\u0E49\u0E32 5 \u0E25\u0E39\u0E01\u0E42\u0E04\u0E08\u0E23\u0E22\u0E34\u0E07\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34","\u25C9",12,{n:5,dur:9,period:.3,R:11,F:46,dmg:90,rad:15});_e(2,"sweep","Sky Cleaver","\u0E25\u0E33\u0E2A\u0E32\u0E22\u0E1F\u0E49\u0E32\u0E21\u0E2B\u0E36\u0E21\u0E32\u0E01\u0E27\u0E32\u0E14\u0E02\u0E49\u0E32\u0E21\u0E1F\u0E49\u0E32","\u25AE",16,{chg:.9,dur:2.8,w:3.4,R:22,F:82,dmg:160});_e(3,"vortex","Chaos Cyclone","\u0E1E\u0E32\u0E22\u0E38\u0E04\u0E32\u0E2D\u0E2D\u0E2A\u0E2A\u0E35\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E14\u0E39\u0E14\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E02\u0E49\u0E32\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E01\u0E25\u0E32\u0E07","\u{1F32A}",12,{R:125,dur:4.2,str:1.3});_e(3,"cone","Hex Fan","\u0E1E\u0E31\u0E14\u0E04\u0E25\u0E37\u0E48\u0E19\u0E40\u0E27\u0E17\u0E41\u0E14\u0E07\u0E2B\u0E25\u0E32\u0E22\u0E23\u0E30\u0E25\u0E2D\u0E01","\u25E3",8,{len:300,half:1,R:22,F:86,dmg:1500});_e(3,"comet","Blood Moon","\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E23\u0E48\u0E27\u0E07\u0E43\u0E2A\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07","\u25CF",14,{R:88,F:142,spd:370,size:16});_e(3,"rain","Crimson Rain","\u0E1D\u0E19\u0E40\u0E27\u0E17\u0E41\u0E14\u0E07\u0E16\u0E25\u0E48\u0E21\u0E17\u0E31\u0E49\u0E07\u0E22\u0E48\u0E32\u0E19","\u2602",9,{n:28,rad:200,dur:2.8,R:22,F:76,dmg:300});_e(4,"dash","Titan Charge","\u0E1E\u0E38\u0E48\u0E07\u0E0A\u0E19\u0E14\u0E49\u0E27\u0E22\u0E23\u0E48\u0E32\u0E07\u0E44\u0E17\u0E17\u0E31\u0E19 \u0E17\u0E30\u0E25\u0E27\u0E07\u0E17\u0E38\u0E01\u0E2D\u0E22\u0E48\u0E32\u0E07","\u27A4",6,{spd:700,dur:.45,R:26,F:80,dmg:2400});_e(4,"sweep","Gem Sweep","\u0E25\u0E33\u0E41\u0E2A\u0E07\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E01\u0E27\u0E32\u0E14\u0E01\u0E27\u0E49\u0E32\u0E07 6 \u0E2A\u0E35\u0E23\u0E27\u0E21","\u25AE",15,{chg:.8,dur:3,w:3.6,R:23,F:84,dmg:160});_e(4,"line","Cosmic Cleave","\u0E1F\u0E31\u0E19\u0E1C\u0E48\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E14\u0E34\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E48\u0E2D\u0E07\u0E22\u0E32\u0E27","\u2571",8,{n:26,gap:15,R:28,F:95,dmg:1600});_e(4,"nova","Infinity Pulse","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E1E\u0E25\u0E31\u0E07\u0E2D\u0E31\u0E0D\u0E21\u0E13\u0E35\u0E01\u0E23\u0E30\u0E08\u0E32\u0E22\u0E23\u0E2D\u0E1A\u0E15\u0E31\u0E27\u0E23\u0E30\u0E22\u0E30\u0E44\u0E01\u0E25","\u25CE",20,{maxR:340,dur:1.4,F:100,dmg:3500});_e(5,"cone","Repulsor Fan","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E23\u0E35\u0E1E\u0E31\u0E25\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E01\u0E23\u0E30\u0E41\u0E17\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E31\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E27\u0E49\u0E32\u0E07","\u25E2",7,{len:310,half:.9,R:23,F:86,dmg:1500});_e(5,"dash","Jet Dash","\u0E1E\u0E38\u0E48\u0E07\u0E14\u0E49\u0E27\u0E22\u0E40\u0E08\u0E47\u0E15\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E2A\u0E39\u0E07","\u27A4",5,{spd:800,dur:.38,R:16,F:60,dmg:1800});_e(5,"chain","Arc Storm","\u0E2D\u0E32\u0E23\u0E4C\u0E01\u0E44\u0E1F\u0E1F\u0E49\u0E32\u0E01\u0E23\u0E30\u0E42\u0E14\u0E14\u0E02\u0E49\u0E32\u0E21\u0E2D\u0E32\u0E04\u0E32\u0E23 20 \u0E04\u0E23\u0E31\u0E49\u0E07","\u26A1",10,{hops:20,rad:260,R:12,F:48,dmg:900});_e(5,"pillar","Ion Pillar","\u0E40\u0E2A\u0E32\u0E44\u0E2D\u0E2D\u0E2D\u0E19\u0E1E\u0E34\u0E06\u0E32\u0E15\u0E08\u0E32\u0E01\u0E27\u0E07\u0E42\u0E04\u0E08\u0E23","\u25AE",18,{R:62,F:125,chg:1.7,dmg:5e3});_e(6,"vortex","Night Tide","\u0E19\u0E49\u0E33\u0E02\u0E36\u0E49\u0E19\u0E41\u0E2B\u0E48\u0E07\u0E40\u0E07\u0E32 \u0E14\u0E39\u0E14\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E25\u0E07\u0E40\u0E2B\u0E27","\u{1F311}",13,{R:125,dur:4.4,str:1.3});_e(6,"rain","Umbra Rain","\u0E1D\u0E19\u0E40\u0E07\u0E32\u0E21\u0E37\u0E14\u0E23\u0E48\u0E27\u0E07\u0E17\u0E31\u0E48\u0E27\u0E22\u0E48\u0E32\u0E19","\u2602",9,{n:28,rad:200,dur:2.8,R:22,F:76,dmg:300});_e(6,"comet","Black Comet","\u0E14\u0E32\u0E27\u0E2B\u0E32\u0E07\u0E14\u0E33\u0E0A\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07","\u2604",14,{R:92,F:148,spd:380,size:17});_e(6,"pillar","Null Pillar","\u0E40\u0E2A\u0E32\u0E04\u0E27\u0E32\u0E21\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E25\u0E48\u0E32\u0E1E\u0E38\u0E48\u0E07\u0E08\u0E32\u0E01\u0E1F\u0E49\u0E32","\u25AE",18,{R:64,F:125,chg:1.7,dmg:5e3});td();Wi(0);addEventListener("keydown",i=>{Qe[i.code]=!0,i.code>="Digit1"&&i.code<="Digit9"&&Wi(+i.code.slice(5)-1),i.code==="Digit0"&&Wi(9),i.code==="KeyF"&&(Yo=Yo<1?1:.25,te("slowmo").style.opacity=Yo<1?1:0),i.code==="KeyR"&&location.reload(),i.code==="KeyN"&&oh((ed+1)%3),i.code==="KeyB"&&nd(),i.code==="KeyG"&&pe&&ah(6),i.code==="KeyH"&&pe&&rh((Jn+1)%Lr.length),i.code==="KeyQ"&&Wi((hi+di.length-1)%di.length),i.code==="KeyE"&&Wi((hi+1)%di.length),["Space","ControlLeft"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>{Qe[i.code]=!1});addEventListener("wheel",i=>{it.dist=pn.clamp(it.dist+i.deltaY*.02,8,60)});ln.domElement.addEventListener("mousedown",i=>{pe&&(Bs||ln.domElement.requestPointerLock?.(),i.button===0&&(Fs=!0,hi!==0&&sh(hi)),i.button===2&&sh((hi+1)%6===0?0:hi))});addEventListener("mouseup",i=>{i.button===0&&(Fs=!1)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mousemove",i=>{!pe||!Bs||(it.yaw-=i.movementX*.0022,it.pitch=pn.clamp(it.pitch-i.movementY*.0022,-1.3,1.3))});document.addEventListener("pointerlockchange",()=>{Bs=document.pointerLockElement===ln.domElement,pe&&(te("pause").style.display=Bs?"none":"flex")});function $p(){if(Cp(),rh(Np),pe=!0,Jo){Bs=!0;try{(document.documentElement.requestFullscreen?.()||Promise.resolve()).catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}}te("intro").style.display="none",te("hud").style.display="block",Jo||ln.domElement.requestPointerLock?.()}te("startBtn").onclick=$p;te("resume").onclick=()=>ln.domElement.requestPointerLock?.();var an={x:0,y:0,id:null,cx:0,cy:0},li={id:null,x:0,y:0};{let i=te("joy"),t=te("knob"),e={passive:!1},n=l=>{let c=l.clientX-an.cx,h=l.clientY-an.cy,u=52,d=Math.hypot(c,h);d>u&&(c*=u/d,h*=u/d),an.x=c/u,an.y=h/u,t.style.transform=`translate(${c}px,${h}px)`,Qe.ShiftLeft=Qe.ShiftLeft&&!1,d>u*1.25&&(Qe.ShiftLeft=!0)};i.addEventListener("touchstart",l=>{l.preventDefault();let c=l.changedTouches[0];an.id=c.identifier;let h=i.getBoundingClientRect();an.cx=h.left+h.width/2,an.cy=h.top+h.height/2,n(c)},e),ln.domElement.addEventListener("touchstart",l=>{if(l.preventDefault(),!pe)return;let c=l.changedTouches[0];li.id===null&&(li.id=c.identifier,li.x=c.clientX,li.y=c.clientY)},e),addEventListener("touchmove",l=>{for(let c of l.changedTouches)c.identifier===an.id?(l.preventDefault(),n(c)):c.identifier===li.id&&(l.preventDefault(),it.yaw-=(c.clientX-li.x)*.0055,it.pitch=pn.clamp(it.pitch-(c.clientY-li.y)*.0055,-1.3,1.3),li.x=c.clientX,li.y=c.clientY)},e);let r=l=>{for(let c of l.changedTouches)c.identifier===an.id&&(an.id=null,an.x=an.y=0,t.style.transform="",Qe.ShiftLeft=!1),c.identifier===li.id&&(li.id=null)};addEventListener("touchend",r),addEventListener("touchcancel",r);let o=(l,c,h)=>{let u=te(l);u.addEventListener("touchstart",f=>{f.preventDefault(),u.classList.add("down"),c()},e);let d=f=>{f.preventDefault(),u.classList.remove("down"),h()};u.addEventListener("touchend",d,e),u.addEventListener("touchcancel",d,e)};o("bFire",()=>{Fs=!0,hi!==0&&sh(hi)},()=>{Fs=!1}),o("bUp",()=>{Qe.Space=!0},()=>{Qe.Space=!1}),o("bDown",()=>{Qe.KeyC=!0},()=>{Qe.KeyC=!1}),o("bHero",()=>{pe&&rh((Jn+1)%Lr.length)},()=>{}),o("bBoss",()=>nd(),()=>{}),o("bDum",()=>{pe&&ah(6)},()=>{}),o("bTime",()=>oh((ed+1)%3),()=>{});let a=!1;o("bSlow",()=>{a=!a,Yo=a?.25:1,te("slowmo").style.opacity=a?1:0},()=>{}),document.addEventListener("gesturestart",l=>l.preventDefault())}var Se=te("mini").getContext("2d");function $v(){Se.fillStyle="#0d2a40",Se.fillRect(0,0,180,180);let t=180/1800,e=900,n=s=>(s+e)*t;Se.fillStyle="#3a3b40";for(let[s,r]of ct.cells)Se.fillRect(n(s-32),n(r-32),64*t+.6,64*t+.6);Se.fillStyle="#2d5a28",Se.fillRect(n(-96),n(-416),192*t,384*t),Se.fillStyle="#1b4a66";for(let s of ct.ponds)Se.beginPath(),Se.ellipse(n(s.x),n(s.z),s.rx*t,s.rz*t,0,0,7),Se.fill();for(let s of ct.buildings){let r=s.alive/s.count;Se.fillStyle=r>.95?"#7c8492":r>.5?"#c0603a":r>.05?"#e03a2a":"#2a1c1a",Se.fillRect(n(s.x0),n(s.z0),Math.max(1.3,s.w*t),Math.max(1.3,s.d*t))}F&&F.alive&&(Se.fillStyle="#f0f",Se.beginPath(),Se.arc(n(F.pos.x),n(F.pos.z),5,0,7),Se.fill()),Se.save(),Se.translate(n(it.pos.x),n(it.pos.z)),Se.rotate(-it.yaw),Se.fillStyle="#6ff",Se.beginPath(),Se.moveTo(0,-6),Se.lineTo(4,4),Se.lineTo(-4,4),Se.fill(),Se.restore()}var Kv=new xo,Yu=0,Zu=60,Ju=0;function Kp(){requestAnimationFrame(Kp);let i=Kv.getDelta(),t=Math.min(i,.05),e=t*(pe||window.__demo?Yo:.3);if(Op=14,pe){let l=new S(-Math.sin(it.yaw),0,-Math.cos(it.yaw)),c=new S(Math.cos(it.yaw),0,-Math.sin(it.yaw)),h=new S;if(Qe.KeyW&&h.add(l),Qe.KeyS&&h.sub(l),Qe.KeyD&&h.add(c),Qe.KeyA&&h.sub(c),h.lengthSq()>0&&h.normalize(),an.id!==null){let p=Math.min(1,Math.hypot(an.x,an.y)),x=l.clone().multiplyScalar(-an.y).addScaledVector(c,an.x);x.lengthSq()>0&&h.copy(x.normalize().multiplyScalar(p))}let u=Qe.ShiftLeft||Qe.ShiftRight;Fu=u?Fu+t:0,Rr=1+Math.pow(Math.min(1,Math.max(0,Fu-1.5)/5),2)*79;let d=u?120*Rr:42;h.multiplyScalar(d),Qe.Space&&(h.y+=46),(Qe.ControlLeft||Qe.KeyC)&&(h.y-=46),it.vel.lerp(h,Math.min(1,t*5));let f=it.pos.clone();for(let p of["x","y","z"]){let x=it.pos.clone();x[p]+=it.vel[p]*t,Cr>0||Rr>4||ct.solidAt(x.x,x.y+2,x.z)===null&&ct.solidAt(x.x,x.y+6,x.z)===null?f[p]=x[p]:it.vel[p]=0}f.y=Math.max(3,Math.min(Rr>4?1500:600,f.y)),f.x=Math.max(-Vi,Math.min(Vi,f.x)),f.z=Math.max(-Vi,Math.min(Vi,f.z)),it.pos.copy(f)}if(Gi.update(it.pos,t),pe){let l=te("coord");if(l){let c=Math.hypot(it.pos.x,it.pos.z)/1e3;l.textContent=`X ${(it.pos.x/1e3).toFixed(2)} km \xB7 Z ${(it.pos.z/1e3).toFixed(2)} km \xB7 \u0E2B\u0E48\u0E32\u0E07\u0E28\u0E39\u0E19\u0E22\u0E4C ${c.toFixed(1)} km`+(Rr>1.5?` \xB7 WARP ${Math.round(120*Rr)} \u0E21./\u0E27\u0E34`:"")+(Math.abs(it.pos.x)>Vi-50||Math.abs(it.pos.z)>Vi-50?" \xB7 \u0E02\u0E2D\u0E1A\u0E42\u0E25\u0E01":"")}}let n=Math.cos(it.pitch);_n.set(-Math.sin(it.yaw)*n,Math.sin(it.pitch),-Math.cos(it.yaw)*n);let s=new S(Math.cos(it.yaw),0,-Math.sin(it.yaw));Tc.copy(it.pos).add(new S(0,5.2,0)).addScaledVector(s,2.2);let r=pe?it.dist:60,o=Tc.clone().addScaledVector(_n,-r);if(pe){let l=_n.clone().multiplyScalar(-1),c=ct.raycast(Tc,l,r,1.5);c&&!c.ground&&o.copy(Tc).addScaledVector(l,Math.max(3,c.dist-1.5)),o.y=Math.max(1.5,o.y),Ge.position.copy(o);let h=D.shake;Ge.position.x+=(Math.random()-.5)*h,Ge.position.y+=(Math.random()-.5)*h,Ge.position.z+=(Math.random()-.5)*h,Ge.lookAt(Ge.position.clone().add(_n))}else{let l=performance.now()*6e-5;o.set(Math.sin(l)*130,70,120+Math.cos(l)*40),Ge.position.copy(o),Ge.lookAt(0,30,-20)}if(Ju-=t,pe&&Ju<=0){Ju=0;let l=ct.raycast(Ge.position.clone().addScaledVector(_n,r*.8),_n,1800,3),c=Ge.position.clone().addScaledVector(_n,r*.8),h=F&&F.alive?F.rayHit(c,_n):null;nn=!1,h!==null&&(!l||h<l.dist)?(ee=c.clone().addScaledVector(_n,h),Ku=!0,nn=!0):(Ku=!!l,ee=l?l.point:Ge.position.clone().addScaledVector(_n,500))}if(pe){Ir.forEach((c,h)=>{c>0&&(Ir[h]=Math.max(0,c-e))});let l=Fs&&di[hi].hold&&Bs!==!1;We.on=l&&Jn===0,Hp=l&&Jn===1,kp=l&&Jn===2,Vp=l&&Jn===3,Gp=l&&Jn===4,qp=l&&Jn===5,Yp=l&&Jn===6,window.__demo&&window.__demo.beam&&(We.on=!0),Xo>0&&(Xo-=t),ge.castTarget=Xo>0||l?1:0,!l&&Xo<=0&&ge.setCasting(!1),l&&ge.setCasting(!0,di[hi].col)}if(ge.root.position.copy(it.pos).add(new S(0,-3.2,0)),ge.update(e||1e-4,it.yaw+Math.PI,it.vel,ee),ge.root.updateMatrixWorld(!0),pe||window.__demo){SM(e),UM(e),qM(e),ZM(e),$M(e),QM(e),tv(e),nv(e),iv(e),rv(e),lv(e),dv(e),fv(e),mv(e),xv(e),Rv(e),Ov(e),Cv(e),Pv(e),Dv(e),Fv(e),Bv(e),kv(e),Gv(e),Xv(e),Yv(e),Tv(e),BM(e),zM(e),kM(e),GM(e),XM(e),RM(e),CM(e),LM(e),NM(e);for(let l=eh.length-1;l>=0;l--)eh[l](e)&&eh.splice(l,1);for(let l=Wo.length-1;l>=0;l--)if(Wo[l].t-=e,Wo[l].t<=0){let c=Wo.splice(l,1)[0].fn;c()}}for(let l of ct.fountains)if(Math.hypot(l.x-Ge.position.x,l.z-Ge.position.z)<350)for(let c=0;c<5;c++)D.add.emit(l.x+(Math.random()-.5)*2,5.5,l.z+(Math.random()-.5)*2,(Math.random()-.5)*5,10+Math.random()*6,(Math.random()-.5)*5,1.1,.9,.3,[.7,1.2,1.6],[.3,.6,1],.7,.3,14);if(pe){for(let l=ds.length-1;l>=0;l--){let c=ds[l];c.alive?c.update(e):(c.dispose(),ds.splice(l,1))}Bp(),F||(te("bossbar").style.display="none")}pe&&!Qu&&ui<Zo&&(ui=Math.min(Zo,ui+6*t)),ct.update(e),D.update(e),di.forEach((l,c)=>{let h=te("slot"+c).firstChild;h.style.height=(l.cd?Ir[c]/l.cd*100:0)+"%"}),Zu+=(1/Math.max(i,1e-4)-Zu)*.05;let a=ct.stats();te("pct").textContent=(a.pct*100).toFixed(1)+"%",te("bar").style.width=Math.min(100,a.pct*100*2.2)+"%",te("dest").textContent=a.destroyed.toLocaleString(),te("fps").textContent=Zu.toFixed(0),te("hpbar").style.width=ui/Zo*100+"%";{let l=te("vign");l.style.opacity=Math.max(0,parseFloat(l.style.opacity||"0")-t*1.2)}F&&F.alive&&(te("bhp").style.width=F.hp/F.maxHp*100+"%",te("bwarn").textContent=F.warn),Yu-=t,Yu<=0&&(Yu=.4,$v()),$u.position.copy(Ge.position),$u.frustumCulled=!1,Ko.render()}Kp();window.__g={far:Gi,hold(i){Fs=i},bosses:ds,spawnDummies:ah,dummies:Xi,setHero:rh,get hero(){return ge},get shield(){return ci},summonBoss:nd,get boss(){return F},hurtPlayer:Fp,applyTime:oh,P:it,city:ct,fx:D,cast:sh,select:Wi,explode:ze,setView(i,t,e){it.yaw=i,it.pitch=t,e&&(it.dist=e)},start:$p,get aim(){return ee},demo(i){window.__demo=i||{},pe=!0,te("intro").style.display="none",te("hud").style.display="block",Bs=!0}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
