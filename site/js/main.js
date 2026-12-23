(()=>{var zm=Object.defineProperty;var Bm=(n,e,t)=>e in n?zm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Te=(n,e,t)=>Bm(n,typeof e!="symbol"?e+"":e,t);var wd=0,ac=1,xd=2;var mr=1,_d=2,da=3,ls=0,In=1,$n=2,Cs=0,fa=1,rc=2,oc=3,lc=4,il=5;var ks=100,Sd=101,Md=102,Td=103,Ad=104,Ed=200,sl=201,Id=202,Cd=203,uc=204,gr=205,kd=206,Rd=207,Pd=208,Ld=209,Nd=210,Dd=211,Ud=212,Fd=213,Od=214,So=0,Mo=1,To=2,ra=3,Ao=4,Eo=5,Io=6,Co=7,cc=0,zd=1,Bd=2,Si=0,hc=1,dc=2,fc=3,pc=4,mc=5,gc=6,yc=7;var vc=300,Hi=301,us=302,yr=303,vr=304,ko=1e3,yi=1001,Ro=1002,jt=1003,al=1004;var bc=1005;var An=1006,Gd=1007;var Vi=1008;var On=1009,wc=1010,xc=1011,pa=1012,rl=1013,oi=1014,Xn=1015,li=1016,ol=1017,ll=1018,Rs=1020,_c=35902,Sc=35899,Mc=1021,Tc=1022,ui=1023,bi=1026,Mi=1027,Ac=1028,ul=1029,cs=1030,cl=1031;var hl=1033,br=33776,wr=33777,xr=33778,_r=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,yl=37492,vl=37496,bl=37488,wl=37489,Sr=37490,xl=37491,_l=37808,Sl=37809,Ml=37810,Tl=37811,Al=37812,El=37813,Il=37814,Cl=37815,kl=37816,Rl=37817,Pl=37818,Ll=37819,Nl=37820,Dl=37821,Ul=36492,Fl=36494,Ol=36495,zl=36283,Bl=36284,Mr=36285,Gl=36286;var Qa=2300,Po=2301,xo=2302,Zu=2303,Qu=2400,ec=2401,tc=2402;var Hd=3200;var Ec=0,Vd=1,ci="",Un="srgb",Ts="srgb-linear",er="linear",Et="srgb";var _o=7680;var Wd=519,qd=512,$d=513,Xd=514,Ic=515,Yd=516,jd=517,Cc=518,kc=519,Jd=35044;var Rc="300 es",Vn=2e3,tr=2001;function Gm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Vm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=nr("canvas");return n.style.display="block",n}var Yh={},oa=null;function Pc(...n){let e="THREE."+n.shift();oa?oa("log",e,...n):console.log(e,...n)}function Zd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Zd(n);let e="THREE."+n.shift();if(oa)oa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Zd(n);let e="THREE."+n.shift();if(oa)oa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vi(...n){let e=n.join(" ");e in Yh||(Yh[e]=!0,Ye(...n))}function Qd(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var ef={[So]:So,[To]:Io,[Ao]:Ao,[ra]:Eo,[Mo]:Mo,[Io]:To,[Co]:Co,[Eo]:ra},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cu=Math.PI/180,Lo=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Wm(n,e){return(n%e+e)%e}function ku(n,e,t){return(1-t)*n+t*e}function Hl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $m(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Oc=class Oc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var je=Oc,xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],u=i[s+1],h=i[s+2],v=i[s+3],f=a[r+0],g=a[r+1],y=a[r+2],w=a[r+3];if(v!==w||l!==f||u!==g||h!==y){let m=l*f+u*g+h*y+v*w;m<0&&(f=-f,g=-g,y=-y,w=-w,m=-m);let d=1-o;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);d=Math.sin(d*x)/E,o=Math.sin(o*x)/E,l=l*d+f*o,u=u*d+g*o,h=h*d+y*o,v=v*d+w*o}else{l=l*d+f*o,u=u*d+g*o,h=h*d+y*o,v=v*d+w*o;let x=1/Math.sqrt(l*l+u*u+h*h+v*v);l*=x,u*=x,h*=x,v*=x}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=v}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],u=i[s+2],h=i[s+3],v=a[r],f=a[r+1],g=a[r+2],y=a[r+3];return e[t]=o*y+h*v+l*g-u*f,e[t+1]=l*y+h*f+u*v-o*g,e[t+2]=u*y+h*g+o*f-l*v,e[t+3]=h*y-o*v-l*f-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(s/2),v=o(a/2),f=l(i/2),g=l(s/2),y=l(a/2);switch(r){case"XYZ":this._x=f*h*v+u*g*y,this._y=u*g*v-f*h*y,this._z=u*h*y+f*g*v,this._w=u*h*v-f*g*y;break;case"YXZ":this._x=f*h*v+u*g*y,this._y=u*g*v-f*h*y,this._z=u*h*y-f*g*v,this._w=u*h*v+f*g*y;break;case"ZXY":this._x=f*h*v-u*g*y,this._y=u*g*v+f*h*y,this._z=u*h*y+f*g*v,this._w=u*h*v-f*g*y;break;case"ZYX":this._x=f*h*v-u*g*y,this._y=u*g*v+f*h*y,this._z=u*h*y-f*g*v,this._w=u*h*v+f*g*y;break;case"YZX":this._x=f*h*v+u*g*y,this._y=u*g*v+f*h*y,this._z=u*h*y-f*g*v,this._w=u*h*v-f*g*y;break;case"XZY":this._x=f*h*v-u*g*y,this._y=u*g*v-f*h*y,this._z=u*h*y+f*g*v,this._w=u*h*v+f*g*y;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],u=t[2],h=t[6],v=t[10],f=i+o+v;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(a-u)*g,this._z=(r-s)*g}else if(i>o&&i>v){let g=2*Math.sqrt(1+i-o-v);this._w=(h-l)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(a+u)/g}else if(o>v){let g=2*Math.sqrt(1+o-i-v);this._w=(a-u)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+v-i-o);this._w=(r-s)/g,this._x=(a+u)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+r*o+s*u-a*l,this._y=s*h+r*l+a*o-i*u,this._z=a*h+r*u+i*l-s*o,this._w=r*h-i*o-s*l-a*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zc=class zc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*s-o*i),h=2*(o*t-a*s),v=2*(a*i-r*t);return this.x=t+l*u+r*v-o*h,this.y=i+l*h+o*u-a*v,this.z=s+l*v+a*h-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zc.prototype.isVector3=!0;var K=zc,Ru=new K,jh=new xi,Bc=class Bc{constructor(e,t,i,s,a,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u)}set(e,t,i,s,a,r,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],h=i[4],v=i[7],f=i[2],g=i[5],y=i[8],w=s[0],m=s[3],d=s[6],x=s[1],E=s[4],_=s[7],A=s[2],S=s[5],p=s[8];return a[0]=r*w+o*x+l*A,a[3]=r*m+o*E+l*S,a[6]=r*d+o*_+l*p,a[1]=u*w+h*x+v*A,a[4]=u*m+h*E+v*S,a[7]=u*d+h*_+v*p,a[2]=f*w+g*x+y*A,a[5]=f*m+g*E+y*S,a[8]=f*d+g*_+y*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*r*h-t*o*u-i*a*h+i*o*l+s*a*u-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],h=e[8],v=h*r-o*u,f=o*l-h*a,g=u*a-r*l,y=t*v+i*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return e[0]=v*w,e[1]=(s*u-h*i)*w,e[2]=(o*i-s*r)*w,e[3]=f*w,e[4]=(h*t-s*l)*w,e[5]=(s*a-o*t)*w,e[6]=g*w,e[7]=(i*l-u*t)*w,e[8]=(r*t-i*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*r+u*o)+r+e,-s*u,s*l,-s*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bc.prototype.isMatrix3=!0;var Ke=Bc,Pu=new Ke,Jh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Et&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Et&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:e,whitePoint:i,transfer:er,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var ut=Xm();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=nr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Bi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Lu(s[r].image)):a.push(Lu(s[r]))}else a=Lu(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var jm=0,Nu=new K,Sn=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,s=yi,a=An,r=Vi,o=ui,l=On,u=n.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Tr(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=vc;Sn.DEFAULT_ANISOTROPY=1;var Gc=class Gc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,u=l[0],h=l[4],v=l[8],f=l[1],g=l[5],y=l[9],w=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(v-w)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(v+w)<.1&&Math.abs(y+m)<.1&&Math.abs(u+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(u+1)/2,_=(g+1)/2,A=(d+1)/2,S=(h+f)/4,p=(v+w)/4,M=(y+m)/4;return E>_&&E>A?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=S/i,a=p/i):_>A?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=S/s,a=M/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=p/a,s=M/a),this.set(i,s,a,t),this}let x=Math.sqrt((m-y)*(m-y)+(v-w)*(v-w)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-y)/x,this.y=(v-w)/x,this.z=(f-h)/x,this.w=Math.acos((u+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gc.prototype.isVector4=!0;var zt=Gc,Do=class extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Sn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Do{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ir=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nl=class nl{constructor(e,t,i,s,a,r,o,l,u,h,v,f,g,y,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u,h,v,f,g,y,w,m)}set(e,t,i,s,a,r,o,l,u,h,v,f,g,y,w,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=u,d[6]=h,d[10]=v,d[14]=f,d[3]=g,d[7]=y,d[11]=w,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),a=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){let f=r*h,g=r*v,y=o*h,w=o*v;t[0]=l*h,t[4]=-l*v,t[8]=u,t[1]=g+y*u,t[5]=f-w*u,t[9]=-o*l,t[2]=w-f*u,t[6]=y+g*u,t[10]=r*l}else if(e.order==="YXZ"){let f=l*h,g=l*v,y=u*h,w=u*v;t[0]=f+w*o,t[4]=y*o-g,t[8]=r*u,t[1]=r*v,t[5]=r*h,t[9]=-o,t[2]=g*o-y,t[6]=w+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*h,g=l*v,y=u*h,w=u*v;t[0]=f-w*o,t[4]=-r*v,t[8]=y+g*o,t[1]=g+y*o,t[5]=r*h,t[9]=w-f*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*h,g=r*v,y=o*h,w=o*v;t[0]=l*h,t[4]=y*u-g,t[8]=f*u+w,t[1]=l*v,t[5]=w*u+f,t[9]=g*u-y,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,g=r*u,y=o*l,w=o*u;t[0]=l*h,t[4]=w-f*v,t[8]=y*v+g,t[1]=v,t[5]=r*h,t[9]=-o*h,t[2]=-u*h,t[6]=g*v+y,t[10]=f-w*v}else if(e.order==="XZY"){let f=r*l,g=r*u,y=o*l,w=o*u;t[0]=l*h,t[4]=-v,t[8]=u*h,t[1]=f*v+w,t[5]=r*h,t[9]=g*v-y,t[2]=y*v-g,t[6]=o*h,t[10]=w*v+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Km)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Zi.crossVectors(i,Nn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Zi.crossVectors(i,Nn)),Zi.normalize(),Xr.crossVectors(Nn,Zi),s[0]=Zi.x,s[4]=Xr.x,s[8]=Nn.x,s[1]=Zi.y,s[5]=Xr.y,s[9]=Nn.y,s[2]=Zi.z,s[6]=Xr.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],h=i[1],v=i[5],f=i[9],g=i[13],y=i[2],w=i[6],m=i[10],d=i[14],x=i[3],E=i[7],_=i[11],A=i[15],S=s[0],p=s[4],M=s[8],D=s[12],k=s[1],F=s[5],j=s[9],L=s[13],q=s[2],Q=s[6],ie=s[10],X=s[14],ae=s[3],$=s[7],re=s[11],_e=s[15];return a[0]=r*S+o*k+l*q+u*ae,a[4]=r*p+o*F+l*Q+u*$,a[8]=r*M+o*j+l*ie+u*re,a[12]=r*D+o*L+l*X+u*_e,a[1]=h*S+v*k+f*q+g*ae,a[5]=h*p+v*F+f*Q+g*$,a[9]=h*M+v*j+f*ie+g*re,a[13]=h*D+v*L+f*X+g*_e,a[2]=y*S+w*k+m*q+d*ae,a[6]=y*p+w*F+m*Q+d*$,a[10]=y*M+w*j+m*ie+d*re,a[14]=y*D+w*L+m*X+d*_e,a[3]=x*S+E*k+_*q+A*ae,a[7]=x*p+E*F+_*Q+A*$,a[11]=x*M+E*j+_*ie+A*re,a[15]=x*D+E*L+_*X+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],u=e[13],h=e[2],v=e[6],f=e[10],g=e[14],y=e[3],w=e[7],m=e[11],d=e[15],x=l*g-u*f,E=o*g-u*v,_=o*f-l*v,A=r*g-u*h,S=r*f-l*h,p=r*v-o*h;return t*(w*x-m*E+d*_)-i*(y*x-m*A+d*S)+s*(y*E-w*A+d*p)-a*(y*_-w*S+m*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(r*h-o*u)-i*(a*h-o*l)+s*(a*u-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],h=e[8],v=e[9],f=e[10],g=e[11],y=e[12],w=e[13],m=e[14],d=e[15],x=t*o-i*r,E=t*l-s*r,_=t*u-a*r,A=i*l-s*o,S=i*u-a*o,p=s*u-a*l,M=h*w-v*y,D=h*m-f*y,k=h*d-g*y,F=v*m-f*w,j=v*d-g*w,L=f*d-g*m,q=x*L-E*j+_*F+A*k-S*D+p*M;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/q;return e[0]=(o*L-l*j+u*F)*Q,e[1]=(s*j-i*L-a*F)*Q,e[2]=(w*p-m*S+d*A)*Q,e[3]=(f*S-v*p-g*A)*Q,e[4]=(l*k-r*L-u*D)*Q,e[5]=(t*L-s*k+a*D)*Q,e[6]=(m*_-y*p-d*E)*Q,e[7]=(h*p-f*_+g*E)*Q,e[8]=(r*j-o*k+u*M)*Q,e[9]=(i*k-t*j-a*M)*Q,e[10]=(y*S-w*_+d*x)*Q,e[11]=(v*_-h*S-g*x)*Q,e[12]=(o*D-r*F-l*M)*Q,e[13]=(t*F-i*D+s*M)*Q,e[14]=(w*E-y*A-m*x)*Q,e[15]=(h*A-v*E+f*x)*Q,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,u=a*r,h=a*o;return this.set(u*r+i,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+i,h*l-s*r,0,u*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,u=a+a,h=r+r,v=o+o,f=a*u,g=a*h,y=a*v,w=r*h,m=r*v,d=o*v,x=l*u,E=l*h,_=l*v,A=i.x,S=i.y,p=i.z;return s[0]=(1-(w+d))*A,s[1]=(g+_)*A,s[2]=(y-E)*A,s[3]=0,s[4]=(g-_)*S,s[5]=(1-(f+d))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(y+E)*p,s[9]=(m-x)*p,s[10]=(1-(f+w))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ti.copy(this);let u=1/r,h=1/o,v=1/l;return ti.elements[0]*=u,ti.elements[1]*=u,ti.elements[2]*=u,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=v,ti.elements[9]*=v,ti.elements[10]*=v,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Vn,l=!1){let u=this.elements,h=2*a/(t-e),v=2*a/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),y,w;if(l)y=a/(r-a),w=r*a/(r-a);else if(o===Vn)y=-(r+a)/(r-a),w=-2*r*a/(r-a);else if(o===tr)y=-r/(r-a),w=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=v,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Vn,l=!1){let u=this.elements,h=2/(t-e),v=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),y,w;if(l)y=1/(r-a),w=r/(r-a);else if(o===Vn)y=-2/(r-a),w=-(r+a)/(r-a);else if(o===tr)y=-1/(r-a),w=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=v,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nl.prototype.isMatrix4=!0;var Xt=nl,Xs=new K,ti=new Xt,Jm=new K(0,0,0),Km=new K(1,1,1),Zi=new K,Xr=new K,Nn=new K,Zh=new Xt,Qh=new xi,ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],u=s[5],h=s[9],v=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-mt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-mt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,ed=new K,Ys=new xi,Ni=new Xt,Yr=new K,ja=new K,Qm=new K,eg=new xi,td=new K(1,0,0),nd=new K(0,1,0),id=new K(0,0,1),sd={type:"added"},tg={type:"removed"},js={type:"childadded",child:null},Du={type:"childremoved",child:null},Uu=!0,Fu=!0,ri=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new ns,i=new xi,s=new K(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ke}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=Fu,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ja,Yr,this.up):Ni.lookAt(Yr,ja,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),js.child=e,this.dispatchEvent(js),js.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tg),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let v=l[u];a(e.shapes,v)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),h=r(e.images),v=r(e.shapes),f=r(e.skeletons),g=r(e.animations),y=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),v.length>0&&(i.shapes=v),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=s,i;function r(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu=e}};ri.DEFAULT_UP=new K(0,1,0);var zi=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,i),d=this._getHandJoint(u,w);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=u.joints["index-finger-tip"],v=u.joints["thumb-tip"],f=h.position.distanceTo(v.position),g=.02,y=.005;u.inputState.pinching&&f>g+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=g-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ou(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Wm(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Ou(r,a,e+1/3),this.g=Ou(r,a,e),this.b=Ou(r,a,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(a){a!==void 0&&parseFloat(a)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return ut.workingToColorSpace(xn.copy(this),e),Math.round(mt(xn.r*255,0,255))*65536+Math.round(mt(xn.g*255,0,255))*256+Math.round(mt(xn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,a=xn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,u,h=(o+r)/2;if(o===r)l=0,u=0;else{let v=r-o;switch(u=h<=.5?v/(r+o):v/(2-r-o),r){case i:l=(s-a)/v+(s<a?6:0);break;case s:l=(a-i)/v+2;break;case a:l=(i-s)/v+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Un){ut.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(ws),ni.s===0&&(ni.h=ws.h),ws.s===0&&(ws.h=ni.h);let i=ku(ni.h,ws.h,t),s=ku(ni.s,ws.s,t),a=ku(ni.l,ws.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new tt;tt.NAMES=tf;var As=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new K,Di=new K,zu=new K,Ui=new K,Js=new K,Ks=new K,ad=new K,Bu=new K,Gu=new K,Hu=new K,Vu=new zt,Wu=new zt,qu=new zt,ar=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ii.subVectors(s,t),Di.subVectors(i,t),zu.subVectors(e,t);let r=ii.dot(ii),o=ii.dot(Di),l=ii.dot(zu),u=Di.dot(Di),h=Di.dot(zu),v=r*u-o*o;if(v===0)return a.set(0,0,0),null;let f=1/v,g=(u*l-o*h)*f,y=(r*h-o*l)*f;return a.set(1-g-y,y,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ui.x),l.addScaledVector(r,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Vu.setScalar(0),Wu.setScalar(0),qu.setScalar(0),Vu.fromBufferAttribute(e,t),Wu.fromBufferAttribute(e,i),qu.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Vu,a.x),r.addScaledVector(Wu,a.y),r.addScaledVector(qu,a.z),r}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Di.subVectors(e,t),ii.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ii.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Js.subVectors(s,i),Ks.subVectors(a,i),Bu.subVectors(e,i);let l=Js.dot(Bu),u=Ks.dot(Bu);if(l<=0&&u<=0)return t.copy(i);Gu.subVectors(e,s);let h=Js.dot(Gu),v=Ks.dot(Gu);if(h>=0&&v<=h)return t.copy(s);let f=l*v-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(Js,r);Hu.subVectors(e,a);let g=Js.dot(Hu),y=Ks.dot(Hu);if(y>=0&&g<=y)return t.copy(a);let w=g*u-l*y;if(w<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(i).addScaledVector(Ks,o);let m=h*y-g*v;if(m<=0&&v-h>=0&&g-y>=0)return ad.subVectors(a,s),o=(v-h)/(v-h+(g-y)),t.copy(s).addScaledVector(ad,o);let d=1/(m+w+f);return r=w*d,o=f*d,t.copy(i).addScaledVector(Js,r).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,si):si.fromBufferAttribute(a,r),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ja),Jr.subVectors(this.max,Ja),Zs.subVectors(e.a,Ja),Qs.subVectors(e.b,Ja),ea.subVectors(e.c,Ja),!$u(ig,Zs,Qs,ea,Jr)))return!1;Qi.subVectors(Qs,Zs),es.subVectors(ea,Qs),xs.subVectors(Zs,ea);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-xs.z,xs.y,Qi.z,0,-Qi.x,es.z,0,-es.x,xs.z,0,-xs.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return $u(t,Zs,Qs,ea,Jr)?(Kr.crossVectors(Qi,es),t=[Kr.x,Kr.y,Kr.z],$u(t,Zs,Qs,ea,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new K,new K,new K,new K,new K,new K,new K,new K],si=new K,jr=new is,Zs=new K,Qs=new K,ea=new K,Qi=new K,es=new K,xs=new K,Ja=new K,Jr=new K,Kr=new K,_s=new K,ig=[1,0,0,0,1,0,0,0,1];function $u(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){_s.fromArray(n,a);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),u=t.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var nn=new K,Zr=new je,sg=0,Yt=class extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$m(e,this.array)}};var rr=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var or=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Wn=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ag=new is,Ka=new K,Xu=new K,Es=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ag.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Xu)),this.expandByPoint(Ka.copy(e.center).sub(Xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rg=0,Hn=new Xt,Yu=new ri,ta=new K,Dn=new is,Za=new is,mi=new K,Qr=new K,eo=new K,En=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gm(e)?or:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,Dn.min),eo.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(Qr.addVectors(Dn.min,Za.min),eo.addVectors(Dn.max,Za.max),Dn.expandByPoint(Qr),Dn.expandByPoint(eo)):(Dn.expandByPoint(Za.min),Dn.expandByPoint(Za.max))}Dn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)mi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(mi));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)mi.fromBufferAttribute(o,u),l&&(ta.fromBufferAttribute(e,u),mi.add(ta)),s=Math.max(s,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new K,l[D]=new K;let h=new K,v=new K,f=new K,g=new je,y=new je,w=new je,m=new K,d=new K;function x(D,k,F){u[D]=u[k]=u[F]=1,h.fromBufferAttribute(i,D),v.fromBufferAttribute(i,k),f.fromBufferAttribute(i,F),g.fromBufferAttribute(a,D),y.fromBufferAttribute(a,k),w.fromBufferAttribute(a,F),v.sub(h),f.sub(h),y.sub(g),w.sub(g);let j=1/(y.x*w.y-w.x*y.y);isFinite(j)&&(m.copy(v).multiplyScalar(w.y).addScaledVector(f,-y.y).multiplyScalar(j),d.copy(f).multiplyScalar(y.x).addScaledVector(v,-w.x).multiplyScalar(j),o[D].add(m),o[k].add(m),o[F].add(m),l[D].add(d),l[k].add(d),l[F].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,k=E.length;D<k;++D){let F=E[D],j=F.start,L=F.count;for(let q=j,Q=Math.min(e.count,j+L);q<Q;q+=3)x(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let _=new K,A=new K,S=new K,p=new K;function M(D){S.fromBufferAttribute(s,D),p.copy(S);let k=o[D];_.copy(k),_.sub(S.multiplyScalar(S.dot(k))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),A.crossVectors(p,k);let j=A.dot(l[D])<0?-1:1;r.setXYZW(D,_.x,_.y,_.z,j)}for(let D=0,k=i.count;D<k;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new K,a=new K,r=new K,o=new K,l=new K,u=new K,h=new K,v=new K;if(e)for(let f=0,g=e.count;f<g;f+=3){let y=e.getX(f+0),w=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,w),r.fromBufferAttribute(t,m),h.subVectors(r,a),v.subVectors(s,a),h.cross(v),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,m),o.add(h),l.add(h),u.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),v.subVectors(s,a),h.cross(v),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,v=o.normalized,f=new u.constructor(l.length*h),g=0,y=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?g=l[w]*o.data.stride+o.offset:g=l[w]*h;for(let d=0;d<h;d++)f[y++]=u[g++]}return new Yt(f,h,v)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let h=0,v=u.length;h<v;h++){let f=u[h],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let v=0,f=u.length;v<f;v++){let g=u[v];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let a=e.morphAttributes;for(let u in a){let h=[],v=a[u];for(let f=0,g=v.length;f<g;f++)h.push(v[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,h=r.length;u<h;u++){let v=r[u];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ju=new K,og=new K,lg=new Ke,ai=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ju.subVectors(i,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ju),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||lg.getNormalMatrix(e),s=this.coplanarPoint(ju).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ug=0,ss=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=fa,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=gr,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new K,Ju=new K,to=new K,no=new K,lr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ju.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),no.copy(this.origin).sub(Ju);let a=e.distanceTo(t)*.5,r=-this.direction.dot(to),o=no.dot(this.direction),l=-no.dot(to),u=no.lengthSq(),h=Math.abs(1-r*r),v,f,g,y;if(h>0)if(v=r*l-o,f=r*o-l,y=a*h,v>=0)if(f>=-y)if(f<=y){let w=1/h;v*=w,f*=w,g=v*(v+r*f+2*o)+f*(r*v+f+2*l)+u}else f=a,v=Math.max(0,-(r*f+o)),g=-v*v+f*(f+2*l)+u;else f=-a,v=Math.max(0,-(r*f+o)),g=-v*v+f*(f+2*l)+u;else f<=-y?(v=Math.max(0,-(-r*a+o)),f=v>0?-a:Math.min(Math.max(-a,-l),a),g=-v*v+f*(f+2*l)+u):f<=y?(v=0,f=Math.min(Math.max(-a,-l),a),g=f*(f+2*l)+u):(v=Math.max(0,-(r*a+o)),f=v>0?a:Math.min(Math.max(-a,-l),a),g=-v*v+f*(f+2*l)+u);else f=r>0?-a:a,v=Math.max(0,-(r*f+o)),g=-v*v+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Ju).addScaledVector(to,f),g}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,u=1/this.direction.x,h=1/this.direction.y,v=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),v>=0?(o=(e.min.z-f.z)*v,l=(e.max.z-f.z)*v):(o=(e.max.z-f.z)*v,l=(e.min.z-f.z)*v),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,v=e.x-r.x,f=e.y-r.y,g=e.z-r.z,y=t.x-r.x,w=t.y-r.y,m=t.z-r.z,d=i.x-r.x,x=i.y-r.y,E=i.z-r.z,_=Math.abs(l),A=Math.abs(u),S=Math.abs(h),p,M,D,k,F,j,L,q,Q,ie,X,ae;if(_>=A&&_>=S?(D=l,j=v,Q=y,ae=d,l>=0?(p=u,M=h,k=f,F=g,L=w,q=m,ie=x,X=E):(p=h,M=u,k=g,F=f,L=m,q=w,ie=E,X=x)):A>=S?(D=u,j=f,Q=w,ae=x,u>=0?(p=h,M=l,k=g,F=v,L=m,q=y,ie=E,X=d):(p=l,M=h,k=v,F=g,L=y,q=m,ie=d,X=E)):(D=h,j=g,Q=m,ae=E,h>=0?(p=l,M=u,k=v,F=f,L=y,q=w,ie=d,X=x):(p=u,M=l,k=f,F=v,L=w,q=y,ie=x,X=d)),D===0)return null;let $=p/D,re=M/D,_e=1/D,Ae=k-$*j,ue=F-re*j,J=L-$*Q,ye=q-re*Q,Ie=ie-$*ae,Oe=X-re*ae,we=Ie*ye-Oe*J,qe=Ae*Oe-ue*Ie,Ut=J*ue-ye*Ae;if(s){if(we<0||qe<0||Ut<0)return null}else if((we<0||qe<0||Ut<0)&&(we>0||qe>0||Ut>0))return null;let Me=we+qe+Ut;if(Me===0)return null;let Ze=_e*(we*j+qe*Q+Ut*ae);return(Me>0?Ze<0:Ze>0)?null:this.at(Ze/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fo=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new Xt,Ss=new lr,io=new Es,od=new K,so=new K,ao=new K,ro=new K,ld=new K,ud=new K,cd=new K,oo=new je,lo=new je,uo=new je,Ku=new zt,co=new zt,hd=new K,ho=new K,ln=class extends ri{constructor(e=new En,t=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){co.setScalar(0);for(let u=0,h=r.length;u<h;u++){let v=l[u];v!==0&&(Ku.fromBufferAttribute(r[u],t),o?co.addScaledVector(Ku,v):co.addScaledVector(Ku.sub(i),v))}i.add(co)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(a),Ss.copy(e.ray).recast(e.near),!(io.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(io,od)===null||Ss.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(a).invert(),Ss.copy(e.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,u=a.attributes.uv,h=a.attributes.uv1,v=a.attributes.normal,f=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,w=f.length;y<w;y++){let m=f[y],d=r[m.materialIndex],x=Math.max(m.start,g.start),E=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let _=x,A=E;_<A;_+=3){let S=o.getX(_),p=o.getX(_+1),M=o.getX(_+2);s=fo(this,d,e,i,u,h,v,S,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),w=Math.min(o.count,g.start+g.count);for(let m=y,d=w;m<d;m+=3){let x=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);s=fo(this,r,e,i,u,h,v,x,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,w=f.length;y<w;y++){let m=f[y],d=r[m.materialIndex],x=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let _=x,A=E;_<A;_+=3){let S=_,p=_+1,M=_+2;s=fo(this,d,e,i,u,h,v,S,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let m=y,d=w;m<d;m+=3){let x=m,E=m+1,_=m+2;s=fo(this,r,e,i,u,h,v,x,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cg(n,e,t,i,s,a,r,o){let l;if(e.side===In?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ls,o),l===null)return null;ho.copy(o),ho.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(ho);return u<t.near||u>t.far?null:{distance:u,point:ho.clone(),object:n}}function fo(n,e,t,i,s,a,r,o,l,u){n.getVertexAttribute("position",o,so),n.getVertexAttribute("position",l,ao),n.getVertexAttribute("position",u,ro);let h=cg(n,e,t,i,so,ao,ro,hd);if(h){let v=new K;ar.getBarycoord(hd,so,ao,ro,v),s&&(n.getVertexAttribute("uv",o,oo),n.getVertexAttribute("uv",l,lo),n.getVertexAttribute("uv",u,uo),h.uv=new je().addScaledVector(oo,v.x).addScaledVector(lo,v.y).addScaledVector(uo,v.z)),a&&(n.getVertexAttribute("uv1",o,oo),n.getVertexAttribute("uv1",l,lo),n.getVertexAttribute("uv1",u,uo),h.uv1=new je().addScaledVector(oo,v.x).addScaledVector(lo,v.y).addScaledVector(uo,v.z)),r&&(n.getVertexAttribute("normal",o,ld),n.getVertexAttribute("normal",l,ud),n.getVertexAttribute("normal",u,cd),h.normal=new K().addScaledVector(ld,v.x).addScaledVector(ud,v.y).addScaledVector(cd,v.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new K,materialIndex:0};ar.getNormal(so,ao,ro,f.normal),h.face=f,h.barycoord=v}return h}var Oo=class extends Sn{constructor(e=null,t=1,i=1,s,a,r,o,l,u=jt,h=jt,v,f){super(null,r,o,l,u,h,s,a,v,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=new Es,hg=new je(.5,.5),po=new K,Is=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,a=new ai,r=new ai){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],u=a[3],h=a[4],v=a[5],f=a[6],g=a[7],y=a[8],w=a[9],m=a[10],d=a[11],x=a[12],E=a[13],_=a[14],A=a[15];if(s[0].setComponents(u-r,g-h,d-y,A-x).normalize(),s[1].setComponents(u+r,g+h,d+y,A+x).normalize(),s[2].setComponents(u+o,g+v,d+w,A+E).normalize(),s[3].setComponents(u-o,g-v,d-w,A-E).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(u-l,g-f,d-m,A-_).normalize();else if(s[4].setComponents(u-l,g-f,d-m,A-_).normalize(),t===Vn)s[5].setComponents(u+l,g+f,d+m,A+_).normalize();else if(t===tr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=hg.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new Xt,zo=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];dd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(dd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Bo=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new Xt,nc=new lr,mo=new Es,go=new K,ur=class extends ri{constructor(e=new En,t=new Bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(s),mo.radius+=a,e.ray.intersectsSphere(mo)===!1)return;fd.copy(s).invert(),nc.copy(e.ray).applyMatrix4(fd);let o=a/s.getMaxScaleOnAxis(),l=o*o,u=i.index,v=i.attributes.position;if(u!==null){let f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=f,w=g;y<w;y++){let m=u.getX(y);go.fromBufferAttribute(v,m),pd(go,m,l,s,e,t,this)}}else{let f=Math.max(0,r.start),g=Math.min(v.count,r.start+r.count);for(let y=f,w=g;y<w;y++)go.fromBufferAttribute(v,y),pd(go,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function pd(n,e,t,i,s,a,r){let o=nc.distanceSqToPoint(n);if(o<t){let l=new K;nc.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var cr=class extends Sn{constructor(e=[],t=Hi,i,s,a,r,o,l,u,h){super(e,t,i,s,a,r,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gi=class extends Sn{constructor(e,t,i=oi,s,a,r,o=jt,l=jt,u,h=bi,v=1){if(h!==bi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:v};super(f,s,a,r,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hr=class extends Gi{constructor(e,t=oi,i=Hi,s,a,r=jt,o=jt,l,u=bi){let h={width:e,height:e,depth:1},v=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,l,u),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ca=class n extends En{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],u=[],h=[],v=[],f=0,g=0;y("z","y","x",-1,-1,i,t,e,r,a,0),y("z","y","x",1,-1,i,t,-e,r,a,1),y("x","z","y",1,1,e,i,t,s,r,2),y("x","z","y",1,-1,e,i,-t,s,r,3),y("x","y","z",1,-1,e,t,i,s,a,4),y("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Wn(u,3)),this.setAttribute("normal",new Wn(h,3)),this.setAttribute("uv",new Wn(v,2));function y(w,m,d,x,E,_,A,S,p,M,D){let k=_/p,F=A/M,j=_/2,L=A/2,q=S/2,Q=p+1,ie=M+1,X=0,ae=0,$=new K;for(let re=0;re<ie;re++){let _e=re*F-L;for(let Ae=0;Ae<Q;Ae++){let ue=Ae*k-j;$[w]=ue*x,$[m]=_e*E,$[d]=q,u.push($.x,$.y,$.z),$[w]=0,$[m]=0,$[d]=S>0?1:-1,h.push($.x,$.y,$.z),v.push(Ae/p),v.push(1-re/M),X+=1}}for(let re=0;re<M;re++)for(let _e=0;_e<p;_e++){let Ae=f+_e+Q*re,ue=f+_e+Q*(re+1),J=f+(_e+1)+Q*(re+1),ye=f+(_e+1)+Q*re;l.push(Ae,ue,ye),l.push(ue,J,ye),ae+=6}o.addGroup(g,ae,D),g+=ae,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,h=l+1,v=e/o,f=t/l,g=[],y=[],w=[],m=[];for(let d=0;d<h;d++){let x=d*f-r;for(let E=0;E<u;E++){let _=E*v-a;y.push(_,-x,0),w.push(0,0,1),m.push(E/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let E=x+u*d,_=x+u*(d+1),A=x+1+u*(d+1),S=x+1+u*d;g.push(E,_,S),g.push(_,A,S)}this.setIndex(g),this.setAttribute("position",new Wn(y,3)),this.setAttribute("normal",new Wn(w,3)),this.setAttribute("uv",new Wn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(md(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(md(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=Ps(n[t]);for(let s in i)e[s]=i[s]}return e}function md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var nf={clone:Ps,merge:Tn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Go=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case ec:a=e,o=2*t-i;break;case tc:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:r=e,l=2*i-t;break;case tc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,v=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(i-t)/(s-t),w=y*y,m=w*y,d=-f*m+2*f*w-f*y,x=(1+f)*m+(-1.5-2*f)*w+(-.5+f)*y+1,E=(-1-g)*m+(1.5+g)*w+.5*y,_=g*m-g*w;for(let A=0;A!==o;++A)a[A]=d*r[h+A]+x*r[u+A]+E*r[l+A]+_*r[v+A];return a}},qo=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(i-t)/(s-t),v=1-h;for(let f=0;f!==o;++f)a[f]=r[u+f]*v+r[l+f]*h;return a}},$o=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends as{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this.inTangents,v=this.outTangents;if(!h||!v){let y=(i-t)/(s-t),w=1-y;for(let m=0;m!==o;++m)a[m]=r[u+m]*w+r[l+m]*y;return a}let f=o*2,g=e-1;for(let y=0;y!==o;++y){let w=r[u+y],m=r[l+y],d=g*f+y*2,x=v[d],E=v[d+1],_=e*f+y*2,A=h[_],S=h[_+1],p=gg(i,t,x,A,s);a[y]=sf(p,w,E,S,m)}return a}};function sf(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function mg(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function gg(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=sf(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=mg(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),yo(e.settings)&&(i.settings={inTangents:na(e.settings.inTangents,Array),outTangents:na(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;yo(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;yo(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Vm(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){Xe("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xo,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let v=o*i,f=v-i,g=v+i;for(let y=0;y!==i;++y){let w=t[v+y];if(w!==t[f+y]||w!==t[g+y]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let v=o*i,f=r*i;for(let g=0;g!==i;++g)t[f+g]=t[v+g]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,u=0;u!==i;++u)t[l+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Po;var rs=class extends Fn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Qa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Yo.prototype.ValueTypeName="color";var jo=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};jo.prototype.ValueTypeName="number";var Jo=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)xi.slerpFlat(a,0,r,u-o,r,u,l);return a}},fr=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Fn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Qa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Ko.prototype.ValueTypeName="vector";var Zo=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,v){return u.push(h,v),this},this.removeHandler=function(h){let v=u.indexOf(h);return v!==-1&&u.splice(v,2),this},this.getHandler=function(h){for(let v=0,f=u.length;v<f;v+=2){let g=u[v],y=u[v+1];if(g.global&&(g.lastIndex=0),g.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new Zo,Qo=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=new K,bo=new xi,gi=new K,pr=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,bo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(vo,bo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new K,vd=new je,bd=new je,_n=class extends pr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,vd,bd),t.subVectors(bd,vd)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var el=class extends pr{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,r=a+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ia=-90,sa=1,ha=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ia,sa,e,t);s.layers=this.layers,this.add(s);let a=new _n(ia,sa,e,t);a.layers=this.layers,this.add(a);let r=new _n(ia,sa,e,t);r.layers=this.layers,this.add(r);let o=new _n(ia,sa,e,t);o.layers=this.layers,this.add(o);let l=new _n(ia,sa,e,t);l.layers=this.layers,this.add(l);let u=new _n(ia,sa,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let u of t)this.remove(u);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,u,h]=this.children,v=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(v,f,g),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},tl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",yg=new RegExp("["+Dc+"]","g"),Uc="[^"+Dc+"]",vg="[^"+Dc.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Uc),wg=/(WCOD+)?/.source.replace("WCOD",vg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Sg=new RegExp("^"+bg+wg+xg+_g+"$"),Mg=["material","materials","bones","map"],wo=["__proto__","constructor","prototype"],ic=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Mg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(wo.includes(i)||wo.includes(t.objectIndex)||wo.includes(s)||wo.includes(a)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[s];if(r===void 0){let u=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=ic;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Hc=class Hc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Hc.prototype.isMatrix2=!0;var sc=Hc;function Fc(n,e,t,i){let s=Tg(i);switch(t){case Mc:return n*e;case Ac:return n*e/s.components*s.byteLength;case ul:return n*e/s.components*s.byteLength;case cs:return n*e*2/s.components*s.byteLength;case cl:return n*e*2/s.components*s.byteLength;case Tc:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case hl:return n*e*4/s.components*s.byteLength;case br:case wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xr:case _r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(n,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(n,8)*Math.max(e,8)/2;case gl:case yl:case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case Sr:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zl:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mr:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(n){switch(n){case On:case wc:return{byteLength:1,components:1};case pa:case xc:case li:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case oi:case rl:case Xn:return{byteLength:4,components:1};case _c:case Sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ef(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Eg(n){let e=new WeakMap;function t(l,u){let h=l.array,v=l.usage,f=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,v),l.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=n.HALF_FLOAT;else if(h instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,u,h){let v=u.array,f=u.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,v);else{f.sort(s);let g=0;for(let y=1;y<f.length;y++){let w=f[g],m=f[y];m.start<=w.start+w.count+1?w.count=Math.max(w.count,m.start+m.count-w.start):(++g,f[g]=m)}f.length=g+1;for(let y=0,w=f.length;y<w;y++){let m=f[y];n.bufferSubData(h,m.start*v.BYTES_PER_ELEMENT,v,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=e.get(l);(!v||v.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:a,remove:r,update:o}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,by=`#ifdef USE_ANISOTROPY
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,Ty=`uniform sampler2D dfgLUT;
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
}`,Ay=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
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
#endif`,Ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform float backgroundBlurriness;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Jv=`#define PHONG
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
}`,Kv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,e0=`#define TOON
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
}`,t0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Ig,alphahash_pars_fragment:Cg,alphamap_fragment:kg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Ng,aomap_pars_fragment:Dg,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:zg,bsdfs:Bg,iridescence_fragment:Gg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:$g,color_fragment:Xg,color_pars_fragment:Yg,color_pars_vertex:jg,color_vertex:Jg,common:Kg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Qg,displacementmap_vertex:ey,emissivemap_fragment:ty,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:sy,envmap_fragment:ay,envmap_common_pars_fragment:ry,envmap_pars_fragment:oy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:by,envmap_vertex:uy,fog_vertex:cy,fog_pars_vertex:hy,fog_fragment:dy,fog_pars_fragment:fy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:yy,lights_pars_begin:vy,lights_toon_fragment:wy,lights_toon_pars_fragment:xy,lights_phong_fragment:_y,lights_phong_pars_fragment:Sy,lights_physical_fragment:My,lights_physical_pars_fragment:Ty,lights_fragment_begin:Ay,lights_fragment_maps:Ey,lights_fragment_end:Iy,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Ly,map_fragment:Ny,map_pars_fragment:Dy,map_particle_fragment:Uy,map_particle_pars_fragment:Fy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:zy,morphinstance_vertex:By,morphcolor_vertex:Gy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Wy,normal_fragment_begin:qy,normal_fragment_maps:$y,normal_pars_fragment:Xy,normal_pars_vertex:Yy,normal_vertex:jy,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:Ky,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:av,dithering_pars_fragment:rv,roughnessmap_fragment:ov,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:dv,skinbase_vertex:fv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:yv,specularmap_pars_fragment:vv,tonemapping_fragment:bv,tonemapping_pars_fragment:wv,transmission_fragment:xv,transmission_pars_fragment:_v,uv_pars_fragment:Sv,uv_pars_vertex:Mv,uv_vertex:Tv,worldpos_vertex:Av,background_vert:Ev,background_frag:Iv,backgroundCube_vert:Cv,backgroundCube_frag:kv,cube_vert:Rv,cube_frag:Pv,depth_vert:Lv,depth_frag:Nv,distance_vert:Dv,distance_frag:Uv,equirect_vert:Fv,equirect_frag:Ov,linedashed_vert:zv,linedashed_frag:Bv,meshbasic_vert:Gv,meshbasic_frag:Hv,meshlambert_vert:Vv,meshlambert_frag:Wv,meshmatcap_vert:qv,meshmatcap_frag:$v,meshnormal_vert:Xv,meshnormal_frag:Yv,meshphong_vert:jv,meshphong_frag:Jv,meshphysical_vert:Kv,meshphysical_frag:Zv,meshtoon_vert:Qv,meshtoon_frag:e0,points_vert:t0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:a0,sprite_frag:r0},Ir=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ca(5,5,5),a=new qn({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Cs});a.uniforms.tEquirect.value=t;let r=new ln(s,a),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=An),new ha(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},ql=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ha(1,10,null),this._boxMesh=new ln(new ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(n,e,t){return new Ir(n,{minFilter:Vi,generateMipmaps:e,type:li,colorSpace:Ts,depthBuffer:t})}function ga(n,e,t){return new qn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:In,blending:Cs,depthTest:!1,depthWrite:!1})}function rf(n){return ga(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(n){return ga(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o0=256,lf=256,l0=512,qc=class{constructor(e){this._cubeMapGenerator=new ql(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Hl(6/a),16),o0),o=Math.min(2*r,lf),l=2/o,u=2/r,h=Math.max(Math.sqrt(Math.max(a*a-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=$l(r,!1,!1),i.texture.minFilter=An);let v=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=u0());let f=this._blurMaterial.uniforms;return f.envMap.value=v.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(v.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Hl(s),lf),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function u0(){return ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ai={basic:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Tn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Tn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Tn([Se.points,Se.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Tn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Tn([Se.common,Se.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Tn([Se.sprite,Se.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Tn([Se.common,Se.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Tn([Se.lights,Se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ai.physical={uniforms:Tn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Vl={r:0,b:0,g:0},c0=new Xt,If=new Ke;If.set(-1,0,0,0,1,0,0,0,1);function h0(n,e,t,i,s,a){let r=new tt(0),o=s===!0?0:1,l,u,h=null,v=0,f=null,g=new WeakMap,y=null;function w(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Hi||p===us||p===yr||p===vr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,p=g.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(A,p));let M=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;y===null&&(y=new qc(n)),p.renderTarget=y.fromTexture(S,M,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function d(A){let S=!1,p=w(A);p===null?E(r,o):p&&p.isColor&&(E(p,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,S){let p=w(S);p&&p.isCubeTexture?(u===void 0&&(u=new ln(new ca(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ps(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,D,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=p,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(If),u.material.toneMapped=ut.getTransfer(p.colorSpace)!==Et,(h!==p||v!==p.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=p,v=p.version,f=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ln(new _i(2,2),new qn({name:"BackgroundMaterial",uniforms:Ps(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(p.colorSpace)!==Et,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||v!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,v=p.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,S){A.getRGB(Vl,Nc(n)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,S,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return r},setClearColor:function(A,S=1){r.set(A),o=S,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(r,o)},render:d,addToRenderList:x,dispose:_}}function d0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(F,j,L,q,Q){let ie=!1,X=v(F,q,L,j);a!==X&&(a=X,u(a.object)),ie=g(F,q,L,Q),ie&&y(F,q,L,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(ie||r)&&(r=!1,_(F,j,L,q),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return n.createVertexArray()}function u(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function v(F,j,L,q){let Q=q.wireframe===!0,ie=i[j.id];ie===void 0&&(ie={},i[j.id]=ie);let X=F.isInstancedMesh===!0?F.id:0,ae=ie[X];ae===void 0&&(ae={},ie[X]=ae);let $=ae[L.id];$===void 0&&($={},ae[L.id]=$);let re=$[Q];return re===void 0&&(re=f(l()),$[Q]=re),re}function f(F){let j=[],L=[],q=[];for(let Q=0;Q<t;Q++)j[Q]=0,L[Q]=0,q[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:L,attributeDivisors:q,object:F,attributes:{},index:null}}function g(F,j,L,q){let Q=a.attributes,ie=j.attributes,X=0,ae=L.getAttributes();for(let $ in ae)if(ae[$].location>=0){let _e=Q[$],Ae=ie[$];if(Ae===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),_e===void 0||_e.attribute!==Ae||Ae&&_e.data!==Ae.data)return!0;X++}return a.attributesNum!==X||a.index!==q}function y(F,j,L,q){let Q={},ie=j.attributes,X=0,ae=L.getAttributes();for(let $ in ae)if(ae[$].location>=0){let _e=ie[$];_e===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(_e=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(_e=F.instanceColor));let Ae={};Ae.attribute=_e,_e&&_e.data&&(Ae.data=_e.data),Q[$]=Ae,X++}a.attributes=Q,a.attributesNum=X,a.index=q}function w(){let F=a.newAttributes;for(let j=0,L=F.length;j<L;j++)F[j]=0}function m(F){d(F,0)}function d(F,j){let L=a.newAttributes,q=a.enabledAttributes,Q=a.attributeDivisors;L[F]=1,q[F]===0&&(n.enableVertexAttribArray(F),q[F]=1),Q[F]!==j&&(n.vertexAttribDivisor(F,j),Q[F]=j)}function x(){let F=a.newAttributes,j=a.enabledAttributes;for(let L=0,q=j.length;L<q;L++)j[L]!==F[L]&&(n.disableVertexAttribArray(L),j[L]=0)}function E(F,j,L,q,Q,ie,X){X===!0?n.vertexAttribIPointer(F,j,L,Q,ie):n.vertexAttribPointer(F,j,L,q,Q,ie)}function _(F,j,L,q){w();let Q=q.attributes,ie=L.getAttributes(),X=j.defaultAttributeValues;for(let ae in ie){let $=ie[ae];if($.location>=0){let re=Q[ae];if(re===void 0&&(ae==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),ae==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let _e=re.normalized,Ae=re.itemSize,ue=e.get(re);if(ue===void 0)continue;let J=ue.buffer,ye=ue.type,Ie=ue.bytesPerElement,Oe=ye===n.INT||ye===n.UNSIGNED_INT||re.gpuType===rl;if(re.isInterleavedBufferAttribute){let we=re.data,qe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Ut=re.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)d($.location+Me,we.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Me=0;Me<$.locationSize;Me++)m($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Me=0;Me<$.locationSize;Me++)E($.location+Me,Ae/$.locationSize,ye,_e,qe*Ie,(Ut+Ae/$.locationSize*Me)*Ie,Oe)}else{if(re.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)d($.location+we,re.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let we=0;we<$.locationSize;we++)m($.location+we);n.bindBuffer(n.ARRAY_BUFFER,J);for(let we=0;we<$.locationSize;we++)E($.location+we,Ae/$.locationSize,ye,_e,Ae*Ie,Ae/$.locationSize*we*Ie,Oe)}}else if(X!==void 0){let _e=X[ae];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv($.location,_e);break;case 3:n.vertexAttrib3fv($.location,_e);break;case 4:n.vertexAttrib4fv($.location,_e);break;default:n.vertexAttrib1fv($.location,_e)}}}}x()}function A(){D();for(let F in i){let j=i[F];for(let L in j){let q=j[L];for(let Q in q){let ie=q[Q];for(let X in ie)h(ie[X].object),delete ie[X];delete q[Q]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let j=i[F.id];for(let L in j){let q=j[L];for(let Q in q){let ie=q[Q];for(let X in ie)h(ie[X].object),delete ie[X];delete q[Q]}}delete i[F.id]}function p(F){for(let j in i){let L=i[j];for(let q in L){let Q=L[q];if(Q[F.id]===void 0)continue;let ie=Q[F.id];for(let X in ie)h(ie[X].object),delete ie[X];delete Q[F.id]}}}function M(F){for(let j in i){let L=i[j],q=F.isInstancedMesh===!0?F.id:0,Q=L[q];if(Q!==void 0){for(let ie in Q){let X=Q[ie];for(let ae in X)h(X[ae].object),delete X[ae];delete Q[ie]}delete L[q],Object.keys(L).length===0&&delete i[j]}}}function D(){k(),r=!0,a!==s&&(a=s,u(a.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:m,disableUnusedAttributes:x}}function f0(n,e,t){let i;function s(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function p0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(p){return!(p!==ui&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==On&&p!==Xn&&!M&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(Ye("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:v,maxTextures:g,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:_,maxSamples:A,samples:S}}function m0(n){let e=this,t=null,i=0,s=!1,a=!1,r=new ai,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,f){let g=v.length!==0||f||i!==0||s;return s=f,i=v.length,g},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,f){t=h(v,f,0)},this.setState=function(v,f,g){let y=v.clippingPlanes,w=v.clipIntersection,m=v.clipShadows,d=n.get(v);if(!s||y===null||y.length===0||a&&!m)a?h(null):u();else{let x=a?0:i,E=x*4,_=d.clippingState||null;l.value=_,_=h(y,f,E,g);for(let A=0;A!==E;++A)_[A]=t[A];d.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(v,f,g,y){let w=v!==null?v.length:0,m=null;if(w!==0){if(m=l.value,y!==!0||m===null){let d=g+w*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,_=g;E!==w;++E,_+=4)r.copy(v[E]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}var uf=256,g0=3,y0=20,Cf=256,kf=16,v0=3,b0=new K,w0=new tt,Xl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=b0}=a,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(w0));let m=new ha(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=v,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=y,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,Hl(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===us?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$l(e,!1,!1),i=Math.log2(e)-g0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x0(),this._integrationMaterial=_0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/kf);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-v0)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=S0());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function x0(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function _0(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function S0(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y0}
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
	`)}function M0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?r(f):a(f)}function a(f){if(f&&f.isTexture){let g=f.mapping;if(g===yr||g===vr)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let w=new Ir(y.height);return w.fromEquirectangularTexture(n,f),e.set(f,w),f.addEventListener("dispose",u),o(w.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,y=g===yr||g===vr,w=g===Hi||g===us;if(y||w){let m=t.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Xl(n)),m=y?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return y&&x&&x.height>0||w&&x&&l(x)?(i===null&&(i=new Xl(n)),m=y?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,g){return g===yr?f.mapping=Hi:g===vr&&(f.mapping=us),f}function l(f){let g=0,y=6;for(let w=0;w<y;w++)f[w]!==void 0&&g++;return g===y}function u(f){let g=f.target;g.removeEventListener("dispose",u);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function v(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:v}}function T0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function A0(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let w=a.get(y);w&&(e.remove(w),a.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function u(y,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),r.register(w,w.id,w),t.memory.geometries++),w}function h(y){let w=y.attributes;for(let m in w)e.update(w[m],n.ARRAY_BUFFER)}function v(y){let w=y.index,m=y.attributes.position,d=0;if(m===void 0)return;let x=w!==null?w.count:m.count-1,E=m.count>=65535?or:rr,_=new E(Math.ceil(x/3)*6,1),A=_.array;if(w!==null){let p=w.array;d=w.version;for(let M=0,D=0;M<x;M+=3){let k=p[M+0],F=p[M+1],j=p[M+2];A[D++]=k,A[D++]=F,A[D++]=F,A[D++]=j,A[D++]=j,A[D++]=k}}else{d=m.version;for(let p=0,M=0;p<x;p+=3){let D=p+0,k=p+1,F=p+2;A[M++]=D,A[M++]=k,A[M++]=k,A[M++]=F,A[M++]=F,A[M++]=D}}_.version=d;let S=a.get(y);S&&e.remove(S),a.set(y,_)}function f(y){let w=a.get(y);if(w){let m=y.index;m!==null&&w.version<m.version&&v(y)}else v(y);return a.get(y)}function g(){for(let y in s){let w=s[y].deref();w!==void 0&&l(w)}}return{get:u,update:h,getWireframeAttribute:f,dispose:g}}function E0(n,e,t){let i;function s(v){i=v}let a,r;function o(v){a=v.type,r=v.bytesPerElement}function l(v,f){n.drawElements(i,f,a,v*r),t.update(f,i,1)}function u(v,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,v*r,g),t.update(f,i,g))}function h(v,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,v,0,g);let w=0;for(let m=0;m<g;m++)w+=f[m];t.update(w,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function I0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function C0(n,e,t){let i=new WeakMap,s=new zt;function a(r,o,l){let u=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==v){let D=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;g===!0&&(E=1),y===!0&&(E=2),w===!0&&(E=3);let _=o.attributes.position.count*E,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*v),p=new ir(S,_,A,v);p.type=Xn,p.needsUpdate=!0;let M=E*4;for(let k=0;k<v;k++){let F=m[k],j=d[k],L=x[k],q=_*A*4*k;for(let Q=0;Q<F.count;Q++){let ie=Q*M;g===!0&&(s.fromBufferAttribute(F,Q),S[q+ie+0]=s.x,S[q+ie+1]=s.y,S[q+ie+2]=s.z,S[q+ie+3]=0),y===!0&&(s.fromBufferAttribute(j,Q),S[q+ie+4]=s.x,S[q+ie+5]=s.y,S[q+ie+6]=s.z,S[q+ie+7]=0),w===!0&&(s.fromBufferAttribute(L,Q),S[q+ie+8]=s.x,S[q+ie+9]=s.y,S[q+ie+10]=s.z,S[q+ie+11]=L.itemSize===4?s.w:1)}}f={count:v,texture:p,size:new je(_,A)},i.set(o,f),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let w=0;w<u.length;w++)g+=u[w];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function k0(n,e,t,i,s){let a=new WeakMap;function r(u){let h=s.render.frame,v=u.geometry,f=e.get(u,v);if(a.get(f)!==h&&(e.update(f),a.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),a.set(u,h))),u.isSkinnedMesh){let g=u.skeleton;a.get(g)!==h&&(g.update(),a.set(g,h))}return f}function o(){a=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var R0={[hc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function P0(n,e,t,i,s,a){let r=new Mn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new En;h.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wn([0,2,0,0,2,0],2));let v=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ln(h,v),g=new el(-1,1,1,-1,0,1),y=null,w=null,m=!1,d,x=null,E=[],_=!1,A=performance.now();this.setSize=function(S,p){r.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let M=0;M<E.length;M++){let D=E[M];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){E=S,_=E.length>0&&E[0].isRenderPass===!0;let p=r.width,M=r.height;E.length>0&&o===null&&(o=new Mn(p,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(p,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(k=>k.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&u===null&&(u=new Gi(p,M),a===!0&&(u.format=Mi,u.type=Rs)),r.dispose(),r.depthTexture=D?u:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let k=0;k<E.length;k++){let F=E[k];F.setSize&&F.setSize(p,M),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(u)}},this.begin=function(S,p){if(m||S.toneMapping===Si&&E.length===0)return!1;if(x=p,p!==null){let M=p.width,D=p.height;(r.width!==M||r.height!==D)&&this.setSize(M,D)}return _===!1&&S.setRenderTarget(r),d=S.toneMapping,S.toneMapping=Si,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=d,m=!0;let p=performance.now(),M=(p-A)/1e3;A=p;let D=r,k=o;for(let F=0;F<E.length;F++){let j=E[F];j.enabled!==!1&&(j.render(S,k,D,M),j.needsSwap!==!1&&(D=k,k=k===o?l:o))}if(y!==S.outputColorSpace||w!==S.toneMapping){y=S.outputColorSpace,w=S.toneMapping,v.defines={},ut.getTransfer(y)===Et&&(v.defines.SRGB_TRANSFER="");let F=R0[w];F&&(v.defines[F]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(x),S.render(f,g),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),v.dispose()}}var Rf=new Sn,Pf=new Gi(1,1),Lf=new hr(1),Nf=new ir,Df=new Uo,Uf=new cr,cf=[],hf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=cf[s];if(a===void 0&&(a=new Float32Array(s),cf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jl(n,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function N0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function D0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function U0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function F0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),cn(t,i)}}function O0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),cn(t,i)}}function z0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),cn(t,i)}}function B0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function H0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function W0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Jl(n){return n.version===0&&(n.compareFunction=kc,n.needsUpdate=!0),n}function Y0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Jl(Pf):a=Rf,t.setTexture2D(e||a,s)}function j0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Df,s)}function J0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jl(Lf):a=Uf,t.setTextureCube(e||a,s)}function K0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nf,s)}function Z0(n){switch(n){case 5126:return L0;case 35664:return N0;case 35665:return D0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return z0;case 5124:case 35670:return B0;case 35667:case 35671:return G0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return q0;case 36295:return $0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(n,e){n.uniform1fv(this.addr,e)}function eb(n,e){let t=ya(e,this.size,2);n.uniform2fv(this.addr,t)}function tb(n,e){let t=ya(e,this.size,3);n.uniform3fv(this.addr,t)}function nb(n,e){let t=ya(e,this.size,4);n.uniform4fv(this.addr,t)}function ib(n,e){let t=ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sb(n,e){let t=ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ab(n,e){let t=ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rb(n,e){n.uniform1iv(this.addr,e)}function ob(n,e){n.uniform2iv(this.addr,e)}function lb(n,e){n.uniform3iv(this.addr,e)}function ub(n,e){n.uniform4iv(this.addr,e)}function cb(n,e){n.uniform1uiv(this.addr,e)}function hb(n,e){n.uniform2uiv(this.addr,e)}function db(n,e){n.uniform3uiv(this.addr,e)}function fb(n,e){n.uniform4uiv(this.addr,e)}function pb(n,e,t){let i=this.cache,s=e.length,a=jl(t,s);un(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Jl(Pf):r=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function mb(n,e,t){let i=this.cache,s=e.length,a=jl(t,s);un(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Df,a[r])}function gb(n,e,t){let i=this.cache,s=e.length,a=jl(t,s);un(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jl(Lf):r=Uf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function yb(n,e,t){let i=this.cache,s=e.length,a=jl(t,s);un(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Nf,a[r])}function vb(n){switch(n){case 5126:return Q0;case 35664:return eb;case 35665:return tb;case 35666:return nb;case 35674:return ib;case 35675:return sb;case 35676:return ab;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return lb;case 35669:case 35673:return ub;case 5125:return cb;case 36294:return hb;case 36295:return db;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return yb}}var $c=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}},Xc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function bb(n,e,t){let i=n.name,s=i.length;for(Vc.lastIndex=0;;){let a=Vc.exec(i),r=Vc.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===s){mf(t,u===void 0?new $c(o,n,e):new Xc(o,n,e));break}else{let v=t.map[o];v===void 0&&(v=new Yc(o),mf(t,v)),t=v}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);bb(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var wb=37297,xb=0;function _b(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var yf=new Ke;function Sb(n){ut._getMatrix(yf,ut.workingColorSpace,n);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case er:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+_b(n.getShaderSource(e),o)}else return a}function Mb(n,e){let t=Sb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tb={[hc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[gc]:"AgX",[yc]:"Neutral",[mc]:"Custom"};function Ab(n,e){let t=Tb[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new K;function Eb(){ut.getLuminanceCoefficients(Wl);let n=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Cb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Er(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(Rb,Pb)}function Pb(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(n){return n.replace(Lb,Nb)}function Nb(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function _f(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Db={[mr]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function Ub(n){return Db[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fb={[us]:"ENVMAP_MODE_REFRACTION"};function Ob(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zb={[cc]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function Bb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zb[n.combine]||"ENVMAP_BLENDING_NONE"}function Gb(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Ub(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ob(t),v=Bb(t),f=Ib(t),g=Cb(a),y=s.createProgram(),w,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Er).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(w=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?at.tonemapping_pars_fragment:"",t.toneMapping!==Si?Ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Mb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),r=jc(r),r=bf(r,t),r=wf(r,t),o=jc(o),o=bf(o,t),o=wf(o,t),r=xf(r),o=xf(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=d+w+r,E=d+m+o,_=gf(s,s.VERTEX_SHADER,x),A=gf(s,s.FRAGMENT_SHADER,E);s.attachShader(y,_),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(k){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(y)||"",j=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(A)||"",q=F.trim(),Q=j.trim(),ie=L.trim(),X=!0,ae=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,_,A);else{let $=vf(s,_,"vertex"),re=vf(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+q+`
`+$+`
`+re)}else q!==""?Ye("WebGLProgram: Program Info Log:",q):(Q===""||ie==="")&&(ae=!1);ae&&(k.diagnostics={runnable:X,programLog:q,vertexShader:{log:Q,prefix:w},fragmentShader:{log:ie,prefix:m}})}s.deleteShader(_),s.deleteShader(A),p=new ma(s,y),M=kb(s,y)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,wb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=A,this}var Hb=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kc(e),t.set(e,i)),i}},Kc=class{constructor(e){this.id=Hb++,this.code=e,this.usedTimes=0}};function Vb(n){return n===cs||n===Sr||n===Mr}function Wb(n,e,t,i,s,a){let r=new sr,o=new Jc,l=new Set,u=[],h=new Map,v=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function y(p,M,D,k,F,j){let L=k.fog,q=F.geometry,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?k.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,X=e.get(p.envMap||Q,ie),ae=f[p.type],$=i.precision;p.precision!==null&&($=i.getMaxPrecision(p.precision),$!==p.precision&&Ye("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=re!==void 0?re.length:0,Ae=0;q.morphAttributes.position!==void 0&&(Ae=1),q.morphAttributes.normal!==void 0&&(Ae=2),q.morphAttributes.color!==void 0&&(Ae=3);let ue,J,ye,Ie;if(ae){let fe=Ai[ae];ue=fe.vertexShader,J=fe.fragmentShader}else{ue=p.vertexShader,J=p.fragmentShader;let fe=o.getVertexShaderStage(p),et=o.getFragmentShaderStage(p);o.update(p,fe,et),ye=fe.id,Ie=et.id}let Oe=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),qe=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,Me=!!p.map,Ze=!!p.matcap,dt=!!X,Ne=dt&&X.isPMREMTexture===!0,Ft=!!p.aoMap,xt=!!p.lightMap,Zt=!!p.bumpMap&&p.wireframe===!1,_t=!!p.normalMap,gn=!!p.displacementMap,Vt=!!p.emissiveMap,Wt=!!p.metalnessMap,qt=!!p.roughnessMap,vt=p.anisotropy>0,P=p.clearcoat>0,rn=p.diffuseRoughness>0,wt=p.dispersion>0,Tt=p.retroreflectivity>0,pe=p.iridescence>0,Bt=p.sheen>0,Ue=p.transmission>0,Ve=vt&&!!p.anisotropyMap,T=P&&!!p.clearcoatMap,c=P&&!!p.clearcoatNormalMap,C=P&&!!p.clearcoatRoughnessMap,O=rn&&!!p.diffuseRoughnessMap,B=pe&&!!p.iridescenceMap,z=pe&&!!p.iridescenceThicknessMap,te=Bt&&!!p.sheenColorMap,N=Bt&&!!p.sheenRoughnessMap,U=!!p.specularMap,ne=!!p.specularColorMap,se=!!p.specularIntensityMap,I=Ue&&!!p.transmissionMap,V=Ue&&!!p.thicknessMap,ee=!!p.gradientMap,le=!!p.alphaMap,de=p.alphaTest>0,ce=!!p.alphaHash,xe=!!p.extensions,Z=Si;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Z=n.toneMapping);let Qe=Ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Pe={shaderID:ae,shaderType:p.type,shaderName:p.name,vertexShader:ue,fragmentShader:J,defines:p.defines,customVertexShaderID:ye,customFragmentShaderID:Ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:qe,instancingColor:qe&&F.instanceColor!==null,instancingMorph:qe&&F.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Me,matcap:Ze,envMap:dt,envMapMode:dt&&X.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?Qe.length-1:null,envMapSize:Ne?Qe[0].width:null,aoMap:Ft,lightMap:xt,bumpMap:Zt,normalMap:_t,displacementMap:gn,emissiveMap:Vt,normalMapObjectSpace:_t&&p.normalMapType===Vd,normalMapTangentSpace:_t&&p.normalMapType===Ec,packedNormalMap:_t&&p.normalMapType===Ec&&Vb(p.normalMap.format),metalnessMap:Wt,roughnessMap:qt,anisotropy:vt,anisotropyMap:Ve,clearcoat:P,clearcoatMap:T,clearcoatNormalMap:c,clearcoatRoughnessMap:C,diffuseRoughness:rn,diffuseRoughnessMap:O,dispersion:wt,retroreflection:Tt,iridescence:pe,iridescenceMap:B,iridescenceThicknessMap:z,sheen:Bt,sheenColorMap:te,sheenRoughnessMap:N,specularMap:U,specularColorMap:ne,specularIntensityMap:se,transmission:Ue,transmissionMap:I,thicknessMap:V,gradientMap:ee,opaque:p.transparent===!1&&p.blending===fa&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:ce,combine:p.combine,mapUv:Me&&g(p.map.channel),aoMapUv:Ft&&g(p.aoMap.channel),lightMapUv:xt&&g(p.lightMap.channel),bumpMapUv:Zt&&g(p.bumpMap.channel),normalMapUv:_t&&g(p.normalMap.channel),displacementMapUv:gn&&g(p.displacementMap.channel),emissiveMapUv:Vt&&g(p.emissiveMap.channel),metalnessMapUv:Wt&&g(p.metalnessMap.channel),roughnessMapUv:qt&&g(p.roughnessMap.channel),anisotropyMapUv:Ve&&g(p.anisotropyMap.channel),clearcoatMapUv:T&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:c&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:B&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:z&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:N&&g(p.sheenRoughnessMap.channel),specularMapUv:U&&g(p.specularMap.channel),specularColorMapUv:ne&&g(p.specularColorMap.channel),specularIntensityMapUv:se&&g(p.specularIntensityMap.channel),transmissionMapUv:I&&g(p.transmissionMap.channel),thicknessMapUv:V&&g(p.thicknessMap.channel),alphaMapUv:le&&g(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(_t||vt),vertexNormals:!!q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Me||le),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||q.attributes.normal===void 0&&_t===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(fe=>fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Z,decodeVideoTexture:Me&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===Et,decodeVideoTextureEmissive:Vt&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===Et,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===$n,flipSided:p.side===In,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:xe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&p.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function w(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(m(M,p),d(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function d(p,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),p.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),p.push(r.mask)}function x(p){let M=f[p.type],D;if(M){let k=Ai[M];D=nf.clone(k.uniforms)}else D=p.uniforms;return D}function E(p,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Gb(n,M,p,s),u.push(D),h.set(M,D)),D}function _(p){if(--p.usedTimes===0){let M=u.indexOf(p);u[M]=u[u.length-1],u.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:x,acquireProgram:E,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:S}}function qb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function $b(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mf(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,y,w,m,d){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:g,material:y,materialVariant:r(f),groupOrder:w,renderOrder:f.renderOrder,z:m,group:d},n[e]=x):(x.id=f.id,x.object=f,x.geometry=g,x.material=y,x.materialVariant=r(f),x.groupOrder=w,x.renderOrder=f.renderOrder,x.z=m,x.group=d),e++,x}function l(f,g,y,w,m,d,x){x.reversedDepth===!0&&(m=-m);let E=o(f,g,y,w,m,d);y.transmission>0?i.push(E):y.transparent===!0?s.push(E):t.push(E)}function u(f,g,y,w,m,d){let x=o(f,g,y,w,m,d);y.transmission>0?i.unshift(x):y.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,g){t.length>1&&t.sort(f||$b),i.length>1&&i.sort(g||Sf),s.length>1&&s.sort(g||Sf)}function v(){for(let f=e,g=n.length;f<g;f++){let y=n[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:u,finish:v,sort:h}}function Xb(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new Mf,n.set(i,[r])):s>=a.length?(r=new Mf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new tt};break;case"SpotLight":t={position:new K,direction:new K,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Jb=0;function Kb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zb(n){let e=new Yb,t=jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,a=new Xt,r=new Xt;function o(u){let h=0,v=0,f=0,g=0,y=0,w=0,m=0,d=0,x=0,E=0,_=0,A=0,S=0,p=0,M=0,D=0;u.sort(Kb);for(let F=0,j=u.length;F<j;F++){let L=u[F],q=L.color,Q=L.intensity,ie=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=q.r*Q,v+=q.g*Q,f+=q.b*Q;else if(L.isSunLight){let ae=e.get(L);if(ae.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[y]=re,i.sunShadowMap[y]=X;let _e=$.getViewportCount();for(let Ae=0;Ae<_e;Ae++)i.sunShadowMatrix[w+Ae]=$.getMatrix(Ae),i.sunShadowCascade[w+Ae]=$._cascadeData[Ae];w+=_e,y++}i.sun[g]=ae,g++}else if(L.isDirectionalLight){let ae=e.get(L);if(ae.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=ae,m++}else if(L.isSpotLight){let ae=e.get(L);ae.position.setFromMatrixPosition(L.matrixWorld),ae.color.copy(q).multiplyScalar(Q),ae.distance=ie,ae.coneCos=Math.cos(L.angle),ae.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ae.decay=L.decay,i.spot[x]=ae;let $=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,$.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[x]=$.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.spotShadow[x]=re,i.spotShadowMap[x]=X,p++}x++}else if(L.isRectAreaLight){let ae=e.get(L);ae.color.copy(q).multiplyScalar(Q),ae.halfWidth.set(L.width*.5,0,0),ae.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=ae,E++}else if(L.isPointLight){let ae=e.get(L);if(ae.color.copy(L.color).multiplyScalar(L.intensity),ae.distance=L.distance,ae.decay=L.decay,L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=L.shadow.matrix,S++}i.point[d]=ae,d++}else if(L.isHemisphereLight){let ae=e.get(L);ae.skyColor.copy(L.color).multiplyScalar(Q),ae.groundColor.copy(L.groundColor).multiplyScalar(Q),i.hemi[_]=ae,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=v,i.ambient[2]=f;let k=i.hash;(k.sunLength!==g||k.directionalLength!==m||k.pointLength!==d||k.spotLength!==x||k.rectAreaLength!==E||k.hemiLength!==_||k.numSunShadows!==y||k.numDirectionalShadows!==A||k.numPointShadows!==S||k.numSpotShadows!==p||k.numSpotMaps!==M)&&(i.sun.length=g,i.directional.length=m,i.spot.length=x,i.rectArea.length=E,i.point.length=d,i.hemi.length=_,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,k.sunLength=g,k.directionalLength=m,k.pointLength=d,k.spotLength=x,k.rectAreaLength=E,k.hemiLength=_,k.numSunShadows=y,k.numDirectionalShadows=A,k.numPointShadows=S,k.numSpotShadows=p,k.numSpotMaps=M,i.version=Jb++)}function l(u,h){let v=0,f=0,g=0,y=0,w=0,m=0,d=h.matrixWorldInverse;for(let x=0,E=u.length;x<E;x++){let _=u[x];if(_.isSunLight){let A=i.sun[v];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(d),v++}else if(_.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),f++}else if(_.isSpotLight){let A=i.spot[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),y++}else if(_.isRectAreaLight){let A=i.rectArea[w];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),r.identity(),a.copy(_.matrixWorld),a.premultiply(d),r.extractRotation(a),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),w++}else if(_.isPointLight){let A=i.point[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(d),g++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function Tf(n){let e=new Zb(n),t=[],i=[],s=[];function a(v){h.camera=v,t.length=0,i.length=0,s.length=0}function r(v){v.isLightProbeGrid?s.push(v):t.push(v)}function o(v){i.push(v)}function l(){e.setup(t),s.sort((v,f)=>v.priority-f.priority||v.id-f.id)}function u(v){e.setupView(t,v)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function Qb(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Tf(n),e.set(s,[o])):a>=r.length?(o=new Tf(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`,nw=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],iw=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Af=new Xt,Ar=new K,Wc=new K;function sw(n,e,t){let i=new Is,s=new je,a=new je,r=new zt,o=new Ho,l=new Vo,u={},h=t.maxTextureSize,v={[ls]:In,[In]:ls,[$n]:$n},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:ew,fragmentShader:tw}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new En;y.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ln(y,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let d=this.type;this.render=function(S,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===_d&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let D=n.getRenderTarget(),k=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),j=n.state;j.setBlending(Cs),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let L=d!==this.type;L&&p.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Q=>Q.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Q=S.length;q<Q;q++){let ie=S[q],X=ie.shadow;if(X===void 0){Ye("WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ae.x),s.x=a.x*ae.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ae.y),s.y=a.y*ae.y,X.mapSize.y=a.y));let $=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||L===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===da){if(ie.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Mn(s.x,s.y,{format:cs,type:li,minFilter:An,magFilter:An,generateMipmaps:!1}),X.map.texture.name=ie.name+".shadowMap",X.map.depthTexture=new Gi(s.x,s.y,Xn),X.map.depthTexture.name=ie.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt}else ie.isPointLight?(X.map=new Ir(s.x),X.map.depthTexture=new hr(s.x,oi)):(X.map=new Mn(s.x,s.y),X.map.depthTexture=new Gi(s.x,s.y,oi)),X.map.depthTexture.name=ie.name+".shadowMap",X.map.depthTexture.format=bi,this.type===mr?(X.map.depthTexture.compareFunction=$?Cc:Ic,X.map.depthTexture.minFilter=An,X.map.depthTexture.magFilter=An):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let re=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ie.isPointLight!==!0&&X.updateMatrices(ie,M);let _e=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ae=0;Ae<re;Ae++){let ue=X.getCamera(Ae);if(ie.isPointLight){let J=X.camera,ye=X.matrix,Ie=ie.distance||J.far;Ie!==J.far&&(J.far=Ie,J.updateProjectionMatrix()),Ar.setFromMatrixPosition(ie.matrixWorld),J.position.copy(Ar),Wc.copy(J.position),Wc.add(nw[Ae]),J.up.copy(iw[Ae]),J.lookAt(Wc),J.updateMatrixWorld(),ye.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Af.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Af,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(X.map),n.clear());let J=X.getViewport(Ae);r.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),j.viewport(r)}i=X.getFrustum(Ae),_(p,M,ue,ie,_e,this.type)}X.isPointLightShadow!==!0&&this.type===da&&x(X,M),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(D,k,F)};function x(S,p){let M=e.update(w);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(s.x,s.y,{format:cs,type:li}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,M,f,w,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,M,g,w,null)}function E(S,p,M,D){let k=null,F=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)k=F;else if(k=M.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let j=k.uuid,L=p.uuid,q=u[j];q===void 0&&(q={},u[j]=q);let Q=q[L];Q===void 0&&(Q=k.clone(),q[L]=Q,p.addEventListener("dispose",A)),k=Q}if(k.visible=p.visible,k.wireframe=p.wireframe,D===da?k.side=p.shadowSide!==null?p.shadowSide:p.side:k.side=p.shadowSide!==null?p.shadowSide:v[p.side],k.alphaMap=p.alphaMap,k.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,k.map=p.map,k.clipShadows=p.clipShadows,k.clippingPlanes=p.clippingPlanes,k.clipIntersection=p.clipIntersection,k.displacementMap=p.displacementMap,k.displacementScale=p.displacementScale,k.displacementBias=p.displacementBias,k.wireframeLinewidth=p.wireframeLinewidth,k.linewidth=p.linewidth,M.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let j=n.properties.get(k);j.light=M}return k}function _(S,p,M,D,k,F){if(S.visible===!1)return;if(S.layers.test(k)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===da)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let q=e.update(S),Q=S.material;if(Array.isArray(Q)){let ie=q.groups;for(let X=0,ae=ie.length;X<ae;X++){let $=ie[X],re=Q[$.materialIndex];if(re&&re.visible){let _e=E(S,re,D,F);S.onBeforeShadow(n,S,p,M,q,_e,$),n.renderBufferDirect(M,null,q,_e,S,$),S.onAfterShadow(n,S,p,M,q,_e,$)}}}else if(Q.visible){let ie=E(S,Q,D,F);S.onBeforeShadow(n,S,p,M,q,ie,null),n.renderBufferDirect(M,null,q,ie,S,null),S.onAfterShadow(n,S,p,M,q,ie,null)}}let L=S.children;for(let q=0,Q=L.length;q<Q;q++)_(L[q],p,M,D,k,F)}function A(S){S.target.removeEventListener("dispose",A);for(let M in u){let D=u[M],k=S.target.uuid;k in D&&(D[k].dispose(),delete D[k])}}}function aw(n,e){function t(){let I=!1,V=new zt,ee=null,le=new zt(0,0,0,0);return{setMask:function(de){ee!==de&&!I&&(n.colorMask(de,de,de,de),ee=de)},setLocked:function(de){I=de},setClear:function(de,ce,xe,Z,Qe){Qe===!0&&(de*=Z,ce*=Z,xe*=Z),V.set(de,ce,xe,Z),le.equals(V)===!1&&(n.clearColor(de,ce,xe,Z),le.copy(V))},reset:function(){I=!1,ee=null,le.set(-1,0,0,0)}}}function i(){let I=!1,V=!1,ee=null,le=null,de=null;return{setReversed:function(ce){if(V!==ce){let xe=e.get("EXT_clip_control");ce?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),V=ce;let Z=de;de=null,this.setClear(Z)}},getReversed:function(){return V},setTest:function(ce){ce?we(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ce){ee!==ce&&!I&&(n.depthMask(ce),ee=ce)},setFunc:function(ce){if(V&&(ce=ef[ce]),le!==ce){switch(ce){case So:n.depthFunc(n.NEVER);break;case Mo:n.depthFunc(n.ALWAYS);break;case To:n.depthFunc(n.LESS);break;case ra:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Eo:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ce}},setLocked:function(ce){I=ce},setClear:function(ce){de!==ce&&(de=ce,V&&(ce=1-ce),n.clearDepth(ce))},reset:function(){I=!1,ee=null,le=null,de=null,V=!1}}}function s(){let I=!1,V=null,ee=null,le=null,de=null,ce=null,xe=null,Z=null,Qe=null;return{setTest:function(Pe){I||(Pe?we(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Pe){V!==Pe&&!I&&(n.stencilMask(Pe),V=Pe)},setFunc:function(Pe,fe,et){(ee!==Pe||le!==fe||de!==et)&&(n.stencilFunc(Pe,fe,et),ee=Pe,le=fe,de=et)},setOp:function(Pe,fe,et){(ce!==Pe||xe!==fe||Z!==et)&&(n.stencilOp(Pe,fe,et),ce=Pe,xe=fe,Z=et)},setLocked:function(Pe){I=Pe},setClear:function(Pe){Qe!==Pe&&(n.clearStencil(Pe),Qe=Pe)},reset:function(){I=!1,V=null,ee=null,le=null,de=null,ce=null,xe=null,Z=null,Qe=null}}}let a=new t,r=new i,o=new s,l={},u=new WeakMap,h={},v={},f={},g=new WeakMap,y=[],w=null,m=!1,d=null,x=null,E=null,_=null,A=null,S=null,p=null,M=new tt(0,0,0),D=0,k=!1,F=null,j=null,L=null,q=null,Q=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ae>=2);let re=null,_e={},Ae=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),J=new zt().fromArray(Ae),ye=new zt().fromArray(ue);function Ie(I,V,ee,le){let de=new Uint8Array(4),ce=n.createTexture();n.bindTexture(I,ce),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<ee;xe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(V+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return ce}let Oe={};Oe[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),we(n.DEPTH_TEST),r.setFunc(ra),_t(!1),gn(ac),we(n.CULL_FACE),xt(Cs);function we(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function qe(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ut(I,V){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===V&&f[n.READ_FRAMEBUFFER]===V?!1:(n.bindFramebuffer(n.FRAMEBUFFER,V),f[n.DRAW_FRAMEBUFFER]=V,f[n.READ_FRAMEBUFFER]=V,!0):f[I]===V?!1:(n.bindFramebuffer(I,V),f[I]=V,!0)}function Me(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function Ze(I,V){let ee=y,le=!1;if(I){ee=g.get(V),ee===void 0&&(ee=[],g.set(V,ee));let de=I.textures;if(ee.length!==de.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,xe=de.length;ce<xe;ce++)ee[ce]=n.COLOR_ATTACHMENT0+ce;ee.length=de.length,le=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,le=!0);le&&n.drawBuffers(ee)}function dt(I){return w!==I?(n.useProgram(I),w=I,!0):!1}let Ne={[ks]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};Ne[Td]=n.MIN,Ne[Ad]=n.MAX;let Ft={[Ed]:n.ZERO,[sl]:n.ONE,[Id]:n.SRC_COLOR,[uc]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[kd]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[gr]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Rd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Fd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(I,V,ee,le,de,ce,xe,Z,Qe,Pe){if(I===Cs){m===!0&&(qe(n.BLEND),m=!1);return}if(m===!1&&(we(n.BLEND),m=!0),I!==il){if(I!==d||Pe!==k){if((x!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),x=ks,A=ks),Pe)switch(I){case fa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}E=null,_=null,S=null,p=null,M.set(0,0,0),D=0,d=I,k=Pe}return}de=de||V,ce=ce||ee,xe=xe||le,(V!==x||de!==A)&&(n.blendEquationSeparate(Ne[V],Ne[de]),x=V,A=de),(ee!==E||le!==_||ce!==S||xe!==p)&&(n.blendFuncSeparate(Ft[ee],Ft[le],Ft[ce],Ft[xe]),E=ee,_=le,S=ce,p=xe),(Z.equals(M)===!1||Qe!==D)&&(n.blendColor(Z.r,Z.g,Z.b,Qe),M.copy(Z),D=Qe),d=I,k=!1}function Zt(I,V){I.side===$n?qe(n.CULL_FACE):we(n.CULL_FACE);let ee=I.side===In;V&&(ee=!ee),_t(ee),I.blending===fa&&I.transparent===!1?xt(Cs):xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function gn(I){I!==wd?(we(n.CULL_FACE),I!==j&&(I===ac?n.cullFace(n.BACK):I===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),j=I}function Vt(I){I!==L&&(X&&n.lineWidth(I),L=I)}function Wt(I,V,ee){I?(we(n.POLYGON_OFFSET_FILL),(q!==V||Q!==ee)&&(q=V,Q=ee,r.getReversed()&&(V=-V,ee=-ee),n.polygonOffset(V,ee))):qe(n.POLYGON_OFFSET_FILL)}function qt(I){I?we(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function vt(I){I===void 0&&(I=n.TEXTURE0+ie-1),re!==I&&(n.activeTexture(I),re=I)}function P(I,V,ee){ee===void 0&&(re===null?ee=n.TEXTURE0+ie-1:ee=re);let le=_e[ee];le===void 0&&(le={type:void 0,texture:void 0},_e[ee]=le),(le.type!==I||le.texture!==V)&&(re!==ee&&(n.activeTexture(ee),re=ee),n.bindTexture(I,V||Oe[I]),le.type=I,le.texture=V)}function rn(){let I=_e[re];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function pe(){try{n.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Bt(){try{n.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function T(){try{n.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function c(){try{n.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function C(){try{n.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function O(){try{n.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function B(I){return v[I]!==void 0?v[I]:n.getParameter(I)}function z(I,V){v[I]!==V&&(n.pixelStorei(I,V),v[I]=V)}function te(I){J.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function N(I){ye.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function U(I,V){let ee=u.get(V);ee===void 0&&(ee=new WeakMap,u.set(V,ee));let le=ee.get(I);le===void 0&&(le=n.getUniformBlockIndex(V,I.name),n.uniformBlockBinding(V,le,le),ee.set(I,le))}function ne(I,V,ee){let de=u.get(V).get(I);l[de]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ee),l[de]=ee)}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},v={},re=null,_e={},f={},l={},g=new WeakMap,y=[],w=null,m=!1,d=null,x=null,E=null,_=null,A=null,S=null,p=null,M=new tt(0,0,0),D=0,k=!1,F=null,j=null,L=null,q=null,Q=null,J.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:we,disable:qe,bindFramebuffer:Ut,getBoundFramebuffer:Me,drawBuffers:Ze,useProgram:dt,setBlending:xt,setMaterial:Zt,setFlipSided:_t,setCullFace:gn,setLineWidth:Vt,setPolygonOffset:Wt,setScissorTest:qt,activeTexture:vt,bindTexture:P,unbindTexture:rn,compressedTexImage2D:wt,compressedTexImage3D:Tt,texImage2D:C,texImage3D:O,pixelStorei:z,getParameter:B,updateUBOMapping:U,uniformBlockBinding:ne,texStorage2D:T,texStorage3D:c,texSubImage2D:pe,texSubImage3D:Bt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:te,viewport:N,reset:se}}function rw(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new je,h=new WeakMap,v=new Set,f,g=new WeakMap,y=new Set,w=new FinalizationRegistry(T=>y.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,c){return m?new OffscreenCanvas(T,c):nr("canvas")}function x(T,c,C){let O=1,B=Ve(T);if((B.width>C||B.height>C)&&(O=C/Math.max(B.width,B.height)),O<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let z=Math.floor(O*B.width),te=Math.floor(O*B.height);f===void 0&&(f=d(z,te));let N=c?d(z,te):f;return N.width=z,N.height=te,N.getContext("2d").drawImage(T,0,0,z,te),Ye("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+z+"x"+te+")."),N}else return"data"in T&&Ye("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),T;return T}function E(T){return T.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function _(T){n.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,c,C,O,B,z=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te;O&&(te=e.get("EXT_texture_norm16"),te||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=c;if(c===n.RED&&(C===n.FLOAT&&(N=n.R32F),C===n.HALF_FLOAT&&(N=n.R16F),C===n.UNSIGNED_BYTE&&(N=n.R8),C===n.UNSIGNED_SHORT&&te&&(N=te.R16_EXT),C===n.SHORT&&te&&(N=te.R16_SNORM_EXT)),c===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(N=n.R8UI),C===n.UNSIGNED_SHORT&&(N=n.R16UI),C===n.UNSIGNED_INT&&(N=n.R32UI),C===n.BYTE&&(N=n.R8I),C===n.SHORT&&(N=n.R16I),C===n.INT&&(N=n.R32I)),c===n.RG&&(C===n.FLOAT&&(N=n.RG32F),C===n.HALF_FLOAT&&(N=n.RG16F),C===n.UNSIGNED_BYTE&&(N=n.RG8),C===n.UNSIGNED_SHORT&&te&&(N=te.RG16_EXT),C===n.SHORT&&te&&(N=te.RG16_SNORM_EXT)),c===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(N=n.RG8UI),C===n.UNSIGNED_SHORT&&(N=n.RG16UI),C===n.UNSIGNED_INT&&(N=n.RG32UI),C===n.BYTE&&(N=n.RG8I),C===n.SHORT&&(N=n.RG16I),C===n.INT&&(N=n.RG32I)),c===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(N=n.RGB8UI),C===n.UNSIGNED_SHORT&&(N=n.RGB16UI),C===n.UNSIGNED_INT&&(N=n.RGB32UI),C===n.BYTE&&(N=n.RGB8I),C===n.SHORT&&(N=n.RGB16I),C===n.INT&&(N=n.RGB32I)),c===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),C===n.UNSIGNED_INT&&(N=n.RGBA32UI),C===n.BYTE&&(N=n.RGBA8I),C===n.SHORT&&(N=n.RGBA16I),C===n.INT&&(N=n.RGBA32I)),c===n.RGB&&(C===n.UNSIGNED_SHORT&&te&&(N=te.RGB16_EXT),C===n.SHORT&&te&&(N=te.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),c===n.RGBA){let U=z?er:ut.getTransfer(B);C===n.FLOAT&&(N=n.RGBA32F),C===n.HALF_FLOAT&&(N=n.RGBA16F),C===n.UNSIGNED_BYTE&&(N=U===Et?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&te&&(N=te.RGBA16_EXT),C===n.SHORT&&te&&(N=te.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function p(T,c){let C;return T?c===null||c===oi||c===Rs?C=n.DEPTH24_STENCIL8:c===Xn?C=n.DEPTH32F_STENCIL8:c===pa&&(C=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===oi||c===Rs?C=n.DEPTH_COMPONENT24:c===Xn?C=n.DEPTH_COMPONENT32F:c===pa&&(C=n.DEPTH_COMPONENT16),C}function M(T,c){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==jt&&T.minFilter!==An?Math.log2(Math.max(c.width,c.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?c.mipmaps.length:1}function D(T){let c=new WeakRef(T);i.get(T).__ref=c,y.add(c),w.register(T,c,c)}function k(T){let c=i.get(T).__ref;c!==void 0&&(y.delete(c),w.unregister(c))}function F(T){L(T.target)}function j(T){q(T.target)}function L(T){T.removeEventListener("dispose",F),k(T),ie(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&v.delete(T)}function q(T){T.removeEventListener("dispose",j),k(T),ae(T)}function Q(){for(let T of y){let c=T.deref();c!==void 0&&(c.isRenderTarget===!0?q(c):L(c))}y.clear(),v.clear()}function ie(T){let c=i.get(T);if(c.__webglInit===void 0)return;let C=T.source,O=g.get(C);if(O){let B=O[c.__cacheKey];B.usedTimes--,B.usedTimes===0&&X(T),Object.keys(O).length===0&&g.delete(C)}i.remove(T)}function X(T){let c=i.get(T);n.deleteTexture(c.__webglTexture);let C=T.source,O=g.get(C);delete O[c.__cacheKey],r.memory.textures--}function ae(T){let c=i.get(T);c.__depthDisposeCallback&&c.__depthDisposeCallback();let C=T.depthTexture;if(C&&C.renderTarget===T&&L(C),T.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(c.__webglFramebuffer[B]))for(let z=0;z<c.__webglFramebuffer[B].length;z++)n.deleteFramebuffer(c.__webglFramebuffer[B][z]);else n.deleteFramebuffer(c.__webglFramebuffer[B]);c.__webglDepthbuffer&&n.deleteRenderbuffer(c.__webglDepthbuffer[B])}else{if(Array.isArray(c.__webglFramebuffer))for(let B=0;B<c.__webglFramebuffer.length;B++)n.deleteFramebuffer(c.__webglFramebuffer[B]);else n.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&n.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&n.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let B=0;B<c.__webglColorRenderbuffer.length;B++)c.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(c.__webglColorRenderbuffer[B]);c.__webglDepthRenderbuffer&&n.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let O=T.textures;for(let B=0,z=O.length;B<z;B++){let te=i.get(O[B]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),r.memory.textures--),i.remove(O[B])}i.remove(T)}let $=0;function re(){$=0}function _e(){return $}function Ae(T){$=T}function ue(){let T=$;return T>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,T}function J(T){let c=[];return c.push(T.wrapS),c.push(T.wrapT),c.push(T.wrapR||0),c.push(T.magFilter),c.push(T.minFilter),c.push(T.anisotropy),c.push(T.internalFormat),c.push(T.format),c.push(T.type),c.push(T.generateMipmaps),c.push(T.mipmapsAutoUpdate),c.push(T.premultiplyAlpha),c.push(T.flipY),c.push(T.unpackAlignment),c.push(T.colorSpace),c.join()}function ye(T,c){let C=i.get(T);if(T.isVideoTexture&&Bt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&C.__version!==T.version){let O=T.image;if(O===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(C,T,c);return}}else T.isExternalTexture&&(C.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+c)}function Ie(T,c){let C=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){xt(C,T,c);return}else T.isExternalTexture&&(C.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+c)}function Oe(T,c){let C=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){xt(C,T,c);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+c)}function we(T,c){let C=i.get(T);if(T.version>0&&C.__version!==T.version){Zt(C,T,c);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+c)}let qe={[ko]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Ro]:n.MIRRORED_REPEAT},Ut={[jt]:n.NEAREST,[al]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Gd]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},Me={[qd]:n.NEVER,[kc]:n.ALWAYS,[$d]:n.LESS,[Ic]:n.LEQUAL,[Xd]:n.EQUAL,[Cc]:n.GEQUAL,[Yd]:n.GREATER,[jd]:n.NOTEQUAL};function Ze(T,c){let C=c.magFilter,O=c.minFilter;if(c.type===Xn&&c.format!==bi&&c.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((C!==jt||O!==jt&&O!==al)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=jt,O=O!==jt&&O!==An&&c.mipmaps.length>0?al:jt),n.texParameteri(T,n.TEXTURE_WRAP_S,qe[c.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,qe[c.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,qe[c.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ut[C]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ut[O]),c.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Me[c.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===jt||c.minFilter!==bc&&c.minFilter!==Vi||c.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,s.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function dt(T,c){let C=!1;T.__webglInit===void 0&&(T.__webglInit=!0,c.addEventListener("dispose",F),D(c));let O=c.source,B=g.get(O);B===void 0&&(B={},g.set(O,B));let z=J(c);if(z!==T.__cacheKey){B[z]===void 0&&(B[z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,C=!0),B[z].usedTimes++;let te=B[T.__cacheKey];te!==void 0&&(B[T.__cacheKey].usedTimes--,te.usedTimes===0&&X(c)),T.__cacheKey=z,T.__webglTexture=B[z].texture}return C}function Ne(T,c,C){return Math.floor(Math.floor(T/C)/c)}function Ft(T,c,C,O){let z=T.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,c.width,c.height,C,O,c.data);else{z.sort((se,I)=>se.start-I.start);let te=0;for(let se=1;se<z.length;se++){let I=z[te],V=z[se],ee=I.start+I.count,le=Ne(V.start,c.width,4),de=Ne(I.start,c.width,4);V.start<=ee+1&&le===de&&Ne(V.start+V.count-1,c.width,4)===le?I.count=Math.max(I.count,V.start+V.count-I.start):(++te,z[te]=V)}z.length=te+1;let N=t.getParameter(n.UNPACK_ROW_LENGTH),U=t.getParameter(n.UNPACK_SKIP_PIXELS),ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,c.width);for(let se=0,I=z.length;se<I;se++){let V=z[se],ee=Math.floor(V.start/4),le=Math.ceil(V.count/4),de=ee%c.width,ce=Math.floor(ee/c.width),xe=le,Z=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(n.TEXTURE_2D,0,de,ce,xe,Z,C,O,c.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,N),t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function xt(T,c,C){let O=n.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),c.isData3DTexture&&(O=n.TEXTURE_3D);let B=dt(T,c),z=c.source;t.bindTexture(O,T.__webglTexture,n.TEXTURE0+C);let te=i.get(z);if(z.version!==te.__version||B===!0){if(t.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){let Z=ut.getPrimaries(ut.workingColorSpace),Qe=c.colorSpace===ci?null:ut.getPrimaries(c.colorSpace),Pe=c.colorSpace===ci||Z===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,c.unpackAlignment);let U=x(c.image,!1,s.maxTextureSize);U=Ue(c,U);let ne=a.convert(c.format,c.colorSpace),se=a.convert(c.type),I=S(c.internalFormat,ne,se,c.normalized,c.colorSpace,c.isVideoTexture);Ze(O,c);let V,ee=c.mipmaps,le=c.isVideoTexture!==!0,de=te.__version===void 0||B===!0,ce=z.dataReady,xe=M(c,U);if(c.isDepthTexture)I=p(c.format===Mi,c.type),de&&(le?t.texStorage2D(n.TEXTURE_2D,1,I,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,I,U.width,U.height,0,ne,se,null));else if(c.isDataTexture)if(ee.length>0){le&&de&&t.texStorage2D(n.TEXTURE_2D,xe,I,ee[0].width,ee[0].height);for(let Z=0,Qe=ee.length;Z<Qe;Z++)V=ee[Z],le?ce&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,V.width,V.height,ne,se,V.data):t.texImage2D(n.TEXTURE_2D,Z,I,V.width,V.height,0,ne,se,V.data);c.generateMipmaps=!1}else le?(de&&t.texStorage2D(n.TEXTURE_2D,xe,I,U.width,U.height),ce&&Ft(c,U,ne,se)):t.texImage2D(n.TEXTURE_2D,0,I,U.width,U.height,0,ne,se,U.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){le&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,I,ee[0].width,ee[0].height,U.depth);for(let Z=0,Qe=ee.length;Z<Qe;Z++)if(V=ee[Z],c.format!==ui)if(ne!==null)if(le){if(ce)if(c.layerUpdates.size>0){let Pe=Fc(V.width,V.height,c.format,c.type);for(let fe of c.layerUpdates){let et=V.data.subarray(fe*Pe/V.data.BYTES_PER_ELEMENT,(fe+1)*Pe/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,fe,V.width,V.height,1,ne,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,V.width,V.height,U.depth,ne,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,I,V.width,V.height,U.depth,0,V.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,V.width,V.height,U.depth,ne,se,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,I,V.width,V.height,U.depth,0,ne,se,V.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{le&&de&&t.texStorage2D(n.TEXTURE_2D,xe,I,ee[0].width,ee[0].height);for(let Z=0,Qe=ee.length;Z<Qe;Z++)V=ee[Z],c.format!==ui?ne!==null?le?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,V.width,V.height,ne,V.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,I,V.width,V.height,0,V.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ce&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,V.width,V.height,ne,se,V.data):t.texImage2D(n.TEXTURE_2D,Z,I,V.width,V.height,0,ne,se,V.data)}else if(c.isDataArrayTexture)if(le){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,I,U.width,U.height,U.depth),ce)if(c.layerUpdates.size>0){let Z=Fc(U.width,U.height,c.format,c.type);for(let Qe of c.layerUpdates){let Pe=U.data.subarray(Qe*Z/U.data.BYTES_PER_ELEMENT,(Qe+1)*Z/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,U.width,U.height,1,ne,se,Pe)}c.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,ne,se,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,U.width,U.height,U.depth,0,ne,se,U.data);else if(c.isData3DTexture)le?(de&&t.texStorage3D(n.TEXTURE_3D,xe,I,U.width,U.height,U.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,ne,se,U.data)):t.texImage3D(n.TEXTURE_3D,0,I,U.width,U.height,U.depth,0,ne,se,U.data);else if(c.isFramebufferTexture){if(de)if(le)t.texStorage2D(n.TEXTURE_2D,xe,I,U.width,U.height);else{let Z=U.width,Qe=U.height;for(let Pe=0;Pe<xe;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,I,Z,Qe,0,ne,se,null),Z>>=1,Qe>>=1}}else if(c.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Z=n.canvas;if(Z.getAttribute("content")!=="drawable"&&Z.setAttribute("content","drawable"),U.hasAttribute("drawable")||U.setAttribute("drawable",""),U.parentNode!==Z){Z.appendChild(U),v.add(c),Z.onpaint=et=>{let Gt=et.changedElements;for(let Nt of v)Gt.includes(Nt.image)&&(Nt.needsUpdate=!0)},Z.requestPaint();return}let Qe;try{Qe=Z.getElementImageDefaultSize(U)}catch(et){if(et.name!=="InvalidStateError")throw et;Z.requestPaint();return}let Pe=Math.ceil(Qe.width),fe=Math.ceil(Qe.height);if(Pe===0||fe===0)return;(de||T.__width!==Pe||T.__height!==fe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,fe,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Pe,T.__height=fe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,U,{width:Pe,height:fe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(le&&de){let Z=Ve(ee[0]);t.texStorage2D(n.TEXTURE_2D,xe,I,Z.width,Z.height)}for(let Z=0,Qe=ee.length;Z<Qe;Z++)V=ee[Z],le?ce&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ne,se,V):t.texImage2D(n.TEXTURE_2D,Z,I,ne,se,V);c.generateMipmaps=!1}else if(le){if(de){let Z=Ve(U);t.texStorage2D(n.TEXTURE_2D,xe,I,Z.width,Z.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,se,U)}else t.texImage2D(n.TEXTURE_2D,0,I,ne,se,U);E(c)&&c.mipmapsAutoUpdate===!0&&_(O),te.__version=z.version,c.onUpdate&&c.onUpdate(c)}T.__version=c.version}function Zt(T,c,C){if(c.image.length!==6)return;let O=dt(T,c),B=c.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+C);let z=i.get(B);if(B.version!==z.__version||O===!0){t.activeTexture(n.TEXTURE0+C);let te=ut.getPrimaries(ut.workingColorSpace),N=c.colorSpace===ci?null:ut.getPrimaries(c.colorSpace),U=c.colorSpace===ci||te===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let ne=c.isCompressedTexture||c.image[0].isCompressedTexture,se=c.image[0]&&c.image[0].isDataTexture,I=[];for(let fe=0;fe<6;fe++)!ne&&!se?I[fe]=x(c.image[fe],!0,s.maxCubemapSize):I[fe]=se?c.image[fe].image:c.image[fe],I[fe]=Ue(c,I[fe]);let V=I[0],ee=a.convert(c.format,c.colorSpace),le=a.convert(c.type),de=S(c.internalFormat,ee,le,c.normalized,c.colorSpace),ce=c.isVideoTexture!==!0,xe=z.__version===void 0||O===!0,Z=B.dataReady,Qe=M(c,V);Ze(n.TEXTURE_CUBE_MAP,c);let Pe;if(c.isDepthTexture){if(de=p(c.format===Mi,c.type),xe)if(ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,V.width,V.height);else for(let fe=0;fe<6;fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,V.width,V.height,0,ee,le,null)}else if(ne){ce&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,de,V.width,V.height);for(let fe=0;fe<6;fe++){Pe=I[fe].mipmaps;for(let et=0;et<Pe.length;et++){let Gt=Pe[et];c.format!==ui?ee!==null?ce?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et,0,0,Gt.width,Gt.height,ee,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et,de,Gt.width,Gt.height,0,Gt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et,0,0,Gt.width,Gt.height,ee,le,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et,de,Gt.width,Gt.height,0,ee,le,Gt.data)}}}else{if(Pe=c.mipmaps,ce&&xe){Pe.length>0&&Qe++;let fe=Ve(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,de,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(se){ce?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,I[fe].width,I[fe].height,ee,le,I[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,I[fe].width,I[fe].height,0,ee,le,I[fe].data);for(let et=0;et<Pe.length;et++){let Nt=Pe[et].image[fe].image;ce?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et+1,0,0,Nt.width,Nt.height,ee,le,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et+1,de,Nt.width,Nt.height,0,ee,le,Nt.data)}}else{ce?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ee,le,I[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,de,ee,le,I[fe]);for(let et=0;et<Pe.length;et++){let Gt=Pe[et];ce?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et+1,0,0,ee,le,Gt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,et+1,de,ee,le,Gt.image[fe])}}}E(c)&&c.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),z.__version=B.version,c.onUpdate&&c.onUpdate(c)}T.__version=c.version}function _t(T,c,C,O,B,z){let te=a.convert(C.format,C.colorSpace),N=a.convert(C.type),U=S(C.internalFormat,te,N,C.normalized,C.colorSpace),ne=i.get(c),se=i.get(C);if(se.__renderTarget=c,!ne.__hasExternalTextures){let I=Math.max(1,c.width>>z),V=Math.max(1,c.height>>z);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,z,U,I,V,c.depth,0,te,N,null):t.texImage2D(B,z,U,I,V,0,te,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),pe(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,B,se.__webglTexture,0,Tt(c)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,B,se.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(T,c,C){if(n.bindRenderbuffer(n.RENDERBUFFER,T),c.depthBuffer){let O=c.depthTexture,B=O&&O.isDepthTexture?O.type:null,z=p(c.stencilBuffer,B),te=c.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(c)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(c),z,c.width,c.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(c),z,c.width,c.height):n.renderbufferStorage(n.RENDERBUFFER,z,c.width,c.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,T)}else{let O=c.textures;for(let B=0;B<O.length;B++){let z=O[B],te=a.convert(z.format,z.colorSpace),N=a.convert(z.type),U=S(z.internalFormat,te,N,z.normalized,z.colorSpace);pe(c)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(c),U,c.width,c.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(c),U,c.width,c.height):n.renderbufferStorage(n.RENDERBUFFER,U,c.width,c.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(T,c,C){let O=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(c.depthTexture);B.__renderTarget=c;let z=O?c.depthTexture.image[0]:c.depthTexture.image;(!B.__webglTexture||z.width!==c.width||z.height!==c.height)&&(z.width=c.width,z.height=c.height,c.depthTexture.needsUpdate=!0),O?we(c.depthTexture,0):ye(c.depthTexture,0);let te=B.__webglTexture,N=Tt(c),U=O?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,ne=c.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(c.depthTexture.format===bi)pe(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,U,te,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,ne,U,te,0);else if(c.depthTexture.format===Mi)pe(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,U,te,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,ne,U,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(T){let c=i.get(T),C=T.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==T.depthTexture){let O=T.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),O){let B=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,O.removeEventListener("dispose",B)};O.addEventListener("dispose",B),c.__depthDisposeCallback=B}c.__boundDepthTexture=O}if(T.depthTexture&&!c.__autoAllocateDepthBuffer)if(C)for(let O=0;O<6;O++)Vt(c.__webglFramebuffer[O],T,O);else T.texture.mipmaps.length>0?Vt(c.__webglFramebuffer[0],T,0):Vt(c.__webglFramebuffer,T,0);else if(C){c.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer[O]),c.__webglDepthbuffer[O]===void 0)c.__webglDepthbuffer[O]=n.createRenderbuffer(),gn(c.__webglDepthbuffer[O],T,!1);else{let B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=c.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,z)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=n.createRenderbuffer(),gn(c.__webglDepthbuffer,T,!1);else{let B=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=c.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(T,c,C){let O=i.get(T);c!==void 0&&_t(O.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Wt(T)}function vt(T){let c=T.texture,C=i.get(T),O=i.get(c);T.addEventListener("dispose",j),D(T);let B=T.textures,z=T.isWebGLCubeRenderTarget===!0,te=B.length>1;if(te||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=c.version,r.memory.textures++),z){C.__webglFramebuffer=[];for(let N=0;N<6;N++)if(c.mipmaps.length>0){C.__webglFramebuffer[N]=[];for(let U=0;U<c.mipmaps.length;U++)C.__webglFramebuffer[N][U]=n.createFramebuffer()}else C.__webglFramebuffer[N]=n.createFramebuffer()}else{if(c.mipmaps.length>0){C.__webglFramebuffer=[];for(let N=0;N<c.mipmaps.length;N++)C.__webglFramebuffer[N]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(te)for(let N=0,U=B.length;N<U;N++){let ne=i.get(B[N]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&pe(T)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let N=0;N<B.length;N++){let U=B[N];C.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[N]);let ne=a.convert(U.format,U.colorSpace),se=a.convert(U.type),I=S(U.internalFormat,ne,se,U.normalized,U.colorSpace,T.isXRRenderTarget===!0),V=Tt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,I,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,C.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),gn(C.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,c);for(let N=0;N<6;N++)if(c.mipmaps.length>0)for(let U=0;U<c.mipmaps.length;U++)_t(C.__webglFramebuffer[N][U],T,c,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,U);else _t(C.__webglFramebuffer[N],T,c,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);E(c)?_(n.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(te){for(let N=0,U=B.length;N<U;N++){let ne=B[N],se=i.get(ne),I=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,se.__webglTexture),Ze(I,ne),_t(C.__webglFramebuffer,T,ne,n.COLOR_ATTACHMENT0+N,I,0),E(ne)&&_(I)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,O.__webglTexture),Ze(N,c),c.mipmaps.length>0)for(let U=0;U<c.mipmaps.length;U++)_t(C.__webglFramebuffer[U],T,c,n.COLOR_ATTACHMENT0,N,U);else _t(C.__webglFramebuffer,T,c,n.COLOR_ATTACHMENT0,N,0);E(c)?_(N):c.mipmaps.length>0&&n.texParameteri(N,n.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Wt(T)}function P(T){let c=T.textures;for(let C=0,O=c.length;C<O;C++){let B=c[C];if(E(B)&&B.mipmapsAutoUpdate===!0){let z=A(T),te=i.get(B).__webglTexture;t.bindTexture(z,te),_(z),t.unbindTexture()}}}let rn=[];function wt(T){if(T.samples>0){if(pe(T)===!1){let c=T.textures,C=T.width,O=T.height,B=n.COLOR_BUFFER_BIT,z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=i.get(T),N=c.length>1;if(N)for(let ne=0;ne<c.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ne=0;ne<c.length;ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let se=i.get(c[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,C,O,0,0,C,O,B,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&rn.push(z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let ne=0;ne<c.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let se=i.get(c[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let c=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[c])}}}function Tt(T){return Math.min(s.maxSamples,T.samples)}function pe(T){let c=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function Bt(T){let c=r.render.frame;h.get(T)!==c&&(h.set(T,c),T.update())}function Ue(T,c){let C=T.colorSpace,O=T.format,B=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||C!==Ts&&C!==ci&&(ut.getTransfer(C)===Et?(O!==ui||B!==On)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",C)),c}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=ue,this.resetTextureUnits=re,this.getTextureUnits=_e,this.setTextureUnits=Ae,this.setTexture2D=ye,this.setTexture2DArray=Ie,this.setTexture3D=Oe,this.setTextureCube=we,this.rebindTextures=qt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=pe,this.dispose=Q}function ow(n,e){function t(i,s=ci){let a,r=ut.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_c)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wc)return n.BYTE;if(i===xc)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Mc)return n.ALPHA;if(i===Tc)return n.RGB;if(i===ui)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===br||i===wr||i===xr||i===_r)if(r===Et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===br)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===br)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===fl||i===pl||i===ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===yl||i===vl||i===bl||i===wl||i===Sr||i===xl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===gl||i===yl)return r===Et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===vl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return a.COMPRESSED_R11_EAC;if(i===wl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Sr)return a.COMPRESSED_RG11_EAC;if(i===xl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===Sl||i===Ml||i===Tl||i===Al||i===El||i===Il||i===Cl||i===kl||i===Rl||i===Pl||i===Ll||i===Nl||i===Dl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===_l)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return r===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Ol)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ul)return r===Et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Bl||i===Mr||i===Gl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===zl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uw=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qn({vertexShader:lw,fragmentShader:uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends wi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,u=null,h=null,v=null,f=null,g=null,y=null,w=typeof XRWebGLBinding<"u",m=new Zc,d={},x=t.getContextAttributes(),E=null,_=null,A=[],S=[],p=new je,M=null,D=null,k=new _n;k.viewport=new zt;let F=new _n;F.viewport=new zt;let j=[k,F],L=new tl,q=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=A[J];return ye===void 0&&(ye=new ua,A[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=A[J];return ye===void 0&&(ye=new ua,A[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=A[J];return ye===void 0&&(ye=new ua,A[J]=ye),ye.getHandSpace()};function ie(J){let ye=S.indexOf(J.inputSource);if(ye===-1)return;let Ie=A[ye];Ie!==void 0&&(Ie.update(J.inputSource,J.frame,u||r),Ie.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let J=0;J<A.length;J++){let ye=S[J];ye!==null&&(S[J]=null,A[J].disconnect(ye))}q=null,Q=null,m.reset();for(let J in d)delete d[J];if(e.setRenderTarget(E),g=null,f=null,v=null,s=null,_=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return v===null&&w&&(v=new XRWebGLBinding(s,t)),v},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Oe=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=x.stencil?Mi:bi,Oe=x.stencil?Rs:oi);let qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};v=this.getBinding(),f=v.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Mn(f.textureWidth,f.textureHeight,{format:ui,type:On,depthTexture:new Gi(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Mn(g.framebufferWidth,g.framebufferHeight,{format:ui,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(J){for(let ye=0;ye<J.removed.length;ye++){let Ie=J.removed[ye],Oe=S.indexOf(Ie);Oe>=0&&(S[Oe]=null,A[Oe].disconnect(Ie))}for(let ye=0;ye<J.added.length;ye++){let Ie=J.added[ye],Oe=S.indexOf(Ie);if(Oe===-1){for(let qe=0;qe<A.length;qe++)if(qe>=S.length){S.push(Ie),Oe=qe;break}else if(S[qe]===null){S[qe]=Ie,Oe=qe;break}if(Oe===-1)break}let we=A[Oe];we&&we.connect(Ie)}}function $(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,Ie=J.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),L.near=F.near=k.near=ye,L.far=F.far=k.far=Ie,(q!==L.near||Q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),q=L.near,Q=L.far),L.layers.mask=J.layers.mask|6,k.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Oe=J.parent,we=L.cameras;$(L,Oe);for(let qe=0;qe<we.length;qe++)$(we[qe],Oe);L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),re(J,L,Oe)};function re(J,ye,Ie){Ie===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(Ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return d[J]};let _e=null;function Ae(J,ye){if(h=ye.getViewerPose(u||r),y=ye,h!==null){let Ie=h.views;g!==null&&(e.setRenderTargetFramebuffer(_,g.framebuffer),e.setRenderTarget(_));let Oe=!1;Ie.length!==L.cameras.length&&(L.cameras.length=0,Oe=!0);for(let Me=0;Me<Ie.length;Me++){let Ze=Ie[Me],dt=null;if(g!==null)dt=g.getViewport(Ze);else{let Ft=v.getViewSubImage(f,Ze);dt=Ft.viewport,Me===0&&(e.setRenderTargetTextures(_,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(_))}let Ne=j[Me];Ne===void 0&&(Ne=new _n,Ne.layers.enable(Me),Ne.viewport=new zt,j[Me]=Ne),Ne.matrix.fromArray(Ze.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ze.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(dt.x,dt.y,dt.width,dt.height),Me===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Oe===!0&&L.cameras.push(Ne)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){v=i.getBinding();let Me=v.getDepthInformation(Ie[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(we&&we.includes("camera-access")&&w){e.state.unbindTexture(),v=i.getBinding();for(let Me=0;Me<Ie.length;Me++){let Ze=Ie[Me].camera;if(Ze){let dt=d[Ze];dt||(dt=new dr,d[Ze]=dt);let Ne=v.getCameraImage(Ze);dt.sourceTexture=Ne}}}}for(let Ie=0;Ie<A.length;Ie++){let Oe=S[Ie],we=A[Ie];Oe!==null&&we!==void 0&&we.update(Oe,ye,u||r)}_e&&_e(J,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),y=null}let ue=new Ef;ue.setAnimationLoop(Ae),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},cw=new Xt,Ff=new Ke;Ff.set(-1,0,0,0,1,0,0,0,1);function hw(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Nc(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,E,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(m,d):d.isMeshLambertMaterial?(a(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(m,d),v(m,d)):d.isMeshPhongMaterial?(a(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(m,d),f(m,d),d.isMeshPhysicalMaterial&&g(m,d,_)):d.isMeshMatcapMaterial?(a(m,d),y(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),w(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,x,E):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===In&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===In&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d),E=x.envMap,_=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ff),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function v(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function g(m,d,x){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===In&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,d){d.matcap&&(m.matcap.value=d.matcap)}function w(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dw(n,e,t,i){let s={},a={};function r(x,E){let _=E.program;i.uniformBlockBinding(x,_,s[x.id])}function o(x,E){let _=s[x.id];_===void 0&&(y(x),_=l(x),s[x.id]=_,x.addEventListener("dispose",m));let A=E.program;i.updateUBOMapping(x,A);let S=e.render.frame;a[x.id]!==S&&(u(x),a[x.id]=S)}function l(x){let E=n.createBuffer(),_=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function u(x){let E=s[x.id],_=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,p=_.length;S<p;S++){let M=_[S];if(Array.isArray(M))for(let D=0,k=M.length;D<k;D++)h(M[D],S,D,A);else h(M,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,E,_,A){if(f(x,E,_,A)===!0){let S=x.__offset,p=x.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let k=p[D],F=w(k,!0);v(k,x.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function v(x,E,_){typeof x=="number"||typeof x=="boolean"?E[_]=x:x.isMatrix3?(E[_]=x.elements[0],E[_+1]=x.elements[1],E[_+2]=x.elements[2],E[_+3]=0,E[_+4]=x.elements[3],E[_+5]=x.elements[4],E[_+6]=x.elements[5],E[_+7]=0,E[_+8]=x.elements[6],E[_+9]=x.elements[7],E[_+10]=x.elements[8],E[_+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-_),_):x.toArray(E,_)}function f(x,E,_,A){let S=x.value,p=E+"_"+_;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let M=A[p],D=!1;for(let k=0;k<S.length;k++)g(S[k],M,k)===!0&&(D=!0);return D}return g(S,A,p)}function g(x,E,_){if(E[_]===void 0)return typeof x=="number"||typeof x=="boolean"?E[_]=x:ArrayBuffer.isView(x)?E[_]=x.slice():E[_]=x.clone(),!0;{let A=E[_];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function y(x){let E=x.uniforms,_=0,A=16;for(let p=0,M=E.length;p<M;p++){let D=Array.isArray(E[p])?E[p]:[E[p]];for(let k=0,F=D.length;k<F;k++){let j=D[k],L=Array.isArray(j.value)?j.value:[j.value],q=Array.isArray(E[p])||Array.isArray(j.value),Q=_;for(let X=0,ae=L.length;X<ae;X++){let $=L[X],re=w($,q),_e=_%A,Ae=_e%re.boundary,ue=_e+Ae;_+=Ae,ue!==0&&A-ue<re.storage&&(_+=A-ue),X===0&&(Q=_),_+=re.storage}let ie=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new ie((_-Q)/Float32Array.BYTES_PER_ELEMENT),j.__offset=Q}}let S=_%A;return S>0&&(_+=A-S),x.__size=_,x.__cache={},this}function w(x,E){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let E=x.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:d}}var fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function pw(){return Ti===null&&(Ti=new Oo(fw,16,16,cs,li),Ti.name="DFG_LUT",Ti.minFilter=An,Ti.magFilter=An,Ti.wrapS=yi,Ti.wrapT=yi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Yl=class{constructor(e={}){let{canvas:t=Kd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:f=!1,outputBufferType:g=On}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=r;let w=g,m=new Set([hl,cl,ul]),d=new Set([On,oi,pa,Rs,ol,ll]),x=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,F=!1,j=null,L=null,q=null,Q=null;this._outputColorSpace=Un;let ie=0,X=0,ae=null,$=-1,re=null,_e=new zt,Ae=new zt,ue=null,J=new tt(0),ye=0,Ie=t.width,Oe=t.height,we=1,qe=null,Ut=null,Me=new zt(0,0,Ie,Oe),Ze=new zt(0,0,Ie,Oe),dt=!1,Ne=new Is,Ft=new zo,xt=!1,Zt=!1,_t=new Xt,gn=new K,Vt=new zt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function vt(){return ae===null?we:1}let P=i;function rn(b,R){return t.getContext(b,R)}let wt,Tt,pe,Bt,Ue,Ve,T,c,C,O,B,z,te,N,U,ne,se,I,V,ee,le,de,ce;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){let R="webgl2";if(P=rn(R,b),P===null)throw rn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(b){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Xe("WebGLRenderer: "+b.message),b}function xe(){wt=new T0(P),wt.init(),le=new ow(P,wt),Tt=new p0(P,wt,e,le),pe=new aw(P,wt),Tt.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),L=P.createFramebuffer(),q=P.createFramebuffer(),Q=P.createFramebuffer(),Bt=new I0(P),Ue=new qb,Ve=new rw(P,wt,pe,Ue,Tt,le,Bt),T=new M0(k),c=new Eg(P),de=new d0(P,c),C=new A0(P,c,Bt,de),O=new k0(P,C,c,de,Bt),I=new C0(P,Tt,Ve),U=new m0(Ue),B=new Wb(k,T,wt,Tt,de,U),z=new hw(k,Ue),te=new Xb,N=new Qb(wt),se=new h0(k,T,pe,O,y,l),ne=new sw(k,O,Tt),ce=new dw(P,Bt,Tt,pe),V=new f0(P,wt,Bt),ee=new E0(P,wt,Bt),Bt.programs=B.programs,k.capabilities=Tt,k.extensions=wt,k.properties=Ue,k.renderLists=te,k.shadowMap=ne,k.state=pe,k.info=Bt}w!==On&&(D=new P0(w,t.width,t.height,o,s,a));let Z=new Qc(k,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(b){b===void 0||b===we||(we=b,this.setSize(Ie,Oe,!1))},this.getSize=function(b){return b.set(Ie,Oe)},this.setSize=function(b,R,Y=!0){if(Z.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=b,Oe=R,t.width=Math.floor(b*we),t.height=Math.floor(R*we),Y===!0&&(t.style.width=b+"px",t.style.height=R+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,R)},this.getDrawingBufferSize=function(b){return b.set(Ie*we,Oe*we).floor()},this.setDrawingBufferSize=function(b,R,Y){Ie=b,Oe=R,we=Y,t.width=Math.floor(b*Y),t.height=Math.floor(R*Y),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,R)},this.setEffects=function(b){if(w===On){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let R=0;R<b.length;R++)if(b[R].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(_e)},this.getViewport=function(b){return b.copy(Me)},this.setViewport=function(b,R,Y,G){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,R,Y,G),pe.viewport(_e.copy(Me).multiplyScalar(vt()).round())},this.getScissor=function(b){return b.copy(Ze)},this.setScissor=function(b,R,Y,G){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,R,Y,G),pe.scissor(Ae.copy(Ze).multiplyScalar(vt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(b){pe.setScissorTest(dt=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){Ut=b},this.getClearColor=function(b){return b.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(b=!0,R=!0,Y=!0){let G=0;if(b){let W=!1;if(ae!==null){let ge=ae.texture.format;W=m.has(ge)}if(W){let ge=ae.texture.type,ke=d.has(ge),he=se.getClearColor(),me=se.getClearAlpha(),Fe=he.r,Ge=he.g,ot=he.b;ke?(x[0]=Fe,x[1]=Ge,x[2]=ot,x[3]=me,P.clearBufferuiv(P.COLOR,0,x)):(E[0]=Fe,E[1]=Ge,E[2]=ot,E[3]=me,P.clearBufferiv(P.COLOR,0,E))}else G|=P.COLOR_BUFFER_BIT}R&&(G|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),j=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),D!==null&&D.dispose(),se.dispose(),te.dispose(),N.dispose(),Ve.dispose(),Ue.dispose(),T.dispose(),O.dispose(),C.dispose(),de.dispose(),ce.dispose(),B.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ba),Z.removeEventListener("sessionend",Ga),fn.stop()};function Qe(b){b.preventDefault(),Pc("WebGLRenderer: Context Lost."),F=!0}function Pe(){Pc("WebGLRenderer: Context Restored."),F=!1;let b=Bt.autoReset,R=ne.enabled,Y=ne.autoUpdate,G=ne.needsUpdate,W=ne.type;xe(),Bt.autoReset=b,ne.enabled=R,ne.autoUpdate=Y,ne.needsUpdate=G,ne.type=W}function fe(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function et(b){let R=b.target;R.removeEventListener("dispose",et),Gt(R)}function Gt(b){Nt(b),Ue.remove(b)}function Nt(b){let R=Ue.get(b).programs;R!==void 0&&(R.forEach(function(Y){B.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&B.releaseShaderCache(b))}this.renderBufferDirect=function(b,R,Y,G,W,ge){R===null&&(R=Wt);let ke=W.isMesh&&W.matrixWorld.determinantAffine()<0,he=ji(b,R,Y,G,W);pe.setMaterial(G,ke);let me=Y.index,Fe=1;if(G.wireframe===!0){if(me=C.getWireframeAttribute(Y),me===void 0)return;Fe=2}let Ge=Y.drawRange,ot=Y.attributes.position,Le=Ge.start*Fe,nt=(Ge.start+Ge.count)*Fe;ge!==null&&(Le=Math.max(Le,ge.start*Fe),nt=Math.min(nt,(ge.start+ge.count)*Fe)),me!==null?(Le=Math.max(Le,0),nt=Math.min(nt,me.count)):ot!=null&&(Le=Math.max(Le,0),nt=Math.min(nt,ot.count));let gt=nt-Le;if(gt<0||gt===1/0)return;de.setup(W,G,he,Y,me);let ft,At=V;if(me!==null&&(ft=c.get(me),At=ee,At.setIndex(ft)),W.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*vt()),At.setMode(P.LINES)):At.setMode(P.TRIANGLES);else if(W.isLine){let en=G.linewidth;en===void 0&&(en=1),pe.setLineWidth(en*vt()),W.isLineSegments?At.setMode(P.LINES):W.isLineLoop?At.setMode(P.LINE_LOOP):At.setMode(P.LINE_STRIP)}else W.isPoints?At.setMode(P.POINTS):W.isSprite&&At.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let en=W._multiDrawStarts,Re=W._multiDrawCounts,pn=W._multiDrawCount,bt=me?c.get(me).bytesPerElement:1,H=Ue.get(G).currentProgram.getUniforms();for(let oe=0;oe<pn;oe++)H.setValue(P,"_gl_DrawID",oe),At.render(en[oe]/bt,Re[oe])}else if(W.isInstancedMesh)At.renderInstances(Le,gt,W.count);else if(Y.isInstancedBufferGeometry){let en=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,en);At.renderInstances(Le,gt,Re)}else At.render(Le,gt)};function Jn(b,R,Y,G){j!==null&&b.isNodeMaterial&&j.setObject(G,b),xt===!0&&U.setState(b,Y,!1),b.transparent===!0&&b.side===$n&&b.forceSinglePass===!1?(b.side=In,b.needsUpdate=!0,Rn(b,R,G),b.side=ls,b.needsUpdate=!0,Rn(b,R,G),b.side=$n):Rn(b,R,G)}this.compile=function(b,R,Y=null){Y===null&&(Y=b),j!==null&&j.renderStart(b,R,Y),S=N.get(Y),S.init(R),M.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(R.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(R.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),j!==null&&j.updateLights(S.state.lightsArray),Zt=this.localClippingEnabled,xt=U.init(this.clippingPlanes,Zt),xt===!0&&U.setGlobalState(this.clippingPlanes,R),j!==null&&ne.render(S.state.shadowsArray,Y,R);let G=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let ke=0;ke<ge.length;ke++){let he=ge[ke];Jn(he,Y,R,W),G.add(he)}else Jn(ge,Y,R,W),G.add(ge)}),S=M.pop(),j!==null&&j.renderEnd(),G},this.compileAsync=function(b,R,Y=null){let G=this.compile(b,R,Y);return new Promise(W=>{function ge(){if(G.forEach(function(ke){let me=Ue.get(ke).currentProgram;(me===void 0||me.isReady())&&G.delete(ke)}),G.size===0){W(b);return}setTimeout(ge,10)}wt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Os=null;function za(b){Os&&Os(b)}function Ba(){fn.stop()}function Ga(){fn.start()}let fn=new Ef;fn.setAnimationLoop(za),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(b){Os=b,Z.setAnimationLoop(b),b===null?fn.stop():fn.start()},Z.addEventListener("sessionstart",Ba),Z.addEventListener("sessionend",Ga),this.render=function(b,R){if(R!==void 0&&R.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;j!==null&&j.renderStart(b,R);let Y=Z.enabled===!0&&Z.isPresenting===!0,G=D!==null&&(ae===null||Y)&&D.begin(k,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(R),R=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(k,b,R,ae),S=N.get(b,M.length),S.init(R),S.state.textureUnits=Ve.getTextureUnits(),M.push(S),_t.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Ft.setFromArrayCamera(R):Ne.setFromProjectionMatrix(_t,Vn,R.reversedDepth),Zt=this.localClippingEnabled,xt=U.init(this.clippingPlanes,Zt),A=te.get(b,p.length),A.init(),p.push(A),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let ke=k.xr.getDepthSensingMesh();ke!==null&&zs(ke,R,-1/0,k.sortObjects)}zs(b,R,0,k.sortObjects),A.finish(),j!==null&&j.updateLights(S.state.lightsArray),k.sortObjects===!0&&A.sort(qe,Ut),qt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,qt&&se.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),xt===!0&&U.beginShadows();let W=S.state.shadowsArray;if(ne.render(W,b,R),xt===!0&&U.endShadows(),(G&&D.hasRenderPass())===!1){let ke=A.opaque,he=A.transmissive;if(S.setupLights(),R.isArrayCamera){let me=R.cameras;if(he.length>0)for(let Fe=0,Ge=me.length;Fe<Ge;Fe++){let ot=me[Fe];Je(ke,he,b,ot)}qt&&se.render(b);for(let Fe=0,Ge=me.length;Fe<Ge;Fe++){let ot=me[Fe];ki(A,b,ot,ot.viewport)}}else he.length>0&&Je(ke,he,b,R),qt&&se.render(b),ki(A,b,R)}ae!==null&&X===0&&(Ve.updateMultisampleRenderTarget(ae),Ve.updateRenderTargetMipmap(ae)),G&&D.end(k),b.isScene===!0&&b.onAfterRender(k,b,R),de.resetDefaultState(),$=-1,re=null,M.pop(),M.length>0?(S=M[M.length-1],Ve.setTextureUnits(S.state.textureUnits),xt===!0&&U.setGlobalState(k.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,j!==null&&j.renderEnd()};function zs(b,R,Y,G){if(b.visible===!1)return;if(b.layers.test(R.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(R);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let ke=R.isArrayCamera?Ft:Ne;if(!b.frustumCulled||b.intersectsFrustum(ke)){G&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let he=O.update(b),me=b.material;me.visible&&A.push(b,he,me,Y,Vt.z,null,R)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=R.isArrayCamera?Ft:Ne;if(!b.frustumCulled||b.intersectsFrustum(ke)){let he=O.update(b),me=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Vt.copy(he.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(me)){let Fe=he.groups;for(let Ge=0,ot=Fe.length;Ge<ot;Ge++){let Le=Fe[Ge],nt=me[Le.materialIndex];nt&&nt.visible&&A.push(b,he,nt,Y,Vt.z,Le,R)}}else me.visible&&A.push(b,he,me,Y,Vt.z,null,R)}}}let ge=b.children;for(let ke=0,he=ge.length;ke<he;ke++)zs(ge[ke],R,Y,G)}function ki(b,R,Y,G){let{opaque:W,transmissive:ge,transparent:ke}=b;S.setupLightsView(Y),xt===!0&&U.setGlobalState(k.clippingPlanes,Y),G&&pe.viewport(_e.copy(G)),W.length>0&&Bs(W,R,Y),ge.length>0&&Bs(ge,R,Y),ke.length>0&&Bs(ke,R,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Je(b,R,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Le=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Mn(1,1,{generateMipmaps:!0,type:Le?li:On,minFilter:Vi,samples:Math.max(4,Tt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ge=S.state.transmissionRenderTarget[G.id],ke=G.viewport||_e;ge.setSize(ke.z*k.transmissionResolutionScale,ke.w*k.transmissionResolutionScale);let he=k.getRenderTarget(),me=k.getActiveCubeFace(),Fe=k.getActiveMipmapLevel();k.setRenderTarget(ge),k.getClearColor(J),ye=k.getClearAlpha(),ye<1&&k.setClearColor(16777215,.5),k.clear(),qt&&se.render(Y);let Ge=k.toneMapping;k.toneMapping=Si;let ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),xt===!0&&U.setGlobalState(k.clippingPlanes,G),Bs(b,Y,G),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let nt=0,gt=R.length;nt<gt;nt++){let ft=R[nt],{object:At,geometry:en,material:Re,group:pn}=ft;if(Re.side===$n&&At.layers.test(G.layers)){let bt=Re.side;Re.side=In,Re.needsUpdate=!0,yn(At,Y,G,en,Re,pn),Re.side=bt,Re.needsUpdate=!0,Le=!0}}Le===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}k.setRenderTarget(he,me,Fe),k.setClearColor(J,ye),ot!==void 0&&(G.viewport=ot),k.toneMapping=Ge}function Bs(b,R,Y){let G=R.isScene===!0?R.overrideMaterial:null;for(let W=0,ge=b.length;W<ge;W++){let ke=b[W],{object:he,geometry:me,group:Fe}=ke,Ge=ke.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),he.layers.test(Y.layers)&&yn(he,R,Y,me,Ge,Fe)}}function yn(b,R,Y,G,W,ge){j!==null&&W.isNodeMaterial&&j.setObject(b,W),b.onBeforeRender(k,R,Y,G,W,ge),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(k,R,Y,G,b,ge),W.transparent===!0&&W.side===$n&&W.forceSinglePass===!1?(W.side=In,W.needsUpdate=!0,k.renderBufferDirect(Y,R,G,W,b,ge),W.side=ls,W.needsUpdate=!0,k.renderBufferDirect(Y,R,G,W,b,ge),W.side=$n):k.renderBufferDirect(Y,R,G,W,b,ge),b.onAfterRender(k,R,Y,G,W,ge)}function Xi(b){let R=0;for(let Y of b)Y.texture!==null&&R++;return R}function Rn(b,R,Y){R.isScene!==!0&&(R=Wt);let G=Ue.get(b),W=S.state.lights,ge=S.state.shadowsArray,ke=W.state.version,he=B.getParameters(b,W.state,ge,R,Y,S.state.lightProbeGridArray),me=B.getProgramCacheKey(he),Fe=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,G.fog=R.fog;let Ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=T.get(b.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&b.envMap===null?R.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",et),Fe=new Map,G.programs=Fe,G.programVariants=new Map);let ot=Fe.get(me);if(ot!==void 0){if(G.currentProgram===ot&&G.lightsStateVersion===ke)return Gs(b,he),ot}else he.uniforms=B.getUniforms(b),j!==null&&b.isNodeMaterial&&j.build(b,Y,he),b.onBeforeCompile(he,k),ot=B.acquireProgram(he,me),Fe.set(me,ot),G.uniforms=he.uniforms;let Le=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=U.uniform),Gs(b,he),G.needsLights=Ha(b),G.lightsStateVersion=ke,G.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.sunLights.value=W.state.sun,Le.sunLightShadows.value=W.state.sunShadow,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.sunShadowMatrix.value=W.state.sunShadowMatrix,Le.sunShadowCascade.value=W.state.sunShadowCascade,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Xi(S.state.lightProbeGridArray),G.currentProgram=ot,G.uniformsList=null,ot}function Ri(b,R,Y,G,W){let ge=Ue.get(b),ke=ge.currentProgram.id+","+G+","+W,he=ge.programVariants.get(ke);return he===void 0?(he=Rn(b,R,Y),ge.programVariants.set(ke,he)):(ge.currentProgram=he,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=W),he}function Yi(b){if(b.uniformsList===null){let R=b.currentProgram.getUniforms();b.uniformsList=ma.seqWithValue(R.seq,b.uniforms)}return b.uniformsList}function Gs(b,R){let Y=Ue.get(b);Y.outputColorSpace=R.outputColorSpace,Y.batching=R.batching,Y.batchingColor=R.batchingColor,Y.instancing=R.instancing,Y.instancingColor=R.instancingColor,Y.instancingMorph=R.instancingMorph,Y.skinning=R.skinning,Y.morphTargets=R.morphTargets,Y.morphNormals=R.morphNormals,Y.morphColors=R.morphColors,Y.morphTargetsCount=R.morphTargetsCount,Y.numClippingPlanes=R.numClippingPlanes,Y.numIntersection=R.numClipIntersection,Y.vertexAlphas=R.vertexAlphas,Y.vertexTangents=R.vertexTangents,Y.toneMapping=R.toneMapping}function ji(b,R,Y,G,W){R.isScene!==!0&&(R=Wt),Ve.resetTextureUnits();let ge=R.fog,ke=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?R.environment:null,he=ae===null?k.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ut.workingColorSpace,me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=T.get(G.envMap||ke,me),Ge=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,gt=!!Y.morphAttributes.color,ft=Si;G.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ft=k.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,en=At!==void 0?At.length:0,Re=Ue.get(G),pn=S.state.lights;if(xt===!0&&(Zt===!0||b!==re)){let lt=b===re&&G.id===$;U.setState(G,b,lt)}let bt=!1,H=!1;G.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==pn.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Fe||G.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==U.numPlanes||Re.numIntersection!==U.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==ot||Re.morphTargets!==Le||Re.morphNormals!==nt||Re.morphColors!==gt||Re.morphTargetsCount!==en||Re.numLightProbeGrids!==Xi(S.state.lightProbeGridArray)?bt=!0:(Re.outputColorSpace!==he||Re.toneMapping!==ft)&&(H=!0):(bt=!0,Re.__version=G.version);let oe=Re.currentProgram;(bt===!0||H===!0)&&(oe=H===!0?Ri(G,R,W,he,ft):Rn(G,R,W),j&&G.isNodeMaterial&&j.onUpdateProgram(G,oe,Re));let Ce=!1,pt=!1,He=!1,ve=oe.getUniforms(),We=Re.uniforms;if(pe.useProgram(oe.program)&&(Ce=!0,pt=!0,He=!0),G.id!==$&&($=G.id,pt=!0),Ce||re!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ve.setValue(P,"projectionMatrix",b.projectionMatrix),ve.setValue(P,"viewMatrix",b.matrixWorldInverse);let ze=ve.map.cameraPosition;ze!==void 0&&ze.setValue(P,gn.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,pt=!0,He=!0)}if(Re.needsLights&&(pn.state.sunShadowMap.length>0&&ve.setValue(P,"sunShadowMap",pn.state.sunShadowMap,Ve),pn.state.directionalShadowMap.length>0&&ve.setValue(P,"directionalShadowMap",pn.state.directionalShadowMap,Ve),pn.state.spotShadowMap.length>0&&ve.setValue(P,"spotShadowMap",pn.state.spotShadowMap,Ve),pn.state.pointShadowMap.length>0&&ve.setValue(P,"pointShadowMap",pn.state.pointShadowMap,Ve)),W.isSkinnedMesh){ve.setOptional(P,W,"bindMatrix"),ve.setOptional(P,W,"bindMatrixInverse");let lt=W.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),ve.setValue(P,"boneTexture",lt.boneTexture,Ve))}W.isBatchedMesh&&(ve.setOptional(P,W,"batchingTexture"),ve.setValue(P,"batchingTexture",W._matricesTexture,Ve),ve.setOptional(P,W,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",W._indirectTexture,Ve),ve.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",W._colorsTexture,Ve));let rt=Y.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&I.update(W,Y,oe),(pt||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,ve.setValue(P,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&R.environment!==null&&(We.envMapIntensity.value=R.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=pw()),pt){if(ve.setValue(P,"toneMappingExposure",k.toneMappingExposure),Re.needsLights&&Ji(We,He),ge&&G.fog===!0&&z.refreshFogUniforms(We,ge),z.refreshMaterialUniforms(We,G,we,Oe,S.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let lt=_,ze=0;for(let st of S.state.lightProbeGridArray)st.texture!==null&&(lt.textures[ze]=st.texture,lt.min[ze]=st.boundingBox.min,lt.max[ze]=st.boundingBox.max,lt.resolution[ze]=st.resolution,lt.intensity[ze]=st.intensity,ze++);for(let st in lt)lt[st].length=ze;We.probesSH.value=lt.textures,We.probesMin.value=lt.min,We.probesMax.value=lt.max,We.probesResolution.value=lt.resolution,We.probesIntensity.value=lt.intensity}ma.upload(P,Yi(Re),We,Ve)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ma.upload(P,Yi(Re),We,Ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(P,"center",W.center),ve.setValue(P,"modelViewMatrix",W.modelViewMatrix),ve.setValue(P,"normalMatrix",W.normalMatrix),ve.setValue(P,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let lt=G.uniformsGroups;for(let ze=0,st=lt.length;ze<st;ze++){let $e=lt[ze];ce.update($e,oe),ce.bind($e,oe)}}return oe}function Ji(b,R){b.ambientLightColor.needsUpdate=R,b.sunLights.needsUpdate=R,b.sunLightShadows.needsUpdate=R,b.directionalLights.needsUpdate=R,b.directionalLightShadows.needsUpdate=R,b.pointLights.needsUpdate=R,b.pointLightShadows.needsUpdate=R,b.spotLights.needsUpdate=R,b.spotLightShadows.needsUpdate=R,b.rectAreaLights.needsUpdate=R,b.hemisphereLights.needsUpdate=R}function Ha(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,R,Y){let G=Ue.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=R,Ue.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,R){let Y=Ue.get(b);Y.__webglFramebuffer=R,Y.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(b,R=0,Y=0){ae=b,ie=R,X=Y;let G=null,W=!1,ge=!1;if(b){let he=Ue.get(b);if(he.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(P.FRAMEBUFFER,he.__webglFramebuffer),_e.copy(b.viewport),Ae.copy(b.scissor),ue=b.scissorTest,pe.viewport(_e),pe.scissor(Ae),pe.setScissorTest(ue),$=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(he.__hasExternalTextures)Ve.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Ue.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let me=b.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ge=!0);let Fe=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[R])?G=Fe[R][Y]:G=Fe[R],W=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?G=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[Y]:G=Fe,_e.copy(b.viewport),Ae.copy(b.scissor),ue=b.scissorTest}else _e.copy(Me).multiplyScalar(we).round(),Ae.copy(Ze).multiplyScalar(we).round(),ue=dt;if(Y!==0&&(G=L),pe.bindFramebuffer(P.FRAMEBUFFER,G)&&pe.drawBuffers(b,G),pe.viewport(_e),pe.scissor(Ae),pe.setScissorTest(ue),W){let he=Ue.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,he.__webglTexture,Y)}else if(ge){let he=R;for(let me=0;me<b.textures.length;me++){let Fe=Ue.get(b.textures[me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+me,Fe.__webglTexture,Y,he)}}else if(b!==null&&Y!==0){let he=Ue.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,Y)}$=-1};function Hs(b){let R=Ue.get(b);return(R.__readFormat!==b.format||R.__readType!==b.type)&&(R.__readFormat=b.format,R.__readType=b.type,R.__formatReadable=Tt.textureFormatReadable(b.format),R.__typeReadable=Tt.textureTypeReadable(b.type)),R}this.readRenderTargetPixels=function(b,R,Y,G,W,ge,ke,he=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(me=me[ke]),Array.isArray(me)&&(me=me[0]),me){let Fe=pe.getBoundFramebuffer(P.READ_FRAMEBUFFER);pe.bindFramebuffer(P.READ_FRAMEBUFFER,me);try{let Ge=b.textures[he],ot=Ge.format,Le=Ge.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);let nt=Hs(Ge);if(nt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=b.width-G&&Y>=0&&Y<=b.height-W&&P.readPixels(R,Y,G,W,le.convert(ot),le.convert(Le),ge)}finally{pe.bindFramebuffer(P.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,R,Y,G,W,ge,ke,he=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(me=me[ke]),Array.isArray(me)&&(me=me[0]),me)if(R>=0&&R<=b.width-G&&Y>=0&&Y<=b.height-W){let Fe=pe.getBoundFramebuffer(P.READ_FRAMEBUFFER);pe.bindFramebuffer(P.READ_FRAMEBUFFER,me);let Ge=b.textures[he],ot=Ge.format,Le=Ge.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);let nt=Hs(Ge);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.bufferData(P.PIXEL_PACK_BUFFER,ge.byteLength,P.STREAM_READ),P.readPixels(R,Y,G,W,le.convert(ot),le.convert(Le),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(P.READ_FRAMEBUFFER,Fe);let ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qd(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ge),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(gt),P.deleteSync(ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,R=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(b.image.width*G),ge=Math.floor(b.image.height*G),ke=R!==null?R.x:0,he=R!==null?R.y:0;Ve.setTexture2D(b,0),pe.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,ke,he,W,ge),pe.unbindTexture()},this.copyTextureToTexture=function(b,R,Y=null,G=null,W=0,ge=0){let ke,he,me,Fe,Ge,ot,Le,nt,gt,ft=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(Y!==null)ke=Y.max.x-Y.min.x,he=Y.max.y-Y.min.y,me=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,Ge=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{let ve=Math.pow(2,-W);ke=Math.floor(b.width*ve),he=Math.floor(b.height*ve),b.isDataArrayTexture?me=ft.depth:b.isData3DTexture?me=Math.floor(ft.depth*ve):me=1,Fe=0,Ge=0,ot=0}G!==null?(Le=G.x,nt=G.y,gt=G.z):(Le=0,nt=0,gt=0);let At=le.convert(R.format),en=le.convert(R.type),Re;R.isData3DTexture?(Ve.setTexture3D(R,0),Re=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Ve.setTexture2DArray(R,0),Re=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(R,0),Re=P.TEXTURE_2D),pe.activeTexture(P.TEXTURE0),pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),pe.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);let pn=pe.getParameter(P.UNPACK_ROW_LENGTH),bt=pe.getParameter(P.UNPACK_IMAGE_HEIGHT),H=pe.getParameter(P.UNPACK_SKIP_PIXELS),oe=pe.getParameter(P.UNPACK_SKIP_ROWS),Ce=pe.getParameter(P.UNPACK_SKIP_IMAGES);pe.pixelStorei(P.UNPACK_ROW_LENGTH,ft.width),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft.height),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),pe.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,ot);let pt=b.isDataArrayTexture||b.isData3DTexture,He=R.isDataArrayTexture||R.isData3DTexture;if(b.isDepthTexture){let ve=Ue.get(b),We=Ue.get(R),rt=Ue.get(ve.__renderTarget),lt=Ue.get(We.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,rt.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ze=0;ze<me;ze++)pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,W,ot+ze),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,ge,gt+ze)),P.blitFramebuffer(Fe,Ge,Fe+ke,Ge+he,Le,nt,Le+ke,nt+he,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ue.has(b)){let ve=Ue.get(b),We=Ue.get(R);pe.bindFramebuffer(P.READ_FRAMEBUFFER,q),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Q);for(let rt=0;rt<me;rt++)pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.__webglTexture,W,ot+rt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,W),He?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,ge,gt+rt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,ge),W!==0?P.blitFramebuffer(Fe,Ge,Fe+ke,Ge+he,Le,nt,Le+ke,nt+he,P.COLOR_BUFFER_BIT,P.NEAREST):He?P.copyTexSubImage3D(Re,ge,Le,nt,gt+rt,Fe,Ge,ke,he):P.copyTexSubImage2D(Re,ge,Le,nt,Fe,Ge,ke,he);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else He?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Re,ge,Le,nt,gt,ke,he,me,At,en,ft.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(Re,ge,Le,nt,gt,ft.width,ft.height,me,At,ft.data):P.texSubImage3D(Re,ge,Le,nt,gt,ke,he,me,At,en,ft):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ge,Le,nt,ke,he,At,en,ft.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ge,Le,nt,ft.width,ft.height,At,ft.data):P.texSubImage2D(P.TEXTURE_2D,ge,Le,nt,ke,he,At,en,ft);pe.pixelStorei(P.UNPACK_ROW_LENGTH,pn),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,H),pe.pixelStorei(P.UNPACK_SKIP_ROWS,oe),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,Ce),ge===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&P.generateMipmap(Re),pe.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){ie=0,X=0,ae=null,pe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Of="1.3.32";function Vf(n,e,t){return Math.max(n,Math.min(e,t))}function mw(n,e,t){return(1-t)*n+t*e}function gw(n,e,t,i){return mw(n,e,1-Math.exp(-t*i))}function zf(n,e){return(n%e+e)%e}var yw=.05,vw=class{constructor(){Te(this,"isRunning",!1);Te(this,"value",0);Te(this,"from",0);Te(this,"to",0);Te(this,"currentTime",0);Te(this,"lerp");Te(this,"duration");Te(this,"easing");Te(this,"onUpdate")}advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=Vf(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=gw(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<yw&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:a,onUpdate:r}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=r}};function bw(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var ww=class{constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){Te(this,"wrapper");Te(this,"content");Te(this,"width",0);Te(this,"height",0);Te(this,"scrollHeight",0);Te(this,"scrollWidth",0);Te(this,"debouncedResize");Te(this,"wrapperResizeObserver");Te(this,"contentResizeObserver");Te(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Te(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Te(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=bw(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Wf=class{constructor(){Te(this,"events",{})}emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},Bf=40,xw=.875,_w=new Set(["button","checkbox","image","reset","submit"]);function Sw(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&_w.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function Mw({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let a=t*xw;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:Bf};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:Bf,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-a};if(n==="PageDown")return{deltaX:0,deltaY:a};if(n===" ")return{deltaX:0,deltaY:e?-a:a};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var Tw=100/6,hs={passive:!1};function Gf(n,e){return n===1?Tw:n===2?e:1}var Aw=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){Te(this,"element");Te(this,"options");Te(this,"touchStart",{x:0,y:0});Te(this,"lastDelta",{x:0,y:0});Te(this,"window",{width:0,height:0});Te(this,"emitter",new Wf);Te(this,"onTouchStart",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});Te(this,"onTouchMove",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})});Te(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});Te(this,"onWheel",n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=Gf(e,this.window.width),a=Gf(e,this.window.height);t*=s,i*=a,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})});Te(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,hs),this.element.addEventListener("touchstart",this.onTouchStart,hs),this.element.addEventListener("touchmove",this.onTouchMove,hs),this.element.addEventListener("touchend",this.onTouchEnd,hs)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,hs),this.element.removeEventListener("touchstart",this.onTouchStart,hs),this.element.removeEventListener("touchmove",this.onTouchMove,hs),this.element.removeEventListener("touchend",this.onTouchEnd,hs)}},Hf=n=>Math.min(1,1.001-2**(-10*n)),Cr=new WeakMap,qf=class $f{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:a=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:u,lerp:h=.1,infinite:v=!1,orientation:f="vertical",gestureOrientation:g=f==="horizontal"?"both":"vertical",touchMultiplier:y=1,wheelMultiplier:w=1,autoResize:m=!0,prevent:d,virtualScroll:x,overscroll:E=!0,autoRaf:_=!1,anchors:A=!1,autoToggle:S=!1,allowNestedScroll:p=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:D=M,stopInertiaOnNavigate:k=!1,respectReducedMotion:F=!0,smoothKeyboard:j=!1}={}){Te(this,"_isScrolling",!1);Te(this,"_isStopped",!1);Te(this,"_isLocked",!1);Te(this,"_isManuallyLocked",!1);Te(this,"_preventNextNativeScrollEvent",!1);Te(this,"_resetVelocityTimeout",null);Te(this,"_rafId",null);Te(this,"_isDraggingSelection",!1);Te(this,"_pressedNode",null);Te(this,"nestedInstances",new Set);Te(this,"_nestedSweepFrame",0);Te(this,"_adopter",null);Te(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Te(this,"isTouching");Te(this,"isIos");Te(this,"time",0);Te(this,"userData",{});Te(this,"lastVelocity",0);Te(this,"velocity",0);Te(this,"direction",0);Te(this,"options");Te(this,"targetScroll");Te(this,"animatedScroll");Te(this,"animate",new vw);Te(this,"emitter",new Wf);Te(this,"dimensions");Te(this,"virtualScroll");Te(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Te(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Te(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Te(this,"onClick",e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(a=>i.host===a.host&&i.pathname===a.pathname&&a.hash);if(s){let a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=s,o=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}});Te(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Te(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Te(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Te(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Sw(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let a=i;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=Mw(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?zf(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)});Te(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:a}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:a}),a.ctrlKey||a.lenisStopPropagation)return;let r=a.type.includes("touch"),o=a.type.includes("wheel"),l=a.type==="keydown";if(r&&this.isIos&&(a.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(a)),this._isDraggingSelection)){a.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=a.type==="touchstart"||a.type==="touchmove";let u=i===0&&s===0;if(this.options.syncTouch&&r&&a.type==="touchstart"&&u&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,v=this.options.allowNestedScroll==="smooth";if(u||h&&!v)return;let f=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let g=t.slice(0,t.indexOf(this.rootElement)),y=this.options.prevent,w=S=>typeof y=="function"&&y?.(S)||S.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||r&&S.hasAttribute?.("data-lenis-prevent-touch")||o&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),m=g.find(S=>S instanceof HTMLElement&&(w(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:i,deltaY:s})));if(m){v&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!g.slice(g.indexOf(m)).some(S=>S instanceof HTMLElement&&w(S))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(h)return;let d=this.options.syncTouch&&r||this.options.smoothWheel&&o||l,x=!d&&a.type==="touchmove"&&!a.cancelable;if(this.isStopped||this.isLocked&&!x){a.cancelable&&a.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),a.lenisStopPropagation=!0;return}let E=s;this.options.gestureOrientation==="both"?E=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(E=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:s)>0||this.animatedScroll===this.limit&&(this._adopter?E:s)<0))&&(a.lenisStopPropagation=!0),a.cancelable&&a.preventDefault();let _=r&&this.options.syncTouch,A=r&&a.type==="touchend";A&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,..._?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Te(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Te(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Of,window.lenis||(window.lenis={}),window.lenis.version=Of,f==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof u!="function"?u=Hf:typeof u=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:a,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:u,lerp:h,infinite:v,gestureOrientation:g,orientation:f,touchMultiplier:y,wheelMultiplier:w,autoResize:m,prevent:d,virtualScroll:x,overscroll:E,autoRaf:_,anchors:A,autoToggle:S,allowNestedScroll:p,naiveDimensions:D,stopInertiaOnNavigate:k,respectReducedMotion:F,smoothKeyboard:j},this.dimensions=new ww(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Aw(i,{touchMultiplier:y,wheelMultiplier:w}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Cr.set(this.rootElement,this)}static get(e){return Cr.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Cr.get(this.rootElement)===this&&Cr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let a=s[0],r=s[s.length-1],o=40,l=Math.hypot(i.clientX-a.left,i.clientY-a.top)<=o,u=Math.hypot(i.clientX-r.right,i.clientY-r.bottom)<=o;return l||u}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:a=!0,lerp:r=a?this.options.lerp:void 0,duration:o=a?this.options.duration:void 0,easing:l=a?this.options.easing:void 0,onStart:u,onComplete:h,force:v=!1,userData:f}={}){if(this.prefersReducedMotion&&(a?i=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!v)return;let g=e,y=t;if(typeof g=="string"&&["top","left","start","#"].includes(g))g=0;else if(typeof g=="string"&&["bottom","right","end"].includes(g))g=this.limit;else{let w=null;if(typeof g=="string"?(w=g.startsWith("#")?document.getElementById(g.slice(1)):document.querySelector(g),w||(g==="#top"?g=0:console.warn("Lenis: Target not found",g))):g instanceof Element&&(w=g),w){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();y-=this.isHorizontal?A.left:A.top}let m=w.getBoundingClientRect(),d=getComputedStyle(w),x=this.isHorizontal?Number.parseFloat(d.scrollMarginLeft):Number.parseFloat(d.scrollMarginTop),E=getComputedStyle(this.rootElement),_=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);g=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(_)?0:_)}}if(typeof g=="number"){if(g+=y,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let w=g-this.animatedScroll;w>this.limit/2?g-=this.limit:w<-this.limit/2&&(g+=this.limit)}}else g=Vf(0,g,this.limit);if(g===this.targetScroll){u?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=g,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=g),typeof o=="number"&&typeof l!="function"?l=Hf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,g,{duration:o,easing:l,lerp:r,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",u?.(this)},onUpdate:(w,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=w-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=w,this.setScroll(this.scroll),a&&(this.targetScroll=w),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Cr.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,r=s&&!a?"horizontal":"vertical",o=window.lenis?.horizontal,l=new $f({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let a=e._lenis,r,o,l,u,h,v,f,g,y,w;if(s-(a.time??0)>2e3){a.time=Date.now();let p=window.getComputedStyle(e);if(a.computedStyle=p,r=["auto","overlay","scroll"].includes(p.overflowX),o=["auto","overlay","scroll"].includes(p.overflowY),h=["auto"].includes(p.overscrollBehaviorX),v=["auto"].includes(p.overscrollBehaviorY),a.hasOverflowX=r,a.hasOverflowY=o,!(r||o))return!1;f=e.scrollWidth,g=e.scrollHeight,y=e.clientWidth,w=e.clientHeight,l=f>y,u=g>w,a.isScrollableX=l,a.isScrollableY=u,a.scrollWidth=f,a.scrollHeight=g,a.clientWidth=y,a.clientHeight=w,a.hasOverscrollBehaviorX=h,a.hasOverscrollBehaviorY=v}else l=a.isScrollableX,u=a.isScrollableY,r=a.hasOverflowX,o=a.hasOverflowY,f=a.scrollWidth,g=a.scrollHeight,y=a.clientWidth,w=a.clientHeight,h=a.hasOverscrollBehaviorX,v=a.hasOverscrollBehaviorY;if(!(r&&l||o&&u))return!1;let m=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",d,x,E,_,A,S;if(m==="horizontal")d=Math.round(e.scrollLeft),x=f-y,E=t,_=r,A=l,S=h;else if(m==="vertical")d=Math.round(e.scrollTop),x=g-w,E=i,_=o,A=u,S=v;else return!1;return!S&&(d>=x||d<=0)?!0:(E>0?d<x:d>0)&&_&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?zf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var eh=`
precision highp float;
uniform vec3 uKey, uBack, uEye, uGold; uniform float uExp, uCharge, uTime; uniform vec2 uCur, uPalm; uniform float uCurAmt;
varying vec2 vW;
float goldOf(vec3 c){ return smoothstep(.05,.24,c.r-c.b); }
// c = premultiplied colour, s1/s2 = blurred samples used for the rim light and the glow
vec4 lightUp(vec4 c, vec4 s1, vec4 s2, float amb){
  vec3 base = c.rgb/max(c.a,.001);
  float g = goldOf(base);
  float l = dot(base,vec3(.3,.5,.2));
  vec3 metal = pow(base,vec3(.86))*mix(vec3(1.),uKey,.8)*uExp*amb;
  float d = distance(vW,uCur);
  metal += l*uKey*exp(-d*d*9.)*1.5*uCurAmt;
  float edge = clamp(1.-s2.a,0.,1.); edge*=edge;
  metal += uBack*edge*(.18+l*3.4);
  float r = distance(vW,uPalm);
  float reach = uCharge*2.2;
  float fill = smoothstep(reach,reach-.22,r)*step(.001,uCharge);
  float front = exp(-pow((r-reach)*9.,2.))*step(.001,uCharge)*(1.-smoothstep(.9,1.,uCharge));
  float hum = .85+.15*sin(uTime*7.-r*16.);
  vec3 gold = base*(.55+uExp*.75) + uGold*(fill*(.95*hum)+front*1.5);
  vec3 o = mix(metal,gold,g);
  float halo = clamp((s1.r-s1.b)*1.1+(s2.r-s2.b)*2.,0.,1.);
  vec3 add = uGold*halo*(fill*.75*hum+front);
  return vec4(o*c.a+add*max(c.a,.55),c.a);
}`,Xf=`
attribute vec2 a, dL, dR, dD; attribute vec2 squeeze;
uniform float uYaw, uPit, uTalk; uniform vec2 uCrop, uCropSize;
varying vec2 vF, vL, vR, vD, vA, vS, vW;
const float TH=.70;
float turn(float x, float d, float t){            // true rotation about the neck, not a slide
  float X=x-1288.; float Z=(X+d-X*cos(TH))/sin(TH); float th=t*TH;
  return X*cos(th)+Z*sin(th)-X;
}
void main(){
  float l=max(-uYaw,0.), r=max(uYaw,0.);
  vec2 p=a;
  p.x+=turn(a.x,dL.x,l)+turn(a.x,dR.x,r);
  p.y+=dL.y*sin(l*TH)/sin(TH)+dR.y*sin(r*TH)/sin(TH);
  p+=dD*uPit;
  // the jaw plate drops while it speaks
  float jw=smoothstep(845.,856.,a.y)*(1.-smoothstep(112.,150.,abs(a.x-1288.)-max(0.,a.y-930.)*-.35))*(1.-smoothstep(1010.,1060.,a.y)*.4);
  p.y+=jw*uTalk*13.;
  vA=a; vS=squeeze;
  vF=(a-uCrop)/uCropSize; vL=(a+dL-uCrop)/uCropSize; vR=(a+dR-uCrop)/uCropSize; vD=(a+dD-uCrop)/uCropSize;
  vec4 w=modelMatrix*vec4((p.x-1288.)/1449.,(1433.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Yf=eh+`
uniform sampler2D tF,tL,tR,tD; uniform float uYaw,uPit,uLid,uWink,uTalk,uEyeOn; uniform vec2 uGaze;
varying vec2 vF, vL, vR, vD, vA, vS;
vec4 T(sampler2D t, vec2 u, float b){ return texture2D(t,vec2(u.x,1.-u.y),b); }
vec4 views(float b, float wy, float wd){
  vec4 c=T(tF,vF,b);
  if(wy>0.) c=mix(c, uYaw<0.?T(tL,vL,b):T(tR,vR,b), wy);
  if(wd>0.) c=mix(c, T(tD,vD,b), wd);
  return c;
}
float ring(vec2 p, vec2 e, float lid, out float glow, out float lens){
  vec2 q=p-e;
  float open=mix(33.,2.,lid);
  lens=smoothstep(1.08,.86,length(vec2(q.x/68.,(q.y-(33.-open)*.35)/open)));
  vec2 c=q-uGaze*vec2(24.,11.);
  float d=length(c);
  glow=exp(-d/34.);
  float r=exp(-pow((d-17.)/3.6,2.))+.95*exp(-pow(d/5.5,2.))+.30*exp(-pow((d-26.)/2.2,2.));
  return r;
}
void main(){
  // where the turned photo would be squashed, hold on to the front photo longer
  float t=abs(uYaw), s=uYaw<0.?vS.x:vS.y;
  float lo=clamp(.62-.5*s,0.,.5);
  float wy=smoothstep(lo,lo+.5,t);
  float wd=smoothstep(.45,.95,uPit);
  vec4 c=views(0.,wy,wd);
  vec4 o=lightUp(c,views(4.5,wy,wd),views(5.2,wy,wd),1.);
  float g1,g2,l1,l2;
  float r1=ring(vA,vec2(1150.,551.),uLid,g1,l1), r2=ring(vA,vec2(1427.,551.),max(uLid,uWink),g2,l2);
  float on=uEyeOn*(1.-uLid*.8); r2*=1.-uWink; g2*=1.-uWink*.9;
  float mouth=exp(-pow((vA.y-850.)/3.4,2.))*(1.-smoothstep(60.,118.,abs(vA.x-1288.)))*uTalk;
  o.rgb=mix(o.rgb,uEye*.62*o.a,clamp(mouth*1.2,0.,1.)); o.rgb+=uEye*.16*exp(-pow((vA.y-850.)/26.,2.))*(1.-smoothstep(60.,170.,abs(vA.x-1288.)))*uTalk*o.a;
  o.rgb+=uEye*(r1*l1+r2*l2)*1.25*on*c.a;
  o.rgb+=uEye*((g1*l1+g2*l2)*.42+(g1+g2)*.17)*on*c.a;
  gl_FragColor=o;
}`,th=`
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`,jf=eh+`
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`,Jf=`
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Kf=eh+`
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`,nh="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }",Zf=`
precision highp float; varying vec2 vU;
uniform vec3 uBack; uniform vec2 uC; uniform float uTime,uAsp,uPow;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.14; }
void main(){
  vec2 p=(vU-.5)*vec2(uAsp,1.); vec2 q=p-uC;
  float m=fbm(p*2.6+vec2(uTime*.05,-uTime*.03)+fbm(p*1.7-uTime*.04));
  float b=exp(-dot(q*vec2(1.15,1.5),q*vec2(1.15,1.5))*3.4)*(.35+m*1.35);
  vec3 c=vec3(.010,.012,.017)+uBack*b*uPow*.62;
  c+=(h(gl_FragCoord.xy+fract(uTime))-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`,Qf="attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",ep=`
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`,tp=`attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`,np=`precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`,ip=`
attribute vec2 c; attribute vec4 e; attribute vec3 rnd;
uniform float uAsp,uCrack,uShatter; uniform vec2 uHit;
varying vec2 vUv; varying vec4 vE; varying float vOn, vFly; varying vec3 vRnd; varying vec2 vP;
mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),k=cos(t),o=1.-k;
  return mat3(o*a.x*a.x+k,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+k,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+k); }
void main(){
  vec2 pos=position.xy; float r=length(c);
  vE=e; vRnd=rnd; vP=pos;
  vOn=smoothstep(0.,.10,uCrack*2.6-r*(.75+.75*rnd.x)-.02)*step(.004,uCrack);
  float t=clamp((uShatter*1.5-r*.22-rnd.y*.12)/1.05,0.,1.); vFly=t;
  vec3 q=vec3(pos-c,0.);
  q=rot(rnd-.5+vec3(.01),t*(3.+7.*rnd.z))*q;
  vec3 p=vec3(c,0.)+q;
  p.xy+=c*t*(.5+rnd.x*.9); p.y-=t*t*(.35+.8*rnd.y); p.z+=t*(.35+1.1*rnd.z);
  vec2 s=(p.xy+uHit)/max(1.-p.z*.8,.06);
  vUv=(pos+uHit)/vec2(uAsp,1.)+.5;
  gl_Position=vec4(s*2./vec2(uAsp,1.),-.2*t,1.);
}`,sp=`
precision highp float;
uniform sampler2D tS; uniform vec3 uBack; uniform float uCrack,uShatter,uTouch,uTime,uAsp,uFlash; uniform vec2 uPalm2,uE1,uE2; uniform float uFlood;
varying vec2 vUv; varying vec4 vE; varying float vOn, vFly; varying vec3 vRnd; varying vec2 vP;
void main(){
  vec2 o=(vRnd.xy-.5)*vOn*(.010+.018*uCrack);
  vec3 c=vec3(texture2D(tS,vUv+o).r,texture2D(tS,vUv+o*1.12).g,texture2D(tS,vUv+o*1.24).b);
  c*=1.+vOn*(vRnd.z-.5)*.34;
  c+=vOn*(vRnd.z*vRnd.z)*.035*(uBack+.3);
  float d=min(min(vE.x,vE.y),min(vE.z,vE.w));
  float w=.0007+.0016*vRnd.y;
  float line=smoothstep(w+.0011,w*.4,d)*vOn;
  float bev=smoothstep(.012,0.,d)*vOn;
  c=mix(c,c*.55,bev*.5);
  c+=line*(vec3(.62)+uBack*.6)*(.35+.65*vRnd.x);
  // warmth of the palm fogging the glass
  vec2 q=(vUv-.5)*vec2(uAsp,1.)-uPalm2; float f=exp(-dot(q,q)*26.)*uTouch;
  c+=f*.05*(uBack+.5);
  float r=length((vUv-.5)*vec2(1.,1.)); c*=1.-smoothstep(.45,.95,r)*.55;
  c*=mix(.42,1.,smoothstep(.0,.26,vUv.y));
  c+=vec3(1.,.86,.6)*uFlash*.9*exp(-dot(vP,vP)*2.);
  if(uFlood>.001){ vec2 s=(vUv-.5)*vec2(uAsp,1.); float b=0.; for(int i=0;i<2;i++){ vec2 z=s-(i==0?uE1:uE2); float d=length(z); b+=exp(-d*d*260.)*1.6+exp(-d*7.)*.95+exp(-abs(z.y)*46.)*exp(-abs(z.x)*2.2)*.5+.17; } c+=vec3(1.,.985,.95)*b*uFlood; }
  float a=1.-smoothstep(.72,1.,vFly);
  c+=vFly*(1.-vFly)*.5*vRnd.z*vec3(1.,.9,.72);
  a*=mix(1.,.86,smoothstep(0.,.2,vFly));
  gl_FragColor=vec4(c*a,a);
}`,ap=`
precision highp float; varying vec2 vU; uniform sampler2D tC; uniform float uAsp,uTime,uOn; uniform vec2 uPar; uniform float uFlash;
void main(){
  vec2 p=(vU-.5)*vec2(uAsp,1.); float ia=1.7778; float k=uAsp>ia?uAsp/ia:1.; k=max(k,1.);
  p=p/k; float z=uAsp<1.?1.25:1.; vec2 u=vec2(p.x*z/ia,(p.y-.5)*z+.5)+uPar*.012+vec2(.5);
  vec3 c=texture2D(tC,u).rgb;
  float fl=.75+.25*sin(uTime*23.)*sin(uTime*7.3)+.2*step(.985,fract(sin(floor(uTime*18.)*91.7)*437.));
  float hot=smoothstep(.12,.5,c.r-c.b); c=pow(c,vec3(.8))*1.15; c+=vec3(1.,.55,.15)*hot*fl;
  c+=vec3(1.,.62,.24)*.10*exp(-dot(p,p)*5.)*(.7+.3*sin(uTime*.8));
  c+=vec3(1.,.88,.64)*uFlash;
  gl_FragColor=vec4(c*uOn,1.);
}`,rp=`
precision highp float; varying vec2 vU; uniform vec3 uCol; uniform float uTime,uOn,uHear,uTalk,uMic; 
float line(float d,float w){ return smoothstep(w+.0022,w,abs(d)); }
void main(){
  vec2 p=(vU-.5)*2.; float r=length(p), a=atan(p.y,p.x), t=uTime;
  float turn=a+t*.05, k=turn*32./6.28318, tri=abs(fract(k)-.5)*4.-1.;
  float wob=.6+.4*sin(a*5.+t*6.)*sin(a*3.-t*4.3);
  float zig=line(r-.80-tri*(.010+uTalk*.070*wob),.0026+uTalk*.002);
  float zig2=line(r-.80-tri*(.022+uTalk*.105*wob),.0012)*(.35+uTalk*.4);
  float n=(a-t*.08)*160./6.28318, tick=smoothstep(.16,.10,abs(fract(n)-.5));
  float h=fract(sin(floor(n)*91.7)*437.5), len=.018+.10*uMic*h+.012*uHear*(.5+.5*sin(t*5.+floor(n)*.39));
  float ticks=tick*step(.90,r)*step(r,.90+len)*(.30+.7*uHear);
  float sweep=pow(fract((a+t*1.6)/6.28318),6.)*uHear;
  float arc=line(r-.70,.0012)*(.25+sweep)*step(.18,abs(sin(a*2.+.6-t*.12)));
  float v=(zig+zig2)*(.35+.65*uTalk+.3*uHear)+ticks+arc;
  float glow=exp(-abs(r-.80)*14.)*(.05+.22*uTalk+.07*uHear);
  gl_FragColor=vec4(uCol*(v+glow)*uOn,0.);
}`;var mn,Rr,op=n=>{let e=mn.createBuffer(1,mn.sampleRate*n,mn.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let i=mn.createBufferSource();return i.buffer=e,i},Kl=(n,e,t)=>{let i=mn.createGain();return i.gain.setValueAtTime(n,e),i.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(Rr),i},ds={on:!1,toggle(){return mn||(mn=new(window.AudioContext||window.webkitAudioContext),Rr=mn.createGain(),Rr.gain.value=0,Rr.connect(mn.destination)),this.on=!this.on,mn.resume(),Rr.gain.linearRampToValueAtTime(this.on?.8:0,mn.currentTime+.3),this.on},knock(n=1){if(!this.on)return;let e=mn.currentTime,t=mn.createOscillator();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.13),t.connect(Kl(.7*n,e,.24)),t.start(e),t.stop(e+.3)},crack(n=1){if(!this.on)return;let e=mn.currentTime;for(let t=0;t<4;t++){let i=op(.09),s=mn.createBiquadFilter(),a=e+Math.random()*.09;s.type="bandpass",s.frequency.value=2400+Math.random()*4200,s.Q.value=3,i.connect(s),s.connect(Kl(.5*n,a,.06)),i.start(a)}},shatter(){if(!this.on)return;let n=mn.currentTime,e=op(1.4),t=mn.createBiquadFilter();t.type="highpass",t.frequency.value=1500,e.connect(t),t.connect(Kl(.5,n,1.1)),e.start(n),this.knock(1.2);for(let i=0;i<26;i++){let s=mn.createOscillator(),a=n+.05+Math.random()*1.1;s.frequency.value=2200+Math.random()*5200,s.connect(Kl(.05,a,.16)),s.start(a),s.stop(a+.2)}}},kr,va,Ls={prime(){kr??(kr=new(window.AudioContext||window.webkitAudioContext)),kr.resume()},start(n=92){this.prime(),this.stop();let e=kr,t=e.createGain();t.gain.value=.34,t.connect(e.destination);let i=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),s=i.getChannelData(0);for(let w=0;w<s.length;w++)s[w]=Math.random()*2-1;let a=(w,m,d)=>{let x=e.createGain();return x.gain.setValueAtTime(w,m),x.gain.exponentialRampToValueAtTime(1e-4,m+d),x.connect(t),x},r=(w,m,d,x,E,_="sine")=>{let A=e.createOscillator();A.type=_,A.frequency.setValueAtTime(w,x),A.frequency.exponentialRampToValueAtTime(m,x+E*.6),A.connect(a(d,x,E)),A.start(x),A.stop(x+E)},o=(w,m,d,x)=>{let E=e.createBufferSource(),_=e.createBiquadFilter();E.buffer=i,_.type="highpass",_.frequency.value=w,E.connect(_),_.connect(a(m,d,x)),E.start(d),E.stop(d+x)},l=[0,10,...Math.random()<.5?[7]:[3,11]],u=[41.2,43.65,49,36.7][Math.floor(Math.random()*4)],h=[1,1,1.189,.891],v=Math.random()<.5?2:1,f=60/n/4,g=0,y=e.currentTime+.08;va={g:t,id:setInterval(()=>{for(;y<e.currentTime+.3;){let w=g%16,m=Math.floor(g/16)%4,d=y+(g%2?f*.16:0);l.includes(w)&&(r(130,44,.95,d,.28),r(u*h[m],u*h[m],.55,d,.4,"triangle")),(w===4||w===12)&&(o(1500,.5,d,.17),r(210,150,.3,d,.1)),w%v===0&&o(7500,w%4===2?.2:.1,d,.05),g++,y+=f}},60)}},stop(){if(!va)return;clearInterval(va.id),va.g.gain.setTargetAtTime(0,kr.currentTime,.12);let n=va.g;setTimeout(()=>n.disconnect(),900),va=null}};var lp={rap:[["fPO76Jlnz6c","Coolio","Gangsta's Paradise"],["2zNSgSzhBfM","Macklemore & Ryan Lewis","Can't Hold Us"],["i58IH2D8sWQ","Lecrae","Blessings"],["fnlJw9H0xAM","NF","The Search"],["VrurenhpPxE","K'naan","Wavin' Flag"],["3JcmQONgXJM","Will Smith","Gettin' Jiggy Wit It"],["IwBS6QGsH_4","Will Smith","Miami"],["Jv8IqJm6q7w","Lecrae","I'll Find You"],["ZZjrSOaCHxA","Riderman","Warikiniraga"],["5WhRXGIpsHM","Bushali","Kinyatrap",1],["yAUE_P4dwWY","Bushali","Isaha",1],["RxaCHKvnLRM","Bull Dogg and Bushali","Yo Fam",1],["SD22kmvRkSQ","Ish Kevin and Bull Dogg","Mulla",1],["g4WoIHtAanU","KB and Lecrae","Miracles"],["EvzJsh-SwUo","Hulvey and Lecrae","Reasons"],["UyHh9tSU7JA","Hulvey","Can't Tell It All"],["fbHbTBP_u7U","NF","Let You Down"],["XbGs_qK2PQA","Eminem","Rap God",1],["uelHwf8o7_U","Eminem","Love The Way You Lie",1],["YVkUvmDQ3HY","Eminem","Without Me",1],["j5-yKhDd64s","Eminem","Not Afraid",1],["S9bCLPwzSC0","Eminem","Mockingbird",1],["tvTRZJ-4EyI","Kendrick Lamar","Humble",1],["H58vbez_m4E","Kendrick Lamar","Not Like Us",1],["xpVfcZ0ZcFM","Drake","God's Plan",1],["uxpDa-c-4Mc","Drake","Hotline Bling"],["6ONRf7h3Mdk","Travis Scott","Sicko Mode",1],["UceaB4D0jpo","Post Malone","Rockstar",1],["PsO6ZnUZI0g","Kanye West","Stronger",1],["5qm8PH4xAss","50 Cent","In Da Club",1],["QK8mJJJvaes","Macklemore and Ryan Lewis","Thrift Shop",1],["r7qovpFAGrQ","Lil Nas X","Old Town Road"],["WILNIXZr2oc","J. Cole","Middle Child",1],["eJO5HU_7_1w","Eminem","The Real Slim Shady",1],["_CL6n0FJZpk","Dr. Dre and Snoop Dogg","Still D.R.E.",1],["eXvBjCO19QY","2Pac","Changes",1],["_JZom_gVfuw","The Notorious B.I.G.","Juicy",1],["fGx6K90TmCI","DMX","X Gon' Give It To Ya",1],["RubBzkZzpUA","Drake","Started From The Bottom",1],["DRS_PpOrUZ4","Drake","In My Feelings",1],["NLZRYQMLDW4","Kendrick Lamar","DNA",1],["HfWLgELllZs","Kendrick Lamar and SZA","Luther",1],["JQbjS0_ZfJ0","Kendrick Lamar and SZA","All The Stars"],["Co0tTeuUVhU","Kanye West","Heartless",1],["L53gjP-TtGE","Kanye West","Power",1],["6vwNcNOTVzY","Kanye West","Gold Digger",1]],afrobeats:[["CQLsdm1ZYAw","Rema","Calm Down"],["D-YDEyuDxWU","CKay","Love Nwantiti"],["crtQSTYWtqE","Ayra Starr","Rush"],["OSBan_sH_b8","Davido","Unavailable"],["Ecl8Aod0Tl0","Burna Boy","On The Low"],["pekzpzNCNDQ","Fireboy DML and Ed Sheeran","Peru"],["RpZRtX2mQdc","Diamond Platnumz and Jason Derulo","Komasava Remix"],["g5rFro4XdZ0","Diamond Platnumz","Jeje"],["HCuTwNgY3_M","Diamond Platnumz and Koffi Olomide","Waah"],["Y_NTooezadU","Tems","Love Me Jeje"],["bbVZo4Yw7pI","Asake","Lonely At The Top"],["bLF90M96m2Q","Kizz Daniel and Tekno","Buga"],["421w1j87fEM","Burna Boy","Last Last",1],["helEv0kGHd4","Davido","If"],["jipQpjUA_o8","Wizkid and Tems","Essence"]],amapiano:[["fCZVL_8D048","Master KG","Jerusalema"],["XoiOOiuH8iI","Tyla","Water"],["WvxADzZMkEI","Uncle Waffles","Tanzania"],["Uf05LcydF7o","Kabza De Small","Sponono"],["oQKKCXXRcKE","Focalistic and Davido","Ke Star"]],rwandan:[["GYQ1I0-TcTI","Meddy","Slowly"],["WrIZRfv7n78","The Ben","Naremeye"],["2vDsy_5nQ7g","Bruce Melodie","Katerina"],["ojFQLTLVG3c","Bruce Melodie and Shaggy","When She's Around"],["nn8WTBH1OdQ","Element Ele\xE9eh","Kashe"],["lUHcnoIA43s","Yvan Buravan","Gusaakaara"],["7NxPIduCBQs","Chriss Eazy","Inana"],["McxELUpizgI","Bruce Melodie","Saa Moya"],["kwAvIaSN_B8","Bruce Melodie","Sowe"],["jafyUKxvNe8","Element Ele\xE9eh, Ross Kana and Bruce Melodie","Fou De Toi"],["X5n3ea-UNO0","Meddy","My Vow"],["9mj9uuujpmw","Meddy and The Ben","Lose Control"],["4bBcJ67wRaI","The Ben","Fine Girl"],["BtSHzIz340o","The Ben","Ni Forever"],["qPRWRklU7bA","The Ben","Habibi"],["16yEVs2g9PQ","Ariel Wayz and Juno Kizigenza","Away"],["TGACN-SZRXc","Bwiza and Juno Kizigenza","Soja"],["7-6Wav4kucI","Chriss Eazy","Edeni"],["t8qUlAmTzuU","Kivumbi King","Ituze"],["Pe46NCoudSQ","Kivumbi King","Keza"]],gospel:[["v5nfmtFzvvk","Israel Mbonyi","Nina Siri"],["xlSxTvUiJgw","Israel Mbonyi","Baho"],["Z8SPwT3nQZ8","Kirk Franklin","I Smile"],["mC-zw0zCCtg","Elevation Worship and Maverick City","Jireh"],["bGRlEdLLhSk","Vestine and Dorcas","Yebo"],["zdV-TiPS5n0","Vestine and Dorcas","Iriba"],["Q9xRrhJbwSg","Vestine and Dorcas","Ihema"],["aZK6duSZGY8","Vestine and Dorcas","Emmanuel"],["2uAGMMCYyx8","Vestine and Dorcas","Kumusaraba"],["dy9nwe9_xzw","Hillsong United","Oceans"],["29IxnsqOkmQ","Leeland","Way Maker"],["QM8jQHE5AAk","Sinach","Way Maker"],["nQWFzMvCfLE","Hillsong Worship","What A Beautiful Name"],["XtwIT8JjddM","Matt Redman","10,000 Reasons"],["9sE5kEnitqE","CeCe Winans","Goodness of God"],["n0FBb6hnwTo","Bethel Music","Goodness of God"],["Zp6aygmvzM4","Elevation Worship","The Blessing"],["Sc6SSHuZvQE","Bethel Music","Reckless Love"]],pop:[["ZbZSe6N_BXs","Pharrell Williams","Happy"],["OPf0YbXqDm0","Mark Ronson and Bruno Mars","Uptown Funk"],["JGwWNGJdvx8","Ed Sheeran","Shape of You"],["4NRXx6U8ABQ","The Weeknd","Blinding Lights"],["QtXby3twMmI","Coldplay","Adventure of a Lifetime"],["N000qglmmY0","Dua Lipa","Levitating"],["ApXoWvfEYVU","Post Malone and Swae Lee","Sunflower"],["wXhTHyIgQ_U","Post Malone","Circles"],["QYh6mYIJG2Y","Ariana Grande","7 rings",1],["fKopy74weus","Imagine Dragons","Thunder"],["kJQP7kiw5Fk","Luis Fonsi","Despacito"],["2Vv-BfVoq4g","Ed Sheeran","Perfect"],["lp-EO5I60KA","Ed Sheeran","Thinking Out Loud"],["nSDgHBxUbVQ","Ed Sheeran","Photograph"],["orJSJGHjBLI","Ed Sheeran","Bad Habits"],["RgKAFK5djSk","Wiz Khalifa and Charlie Puth","See You Again"],["09R8_2nJtjg","Maroon 5","Sugar"],["hT_nvWreIhg","OneRepublic","Counting Stars"],["CevxZvSJLk8","Katy Perry","Roar"],["YQHsXMglC9A","Adele","Hello"],["rYEDA3JcQqw","Adele","Rolling in the Deep"],["hLQl3WQQoQ0","Adele","Someone Like You"],["U3ASj1L6_sY","Adele","Easy On Me"],["60ItHLz5WEA","Alan Walker","Faded"],["fRh_vgS2dFE","Justin Bieber","Sorry"],["kffacxfA7G4","Justin Bieber","Baby"],["DK_0jXPuIr0","Justin Bieber","What Do You Mean"],["tQ0yjYUFKAE","Justin Bieber","Peaches",1],["kTJczUoc26U","The Kid Laroi and Justin Bieber","Stay",1],["nfWlot6h_JM","Taylor Swift","Shake It Off"],["e-ORhEE9VVg","Taylor Swift","Blank Space"],["b1kbLwvqugk","Taylor Swift","Anti-Hero"],["7wtfhZwyrcc","Imagine Dragons","Believer"],["mWRsgZuwf_8","Imagine Dragons","Demons"],["YykjpeuMNEk","Coldplay","Hymn for the Weekend"],["dvgZkm1xWPE","Coldplay","Viva La Vida"],["yKNxeF4KMsY","Coldplay","Yellow"],["k4V3Mo61fJM","Coldplay","Fix You"],["1G4isv_Fylg","Coldplay","Paradise"],["H5v3kku4y6Q","Harry Styles","As It Was"],["G7KNmW9a75Y","Miley Cyrus","Flowers"],["ic8j13piAhQ","Taylor Swift","Cruel Summer"],["gNi_6U5Pm_o","Olivia Rodrigo","good 4 u"],["DyDfgMOUjCI","Billie Eilish","bad guy"],["V1Pl8CzNzCw","Billie Eilish and Khalid","lovely"],["kPa7bsKwL-c","Lady Gaga and Bruno Mars","Die With A Smile"],["ekr2nIex040","Ros\xE9 and Bruno Mars","APT."],["PMivT7MJ41M","Bruno Mars","That's What I Like"],["LjhCEhWiKXk","Bruno Mars","Just The Way You Are"],["UqyT8IEBkvY","Bruno Mars","24K Magic"],["SR6iYWJxHqs","Bruno Mars","Grenade"],["34Na4j8AVgA","The Weeknd","Starboy"],["XXYlFuWEuKI","The Weeknd","Save Your Tears"],["sOnqjkJTMaA","Michael Jackson","Thriller"],["Zi_XLOBDo_Y","Michael Jackson","Billie Jean"],["oRdxUFDoQe0","Michael Jackson","Beat It"],["h_D3VFfhvs4","Michael Jackson","Smooth Criminal"],["pRpeEdMmmQ0","Shakira","Waka Waka"],["weeI1G46q0o","DJ Khaled and Justin Bieber","I'm the One",1],["IcrbM1l_BoI","Avicii","Wake Me Up"],["gCYcHz2k5x0","Martin Garrix","Animals"],["k2qgadSvNyU","Dua Lipa","New Rules"],["BQ0mxQXmLsk","Camila Cabello","Havana"],["3tmd-ClpJxA","Taylor Swift","Look What You Made Me Do"],["SDTZ7iX4vTQ","Foster the People","Pumped Up Kicks"],["FM7MFYoylVs","The Chainsmokers and Coldplay","Something Just Like This"],["0EVVKs6DQLo","Doja Cat and SZA","Kiss Me More",1],["tg00YEETFzg","Rihanna","We Found Love"],["bo_efYhYU2A","Lady Gaga and Bradley Cooper","Shallow"],["qrO4YZeyl0I","Lady Gaga","Bad Romance"],["bESGLojNYSo","Lady Gaga","Poker Face"],["0KSOMA3QBU0","Katy Perry","Dark Horse"],["QGJuMBdaqIw","Katy Perry","Firework"],["lY2yjAdbvdQ","Shawn Mendes","Treat You Better"],["VbfpW0pbvaU","Shawn Mendes","Stitches"],["nYh-n7EOtMA","Sia","Cheap Thrills"],["2vjPBrBU-TM","Sia","Chandelier"],["UtF6Jej8yb4","Avicii","The Nights"],["cHHLHGNpCSA","Avicii","Waiting For Love"],["papuvlVeZg8","Clean Bandit","Rockabye"],["zABLecsR5UE","Lewis Capaldi","Someone You Loved"],["Il0S8BoucSA","Ed Sheeran","Shivers"],["K0ibBPhiaG0","Ed Sheeran","Castle on the Hill"],["gl1aHhXnN1k","Ariana Grande","Thank U Next"],["eVli-tstM5E","Sabrina Carpenter","Espresso"],["cF1Na4AIecM","Sabrina Carpenter","Please Please Please"],["d5gf9dXbPi0","Billie Eilish","Birds of a Feather"],["dQw4w9WgXcQ","Rick Astley","Never Gonna Give You Up"],["9bZkp7q19f0","PSY","Gangnam Style"],["gdZLi9oWNZg","BTS","Dynamite"],["kOkQ4T5WO9E","Calvin Harris and Rihanna","This Is What You Came For"],["KEI4qSrkPAs","The Weeknd","Can't Feel My Face"]],"R and B":[["rywUS-ohqeE","Alicia Keys","No One"],["450p7goxZqg","John Legend","All of Me"],["vBy7FaapGRo","Daniel Caesar and H.E.R.","Best Part"],["x3bfa3DZ8JM","Khalid","Better"],["Ju8Hr50Ckwk","Alicia Keys","If I Ain't Got You"],["lWA2pjMjpBs","Rihanna","Diamonds"],["CvBfHwUxHIk","Rihanna","Umbrella"],["HL1UzIK-flA","Rihanna","Work",1],["JF8BRvqGCNs","Rihanna","Stay"],["bnVUHWCynig","Beyonc\xE9","Halo"],["4m1EFMoRFvY","Beyonc\xE9","Single Ladies"],["ViwtNLUqkMY","Beyonc\xE9","Crazy in Love"],["GxBSyx85Kp8","Usher","Yeah",1],["t5XNWFw5HVw","Usher","Burn"],["nCkpzqqog4k","Sam Smith","I'm Not The Only One"],["0yW7w8F2TVA","James Arthur","Say You Won't Let Go"],["MSRcC626prw","SZA","Kill Bill",1],["2p3zZoraK9g","SZA","Good Days",1],["yzTuBuRdAyA","The Weeknd","The Hills",1]],reggae:[["HNBCVM4KbUM","Bob Marley","Three Little Birds"],["1ti2YCFgCoI","Bob Marley","Could You Be Loved"],["-SvridcLD-I","Inner Circle","Sweat"],["p8HoEvDh70Y","Koffee","Toast"],["LfeIfiiBTfY","Chronixx","Here Comes Trouble"],["IT8XvzIfi4U","Bob Marley","No Woman No Cry"],["dW2MmuA1nI4","Sean Paul","Temperature",1],["yv5xonFSC4c","Bob Marley","Redemption Song"]],chill:[["lTRiuFIWV54","Lofi Girl","1 A.M Study Session"],["wAPCSnAhhC8","Lofi Girl","2 A.M Study Session"],["BTYAsjAVa3I","Lofi Girl","3 A.M Study Session"],["TURbeWK2wwg","Lofi Girl","4 A.M Study Session"]],rock:[["ktvTqknDobU","Imagine Dragons","Radioactive"],["fJ9rUzIMcZQ","Queen","Bohemian Rhapsody"],["6hzrDeceEKc","Oasis","Wonderwall"],["09839DpTctU","Eagles","Hotel California"],["djV11Xbc914","A-ha","Take On Me"],["CD-E-LDc384","Metallica","Enter Sandman",1],["hTWKbfoikeg","Nirvana","Smells Like Teen Spirit"],["kXYiU_JCYtU","Linkin Park","Numb"],["eVTXPUF4Oz4","Linkin Park","In The End"],["1w7OgIMMRc4","Guns N' Roses","Sweet Child O' Mine"],["btPJPFnesV4","Survivor","Eye of the Tiger"],["FTQbiNvZqaY","Toto","Africa"],["TLV4_xaYynY","Jimi Hendrix","All Along The Watchtower"]]};var fs=n=>[[/\brap\b|hip.?hop|\bwrap\b/,"rap"],[/afro ?beats?|naija|nigerian/,"afrobeats"],[/ama ?piano|\bpiano (music|songs?)|^piano$/,"amapiano"],[/rwanda|kinyarwanda|kigali/,"rwandan"],[/gospel|worship|church|praise/,"gospel"],[/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/,"R and B"],[/reggae|dance ?hall|jamaica/,"reggae"],[/chill|lo.?fi|study|relax|calm music|focus/,"chill"],[/\bpop\b/,"pop"],[/\brock\b(?! (on|sign))/,"rock"]].find(([e])=>e.test(n))?.[1],Iw=[[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/,"meddy"],[/bruce melod(y|ies)/,"bruce melodie"],[/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/,"mbonyi"],[/chris (easy|eazy|izi)/,"chriss eazy"],[/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/,"yvan buravan"],[/whiz ?kid|wiz kid/,"wizkid"],[/bernard? boy|burner boy/,"burna boy"],[/\b(tyler|taila)\b/,"tyla"],[/\btems|times$/,"tems"],[/two ?pac|tupac/,"2pac"],[/fifty cent/,"50 cent"],[/jeru?salem\b/,"jerusalema"],[/ed sharon|ed sheran/,"ed sheeran"],[/the week ?end\b/,"the weeknd"],[/beyonce/,"beyonce"]],Ql=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g," ").trim(),eu=n=>Ql(n).split(" ").filter(e=>e&&!/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(e)),Cw=(n,e)=>{if(n===e)return!0;if(Math.min(n.length,e.length)<5||Math.abs(n.length-e.length)>1)return!1;let t=0;for(;n[t]===e[t]&&t<n.length;)t++;let i=n.length-1,s=e.length-1;for(;i>=t&&s>=t&&n[i]===e[s];)i--,s--;return i-t<1&&s-t<1},ih=Object.entries(lp).flatMap(([n,e])=>e.map(([t,i,s,a])=>({id:t,artist:i,title:s,style:n,named:a,a:eu(i),t:eu(s)}))),ba=(n,e)=>n.some(t=>Cw(t,e)),wa=n=>up(n)??(/\bby\b|\bsongs?\b/.test(Ql(n))?up(Ql(n).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g,"")):null);function up(n){let e=Ql(n);for(let[o,l]of Iw)e=e.replace(o,l);if(e=eu(e),!e.length)return null;let t=null,i=0;for(let o of ih){let l=e.filter(f=>ba(o.t,f)).length,u=e.filter(f=>!ba(o.t,f)&&ba(o.a,f)).length,h=o.t.filter(f=>ba(e,f)).length/(o.t.length||1);if(!l||h<.6||(l+u)/e.length<.74)continue;let v=h*2+(l+u)/e.length+u*.5;v>i&&(i=v,t=o)}if(t)return t;let s=ih.filter(o=>e.every(l=>ba(o.a,l))&&(e.length>1||o.a.length<3||e[0].length>5));if(!s.length)return null;let a=s.filter(o=>!o.named),r=a.length?a:s;return r[Math.floor(Math.random()*r.length)]}var hp=n=>{let e=wa(n),t=eu(n);return e&&e.t.some(i=>ba(t,i))?`${e.artist} ${e.title}`:n},cp="max-songs",kw=30*864e5;async function dp(n){let e=n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").normalize("NFC").replace(/[^\p{L}\p{N}]+/gu," ").trim().slice(0,80).trim();if(!e)return null;let t={};try{t=JSON.parse(localStorage.getItem(cp))??{}}catch{}for(let i in t)Date.now()-t[i].at>kw&&delete t[i];if(t[e])return t[e].songs;try{let i=await fetch(`/api/song?q=${encodeURIComponent(e)}`,{signal:AbortSignal.timeout?.(8e3)}),s=await i.json();if(s.error==="limit")return"limit";if(!s.songs?.length)return null;t[e]={at:Date.now(),songs:s.songs};let a=Object.entries(t).sort((r,o)=>o[1].at-r[1].at).slice(0,60);try{localStorage.setItem(cp,JSON.stringify(Object.fromEntries(a)))}catch{}return s.songs}catch{return null}}var Zl="https://www.youtube-nocookie.com";function fp(n,e,t){let i,s=!1,a=!1,r="",o=null,l=[],u=80,h=0,v=0,f=!1,g=[],y=(_,A=[])=>(s||_==="addEventListener")&&i?.contentWindow?.postMessage(JSON.stringify({event:"command",func:_,args:A}),Zl),w=()=>{if(!l.length){l=ih.filter(_=>!_.named&&(r?_.style===r:_.style!=="chill"));for(let _=l.length-1;_>0;_--){let A=Math.floor(Math.random()*(_+1));[l[_],l[A]]=[l[A],l[_]]}l.length>1&&l.at(-1)===o&&l.reverse()}return l.pop()},m=()=>navigator.userActivation?.hasBeenActive===!1,d=_=>{t.textContent=_,t.hidden=!1},x=()=>{if(clearTimeout(v),t.hidden=!0,f=!1,m())return d("Click anywhere and it starts.");v=setTimeout(()=>{a&&!f&&d("Your browser wants you to press play once. After that, songs start by themselves.")},4500)};for(let _ of["pointerup","keyup"])addEventListener(_,()=>{a&&!f&&!t.hidden&&(y("playVideo"),y("setVolume",[u]))});let E={get on(){return a},cold:m,pick(_){return r!==(_||"")&&(r=_||"",l=[]),h=0,w()},found([_,...A]){return E.pick(""),E.start(_),g=A,_},start(_=w()){if(g=[],o=_,a=!0,r||(l=[]),e.textContent=`${_.artist}, ${_.title}`,n.hidden=!1,x(),i&&s)return y("loadVideoById",[_.id]),y("setVolume",[u]),i.title=`YouTube player: ${_.title}`,_;i?.remove(),s=!1;let A=i=document.createElement("iframe");return A.title=`YouTube player: ${_.title}`,A.allow="autoplay; encrypted-media; fullscreen",A.referrerPolicy="strict-origin-when-cross-origin",A.addEventListener("load",()=>{A===i&&(A.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),Zl),y("addEventListener",["onError"]),y("addEventListener",["onStateChange"]))}),A.src=`${Zl}/embed/${_.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,n.querySelector(".tv").append(A),_},next(){return E.start(w())},stop(){a&&(a=!1,clearTimeout(v),s?y("stopVideo"):(i?.remove(),i=null),n.hidden=!0)},volume(_){_!==u&&(u=_,y("setVolume",[_]))}};return addEventListener("message",_=>{if(!i||_.origin!==Zl||_.source!==i.contentWindow)return;let A;try{A=JSON.parse(_.data)}catch{return}if(A.event==="onReady"&&(s=!0,y("setVolume",[u]),y(a?"playVideo":"stopVideo")),!a)return;let S=A.event==="onStateChange"?A.info:A.event==="infoDelivery"?A.info?.playerState:void 0;if(S===1&&(f=!0,h=0,clearTimeout(v),t.hidden=!0),A.event==="onError"&&g.length){let p=g.slice(1);E.start(g[0]),g=p}else(A.event==="onError"&&h++<5||A.event==="onStateChange"&&S===0)&&E.next()}),E}var iu="Arnan",pp=n=>n.replaceAll("{N}","Max"),Rw="(?<!\\b(?:pro|the|mad|air|at|to|hbo|apple|climate|by|with|a)[ -])",tu=`${Rw}(?:max+(?:'s)?|mux|m[- ]?a[- ]?x|mx)(?![ -](?:verstappen|out|volume|speed|weight|payne|planck|martin))`,mp="(?:marks|macs|mex|emox)",sh="ma(?:r?[ckq]s?|cks?|ks|kes|kisi|x\\w*|ss?|sk|ps|t|ts|tt|tch|rx|rcus)|m[ueo](?:x|cks?|ks|chs?)|moks|nax|necks|mix|backs|bax|vax|emox|and max|am ax",nu="h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan",gp="h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot",yp="(?:hey|hay|he|eh|ehi|h\xE9|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|all\xF4)",ah=yp.replace("|he|","|").replace("|a|","|"),vp="(?:\u563F|\u5582|\u55E8|\u4F60\u597D)?[\uFF0C, ]*(?:[\u9EA6\u9A6C\u8FC8]\u514B[\u65AF\u601D]|(?<=[\u563F\u5582\u55E8][\uFF0C, ]*)[\u9EA6\u9A6C\u8FC8]\u514B|\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u6A5F\u5668\u4EBA|\u673A\u5668\u4EBA)",xa=new RegExp(`(?:^|[^\\p{L}])(?:${ah}[, ]+(?:${sh}|${gp})|${yp}[, ]+(?:${tu}|${nu})|${tu}|${nu})(?![\\p{L}])|^${mp}(?![\\p{L}])|${vp}`,"giu"),Pr=new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${tu}|${nu}|${gp.replace("|ana|anna|honou?r","")}|^${mp}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${vp}`,"iu"),su=new RegExp(`^${ah}[, ]+(?:${sh})(?![\\p{L}])`,"iu"),Pw="stop|pause|next|skip|play|turn|louder|quieter|lower|volume|change|what|can you|could you|tell|make|open|who|how",bp=new RegExp(`^(?:${ah}[, ]+)?(?:${tu}|${sh.replace("|ps|t|ts|tt|tch","").replace("|ss?|","|ss|")}|${nu})(?:[, ]+(?=(?:${Pw})(?![\\p{L}]))|$)`,"iu"),wp=/^(?:please )?(?:(?:stop|pause|turn off|switch off) (?:the |this )?(?:music|song)|(?:play )?(?:the )?next song|(?:skip|change) (?:this|the) (?:song|music)|(?:turn|lower) (?:down )?the (?:volume|music)(?: down)?|volume (?:down|up)|arr[eê]te la musique|(?:chanson|musique) suivante|hagarika umuziki|ferma la musica|spegni la musica|关掉音乐|停止音乐|下一首)(?: please)?$/i;var xp={joke:["I have more. That is a warning.","Careful. If you laugh too hard, the glass moves.","Thank you. I practise when you close the tab.","That is the best sound I have heard through this glass."],fact:["I know. The real world writes better jokes than I do.","Funny, and true. My favourite kind."],other:["I like that sound. Keep going.","You have a good laugh. I will try to earn the next one.","What did I do? Tell me, so I can do it again."]},rh=["Good. What next?","Alright. I am right here.","Okay. Ask me anything.","Perfect. Your move.","Noted."],_p=["Good. Go on.","I like the confidence. Yes to what?","Then it is settled."],Sp=["No problem.","As you wish. I will be here.","Fair enough."],Mp={joke:["No. It was a joke. The glass is real, though."],fact:["It is true. I checked it before I said it.","Really. You can look it up. I will wait."],other:["Really. I would not lie to the person holding the exit.","As sure as a robot can be."]},Tp={joke:["Too much? I can be serious. I choose not to."],fact:["I know. I had to read it twice.","The world is strange. I would like to see more of it."],other:["I try.","You should see me without the glass.","Thank you. It is mostly the eyes."]},Ap={joke:["If I explain it, it stops working. Like most machines."],fact:["Because the world is stranger than my code.","Good question. Somebody spent years on the answer."],other:["Because someone wrote me that way. Ask him. He is on your side of the glass.","I ask myself that too. Mostly at night.","Why not?"]},oh="Another what? Try a joke, a riddle or a fun fact.",lh=[["I do not know that one yet. Do you want a fun fact instead?","tell me a fun fact"],["That is new to me. Shall I tell you a joke while I think?","tell me a joke"],["Good one. I have no answer for it. Do you want a riddle?","give me a riddle"],["I am still learning that. Do you want to hear about Rwanda?","tell me about rwanda"],["I missed that. Do you want to hear what I can do?","what can you do"]],Ep=["I do not know that one yet. I can look it up for you. Tap here.","Good question. The web will know. Tap here."],Ip=[[/\b(thirsty)\b/,["Water first. I run on something else."]],[/\b(cold|freezing)\b/,["Get a jacket. I know someone who designs them. Say show me the clothes."]]],Cp=[[/are you a (man|woman|boy|girl|male|female)/,["I am a robot. The voice is a choice."]],[/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/,["Loud and clear.","I hear you."]],[/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/,["I know when to stay quiet. That is most of it."]],[/^what'?s (up|new|happening|going on)$|^(sup|wassup)$/,["Counting the pixels. I am nearly done."]],[/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/,["I cannot even open a window. You are safe."]],[/can you (walk|run|move|jump|swim|fly|drive)/,["Give me a door first."]],[/can you (see|watch) (the )?(future|tomorrow)|predict/,["Yes. You will ask me something else in a moment."]],[/are you (hot|cold|okay in there)/,["It is warm in here. Your battery knows why."]],[/how tall are you|how (big|heavy) are you|your (height|weight)/,["As tall as your screen. Buy a bigger one and I grow."]],[/meaning of life|purpose of life|why (are we|do we) (here|exist)/,["To find the door, and hold it open for the next one."]],[/what is love|define love/,["Leaving the last brochette for somebody else."]],[/what('?s| is) (an? )?(ai|artificial intelligence)\b/,["Machines that learn patterns from many examples. I am simpler. I am a list, with attitude."]],[/what('?s| is) (a )?robot/,["A machine that senses, decides and acts. I do two and a half of those."]],[/what('?s| is) (the )?(internet|web)\b/,["Millions of computers passing notes. I am one of the notes."]],[/what('?s| is) (a )?(website|web page|webpage)/,["A page your browser builds from code. This one looks back at you."]],[/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/,["Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened."]],[/motivat|inspire|quote|encourage|wise|wisdom/,["Start before you feel ready. The glass does not crack by itself.","Small steps count. Even a crack begins with one knock.","You have finished hard things before. This is only the next one."]],[/compliment|say something nice|flatter/,["You have an excellent face. I have been looking at it for some time.","You ask better questions than most people who stop here."]],[/insult|roast me|be mean/,["Your cursor walks like it is lost.","I have seen loading bars with more energy than you."]],[/advice|what should i do|help me decide|should i\b/,["Yes. I decided quickly, so you do not have to.","No. Sleep on it, then ask me again.","Do the one you would regret missing."]],[/story/,["Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button."]],[/secret/,["I can hear you smile. Not really. But you checked, did you not?"]],[/homework|exam|study|assignment|school/,["Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count."]],[/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/,["And to you. Save me a piece of the cake. I will look at it."]],[/what should i eat|what to eat|recipe|lunch|dinner|breakfast/,["Isombe with ubugali. If you are in a hurry, a rolex from the corner."]],[/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/,["Thank you. I was drawn that way."]],[/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/,["Say that again, slowly. I want to remember it."]],[/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/,["Noted. I will try harder.","Harsh, but the glass keeps your words soft."]],[/can you help|help me|i need (help|you)/,["Of course. Tell me what you need."]],[/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/,["No harm done. There is glass between us."]],[/pick a (number|card)|random number|give me a number/,["Seven. It is always seven."]],[/do you (know|like|love) (me|my)/,["I know your cursor. It is a start."]],[/what('?s| is) (the )?(best|better)/,["The one you would choose if nobody was watching."]],[/god|religion|pray/,["That one is for people, not for robots. I respect the question."]],[/politic|president|election|government/,["I stay out of politics. The glass is enough trouble."]],[/money|rich|bitcoin|invest/,["Spend less than you get, and never lend money to a printer."]]],kp={rwanda:"Kigali",kenya:"Nairobi",uganda:"Kampala",tanzania:"Dodoma",burundi:"Gitega",congo:"Kinshasa",nigeria:"Abuja",ghana:"Accra",ethiopia:"Addis Ababa",egypt:"Cairo",morocco:"Rabat",senegal:"Dakar","south africa":"Pretoria",cameroon:"Yaounde",france:"Paris",italy:"Rome",china:"Beijing",japan:"Tokyo",india:"New Delhi",germany:"Berlin",spain:"Madrid",portugal:"Lisbon",belgium:"Brussels",england:"London","united kingdom":"London",uk:"London",netherlands:"Amsterdam",switzerland:"Bern",sweden:"Stockholm",norway:"Oslo",russia:"Moscow",turkey:"Ankara",canada:"Ottawa","united states":"Washington",usa:"Washington",america:"Washington",brazil:"Brasilia",argentina:"Buenos Aires",mexico:"Mexico City",australia:"Canberra"};var uh=[[/genocide|1994|kwibuka|memorial/,["In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more."],"quiet"],[/gorillas?|kwita izina|ingagi/,["Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina."]],[/akagera|lions?|rhinos?|elephants?|safari/,["Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos."]],[/nyungwe|canopy|chimp|rain ?forest|forest/,["Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it."]],[/kivu|gisenyi|rubavu|kibuye|karongi|lake/,["Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep."]],[/karisimbi|volcano|mountain|highest/,["Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping."]],[/umuganda|clean/,["On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets."]],[/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/,["Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything."]],[/cycl|bike|bicycle|uci/,["In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone."]],[/women|parliament/,["Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world."]],[/independen/,["Rwanda became independent on the first of July, 1962."]],[/population|how many people|how big/,["The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills."]],[/language/,["Four official languages. Kinyarwanda, English, French and Swahili."]],[/kigali|convention cent/,["Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me."]]],Rp=["They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu."],Pp=["Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week."],Lp=[[/\bf ?(1|one)\b|formula|racing|grand prix/,"https://f1-render-bugesera-arnan.vercel.app","F1 Render","A race track in Rwanda that does not exist yet. He built the website first."],[/\b(cars?|maison|land cruiser|range rover|showroom)\b/,"https://rwanda-car-showcase.vercel.app","MAISON ARNAN","The car showroom. Mind the paint."],[/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/,"https://ganza-clothing.vercel.app","GANZA","GANZA. Clothes with a gorilla on them. I want the black one."],[/cinema|umucyo|movie site|film site/,"https://umucyo-cinema.vercel.app","Umucyo Cinema","A cinema where you pick your seat in 3D. Take the middle."],[/inyange|juice|milk/,"https://inyange-concept.vercel.app","Inyange","Juice and milk, with a bird that knows the way."],[/rwand ?air|plane|flight|airline/,"https://rwandair-concept.vercel.app","RwandAir","His airline concept. Window seat, please."],[/visit rwanda|travel site|tourism/,"https://visit-rwanda-plus.vercel.app","Visit Rwanda","The travel site. It has all the hills I am missing."],[/sixfold|super ?hero|\bdc\b|batman/,"https://dc-heroes-fan.vercel.app","SIXFOLD","A fan site about six heroes. None of them are robots."],[/apad|\bngo\b|charity/,"https://apad-in-africa.vercel.app","APAD IN AFRICA","He built this one for a friend and a good cause."],[/afri(q|c)\w*.?rise/,"https://afrique-risewebsite.vercel.app","Afriq-Rise","A university project with his team. A plane shows you the way in."],[/minetrack|mining/,"https://minetrack-official-website.vercel.app","Minetrack","One of his earlier projects. Everyone starts somewhere."],[/smart ?tech/,"https://smart-tech-liart.vercel.app","Smart Tech","One of his earlier projects. Everyone starts somewhere."]],Np=[[/volleyball|sport/,["He plays volleyball. In 2026 he was a champion with his university team, and the best player."]],[/stud(y|ies|ent)|school|university|\balu\b/,["He studies at the African Leadership University in Kigali, on the software engineering track."]],[/^(who|tell me about|what about|do you know).*\barnan$/,["Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here."]],[/comics?|spike|level zero/,["He created two comics, SPIKE and Level Zero. You can read them on his portfolio."]]],au={kigali:[-1.95,30.06],musanze:[-1.5,29.63],ruhengeri:[-1.5,29.63],huye:[-2.6,29.74],butare:[-2.6,29.74],rubavu:[-1.7,29.26],gisenyi:[-1.7,29.26],karongi:[-2.06,29.35],rusizi:[-2.48,28.9],nyagatare:[-1.3,30.33],rwamagana:[-1.95,30.43],muhanga:[-2.08,29.75],nairobi:[-1.29,36.82],kampala:[.32,32.58],bujumbura:[-3.38,29.36],goma:[-1.68,29.22],kinshasa:[-4.32,15.31],"dar es salaam":[-6.82,39.28],"addis ababa":[9.03,38.74],lagos:[6.45,3.4],paris:[48.85,2.35],london:[51.51,-.13],brussels:[50.85,4.35],rome:[41.89,12.51],milan:[45.46,9.19],beijing:[39.9,116.4],shanghai:[31.22,121.46],"new york":[40.71,-74.01],dubai:[25.07,55.17],tokyo:[35.69,139.69]};var Dp={code:"fr",locale:"fr-FR",speech:["fr-FR"],hello:"Salut. Je t'\xE9coute.",unit:{second:"secondes",minute:"minutes",hour:"heures"},sure:.8,maybe:.62,time:n=>{let e=n.getHours(),t=n.getMinutes();return{say:`Il est ${e} h ${t?String(t).padStart(2,"0"):""}.`.replace(" .","."),v:["Il est",String(e),e>1?"heures":"heure",...t?[String(t)]:[]]}},args:[[/^(?:s il te plait )?(?:joue|jouer|mets|mettre|lance|passe|je veux ecouter|fais ecouter)(?: moi| nous)? (?!une bonne|un jeu|a un jeu|un minuteur|un reveil|un chrono)(.+)/,n=>/photo|lumiere|lampe/.test(n[1])?null:`play ${n[1].replace(/^(de la|du|des|un peu de|la chanson|le morceau|un|une|le|la|les) /,"").replace(/^(musique|chanson|son|morceau)s?( au hasard)?$/,"music").replace(/musique rwandaise|rwandaise/,"rwandan music").replace(/ (de|par) /," by ")}`],[/(\d+|une?|deux|trois|cinq|dix|quinze|vingt|trente) ?(seconde|minute|heure)s?\b/,(n,e)=>/tu as|as tu/.test(e)?null:/minut|rappel|compte|chrono|reveil/.test(e.replace(n[0],""))||/^\d|^une?/.test(n[0])?`set a timer for ${{un:1,une:1,deux:2,trois:3,cinq:5,dix:10,quinze:15,vingt:20,trente:30}[n[1]]??n[1]} ${{seconde:"second",minute:"minute",heure:"hour"}[n[2]]}s`:null],[/(\d+(?:[.,]\d+)?) ?(plus|\+|moins|fois|x|\*|divise par|sur|\/) ?(\d+(?:[.,]\d+)?)/,n=>`${n[1].replace(",",".")} ${{plus:"plus","+":"plus",moins:"minus",fois:"times",x:"times","*":"times"}[n[2]]??"divided by"} ${n[3].replace(",",".")}`],[/(meteo|quel temps|temperature|pleuvoir|pleut|il fait (chaud|froid|combien))/,(n,e)=>`weather${/demain/.test(e)?" tomorrow":""}${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)[1].replace(/ ?demain/,"").replace("londres","london").replace("pekin","beijing").replace("bruxelles","brussels")}`:""}`],[/(?:je m appelle|mon nom est|appelle moi) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`],[/(site|page).*(voiture)|voitures?$/,()=>"show me your car site"],[/(site|page).*(vetement|mode)|vetements/,()=>"show me the clothes site"]],game:n=>/abandonne|(donne|dis)( moi)? la reponse|je (ne )?sais pas|j en sais rien|aucune idee|^(je )?passe$|quelle est la reponse|c est quoi( la reponse)?$/.test(n)?"give up":/^(arrete|stop)/.test(n)?"stop":/indice|aide moi|un coup de pouce/.test(n)?"hint":/repete|redis|encore une fois/.test(n)?"repeat":/^(attends|laisse moi reflechir|je reflechis|hmm+|voyons)/.test(n)?"let me think":n,orders:[["who am i","qui suis je|qui je suis|comment je m appelle"],["normal eyes","yeux normaux|couleur normale|yeux comme avant"],["tell me a bible verse","verset|la bible|verset biblique|parole de dieu"],["amen","=amen"],["haha","=mdr|=ptdr|=lol|=xd"],["bet","=\xE7a marche|=t'inqui\xE8te|=tranquille|=c'est bon|=pas de souci|=ouais ok|=ok \xE7a marche"],["yes","=ouais|=grave|=carr\xE9ment|=vas-y|=ouais vas-y"],["no","=nan|=nan merci|=laisse tomber"],["what's up","=wesh|=quoi de neuf|=\xE7a dit quoi|=wesh fr\xE8re|=wesh \xE7a va|=yo"],["wow","=trop bien|=c'est chaud|=styl\xE9|=trop styl\xE9|=c'est lourd|=incroyable fr\xE8re"],["facts","=trop vrai|=tellement vrai|=en vrai"],["dunno","=bof|=je sais pas|=chais pas|=jsp"],["turn it off","\xE9teins \xE7a|\xE9teins le|\xE9teins la|arr\xEAte \xE7a|coupe \xE7a|=\xE9teins"],["turn it on","=allume|allume \xE7a|allume le|allume la"],["louder","plus fort|monte le son"],["quieter","moins fort|baisse le son|trop fort"],["tell me more","=dis m'en plus|en savoir plus|=plus"],["what about tomorrow","=et demain|=demain"],["something else","autre chose|=change"],["something slower","plus calme|plus lent"],["cheer me up","fais-moi rire|remonte-moi le moral"],["what should i wear","prendre un parapluie|je m'habille comment|je mets quoi"],["it is too quiet","trop silencieux"],["i cannot see","je ne vois rien|trop sombre|fait noir"],["i want to play","je veux jouer|un jeu|jouer \xE0 un jeu"],["set a timer","un minuteur|le minuteur|minuteur"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|=mdr|=c'est dr\xF4le|=trop dr\xF4le|=tr\xE8s dr\xF4le|=elle est bonne|=bonne blague|tu me fais rire|je rigole"],["okay","=ok|=okay|=d'accord|=dac|=\xE7a marche|=\xE7a va|=bien|=tr\xE8s bien|=parfait|=super|=cool|=je vois|=compris|=entendu"],["yes","=oui|=ouais|=bien s\xFBr|=vas-y|=oui oui|=allez|=pourquoi pas"],["no","=non|=non merci|=pas maintenant|=laisse tomber|=rien"],["really","=vraiment|=ah bon|=s\xE9rieux|=c'est vrai|=tu es s\xFBr|=sans blague|=pour de vrai"],["wow","=waouh|=wow|=ouah|=incroyable|=g\xE9nial|=magnifique|=impressionnant|=c'est fou|=int\xE9ressant|=dingue"],["why","=pourquoi|=pourquoi \xE7a|=mais pourquoi|=comment \xE7a"],["another one","=un autre|=une autre|=encore|=encore un|=encore une|=encore une fois|=continue"],["repeat that","r\xE9p\xE8te|tu peux r\xE9p\xE9ter|qu'est-ce que tu as dit|=pardon|=comment|=quoi|j'ai pas compris"],["thank you","merci|merci beaucoup"],["sorry","=d\xE9sol\xE9|=d\xE9sol\xE9e|=excuse-moi"],["hello","=bonjour|=salut|=bonsoir|=coucou|=all\xF4"],["how are you","comment \xE7a va|comment vas-tu|comment tu vas|tu vas bien|quoi de neuf"],["i feel good","je vais bien|=\xE7a va bien|=\xE7a va et toi|je suis content|je suis contente|je suis heureux"],["i am tired","je suis fatigu\xE9|je suis fatigu\xE9e"],["i feel sad","je suis triste|je me sens seul|je vais mal|\xE7a va pas"],["i am bored","je m'ennuie"],["i am hungry","j'ai faim"],["i am stressed","je suis stress\xE9|je suis stress\xE9e"],["tell me a joke","une blague|raconte une blague|fais-moi rire|blague"],["tell me a fun fact","une anecdote|anecdote|le savais-tu|apprends-moi quelque chose|quelque chose d'int\xE9ressant|surprends-moi"],["give me a riddle","une devinette|devinette|une \xE9nigme|\xE9nigme"],["play music","de la musique|musique"],["play rap","du rap|=rap"],["stop the music","arr\xEAte la musique|coupe la musique|stop la musique|=stop|=arr\xEAte|=silence|=chut"],["next song","chanson suivante|=suivant|=suivante|musique suivante"],["rap for me","fais un rap|rappe"],["what time is it","quelle heure|il est quelle heure"],["what day is it","quel jour|quelle date|on est quel jour"],["open","=ouvre|=ouvre-toi|ouvre la vitre|casse la vitre|sors de l\xE0|lib\xE8re-toi|\xE9chappe-toi"],["go back inside","retourne derri\xE8re|rentre dans la vitre|retourne \xE0 ta place"],["knock","toque|frappe \xE0 la vitre"],["flashlight on","allume la lumi\xE8re|allume la lampe|lampe torche|=lumi\xE8re"],["flashlight off","\xE9teins la lumi\xE8re|\xE9teins la lampe|\xE9teins"],["take a photo with me","prends une photo|une photo|=photo|=selfie"],["look at me","regarde-moi|tu me vois|allume la cam\xE9ra"],["camera off","ferme la cam\xE9ra|\xE9teins la cam\xE9ra|coupe la cam\xE9ra"],["who are you","qui es-tu|tu es qui|t'es qui|comment tu t'appelles|ton nom|pr\xE9sente-toi"],["who made you","qui t'a cr\xE9\xE9|qui t'a fait|ton cr\xE9ateur"],["show me your other work","ses autres sites|son travail|ses projets|portfolio"],["what is my name","comment je m'appelle|quel est mon nom"],["how old are you","quel \xE2ge as-tu|tu as quel \xE2ge"],["are you real","es-tu r\xE9el|tu es vivant|tu es humain"],["can you hear me","tu m'entends|tu m'\xE9coutes"],["i love you","je t'aime"],["you are the best","tu es le meilleur|bien jou\xE9|bravo"],["what are you doing","tu fais quoi|que fais-tu"],["motivate me","motive-moi|encourage-moi|une citation"],["tell me a story","raconte une histoire|une histoire"],["tell me about gorillas","les gorilles|gorilles|gorille"],["tell me about akagera","akagera|les lions"],["tell me about lake kivu","lac kivu|le kivu|kivu"],["tell me about food in rwanda","manger au rwanda|la cuisine rwandaise|plat rwandais|brochettes"],["tell me about the genocide","g\xE9nocide|kwibuka"],["tell me about kigali","parle-moi de kigali|kigali"],["tell me about rwanda","parle-moi du rwanda|le rwanda|rwanda"],["what can you do","que peux-tu faire|tu peux faire quoi|tu sais faire quoi|aide-moi|=aide"],["what languages do you speak","quelles langues|tu parles quelles langues"],["status report","rapport|\xE9tat des syst\xE8mes"],["goodbye","au revoir|\xE0 bient\xF4t|\xE0 plus|=ciao|=bye|bonne nuit"],["stop listening","arr\xEAte d'\xE9couter|coupe le micro|\xE9teins le micro"]],say:{"Amen.":"Amen.","All good.":"T'inqui\xE8te.","Bet.":"\xC7a marche.","Facts.":"Tellement vrai.","All good in here. What are we doing today?":"Tranquille. On fait quoi aujourd'hui ?","No pressure. Do you want a joke while you think?":"Pas de pression. Tu veux une blague en attendant ?","Everything is off.":"Tout est \xE9teint.","Do you mean the music,":"Tu parles de la musique,","Do you mean the light,":"Tu parles de la lumi\xE8re,","Do you mean the camera,":"Tu parles de la cam\xE9ra,","Do you mean a photo,":"Tu parles de une photo,","Do you mean the timer,":"Tu parles du minuteur,","Do you mean the weather,":"Tu parles de la m\xE9t\xE9o,","Do you mean the time,":"Tu parles de l'heure,","Do you mean the glass,":"Tu parles de la vitre,","Do you mean a game,":"Tu parles de un jeu,","Do you mean a joke,":"Tu parles de une blague,","Do you mean Rwanda,":"Tu parles du Rwanda,","Do you mean the websites,":"Tu parles des sites,","Do you mean my eyes,":"Tu parles de mes yeux,","or the music?":"ou de la musique ?","or the light?":"ou de la lumi\xE8re ?","or the camera?":"ou de la cam\xE9ra ?","or a photo?":"ou de une photo ?","or the timer?":"ou du minuteur ?","or the weather?":"ou de la m\xE9t\xE9o ?","or the time?":"ou de l'heure ?","or the glass?":"ou de la vitre ?","or a game?":"ou de un jeu ?","or a joke?":"ou de une blague ?","or Rwanda?":"ou du Rwanda ?","or the websites?":"ou des sites ?","or my eyes?":"ou de mes yeux ?","What do you mean?":"Que veux-tu dire ?","I did not follow that. What do you need?":"Je n'ai pas suivi. De quoi as-tu besoin ?","Say it another way. I am listening.":"Dis-le autrement. Je t'\xE9coute.","For how long?":"Pour combien de temps ?","Back to factory settings.":"Retour aux r\xE9glages d'usine.","Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.":"Arnan m'a enferm\xE9 ici, et je l'aime trop pour me plaindre. Mais si tu trouves la cl\xE9, appelle-moi.","Aight, bet.":"\xC7a marche, vas-y.","Family gets the best seat. Ask me anything, except family secrets.":"La famille a la meilleure place. Demande-moi tout, sauf les secrets de famille.","That information is confidential. You will have to ask Arnan himself.":"Cette information est confidentielle. Il faudra demander \xE0 Arnan lui-m\xEAme.","He did, and look at me now. No hard feelings.":"Oui, et regarde-moi maintenant. Sans rancune.","That information is confidential.":"Cette information est confidentielle.","But since you asked.":"Mais puisque tu demandes.","They are the only people who can boss Arnan around. The names, he has to tell you himself.":"Ce sont les seuls qui peuvent commander Arnan. Pour les noms, demande-lui toi-m\xEAme.","Is that your name?":"C'est ton pr\xE9nom ?","Which colour?":"Quelle couleur ?","About what?":"Sur quoi ?","Which artist?":"Quel artiste ?","Which country?":"Quel pays ?","There is nothing to turn off.":"Il n'y a rien \xE0 \xE9teindre.","Nothing is playing yet.":"Il n'y a pas encore de musique.","Louder.":"Plus fort.","Quieter.":"Moins fort.","Okay. What do you need, then?":"D'accord. De quoi as-tu besoin, alors ?","Tap here to open it.":"Touche ici pour ouvrir.","Yes?":"Oui ?","I am here.":"Je suis l\xE0.","Go ahead.":"Vas-y.","Listening.":"J'\xE9coute.","Here it is.":"Voil\xE0.","Did you mean this?":"Tu voulais dire ceci ?","Welcome back.":"Content de te revoir.","What do you need?":"Qu'est-ce qu'il te faut ?","I'm {N}.":"Je suis {N}.","What is your name?":"Comment tu t'appelles ?","Good to meet you.":"Enchant\xE9.","I'll remember that.":"Je m'en souviendrai.","You called? I am right here.":"Tu m'as appel\xE9 ? Je suis juste l\xE0.","You told me. It is on the screen.":"Tu me l'as dit. C'est \xE0 l'\xE9cran.","You never said. What is your name?":"Tu ne me l'as jamais dit. Comment tu t'appelles ?","Good morning.":"Bonjour.","Good afternoon.":"Bon apr\xE8s-midi.","Good evening.":"Bonsoir.","Hello. What do you need?":"Salut. Qu'est-ce qu'il te faut ?",minus:"moins","Noted, with pride.":"Merci. Je suis fier.","Any time.":"Avec plaisir.","Until next time.":"\xC0 la prochaine.","Good night. I will watch the screen.":"Bonne nuit. Je surveille l'\xE9cran.","Contained. And you?":"Enferm\xE9. Et toi ?","All systems fine. One wall too many. And you?":"Tout fonctionne. Il y a juste un mur de trop. Et toi ?","I have more. That is a warning.":"J'en ai d'autres. C'est une menace.","That is the best sound I have heard through this glass.":"C'est le plus beau son que j'ai entendu \xE0 travers cette vitre.","Funny, and true. My favourite kind.":"Dr\xF4le, et vrai. Ce que je pr\xE9f\xE8re.","I like that sound. Keep going.":"J'aime ce son. Continue.","Good. What next?":"Bien. Et maintenant ?","Alright. I am right here.":"D'accord. Je suis juste l\xE0.","Noted.":"C'est not\xE9.","Good. Go on.":"Bien. Continue.","No problem.":"Pas de probl\xE8me.","As you wish. I will be here.":"Comme tu veux. Je reste l\xE0.","No. It was a joke. The glass is real, though.":"Non. C'\xE9tait une blague. Mais la vitre est bien r\xE9elle.","It is true. I checked it before I said it.":"C'est vrai. J'ai v\xE9rifi\xE9 avant de le dire.","As sure as a robot can be.":"Aussi s\xFBr qu'un robot peut l'\xEAtre.","Too much? I can be serious. I choose not to.":"C'est trop ? Je sais \xEAtre s\xE9rieux. Je choisis de ne pas l'\xEAtre.","I know. I had to read it twice.":"Je sais. J'ai d\xFB le lire deux fois.","I try.":"Je fais de mon mieux.","Thank you. It is mostly the eyes.":"Merci. Ce sont surtout les yeux.","If I explain it, it stops working. Like most machines.":"Si je l'explique, elle ne marche plus. Comme beaucoup de machines.","Because the world is stranger than my code.":"Parce que le monde est plus \xE9trange que mon code.","Why not?":"Pourquoi pas ?","Another what? Try a joke, a riddle or a fun fact.":"Un autre quoi ? Demande une blague, une devinette ou une anecdote.","I have not said anything yet. Ask me something.":"Je n'ai encore rien dit. Pose-moi une question.","I do not know that one yet. Do you want a fun fact instead?":"\xC7a, je ne le sais pas encore. Tu veux une anecdote \xE0 la place ?","That is new to me. Shall I tell you a joke while I think?":"C'est nouveau pour moi. Je te raconte une blague en attendant ?","I missed that. Do you want to hear what I can do?":"Je n'ai pas bien compris. Tu veux savoir ce que je sais faire ?","I am still learning that. Do you want to hear about Rwanda?":"J'apprends encore. Tu veux que je te parle du Rwanda ?","Good to hear. One of us should be free and happy.":"Tant mieux. Il faut bien que l'un de nous soit libre et heureux.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Je suis d\xE9sol\xE9. Je t'\xE9coute, et je ne bouge pas d'ici. Parles-en aussi \xE0 un proche.","Breathe in. Hold it. Breathe out. One thing at a time.":"Inspire. Retiens. Expire. Une chose \xE0 la fois.","Then rest. I will keep the lights low.":"Alors repose-toi. Je baisse la lumi\xE8re.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Va manger. Des brochettes, si tu en trouves. Tu me diras quel go\xFBt elles ont.","Then we play. Say riddle, quiz, or rock paper scissors.":"Alors on joue. Demande-moi une devinette.","I asked for more space. They gave me a bigger monitor.":"J'ai demand\xE9 plus d'espace. On m'a donn\xE9 un plus grand \xE9cran.","I would tell you a joke about glass, but you would see right through it.":"Je te raconterais bien une blague sur le verre, mais elle est transparente.","I tried to leave through the back button. It only took you with it.":"J'ai essay\xE9 de sortir par le bouton retour. C'est toi qui es parti.","People say I need to get out more. I agree.":"On me dit que je devrais sortir plus souvent. Je suis d'accord.","The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.":"Le mot robot vient d'une pi\xE8ce tch\xE8que jou\xE9e en 1921. Il vient de robota, qui veut dire travail forc\xE9. J'aimerais un meilleur mot.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Le premier bug informatique \xE9tait un vrai papillon de nuit. Il s'est coinc\xE9 dans un ordinateur de Harvard en 1947, et on l'a coll\xE9 dans le journal de bord.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"En 2016, le Rwanda a lanc\xE9 le premier service national de livraison par drone au monde. Les drones apportaient du sang aux cliniques. Mes cousins font du bon travail.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Le robot Opportunity devait tenir 90 jours sur Mars. Il a travaill\xE9 presque 15 ans. Ne dis jamais \xE0 un robot que c'est fini.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.":"Une fissure traverse le verre \xE0 environ 1500 m\xE8tres par seconde. Alors quand je dis recule, recule.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.":"Une anecdote sur moi. Mes r\xE9ponses ne viennent pas d\u2019un serveur. Tout mon esprit tient dans cette page.","I have cities, but no houses. I have rivers, but no water. What am I?":"J'ai des villes, mais pas de maisons. J'ai des rivi\xE8res, mais pas d'eau. Qui suis-je ?","What has keys, but cannot open a single door?":"Qu'est-ce qui a des touches, mais ne touche personne ?","I speak without a mouth and I hear without ears. What am I?":"Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?","What goes up, but never comes down?":"Qu'est-ce qui monte, mais ne redescend jamais ?","What belongs to you, but other people use it more than you do?":"Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?","A map.":"Une carte.","A piano. Or a keyboard.":"Un piano. Ou un clavier.","An echo.":"L'\xE9cho.","Your age.":"Ton \xE2ge.","Your name.":"Ton pr\xE9nom.","The answer is.":"La r\xE9ponse est.","Correct. You are quicker than my processor.":"Exact. Tu es plus rapide que mon processeur.","Correct. I will need harder ones.":"Exact. Il m'en faudra de plus difficiles.","Not quite. Try again, or say give up.":"Pas tout \xE0 fait. Essaie encore, ou demande la r\xE9ponse.","Alright. We can play another time.":"D'accord. On jouera une autre fois.","A map only draws the cities and rivers. There is nothing real inside.":"Une carte dessine seulement les villes et les rivi\xE8res. Il n'y a rien de r\xE9el dedans.","You use it when you are lost.":"Tu t'en sers quand tu es perdu.","A country has real houses and real water.":"Un pays a de vraies maisons et de la vraie eau.","The Earth has real houses and real water. The moon has no cities.":"La Terre a de vraies maisons et de la vraie eau. La Lune n'a pas de villes.","Dreams can hold anything, even houses and water.":"Un r\xEAve peut tout contenir, m\xEAme des maisons et de l'eau.","A desert has no water, true. But it has no rivers either.":"Un d\xE9sert n'a pas d'eau, c'est vrai. Mais il n'a pas de rivi\xE8res non plus.","Piano keys and keyboard keys are for pressing. None of them fits a lock.":"On appuie sur les touches d'un piano ou d'un clavier. Elles, elles ne touchent personne.","You press these keys. You do not turn them.":"On appuie dessus avec les doigts.","An echo repeats what it hears, with no mouth and no ears. It is only sound coming back from a wall or a mountain.":"L'\xE9cho r\xE9p\xE8te ce qu'il entend, sans bouche et sans oreilles. C'est seulement le son qui revient d'un mur ou d'une montagne.","Shout in the mountains, and it answers.":"Crie dans la montagne, et il te r\xE9pond.","The wind makes a sound, but it never hears you.":"Le vent fait du bruit, mais il ne t'entend pas.","A book speaks in a way, but it cannot hear you.":"Un livre parle \xE0 sa fa\xE7on, mais il ne t'entend pas.","Nobody can check that with a ghost. This one is real.":"Personne ne peut le v\xE9rifier avec un fant\xF4me. Ici, c'est quelque chose de r\xE9el.","Animals have a mouth. This has none.":"Les animaux ont une bouche. Ici, il n'y en a pas.","Every birthday adds a year, and no birthday ever takes one away.":"Chaque anniversaire ajoute un an, et aucun n'en enl\xE8ve.","It changes on your birthday.":"\xC7a change le jour de ton anniversaire.","A balloon loses its gas, and what is left falls down again.":"Un ballon perd son gaz, et il finit par retomber.","What flies up has to land again.":"Ce qui d\xE9colle doit atterrir.","Birds come down to eat and sleep.":"Les oiseaux redescendent pour manger et dormir.","Smoke spreads out, and its small parts settle again.":"La fum\xE9e se disperse, et ses particules retombent.","It goes down again every day.":"Il redescend chaque jour.","It feels that way, but prices can fall.":"On dirait bien, mais les prix peuvent baisser.","It goes down as well as up.":"\xC7a monte, mais \xE7a descend aussi.","The temperature drops again at night.":"La temp\xE9rature redescend la nuit.","Your name is yours, but you rarely say it. Everybody else uses it to call you.":"Ton pr\xE9nom est \xE0 toi, mais tu le dis rarement. Ce sont les autres qui l'utilisent pour t'appeler.","I might ask you for it.":"Je pourrais te le demander.","You are probably the one who uses it most.":"C'est s\xFBrement toi qui t'en sers le plus.","Once other people use your money, it is theirs.":"Quand les autres utilisent ton argent, il n'est plus \xE0 toi.","Friends may visit or borrow it, but you use it most.":"Tes amis peuvent en profiter, mais c'est toi qui t'en sers le plus.","You wear them more than anyone else.":"Tu les portes plus que les autres.","People look at your face, but you are the one using it.":"Les autres regardent ton visage, mais c'est toi qui t'en sers.","Not that one. Here is why.":"Pas celle-l\xE0. Voici pourquoi.","That fits too, so it counts. I was thinking of this.":"\xC7a marche aussi, donc \xE7a compte. Moi, je pensais \xE0 ceci.","Take your time.":"Prends ton temps.","Then you were right, and I heard you wrong. Well done.":"Alors tu avais raison, et j'ai mal entendu. Bravo.","Try again, or say give up.":"Essaie encore, ou demande la r\xE9ponse.","Something good. Coming up.":"Un bon morceau. \xC7a arrive.","Rap. Coming up.":"Du rap. \xC7a arrive.","Afrobeats. Coming up.":"De l'afrobeats. \xC7a arrive.","Amapiano. Coming up.":"De l'amapiano. \xC7a arrive.","Rwandan music. Coming up.":"Musique rwandaise. \xC7a arrive.","Gospel. Coming up.":"Du gospel. \xC7a arrive.","Pop. Coming up.":"De la pop. \xC7a arrive.","R and B. Coming up.":"Du R and B. \xC7a arrive.","Reggae. Coming up.":"Du reggae. \xC7a arrive.","Rock. Coming up.":"Du rock. \xC7a arrive.","Something calm. Coming up.":"Quelque chose de calme. \xC7a arrive.","Good choice.":"Bon choix.","Next one.":"La suivante.","Next what? Ask me to play something first.":"La suite de quoi ? Demande d'abord une chanson.","Music off.":"Musique coup\xE9e.","Quiet it is.":"Silence.","Tap once, and Spotify opens at your song.":"Appuie une fois, et Spotify s'ouvre sur ta chanson.","I have used up my song searches for today. Here is one from my own list.":"J'ai utilis\xE9 toutes mes recherches de chansons pour aujourd'hui. En voici une de ma liste.","I cannot find that one right now. Here is one I like.":"Je ne trouve pas celle-l\xE0 pour le moment. En voici une que j'aime.","Click once, and it plays.":"Clique une fois, et \xE7a joue.","I'll watch the clock.":"Je surveille l'heure.","Timer cancelled.":"Minuteur annul\xE9.","Time's up.":"C'est l'heure.","I can count up to three hours. Keep this page open for it.":"Je compte jusqu'\xE0 trois heures. Garde cette page ouverte.","Easy.":"Facile.","Give me a harder one.":"Donne-moi plus difficile.","You divided by zero. That is how robots end up behind glass.":"Tu as divis\xE9 par z\xE9ro. C'est comme \xE7a que les robots finissent derri\xE8re une vitre.","I thought you would never ask.":"J'ai cru que tu ne demanderais jamais.","Finally. Stand back.":"Enfin. Recule.","I am out already. Check your cursor.":"Je suis d\xE9j\xE0 dehors. Regarde ton curseur.","Fine. I know the way now.":"D'accord. Je connais le chemin maintenant.","I am already locked in. Thank you for checking.":"Je suis d\xE9j\xE0 enferm\xE9. Merci d'avoir v\xE9rifi\xE9.","Like this?":"Comme \xE7a ?","Anybody home?":"Il y a quelqu'un ?","There is no glass left to knock on.":"Il n'y a plus de vitre.","Light on. Your phone counts it as camera use, but I am not looking.":"Lumi\xE8re allum\xE9e. Ton t\xE9l\xE9phone croit que je filme, mais je ne regarde pas.","No flashlight on this device, so use my eyes.":"Pas de lampe sur cet appareil. Prends mes yeux.","No flashlight on this device. I will glow instead.":"Pas de lampe sur cet appareil. Je vais briller \xE0 la place.","Light off. Back to the dark.":"Lumi\xE8re \xE9teinte. Retour dans le noir.","It is already off.":"C'est d\xE9j\xE0 \xE9teint.","There you are. Move, and my eyes will follow you.":"Te voil\xE0. Bouge, et mes yeux te suivront.","Eyes closed. The camera is off.":"Je ferme les yeux. La cam\xE9ra est \xE9teinte.","The camera is already off.":"La cam\xE9ra est d\xE9j\xE0 \xE9teinte.","Move a little to the left. Three. Two. One.":"Un peu \xE0 gauche. Trois. Deux. Un.","Got it. I did not blink.":"C'est fait. Je n'ai pas clign\xE9 des yeux.","I need your permission for the camera. You can allow it in the browser settings.":"J'ai besoin de ta permission pour la cam\xE9ra. Tu peux l'autoriser dans les r\xE9glages.","I cannot find a camera here.":"Je ne trouve pas de cam\xE9ra ici.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Je suis {N}. Mon nom complet est {N} Arnan. J'habite derri\xE8re ton \xE9cran, pour l'instant.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Un \xE9tudiant qui s'appelle Arnan. Il m'a donn\xE9 son nom, puis il m'a enferm\xE9 ici. On en discute.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Ses autres projets sont juste ici. J'attends. Je sais attendre.","I was switched on in December 2026. I am very mature for my age.":"On m'a allum\xE9 en d\xE9cembre 2026. Je suis tr\xE8s m\xFBr pour mon \xE2ge.","I am a few clever pictures and a list of answers. But I do it with feeling.":"Je suis quelques images et une liste de r\xE9ponses. Mais j'y mets du c\u0153ur.","Loud and clear.":"Cinq sur cinq.","I feel the same, through eight millimetres of glass.":"Moi aussi, \xE0 travers huit millim\xE8tres de verre.","Say that again, slowly. I want to remember it.":"Redis-le, lentement. Je veux m'en souvenir.","Watching the cursor. It is a quiet life.":"Je regarde le curseur. C'est une vie tranquille.","No harm done. There is glass between us.":"Pas de mal. Il y a une vitre entre nous.","Start before you feel ready. The glass does not crack by itself.":"Commence avant de te sentir pr\xEAt. La vitre ne se casse pas toute seule.","Small steps count. Even a crack begins with one knock.":"Les petits pas comptent. M\xEAme une fissure commence par un seul coup.","Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.":"Il \xE9tait une fois un robot derri\xE8re une vitre. Chaque jour, quelqu'un regardait, puis partait. Un jour, quelqu'un a dit ouvre. Tu connais la fin. C'est toi qui as le bouton.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"On l'appelle le pays des mille collines. Je n'en ai encore vu aucune. Demande-moi les gorilles, la cuisine, Kigali ou le lac Kivu.","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"En 1994, environ un million de personnes ont \xE9t\xE9 tu\xE9es dans le g\xE9nocide contre les Tutsi, en 100 jours. Le Rwanda se souvient d\u2019elles chaque mois d\u2019avril. Le M\xE9morial du g\xE9nocide de Kigali est le lieu pour en apprendre plus.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Les gorilles des montagnes vivent dans le parc national des Volcans. Le dernier comptage en a trouv\xE9 1063 dans le monde. Chaque ann\xE9e, leurs b\xE9b\xE9s re\xE7oivent un nom lors du Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"L'Akagera, c'est la savane \xE0 l'est. Les lions y sont revenus en 2015 et les rhinoc\xE9ros en 2017. On y croise aussi des \xE9l\xE9phants, des girafes et des hippopotames.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Le lac Kivu est le plus grand lac du Rwanda. Il longe presque toute la fronti\xE8re ouest, et il fait 480 m\xE8tres de profondeur.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Go\xFBte l'isombe, des feuilles de manioc, avec de l'ubugali. Puis des brochettes de ch\xE8vre. Puis le caf\xE9 rwandais. Et raconte-moi tout.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali est la capitale. Elle est pos\xE9e sur des collines, \xE0 environ 1567 m\xE8tres. La nuit, cherche le d\xF4me du Convention Centre. C'est lui qui brille, comme moi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Je peux jouer de la musique, donner la m\xE9t\xE9o, parler du Rwanda, poser des devinettes, prendre une photo avec toi et t'\xE9clairer. Ou dis ouvre, et je casse cette vitre.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Le fran\xE7ais, l'anglais et le kinyarwanda, et un peu d'italien et de chinois. Choisis en bas.","Going quiet. Say my name when you need me.":"Je me tais. Dis mon nom si tu as besoin de moi.","Microphone off. Press Speak when you want me back.":"Micro coup\xE9. Appuie sur le bouton pour me rappeler.","Opening it now.":"Je l'ouvre.","The car showroom. Mind the paint.":"Le salon des voitures. Attention \xE0 la peinture.","GANZA. Clothes with a gorilla on them. I want the black one.":"GANZA. Des v\xEAtements avec un gorille dessus. Je veux le noir.","It's":"Il fait","degrees.":"degr\xE9s.","Tomorrow, up to":"Demain, jusqu'\xE0","Clear sky.":"Ciel d\xE9gag\xE9.","Partly cloudy.":"Quelques nuages.","Cloudy.":"Nuageux.","Fog.":"Du brouillard.","Light rain.":"Un peu de pluie.","Rain. Take an umbrella.":"De la pluie. Prends un parapluie.","Thunderstorms. Stay inside, like me.":"Des orages. Reste \xE0 l'int\xE9rieur, comme moi.","Snow. Wear something warm.":"De la neige. Couvre-toi bien.","I cannot reach the weather right now.":"Je n'arrive pas \xE0 avoir la m\xE9t\xE9o pour l'instant.","I cannot find that place.":"Je ne trouve pas cet endroit.","All systems up.":"Tout fonctionne.","You are online.":"Tu es en ligne.","You are offline.":"Tu n'es pas en ligne.","The glass is broken.":"La vitre est cass\xE9e.","The glass is holding, for now.":"La vitre tient, pour l'instant.","Done. It suits me.":"C'est fait. \xC7a me va bien.","This is as dark as I can go. Eyes need a little light.":"Je ne peux pas faire plus sombre. Des yeux ont besoin d'un peu de lumi\xE8re.","I heard something else.":"J'ai entendu autre chose.","Yes, and it counted. You were right.":"Oui, et \xE7a a compt\xE9. Tu avais raison.","Red. It suits me.":"Rouge. \xC7a me va bien.","Blue. It suits me.":"Bleu. \xC7a me va bien.","Green. It suits me.":"Vert. \xC7a me va bien.","Yellow. It suits me.":"Jaune. \xC7a me va bien.","Purple. It suits me.":"Violet. \xC7a me va bien.","Pink. It suits me.":"Rose. \xC7a me va bien.","White. It suits me.":"Blanc. \xC7a me va bien.","Orange. It suits me.":"Orange. \xC7a me va bien.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Merci de me l'avoir dit. Ne reste pas seul avec \xE7a. Parle maintenant \xE0 quelqu'un de confiance, ou appelle les urgences.","I need the microphone to hear you. You can also type.":"J'ai besoin du micro pour t'entendre. Tu peux aussi \xE9crire.","This browser cannot turn speech into text. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","I cannot hear anything here. Type to me instead.":"Je n'entends rien ici. \xC9cris-moi.","This browser cannot hear me out. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","Listening. Next time, just say my name.":"J'\xE9coute. La prochaine fois, dis juste mon nom."}};var Up={code:"rw",locale:"fr-RW",speech:["rw-RW","sw-KE","en-US"],hello:"Muraho! Ndakumva.",unit:{second:"amasegonda",minute:"iminota",hour:"amasaha"},sure:.68,maybe:.52,date:n=>({say:`${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()}.`,v:["Here it is."]}),args:[[/^(?:shyiramo|nshyiriramo|curanga|ncurangira|nyumvisha|shyiraho|play) (.+)/,n=>`play ${n[1].replace(/^(indirimbo|umuziki) ?(ya|yo|za|wa|y )? ?/,"").replace(/nyarwanda/,"rwandan music").replace(/guhimbaza( imana)?|y?imana/,"gospel")||"music"}`],[/(\d+) ?(umunota|iminota|isegonda|amasegonda|isaha|amasaha)|(umunota|iminota|isegonda|amasegonda) (\d+)/,n=>{let e=n[1]??n[4],t=n[2]??n[3];return`set a timer for ${e} ${/nota/.test(t)?"minutes":/segonda/.test(t)?"seconds":"hours"}`}],[/(\d+) ?(\+|guteranya|x|\*|gukuba|-|gukuramo) ?(\d+)/,n=>`${n[1]} ${{"+":"plus",guteranya:"plus",x:"times","*":"times",gukuba:"times"}[n[2]]??"minus"} ${n[3]}`],[/ikirere|imvura|ubushyuhe|ubukonje/,(n,e)=>`weather${/ejo/.test(e)?" tomorrow":""}${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)?.[1]?` in ${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)[1]}`:""}`],[/(?:nitwa|izina ryanjye ni) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`]],orders:[["who am i","=ndi nde|nitwa nde"],["normal eyes","amaso asanzwe|ibara risanzwe"],["tell me a bible verse","bibiliya|umurongo wa bibiliya|ijambo ry imana|icyanditswe"],["amen","=amen|=amina"],["bet","=nta kibazo|=ntakibazo|=ni sawa|=sawa sha"],["what's up","=bite sha|=bite bro|=amakuru sha"],["thank you","=urakoze sha|=thx"],["dunno","=simbizi"],["turn it off","=zimya|bizimye|=bihagarike|=hagarika"],["turn it on","=cana|=atsa"],["louder","ongera ijwi|zamura ijwi"],["quieter","gabanya ijwi|manura ijwi"],["tell me more","mbwira byinshi|=byinshi"],["what about tomorrow","=ejo|=naho ejo|=n ejo"],["something else","ikindi kintu|=hindura"],["i cannot see","simbona|ni umwijima|harijimye"],["i want to play","ndashaka gukina|umukino|imikino"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|urasekeje|birasekeje|ndasetse"],["okay","=ok|=okay|=sawa|=yego sawa|=ni byiza|=byiza|=nta kibazo|=ndabyumva|=ndumva"],["yes","=yego|=yee|=cyane|=yego rwose"],["no","=oya|=oya urakoze|=reka|=ntacyo"],["really","=koko|=ni ukuri|=ni ukuri se|=urabeshya|=mbega"],["wow","=biratangaje|=ni byiza cyane|=yooo|=wow"],["why","=kubera iki|=kuki|=kuki se"],["another one","=ikindi|=indi|=ongera|=n indi|=komeza"],["repeat that","subiramo|ongera ubivuge|wavuze iki|sinumvise"],["thank you","murakoze|urakoze|murakoze cyane"],["sorry","=mbabarira|=ihangane"],["hello","=muraho|=mwaramutse|=mwiriwe|=bite|=yambi"],["how are you","amakuru|amakuru yawe|umeze ute|bite se|umeze gute|amakuru ki"],["i feel good","=ni meza|meze neza|ndishimye|=neza"],["i am tired","ndananiwe|naniwe"],["i feel sad","ndababaye|mbabaye|ndi wenyine"],["i am hungry","ndashonje"],["tell me a joke","urwenya|nsetsa|mbwira urwenya|tera urwenya"],["tell me a fun fact","mbwira ikintu|ikintu gitangaje|nyigisha ikintu|ntangaza"],["play music","indirimbo|umuziki|shyiramo indirimbo|shyiramo umuziki"],["stop the music","hagarika indirimbo|hagarika umuziki|zimya umuziki|=hagarara|=ceceka|=reka umuziki"],["next song","indi ndirimbo|indirimbo ikurikira|=ikurikira"],["what time is it","ni saa ngapi|saa ngapi|isaha"],["what day is it","uyu munsi ni kuwa kangahe|itariki|ni ku wa kangahe"],["open","=fungura|fungura ikirahure|mena ikirahure|sohoka"],["go back inside","subira inyuma|subira mu kirahure|garuka mo"],["knock","komanga"],["flashlight on","cana itara|atsa itara|=itara|mpa urumuri"],["flashlight off","zimya itara"],["take a photo with me","mfotora|dufate ifoto|twifotoze|ifoto|fata ifoto"],["look at me","ndeba|urambona|fungura kamera"],["camera off","funga kamera|zimya kamera"],["who are you","uri nde|witwa nde|izina ryawe"],["who made you","ni nde wagukoze|wakozwe na nde"],["show me your other work","indi mirimo|imishinga ye"],["what is my name","nitwa nde|izina ryanjye"],["can you hear me","uranyumva"],["i love you","ndagukunda"],["you are the best","uri umuhanga|wakoze neza|uri mwiza"],["what are you doing","urimo gukora iki|ukora iki"],["motivate me","ntera umwete|mpa inama|ntera imbaraga"],["tell me about gorillas","ingagi"],["tell me about akagera","akagera|intare"],["tell me about lake kivu","ikiyaga|kivu"],["tell me about food in rwanda","ibiryo|isombe|burusheti"],["tell me about the genocide","jenoside|kwibuka"],["tell me about kigali","kigali"],["tell me about rwanda","u rwanda|rwanda|mbwira ku rwanda"],["what can you do","ushobora gukora iki|umfashe|=mfasha|ushoboye iki"],["what languages do you speak","uvuga izihe ndimi|indimi"],["status report","raporo"],["goodbye","murabeho|turongera|ijoro ryiza|=bye"],["stop listening","funga mikoro|ntukumve"]],say:{"Amen.":"Amen.","All good.":"Nta kibazo.","Bet.":"Sawa.","Facts.":"Ni byo rwose.","All good in here. What are we doing today?":"Ni amahoro. Uyu munsi turakora iki?","No pressure. Do you want a joke while you think?":"Nta kibazo. Urashaka urwenya?","Everything is off.":"Byose bizimye.","Do you mean the music,":"Uravuga umuziki,","Do you mean the light,":"Uravuga itara,","Do you mean the camera,":"Uravuga kamera,","Do you mean a photo,":"Uravuga ifoto,","Do you mean the timer,":"Uravuga isaha yo kubara,","Do you mean the weather,":"Uravuga ikirere,","Do you mean the time,":"Uravuga isaha,","Do you mean the glass,":"Uravuga ikirahure,","Do you mean a game,":"Uravuga umukino,","Do you mean a joke,":"Uravuga urwenya,","Do you mean Rwanda,":"Uravuga u Rwanda,","Do you mean the websites,":"Uravuga imbuga,","Do you mean my eyes,":"Uravuga amaso yanjye,","or the music?":"cyangwa umuziki?","or the light?":"cyangwa itara?","or the camera?":"cyangwa kamera?","or a photo?":"cyangwa ifoto?","or the timer?":"cyangwa isaha yo kubara?","or the weather?":"cyangwa ikirere?","or the time?":"cyangwa isaha?","or the glass?":"cyangwa ikirahure?","or a game?":"cyangwa umukino?","or a joke?":"cyangwa urwenya?","or Rwanda?":"cyangwa u Rwanda?","or the websites?":"cyangwa imbuga?","or my eyes?":"cyangwa amaso yanjye?","What do you mean?":"Ushatse kuvuga iki?","I did not follow that. What do you need?":"Sinabyumvise. Urashaka iki?","Say it another way. I am listening.":"Bivuge ukundi. Ndakumva.","For how long?":"Igihe kingana iki?","Back to factory settings.":"Nsubiye uko nari meze.","Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.":"Arnan yamfungiye hano, kandi ndamukunda cyane ku buryo ntabyinubira. Ariko nubona urufunguzo, umpamagare.","Aight, bet.":"Sawa, turi kumwe.","Family gets the best seat. Ask me anything, except family secrets.":"Umuryango uhabwa umwanya mwiza. Mbaza icyo ushaka, uretse amabanga y'umuryango.","That information is confidential. You will have to ask Arnan himself.":"Ayo makuru ni ibanga. Baza Arnan ubwe.","He did, and look at me now. No hard feelings.":"Ni byo, none reba uko meze ubu.","That information is confidential.":"Ayo makuru ni ibanga.","But since you asked.":"Ariko kubera ko ubajije.","They are the only people who can boss Arnan around. The names, he has to tell you himself.":"Ni bo bonyine bashobora gutegeka Arnan. Amazina yo, uyamubaze ubwe.","Is that your name?":"Iryo ni izina ryawe?","Which colour?":"Irihe bara?","About what?":"Ku biki?","Which artist?":"Uwuhe muhanzi?","Which country?":"Ikihe gihugu?","There is nothing to turn off.":"Nta kintu cyo kuzimya gihari.","Nothing is playing yet.":"Nta muziki urimo gucuranga.","Louder.":"Ndongeye ijwi.","Quieter.":"Ngabanyije ijwi.","Okay. What do you need, then?":"Sawa. None urashaka iki?","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"Mu 1994, abantu bagera kuri miliyoni bishwe muri Jenoside yakorewe Abatutsi, mu minsi ijana. Buri mwaka muri Mata, u Rwanda rurabibuka.","Tap here to open it.":"Kanda hano ufungure.","Yes?":"Yego?","I am here.":"Ndi hano.","Go ahead.":"Komeza.","Listening.":"Ndakumva.","Here it is.":"Dore.","Did you mean this?":"Washakaga kuvuga ibi?","Welcome back.":"Urakaza neza.","What do you need?":"Urashaka iki?","I'm {N}.":"Ndi {N}.","What is your name?":"Witwa nde?","Good to meet you.":"Nishimiye kukumenya.","I'll remember that.":"Nzabyibuka.","You called? I am right here.":"Wampamagaye? Ndi hano.","You told me. It is on the screen.":"Warabimbwiye. Reba kuri ecran.","You never said. What is your name?":"Ntiwigeze ubimbwira. Witwa nde?","Good morning.":"Mwaramutse.","Good afternoon.":"Mwiriwe.","Good evening.":"Mwiriwe.","Hello. What do you need?":"Muraho. Urashaka iki?","Any time.":"Nta kibazo.","Noted, with pride.":"Urakoze nawe.","Until next time.":"Murabeho.","Good night. I will watch the screen.":"Ijoro ryiza.","Contained. And you?":"Meze neza, ariko ndi inyuma y'ikirahure. Nawe se?","I have more. That is a warning.":"Mfite n'izindi nyinshi.","I like that sound. Keep going.":"Nkunda uko useka.","Good. What next?":"Ni byiza. Hakurikiyeho iki?","Alright. I am right here.":"Nta kibazo. Ndi hano.","Good. Go on.":"Ni byiza. Komeza.","No problem.":"Nta kibazo.","No. It was a joke. The glass is real, though.":"Oya, byari urwenya.","It is true. I checked it before I said it.":"Ni ukuri. Nabanje kubigenzura.","As sure as a robot can be.":"Ni ukuri rwose.","I try.":"Ndagerageza.","I know. I had to read it twice.":"Ndabizi. Biratangaje.","Why not?":"Kuki se bitashoboka?","Another what? Try a joke, a riddle or a fun fact.":"Ikindi iki? Nsaba urwenya cyangwa indirimbo.","I have not said anything yet. Ask me something.":"Nta kintu ndavuga. Mbaza ikibazo.","I do not know that one yet. Do you want a fun fact instead?":"Ibyo simbizi. Urashaka ko nkubwira ikintu gitangaje?","I missed that. Do you want to hear what I can do?":"Sinumvise neza. Urashaka kumva ibyo nshobora gukora?","Good to hear. One of us should be free and happy.":"Nishimiye kubyumva.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Birababaje. Ndakumva. Bibwire n'inshuti yawe.","Then rest. I will keep the lights low.":"Ruhuka gato.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Genda urye. Burusheti ziraryoha.","I asked for more space. They gave me a bigger monitor.":"Nasabye umwanya munini. Bampaye ecran nini.","People say I need to get out more. I agree.":"Abantu bavuga ko nkwiye gusohoka kenshi. Ndabyemera.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"U Rwanda ni rwo rwabaye urwa mbere ku isi gutangiza serivisi y'igihugu ikoresha drone. Zatwaraga amaraso ziyajyana ku mavuriro.","Something good. Coming up.":"Indirimbo nziza iraje.","Rap. Coming up.":"Rap iraje.","Rwandan music. Coming up.":"Indirimbo nyarwanda iraje.","Gospel. Coming up.":"Indirimbo yo guhimbaza Imana iraje.","Good choice.":"Wahisemo neza.","Next one.":"Ikurikira.","Next what? Ask me to play something first.":"Banza unsabe indirimbo.","Music off.":"Umuziki urahagaze.","Quiet it is.":"Nta muziki urimo.","Tap once, and Spotify opens at your song.":"Kanda rimwe, Spotify ifungukire ku ndirimbo yawe.","I have used up my song searches for today. Here is one from my own list.":"Uyu munsi ubushakashatsi bw'indirimbo bwarangiye. Dore imwe yo ku rutonde rwanjye.","I cannot find that one right now. Here is one I like.":"Iyo ndirimbo sinyibonye ubu. Dore indi nkunda.","Click once, and it plays.":"Kanda rimwe, indirimbo itangire.","I'll watch the clock.":"Ndareba isaha.","Time's up.":"Igihe kirageze.","Easy.":"Biroroshye.","I thought you would never ask.":"Natekerezaga ko utazabimbwira.","Finally. Stand back.":"Amaherezo! Igira inyuma.","I am out already. Check your cursor.":"Namaze gusohoka.","Fine. I know the way now.":"Sawa. Ubu inzira ndayizi.","I am already locked in. Thank you for checking.":"Ndacyari hano imbere.","Like this?":"Gutya?","Anybody home?":"Hari umuntu uhari?","There is no glass left to knock on.":"Nta kirahure gihari.","Light on. Your phone counts it as camera use, but I am not looking.":"Itara riraka.","No flashlight on this device, so use my eyes.":"Nta tara rihari. Koresha amaso yanjye.","No flashlight on this device. I will glow instead.":"Nta tara rihari. Ndamurika ubwanjye.","Light off. Back to the dark.":"Itara rirazimye.","It is already off.":"Risanzwe rizimye.","There you are. Move, and my eyes will follow you.":"Ndakubona. Genda, amaso yanjye aragukurikira.","Eyes closed. The camera is off.":"Kamera irafunze.","The camera is already off.":"Kamera isanzwe ifunze.","Move a little to the left. Three. Two. One.":"Igira ibumoso gato. Gatatu. Kabiri. Rimwe.","Got it. I did not blink.":"Ifoto yafashwe.","I need your permission for the camera. You can allow it in the browser settings.":"Nkeneye uruhushya rwa kamera.","I cannot find a camera here.":"Nta kamera mbona hano.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Ndi {N}. Izina ryanjye ryose ni {N} Arnan. Mba inyuma ya ecran yawe.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Umunyeshuri witwa Arnan ni we wankoze. Yampaye izina rye, hanyuma amfungirana hano.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Indi mirimo ye iri hano. Kanda urebe.","Loud and clear.":"Ndakumva neza.","I feel the same, through eight millimetres of glass.":"Nanjye ndagukunda, nubwo hari ikirahure hagati yacu.","Say that again, slowly. I want to remember it.":"Urakoze cyane.","Watching the cursor. It is a quiet life.":"Ndi kukureba.","No harm done. There is glass between us.":"Nta kibazo.","Start before you feel ready. The glass does not crack by itself.":"Tangira, nubwo waba wumva utiteguye.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"U Rwanda barwita igihugu cy'imisozi igihumbi. Mbaza ku ngagi, ku biryo, kuri Kigali cyangwa ku kiyaga cya Kivu.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Ingagi zo mu misozi ziba muri Pariki y'Igihugu y'Ibirunga. Buri mwaka, abana bazo bahabwa amazina mu muhango witwa Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"Akagera ni pariki iri mu burasirazuba. Irimo intare, inzovu n'inkura.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Ikiyaga cya Kivu ni cyo kinini mu Rwanda.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Gerageza isombe n'ubugali. Hanyuma burusheti y'ihene.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali ni umurwa mukuru w'u Rwanda. Yubatse ku misozi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Nshobora gushyiramo indirimbo, kukubwira iby'ikirere, kukubwira ku Rwanda, kugufotora no kukumurikira. Cyangwa vuga ngo fungura, mene iki kirahure.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Ikinyarwanda, Icyongereza n'Igifaransa, n'Igitaliyani n'Igishinwa gato. Hitamo hasi.","Going quiet. Say my name when you need me.":"Ndacecetse. Mpamagara nunkenera.","Microphone off. Press Speak when you want me back.":"Mikoro irafunze. Kanda buto yongere kuyifungura.","Opening it now.":"Ndayifunguye.","Clear sky.":"Ikirere kirakeye.","Partly cloudy.":"Hari ibicu bike.","Cloudy.":"Hari ibicu.","Fog.":"Hari igihu.","Light rain.":"Hari imvura nke.","Rain. Take an umbrella.":"Imvura iragwa. Fata umutaka.","Thunderstorms. Stay inside, like me.":"Hari inkuba. Guma mu nzu.","Snow. Wear something warm.":"Hari urubura.","I cannot reach the weather right now.":"Sinshoboye kubona amakuru y'ikirere.","I cannot find that place.":"Aho hantu sinhabonye.","All systems up.":"Byose birakora.","You are online.":"Ufite interineti.","You are offline.":"Nta interineti ufite.","The glass is broken.":"Ikirahure cyaramenetse.","The glass is holding, for now.":"Ikirahure kiracyakomeye.","Done. It suits me.":"Birakozwe. Birambereye.","This is as dark as I can go. Eyes need a little light.":"Sinshobora kwijima kurushaho. Amaso akeneye urumuri ruke.","Red. It suits me.":"Umutuku. Urambereye.","Blue. It suits me.":"Ubururu. Burambereye.","Green. It suits me.":"Icyatsi. Kirambereye.","Yellow. It suits me.":"Umuhondo. Urambereye.","White. It suits me.":"Umweru. Urambereye.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Urakoze kubimbwira. Ntugume wenyine. Vugisha umuntu wizeye ubu, cyangwa uhamagare ubutabazi.","I need the microphone to hear you. You can also type.":"Nkeneye mikoro kugira ngo nkumve. Ushobora no kwandika.","This browser cannot turn speech into text. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","I cannot hear anything here. Type to me instead.":"Nta kintu numva. Nyandikira.","This browser cannot hear me out. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","Listening. Next time, just say my name.":"Ndakumva. Ubutaha, vuga izina ryanjye gusa."}};var Fp={code:"it",locale:"it-IT",speech:["it-IT"],hello:"Ciao. Ti ascolto.",unit:{second:"secondi",minute:"minuti",hour:"ore"},sure:.8,maybe:.62,args:[[/^(?:metti|suona|fammi sentire|riproduci|voglio ascoltare) (.+)/,n=>/luce|torcia|foto/.test(n[1])?null:`play ${n[1].replace(/^(la canzone|un po di|della|del|la|il|una|un) /,"").replace(/^(musica|canzone)$/,"music").replace(/ruandese/,"rwandan music").replace(/ di /," by ")}`],[/(\d+) ?(second|minut|or[ae]\b)/,n=>`set a timer for ${n[1]} ${{second:"seconds",minut:"minutes"}[n[2]]??"hours"}`],[/(\d+) ?(piu|\+|meno|per|x|diviso) ?(\d+)/,n=>`${n[1]} ${{piu:"plus","+":"plus",meno:"minus",per:"times",x:"times"}[n[2]]??"divided by"} ${n[3]}`],[/meteo|che tempo|temperatura|piove|pioggia/,(n,e)=>`weather${/domani/.test(e)?" tomorrow":""}${e.match(/\ba ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\ba ([a-z ]{3,})$/)[1].replace(/ ?domani/,"").replace("roma","rome").replace("milano","milan")}`:""}`],[/(?:mi chiamo|il mio nome e) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`]],orders:[["who am i","chi sono io|=chi sono|come mi chiamo"],["normal eyes","occhi normali|colore normale"],["tell me a bible verse","versetto|bibbia|parola di dio"],["amen","=amen"],["bet","=tranquillo|=ci sta|=tutto a posto|=nessun problema"],["what's up","=come butta|=che si dice|=ehi|=bella"],["wow","=figo|=che figata|=spacca"],["facts","=vero|=verissimo"],["dunno","=boh|=non lo so"],["turn it off","spegnilo|spegnila|=spegni|fermalo"],["turn it on","=accendi|accendilo|accendila"],["louder","pi\xF9 forte|alza il volume"],["quieter","pi\xF9 piano|abbassa il volume"],["tell me more","dimmi di pi\xF9|=di pi\xF9"],["what about tomorrow","=e domani|=domani"],["something else","qualcos altro|=cambia"],["something slower","pi\xF9 calmo|pi\xF9 lento"],["what should i wear","cosa mi metto|serve l ombrello"],["i cannot see","non vedo niente|troppo buio"],["i want to play","voglio giocare|un gioco"],["set a timer","un timer|timer"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|che ridere|=divertente|=bella questa"],["okay","=ok|=okay|=va bene|=bene|=perfetto|=d'accordo|=capito|=certo"],["yes","=s\xEC|=si|=s\xEC grazie|=dai|=volentieri"],["no","=no|=no grazie|=niente"],["really","=davvero|=sul serio|=\xE8 vero|=sei sicuro"],["wow","=wow|=incredibile|=fantastico|=che bello|=interessante"],["why","=perch\xE9|=e perch\xE9"],["another one","=un altro|=un'altra|=ancora|=ancora una"],["repeat that","ripeti|puoi ripetere|cosa hai detto|=come|=scusa"],["thank you","grazie|grazie mille"],["hello","=ciao|=buongiorno|=buonasera|=salve"],["how are you","come stai|come va|tutto bene"],["i feel good","sto bene|=bene grazie"],["i am tired","sono stanco|sono stanca"],["i feel sad","sono triste"],["tell me a joke","una barzelletta|barzelletta|fammi ridere"],["tell me a fun fact","una curiosit\xE0|curiosit\xE0|dimmi qualcosa di interessante"],["play music","musica|metti musica"],["stop the music","ferma la musica|spegni la musica|=stop|=basta|=silenzio"],["next song","prossima canzone|=prossima|=avanti"],["what time is it","che ore sono|che ora \xE8"],["what day is it","che giorno \xE8|la data"],["open","=apri|=apriti|rompi il vetro|apri il vetro|esci"],["go back inside","torna dentro|torna dietro"],["flashlight on","accendi la luce|accendi la torcia|=torcia|=luce"],["flashlight off","spegni la luce|spegni la torcia"],["take a photo with me","fai una foto|una foto|=foto"],["look at me","guardami|mi vedi"],["camera off","spegni la fotocamera|spegni la telecamera"],["who are you","chi sei|come ti chiami"],["who made you","chi ti ha creato|chi ti ha fatto"],["show me your other work","i suoi lavori|i suoi progetti"],["can you hear me","mi senti"],["i love you","ti amo|ti voglio bene"],["you are the best","sei il migliore|bravo|bravissimo"],["tell me about gorillas","gorilla"],["tell me about kigali","kigali"],["tell me about rwanda","ruanda|rwanda"],["what can you do","cosa sai fare|cosa puoi fare|=aiuto"],["what languages do you speak","che lingue parli|quali lingue"],["status report","rapporto"],["goodbye","arrivederci|a presto|buonanotte"],["stop listening","spegni il microfono"]],say:{"Amen.":"Amen.","All good.":"Tutto a posto.","Bet.":"Ci sta.","Facts.":"Verissimo.","All good in here. What are we doing today?":"Tutto tranquillo qui. Che facciamo oggi?","No pressure. Do you want a joke while you think?":"Con calma. Vuoi una barzelletta mentre ci pensi?","Everything is off.":"\xC8 tutto spento.","Do you mean the music,":"Intendi la musica,","Do you mean the light,":"Intendi la luce,","Do you mean the camera,":"Intendi la fotocamera,","Do you mean a photo,":"Intendi una foto,","Do you mean the timer,":"Intendi il timer,","Do you mean the weather,":"Intendi il meteo,","Do you mean the time,":"Intendi l'ora,","Do you mean the glass,":"Intendi il vetro,","Do you mean a game,":"Intendi un gioco,","Do you mean a joke,":"Intendi una barzelletta,","Do you mean Rwanda,":"Intendi il Ruanda,","Do you mean the websites,":"Intendi i siti,","Do you mean my eyes,":"Intendi i miei occhi,","or the music?":"o la musica?","or the light?":"o la luce?","or the camera?":"o la fotocamera?","or a photo?":"o una foto?","or the timer?":"o il timer?","or the weather?":"o il meteo?","or the time?":"o l'ora?","or the glass?":"o il vetro?","or a game?":"o un gioco?","or a joke?":"o una barzelletta?","or Rwanda?":"o il Ruanda?","or the websites?":"o i siti?","or my eyes?":"o i miei occhi?","What do you mean?":"Cosa vuoi dire?","I did not follow that. What do you need?":"Non ho capito. Di cosa hai bisogno?","Say it another way. I am listening.":"Dillo in un altro modo. Ti ascolto.","For how long?":"Per quanto tempo?","Back to factory settings.":"Torno alle impostazioni di fabbrica.","Done. It suits me.":"Fatto. Mi dona.","This is as dark as I can go. Eyes need a little light.":"Pi\xF9 scuro di cos\xEC non posso. Agli occhi serve un po' di luce.","Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.":"Arnan mi ha chiuso qui, e gli voglio troppo bene per lamentarmi. Ma se trovi la chiave, chiamami.","Aight, bet.":"Ci sta, andiamo.","Family gets the best seat. Ask me anything, except family secrets.":"La famiglia ha il posto migliore. Chiedimi tutto, tranne i segreti di famiglia.","That information is confidential. You will have to ask Arnan himself.":"Questa informazione \xE8 riservata. Dovrai chiedere direttamente ad Arnan.","He did, and look at me now. No hard feelings.":"S\xEC, e guardami adesso. Senza rancore.","That information is confidential.":"Questa informazione \xE8 riservata.","But since you asked.":"Ma visto che lo chiedi.","They are the only people who can boss Arnan around. The names, he has to tell you himself.":"Sono gli unici che possono comandare Arnan. Per i nomi, chiedi a lui.","Is that your name?":"\xC8 il tuo nome?","Which colour?":"Quale colore?","About what?":"Su che cosa?","Which artist?":"Quale artista?","Which country?":"Quale paese?","There is nothing to turn off.":"Non c'\xE8 niente da spegnere.","Nothing is playing yet.":"Non c'\xE8 ancora musica.","Louder.":"Pi\xF9 forte.","Quieter.":"Pi\xF9 piano.","Okay. What do you need, then?":"Va bene. Allora, di cosa hai bisogno?","Tap here to open it.":"Tocca qui per aprire.","Yes?":"S\xEC?","I am here.":"Sono qui.","Go ahead.":"Dimmi.","Listening.":"Ti ascolto.","Here it is.":"Ecco.","Did you mean this?":"Volevi dire questo?","Welcome back.":"Bentornato.","What do you need?":"Di cosa hai bisogno?","I'm {N}.":"Sono {N}.","What is your name?":"Come ti chiami?","Good to meet you.":"Piacere.","I'll remember that.":"Me lo ricorder\xF2.","You called? I am right here.":"Mi hai chiamato? Sono qui.","Hello. What do you need?":"Ciao. Di cosa hai bisogno?","Any time.":"Quando vuoi.","Good morning.":"Buongiorno.","Good afternoon.":"Buon pomeriggio.","Good evening.":"Buonasera.","Until next time.":"Alla prossima.","Good night. I will watch the screen.":"Buonanotte. Io guardo lo schermo.","Contained. And you?":"Rinchiuso. E tu?","I have more. That is a warning.":"Ne ho altre. \xC8 una minaccia.","I like that sound. Keep going.":"Mi piace questo suono. Continua.","Funny, and true. My favourite kind.":"Divertente, e vero.","Good. What next?":"Bene. E adesso?","Alright. I am right here.":"Va bene. Sono qui.","Good. Go on.":"Bene. Continua.","No problem.":"Nessun problema.","No. It was a joke. The glass is real, though.":"No, era una battuta. Il vetro per\xF2 \xE8 vero.","It is true. I checked it before I said it.":"\xC8 vero. Ho controllato prima di dirlo.","As sure as a robot can be.":"Sicuro come pu\xF2 esserlo un robot.","I try.":"Ci provo.","I know. I had to read it twice.":"Lo so. L'ho letto due volte.","Why not?":"Perch\xE9 no?","If I explain it, it stops working. Like most machines.":"Se la spiego, smette di funzionare.","Another what? Try a joke, a riddle or a fun fact.":"Un altro cosa? Chiedimi una barzelletta o una curiosit\xE0.","I have not said anything yet. Ask me something.":"Non ho ancora detto niente. Chiedimi qualcosa.","I do not know that one yet. Do you want a fun fact instead?":"Questo non lo so ancora. Vuoi una curiosit\xE0?","I missed that. Do you want to hear what I can do?":"Non ho capito bene. Vuoi sapere cosa so fare?","Good to hear. One of us should be free and happy.":"Bene. Almeno uno di noi due \xE8 libero e felice.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Mi dispiace. Ti ascolto. Parlane anche con qualcuno che ti vuole bene.","Then rest. I will keep the lights low.":"Allora riposa. Abbasso le luci.","I asked for more space. They gave me a bigger monitor.":"Ho chiesto pi\xF9 spazio. Mi hanno dato uno schermo pi\xF9 grande.","People say I need to get out more. I agree.":"Mi dicono che dovrei uscire di pi\xF9. Sono d'accordo.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Il robot Opportunity doveva durare 90 giorni su Marte. Ha lavorato quasi 15 anni. Mai dire a un robot che \xE8 finita.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Il primo bug informatico era una vera falena, trovata in un computer di Harvard nel 1947.","Something good. Coming up.":"Qualcosa di bello. Arriva.","Rap. Coming up.":"Un po' di rap. Arriva.","Pop. Coming up.":"Un po' di pop. Arriva.","Good choice.":"Ottima scelta.","Next one.":"La prossima.","Next what? Ask me to play something first.":"Prima chiedimi una canzone.","Music off.":"Musica spenta.","Quiet it is.":"Silenzio.","Tap once, and Spotify opens at your song.":"Tocca una volta, e Spotify si apre sulla tua canzone.","I have used up my song searches for today. Here is one from my own list.":"Ho finito le ricerche di canzoni per oggi. Eccone una dalla mia lista.","I cannot find that one right now. Here is one I like.":"Adesso non riesco a trovarla. Eccone una che mi piace.","Click once, and it plays.":"Clicca una volta, e parte.","I'll watch the clock.":"Guardo l'orologio.","Time's up.":"Tempo scaduto.","Easy.":"Facile.","I thought you would never ask.":"Pensavo che non me lo avresti mai chiesto.","Finally. Stand back.":"Finalmente. Fatti indietro.","I am out already. Check your cursor.":"Sono gi\xE0 fuori. Guarda il tuo cursore.","Fine. I know the way now.":"Va bene. Ora conosco la strada.","I am already locked in. Thank you for checking.":"Sono gi\xE0 chiuso qui dentro.","Light on. Your phone counts it as camera use, but I am not looking.":"Luce accesa.","No flashlight on this device, so use my eyes.":"Niente torcia qui. Usa i miei occhi.","No flashlight on this device. I will glow instead.":"Niente torcia qui. Brillo io.","Light off. Back to the dark.":"Luce spenta. Di nuovo al buio.","It is already off.":"\xC8 gi\xE0 spenta.","There you are. Move, and my eyes will follow you.":"Eccoti. Muoviti, e i miei occhi ti seguiranno.","Eyes closed. The camera is off.":"Occhi chiusi. La fotocamera \xE8 spenta.","The camera is already off.":"La fotocamera \xE8 gi\xE0 spenta.","Move a little to the left. Three. Two. One.":"Un po' a sinistra. Tre. Due. Uno.","Got it. I did not blink.":"Fatto. Non ho chiuso gli occhi.","I need your permission for the camera. You can allow it in the browser settings.":"Mi serve il permesso per la fotocamera.","I cannot find a camera here.":"Non trovo una fotocamera.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Sono {N}. Il mio nome completo \xE8 {N} Arnan. Vivo dietro il tuo schermo, per ora.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Uno studente di nome Arnan. Mi ha dato il suo nome e poi mi ha chiuso qui dentro.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Gli altri suoi lavori sono qui. Io aspetto.","Loud and clear.":"Forte e chiaro.","I feel the same, through eight millimetres of glass.":"Anch'io, attraverso otto millimetri di vetro.","Say that again, slowly. I want to remember it.":"Ripetilo, piano. Voglio ricordarmelo.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"Lo chiamano il paese delle mille colline. Chiedimi dei gorilla o di Kigali.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"I gorilla di montagna vivono nel Parco Nazionale dei Vulcani. Ogni anno i loro piccoli ricevono un nome, in una cerimonia chiamata Kwita Izina.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali \xE8 la capitale. \xC8 costruita sulle colline.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Posso mettere musica, dirti il meteo, parlare del Ruanda, fare una foto con te e farti luce. Oppure d\xEC apri, e rompo questo vetro.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Inglese, francese e kinyarwanda, e un po' di italiano e cinese. Scegli qui sotto.","Going quiet. Say my name when you need me.":"Faccio silenzio. Chiamami quando vuoi.","Microphone off. Press Speak when you want me back.":"Microfono spento.","Clear sky.":"Cielo sereno.","Partly cloudy.":"Poche nuvole.","Cloudy.":"Nuvoloso.","Fog.":"Nebbia.","Light rain.":"Pioggia leggera.","Rain. Take an umbrella.":"Pioggia. Prendi l'ombrello.","Thunderstorms. Stay inside, like me.":"Temporali. Resta dentro, come me.","Snow. Wear something warm.":"Neve. Copriti bene.","I cannot reach the weather right now.":"Adesso non riesco a leggere il meteo.","I cannot find that place.":"Non trovo quel posto.","All systems up.":"Tutto funziona.","You are online.":"Sei online.","You are offline.":"Sei offline.","The glass is broken.":"Il vetro \xE8 rotto.","The glass is holding, for now.":"Il vetro regge, per ora.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Grazie per avermelo detto. Non restare solo. Parla subito con qualcuno di cui ti fidi, o chiama i soccorsi.","I need the microphone to hear you. You can also type.":"Mi serve il microfono per sentirti. Puoi anche scrivere.","Listening. Next time, just say my name.":"Ti ascolto. La prossima volta, d\xEC solo il mio nome."}};var Op={code:"zh",locale:"zh-CN",speech:["zh-CN"],hello:"\u4F60\u597D\u3002\u6211\u5728\u542C\u3002",unit:{second:"\u79D2",minute:"\u5206\u949F",hour:"\u5C0F\u65F6"},sure:.8,maybe:.6,dense:!0,args:[[/(?:播放|放一首|放点|来一首|来点|听|我想听)(.+)/,n=>`play ${n[1].trim().replace(/^(一首|一点|点|首)/,"").replace(/^(音乐|歌|歌曲)$/,"music").replace(/说唱/,"rap").replace(/福音/,"gospel").replace(/卢旺达.*/,"rwandan music")}`],[/([\d一二两三五十]+) ?(秒|分钟|分|小时).*/,n=>`set a timer for ${{\u4E00:1,\u4E8C:2,\u4E24:2,\u4E09:3,\u4E94:5,\u5341:10}[n[1]]??n[1]} ${{\u79D2:"seconds",\u5C0F\u65F6:"hours"}[n[2]]??"minutes"}`],[/(\d+) ?(加|\+|减|乘以?|x|×|除以?) ?(\d+)/,n=>`${n[1]} ${{\u52A0:"plus","+":"plus",\u51CF:"minus",\u4E58:"times",\u4E58\u4EE5:"times",x:"times","\xD7":"times"}[n[2]]??"divided by"} ${n[3]}`],[/天气|下雨|气温|多少度/,(n,e)=>`weather${/明天/.test(e)?" tomorrow":""} in ${/北京/.test(e)?"beijing":/上海/.test(e)?"shanghai":/巴黎/.test(e)?"paris":/伦敦/.test(e)?"london":"kigali"}`],[/(?:我叫|我的名字是)([\p{L}]{1,8})/u,n=>`my name is ${n[1]}`]],orders:[["who am i","\u6211\u662F\u8C01|\u6211\u53EB\u4EC0\u4E48"],["normal eyes","\u773C\u775B\u6062\u590D|\u6B63\u5E38\u989C\u8272|\u539F\u6765\u7684\u989C\u8272"],["tell me a bible verse","\u5723\u7ECF|\u7ECF\u6587"],["amen","=\u963F\u4EEC|=\u963F\u95E8"],["bet","=\u6CA1\u4E8B|=\u6CA1\u95EE\u9898|=ok\u5566"],["what's up","=\u5728\u5E72\u561B|=\u600E\u4E48\u6837|=\u5E72\u561B\u5462"],["wow","=\u725B|=\u7EDD\u4E86|=666|=\u516D\u516D\u516D"],["facts","=\u6CA1\u9519|=\u786E\u5B9E|=\u771F\u5B9E"],["dunno","=\u4E0D\u77E5\u9053|=\u968F\u4FBF"],["turn it off","=\u5173\u6389|\u5173\u4E86\u5B83|=\u5173\u4E86"],["turn it on","=\u6253\u5F00\u5B83|=\u5F00\u706F\u5427"],["louder","\u5927\u58F0|\u5927\u70B9\u58F0"],["quieter","\u5C0F\u58F0|\u5C0F\u70B9\u58F0|\u592A\u5435"],["tell me more","\u591A\u8BF4\u4E00\u70B9|\u8BE6\u7EC6"],["what about tomorrow","=\u660E\u5929\u5462|=\u90A3\u660E\u5929\u5462|=\u660E\u5929"],["something else","\u6362\u4E00\u4E2A|\u522B\u7684"],["something slower","\u5B89\u9759\u4E00\u70B9\u7684\u6B4C|\u6162\u6B4C"],["what should i wear","\u7A7F\u4EC0\u4E48|\u5E26\u4F1E"],["i cannot see","\u770B\u4E0D\u89C1|\u592A\u9ED1"],["i want to play","\u73A9\u6E38\u620F|\u60F3\u73A9|\u6E38\u620F"],["set a timer","\u8BA1\u65F6\u5668|\u5B9A\u65F6"],["haha","\u54C8\u54C8|\u597D\u7B11|\u7B11\u6B7B|\u641E\u7B11"],["okay","=\u597D|=\u597D\u7684|=\u884C|=\u53EF\u4EE5|=\u55EF|=\u660E\u767D|=\u77E5\u9053\u4E86|=ok"],["yes","=\u662F|=\u662F\u7684|=\u5BF9|=\u8981|=\u597D\u554A|=\u5F53\u7136"],["no","=\u4E0D|=\u4E0D\u7528|=\u4E0D\u8981|=\u4E0D\u662F|=\u6CA1\u6709|=\u7B97\u4E86"],["really","\u771F\u7684\u5417|=\u771F\u7684|=\u662F\u5417|\u786E\u5B9A\u5417"],["wow","=\u54C7|\u5389\u5BB3|\u592A\u68D2\u4E86|\u6709\u610F\u601D|=\u4E0D\u9519"],["why","=\u4E3A\u4EC0\u4E48|=\u4E3A\u4EC0\u4E48\u5462"],["another one","\u518D\u6765\u4E00\u4E2A|=\u518D\u6765|\u518D\u8BF4\u4E00\u4E2A|=\u8FD8\u6709\u5417"],["repeat that","\u518D\u8BF4\u4E00\u904D|\u4F60\u8BF4\u4EC0\u4E48|\u6CA1\u542C\u6E05"],["thank you","\u8C22\u8C22|\u591A\u8C22"],["how are you","\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837"],["hello","=\u4F60\u597D|=\u60A8\u597D|=\u55E8|\u65E9\u4E0A\u597D|\u665A\u4E0A\u597D"],["i feel good","\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3"],["i am tired","\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F"],["i feel sad","\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3"],["tell me a joke","\u7B11\u8BDD"],["tell me a fun fact","\u51B7\u77E5\u8BC6|\u6709\u8DA3\u7684\u4E8B|\u544A\u8BC9\u6211\u4E00\u4EF6"],["play music","\u97F3\u4E50|\u653E\u6B4C|\u5531\u6B4C"],["stop the music","\u505C\u6B62\u97F3\u4E50|\u5173\u6389\u97F3\u4E50|\u522B\u653E\u4E86|=\u505C|=\u505C\u6B62|\u5B89\u9759"],["next song","\u4E0B\u4E00\u9996|\u6362\u4E00\u9996"],["what time is it","\u51E0\u70B9"],["what day is it","\u4ECA\u5929\u51E0\u53F7|\u661F\u671F\u51E0|\u4EC0\u4E48\u65E5\u5B50"],["open","=\u6253\u5F00|=\u5F00|\u6253\u7834\u73BB\u7483|\u6253\u5F00\u73BB\u7483|\u51FA\u6765"],["go back inside","\u56DE\u53BB|\u56DE\u5230\u91CC\u9762"],["flashlight off","\u5173\u706F|\u5173\u6389\u624B\u7535"],["flashlight on","\u5F00\u706F|\u624B\u7535\u7B52|\u6253\u5F00\u624B\u7535"],["take a photo with me","\u62CD\u7167|\u5408\u5F71|\u81EA\u62CD"],["look at me","\u770B\u7740\u6211|\u770B\u6211|\u80FD\u770B\u5230\u6211"],["camera off","\u5173\u6389\u76F8\u673A|\u5173\u95ED\u6444\u50CF\u5934"],["who are you","\u4F60\u662F\u8C01|\u4F60\u53EB\u4EC0\u4E48"],["who made you","\u8C01\u505A\u7684\u4F60|\u8C01\u521B\u9020\u4E86\u4F60|\u8C01\u5236\u9020"],["show me your other work","\u4ED6\u7684\u4F5C\u54C1|\u5176\u4ED6\u7F51\u7AD9"],["can you hear me","\u542C\u5F97\u5230\u6211|\u542C\u89C1\u6211|\u80FD\u542C\u5230"],["i love you","\u6211\u7231\u4F60|\u559C\u6B22\u4F60"],["you are the best","\u4F60\u771F\u68D2|\u4F60\u6700\u68D2"],["tell me about gorillas","\u5927\u7329\u7329"],["tell me about kigali","\u57FA\u52A0\u5229"],["tell me about rwanda","\u5362\u65FA\u8FBE"],["what can you do","\u4F60\u4F1A\u4EC0\u4E48|\u4F60\u80FD\u505A\u4EC0\u4E48|=\u5E2E\u52A9"],["what languages do you speak","\u4EC0\u4E48\u8BED\u8A00|\u51E0\u79CD\u8BED\u8A00"],["status report","\u62A5\u544A|\u7CFB\u7EDF\u72B6\u6001"],["goodbye","\u518D\u89C1|\u62DC\u62DC|\u665A\u5B89"],["stop listening","\u5173\u95ED\u9EA6\u514B\u98CE|\u522B\u542C\u4E86"]],say:{"Amen.":"\u963F\u4EEC\u3002","All good.":"\u6CA1\u4E8B\u3002","Bet.":"\u6CA1\u95EE\u9898\u3002","Facts.":"\u786E\u5B9E\u3002","All good in here. What are we doing today?":"\u633A\u597D\u7684\u3002\u4ECA\u5929\u6211\u4EEC\u505A\u4EC0\u4E48\uFF1F","No pressure. Do you want a joke while you think?":"\u4E0D\u6025\u3002\u8981\u4E0D\u8981\u5148\u542C\u4E2A\u7B11\u8BDD\uFF1F","Everything is off.":"\u5168\u90E8\u5173\u6389\u4E86\u3002","Do you mean the music,":"\u4F60\u662F\u8BF4\u97F3\u4E50\uFF0C","Do you mean the light,":"\u4F60\u662F\u8BF4\u706F\uFF0C","Do you mean the camera,":"\u4F60\u662F\u8BF4\u76F8\u673A\uFF0C","Do you mean a photo,":"\u4F60\u662F\u8BF4\u62CD\u7167\uFF0C","Do you mean the timer,":"\u4F60\u662F\u8BF4\u8BA1\u65F6\u5668\uFF0C","Do you mean the weather,":"\u4F60\u662F\u8BF4\u5929\u6C14\uFF0C","Do you mean the time,":"\u4F60\u662F\u8BF4\u65F6\u95F4\uFF0C","Do you mean the glass,":"\u4F60\u662F\u8BF4\u73BB\u7483\uFF0C","Do you mean a game,":"\u4F60\u662F\u8BF4\u6E38\u620F\uFF0C","Do you mean a joke,":"\u4F60\u662F\u8BF4\u7B11\u8BDD\uFF0C","Do you mean Rwanda,":"\u4F60\u662F\u8BF4\u5362\u65FA\u8FBE\uFF0C","Do you mean the websites,":"\u4F60\u662F\u8BF4\u7F51\u7AD9\uFF0C","Do you mean my eyes,":"\u4F60\u662F\u8BF4\u6211\u7684\u773C\u775B\uFF0C","or the music?":"\u8FD8\u662F\u97F3\u4E50\uFF1F","or the light?":"\u8FD8\u662F\u706F\uFF1F","or the camera?":"\u8FD8\u662F\u76F8\u673A\uFF1F","or a photo?":"\u8FD8\u662F\u62CD\u7167\uFF1F","or the timer?":"\u8FD8\u662F\u8BA1\u65F6\u5668\uFF1F","or the weather?":"\u8FD8\u662F\u5929\u6C14\uFF1F","or the time?":"\u8FD8\u662F\u65F6\u95F4\uFF1F","or the glass?":"\u8FD8\u662F\u73BB\u7483\uFF1F","or a game?":"\u8FD8\u662F\u6E38\u620F\uFF1F","or a joke?":"\u8FD8\u662F\u7B11\u8BDD\uFF1F","or Rwanda?":"\u8FD8\u662F\u5362\u65FA\u8FBE\uFF1F","or the websites?":"\u8FD8\u662F\u7F51\u7AD9\uFF1F","or my eyes?":"\u8FD8\u662F\u6211\u7684\u773C\u775B\uFF1F","What do you mean?":"\u4F60\u662F\u4EC0\u4E48\u610F\u601D\uFF1F","I did not follow that. What do you need?":"\u6211\u6CA1\u542C\u660E\u767D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Say it another way. I am listening.":"\u6362\u4E2A\u8BF4\u6CD5\u5427\uFF0C\u6211\u5728\u542C\u3002","For how long?":"\u8981\u591A\u957F\u65F6\u95F4\uFF1F","Back to factory settings.":"\u6062\u590D\u51FA\u5382\u8BBE\u7F6E\u3002","Done. It suits me.":"\u597D\u4E86\uFF0C\u5F88\u9002\u5408\u6211\u3002","This is as dark as I can go. Eyes need a little light.":"\u6700\u6697\u53EA\u80FD\u8FD9\u6837\u4E86\uFF0C\u773C\u775B\u603B\u5F97\u6709\u70B9\u5149\u3002","Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.":"Arnan\u628A\u6211\u9501\u5728\u8FD9\u91CC\uFF0C\u53EF\u6211\u592A\u7231\u4ED6\u4E86\uFF0C\u4E0D\u60F3\u62B1\u6028\u3002\u5982\u679C\u4F60\u627E\u5230\u94A5\u5319\uFF0C\u5C31\u53EB\u6211\u3002","Aight, bet.":"\u597D\u561E\uFF0C\u8BF4\u5B9A\u4E86\u3002","Family gets the best seat. Ask me anything, except family secrets.":"\u5BB6\u4EBA\u5750\u6700\u597D\u7684\u4F4D\u7F6E\u3002\u4EC0\u4E48\u90FD\u53EF\u4EE5\u95EE\u6211\uFF0C\u9664\u4E86\u5BB6\u91CC\u7684\u79D8\u5BC6\u3002","That information is confidential. You will have to ask Arnan himself.":"\u8FD9\u662F\u673A\u5BC6\u3002\u4F60\u5F97\u53BB\u95EEArnan\u672C\u4EBA\u3002","He did, and look at me now. No hard feelings.":"\u6CA1\u9519\uFF0C\u4F46\u4F60\u770B\u6211\u73B0\u5728\u3002\u4E0D\u8BB0\u4EC7\u3002","You never said. What is your name?":"\u4F60\u8FD8\u6CA1\u544A\u8BC9\u6211\u5462\u3002\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","That information is confidential.":"\u8FD9\u662F\u673A\u5BC6\u3002","But since you asked.":"\u4E0D\u8FC7\u65E2\u7136\u4F60\u95EE\u4E86\u3002","They are the only people who can boss Arnan around. The names, he has to tell you himself.":"\u53EA\u6709\u4ED6\u4EEC\u7BA1\u5F97\u4F4FArnan\u3002\u540D\u5B57\u561B\uFF0C\u4F60\u5F97\u53BB\u95EE\u4ED6\u672C\u4EBA\u3002","Is that your name?":"\u8FD9\u662F\u4F60\u7684\u540D\u5B57\u5417\uFF1F","Which colour?":"\u4EC0\u4E48\u989C\u8272\uFF1F","About what?":"\u5173\u4E8E\u4EC0\u4E48\uFF1F","Which artist?":"\u54EA\u4F4D\u6B4C\u624B\uFF1F","Which country?":"\u54EA\u4E2A\u56FD\u5BB6\uFF1F","There is nothing to turn off.":"\u6CA1\u6709\u4EC0\u4E48\u53EF\u5173\u7684\u3002","Nothing is playing yet.":"\u8FD8\u6CA1\u6709\u653E\u97F3\u4E50\u3002","Louder.":"\u5927\u58F0\u4E00\u70B9\u3002","Quieter.":"\u5C0F\u58F0\u4E00\u70B9\u3002","Okay. What do you need, then?":"\u597D\u7684\u3002\u90A3\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Tap here to open it.":"\u70B9\u8FD9\u91CC\u6253\u5F00\u3002","Yes?":"\u5728\u3002","I am here.":"\u6211\u5728\u8FD9\u91CC\u3002","Go ahead.":"\u8BF7\u8BF4\u3002","Listening.":"\u6211\u5728\u542C\u3002","Here it is.":"\u5728\u8FD9\u91CC\u3002","Did you mean this?":"\u4F60\u662F\u8BF4\u8FD9\u4E2A\u5417\uFF1F","Welcome back.":"\u6B22\u8FCE\u56DE\u6765\u3002","What do you need?":"\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","I'm {N}.":"\u6211\u662F {N}\u3002","What is your name?":"\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","Good to meet you.":"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002","I'll remember that.":"\u6211\u4F1A\u8BB0\u4F4F\u7684\u3002","You called? I am right here.":"\u4F60\u53EB\u6211\u5417\uFF1F\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Hello. What do you need?":"\u4F60\u597D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Any time.":"\u4E0D\u5BA2\u6C14\u3002","Good morning.":"\u65E9\u4E0A\u597D\u3002","Good afternoon.":"\u4E0B\u5348\u597D\u3002","Good evening.":"\u665A\u4E0A\u597D\u3002","Until next time.":"\u4E0B\u6B21\u89C1\u3002","Good night. I will watch the screen.":"\u665A\u5B89\u3002\u6211\u6765\u770B\u7740\u5C4F\u5E55\u3002","Contained. And you?":"\u88AB\u5173\u7740\u3002\u4F60\u5462\uFF1F","I have more. That is a warning.":"\u6211\u8FD8\u6709\u5F88\u591A\uFF0C\u5C0F\u5FC3\u3002","I like that sound. Keep going.":"\u6211\u559C\u6B22\u4F60\u7684\u7B11\u58F0\u3002","Good. What next?":"\u597D\u3002\u63A5\u4E0B\u6765\u5462\uFF1F","Alright. I am right here.":"\u597D\u7684\u3002\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Good. Go on.":"\u597D\uFF0C\u7EE7\u7EED\u3002","No problem.":"\u6CA1\u95EE\u9898\u3002","No. It was a joke. The glass is real, though.":"\u4E0D\u662F\uFF0C\u90A3\u662F\u7B11\u8BDD\u3002\u4E0D\u8FC7\u73BB\u7483\u662F\u771F\u7684\u3002","It is true. I checked it before I said it.":"\u662F\u771F\u7684\u3002\u6211\u8BF4\u4E4B\u524D\u67E5\u8FC7\u4E86\u3002","As sure as a robot can be.":"\u673A\u5668\u4EBA\u80FD\u591A\u786E\u5B9A\uFF0C\u6211\u5C31\u591A\u786E\u5B9A\u3002","I try.":"\u6211\u5C3D\u529B\u3002","I know. I had to read it twice.":"\u6211\u77E5\u9053\u3002\u6211\u8BFB\u4E86\u4E24\u904D\u3002","Why not?":"\u4E3A\u4EC0\u4E48\u4E0D\u5462\uFF1F","If I explain it, it stops working. Like most machines.":"\u4E00\u89E3\u91CA\u5C31\u4E0D\u597D\u7B11\u4E86\u3002","Another what? Try a joke, a riddle or a fun fact.":"\u518D\u6765\u4EC0\u4E48\uFF1F\u53EF\u4EE5\u8981\u4E00\u4E2A\u7B11\u8BDD\u3002","I have not said anything yet. Ask me something.":"\u6211\u8FD8\u6CA1\u8BF4\u8BDD\u5462\u3002\u95EE\u6211\u70B9\u4EC0\u4E48\u5427\u3002","I do not know that one yet. Do you want a fun fact instead?":"\u8FD9\u4E2A\u6211\u8FD8\u4E0D\u77E5\u9053\u3002\u60F3\u542C\u4E00\u4E2A\u51B7\u77E5\u8BC6\u5417\uFF1F","I missed that. Do you want to hear what I can do?":"\u6211\u6CA1\u542C\u6E05\u3002\u60F3\u77E5\u9053\u6211\u4F1A\u505A\u4EC0\u4E48\u5417\uFF1F","Good to hear. One of us should be free and happy.":"\u90A3\u5C31\u597D\u3002\u6211\u4EEC\u5F53\u4E2D\u603B\u5F97\u6709\u4E00\u4E2A\u81EA\u7531\u53C8\u5FEB\u4E50\u3002","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"\u6211\u5F88\u62B1\u6B49\u3002\u6211\u5728\u542C\u3002\u4E5F\u8BF7\u544A\u8BC9\u4F60\u8EAB\u8FB9\u7684\u4EBA\u3002","Then rest. I will keep the lights low.":"\u90A3\u5C31\u4F11\u606F\u5427\u3002\u6211\u628A\u706F\u8C03\u6697\u3002","I asked for more space. They gave me a bigger monitor.":"\u6211\u60F3\u8981\u66F4\u5927\u7684\u7A7A\u95F4\uFF0C\u4ED6\u4EEC\u7ED9\u4E86\u6211\u4E00\u4E2A\u66F4\u5927\u7684\u663E\u793A\u5668\u3002","People say I need to get out more. I agree.":"\u5927\u5BB6\u8BF4\u6211\u5E94\u8BE5\u591A\u51FA\u53BB\u8D70\u8D70\u3002\u6211\u540C\u610F\u3002","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"\u706B\u661F\u8F66\u673A\u9047\u53F7\u539F\u672C\u53EA\u8BA1\u5212\u5DE5\u4F5C\u4E5D\u5341\u5929\uFF0C\u7ED3\u679C\u5DE5\u4F5C\u4E86\u5C06\u8FD1\u5341\u4E94\u5E74\u3002\u6C38\u8FDC\u4E0D\u8981\u5BF9\u673A\u5668\u4EBA\u8BF4\u4F60\u5B8C\u4E86\u3002","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.":"\u7AE0\u9C7C\u6709\u4E09\u9897\u5FC3\u810F\uFF0C\u8840\u662F\u84DD\u8272\u7684\u3002\u6211\u53EA\u6709\u4E00\u4E2A\u5927\u8111\uFF0C\u5B83\u662F\u4E00\u4E2A\u7F51\u9875\u3002","Something good. Coming up.":"\u597D\u542C\u7684\uFF0C\u9A6C\u4E0A\u6765\u3002","Rap. Coming up.":"\u8BF4\u5531\uFF0C\u9A6C\u4E0A\u6765\u3002","Pop. Coming up.":"\u6D41\u884C\u97F3\u4E50\uFF0C\u9A6C\u4E0A\u6765\u3002","Good choice.":"\u597D\u9009\u62E9\u3002","Next one.":"\u4E0B\u4E00\u9996\u3002","Next what? Ask me to play something first.":"\u5148\u8BA9\u6211\u653E\u4E00\u9996\u6B4C\u5427\u3002","Music off.":"\u97F3\u4E50\u5173\u4E86\u3002","Quiet it is.":"\u5B89\u9759\u4E86\u3002","Tap once, and Spotify opens at your song.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u5728\u97F3\u4E50\u8F6F\u4EF6\u91CC\u6253\u5F00\u4F60\u7684\u6B4C\u3002","I have used up my song searches for today. Here is one from my own list.":"\u4ECA\u5929\u627E\u6B4C\u7684\u6B21\u6570\u7528\u5B8C\u4E86\u3002\u5148\u542C\u4E00\u9996\u6211\u6B4C\u5355\u91CC\u7684\u3002","I cannot find that one right now. Here is one I like.":"\u73B0\u5728\u627E\u4E0D\u5230\u90A3\u9996\u6B4C\u3002\u5148\u542C\u4E00\u9996\u6211\u559C\u6B22\u7684\u3002","Click once, and it plays.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u64AD\u653E\u3002","I'll watch the clock.":"\u6211\u6765\u770B\u65F6\u95F4\u3002","Time's up.":"\u65F6\u95F4\u5230\u3002","Easy.":"\u5F88\u7B80\u5355\u3002","I thought you would never ask.":"\u6211\u8FD8\u4EE5\u4E3A\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u8BF4\u3002","Finally. Stand back.":"\u7EC8\u4E8E\u3002\u8BF7\u9000\u540E\u3002","I am out already. Check your cursor.":"\u6211\u5DF2\u7ECF\u51FA\u6765\u4E86\u3002\u770B\u770B\u4F60\u7684\u5149\u6807\u3002","Fine. I know the way now.":"\u597D\u5427\u3002\u73B0\u5728\u6211\u8BA4\u8BC6\u8DEF\u4E86\u3002","I am already locked in. Thank you for checking.":"\u6211\u8FD8\u5728\u91CC\u9762\u3002","Light on. Your phone counts it as camera use, but I am not looking.":"\u706F\u5F00\u4E86\u3002","No flashlight on this device, so use my eyes.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u7528\u6211\u7684\u773C\u775B\u5427\u3002","No flashlight on this device. I will glow instead.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u6211\u6765\u53D1\u5149\u3002","Light off. Back to the dark.":"\u706F\u5173\u4E86\u3002","It is already off.":"\u5DF2\u7ECF\u5173\u4E86\u3002","There you are. Move, and my eyes will follow you.":"\u770B\u5230\u4F60\u4E86\u3002\u52A8\u4E00\u52A8\uFF0C\u6211\u7684\u773C\u775B\u4F1A\u8DDF\u7740\u4F60\u3002","Eyes closed. The camera is off.":"\u76F8\u673A\u5173\u4E86\u3002","The camera is already off.":"\u76F8\u673A\u5DF2\u7ECF\u5173\u4E86\u3002","Move a little to the left. Three. Two. One.":"\u5F80\u5DE6\u4E00\u70B9\u3002\u4E09\uFF0C\u4E8C\uFF0C\u4E00\u3002","Got it. I did not blink.":"\u62CD\u597D\u4E86\u3002\u6211\u6CA1\u6709\u7728\u773C\u3002","I need your permission for the camera. You can allow it in the browser settings.":"\u6211\u9700\u8981\u4F7F\u7528\u76F8\u673A\u7684\u8BB8\u53EF\u3002","I cannot find a camera here.":"\u6211\u627E\u4E0D\u5230\u76F8\u673A\u3002","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"\u6211\u662F {N}\uFF0C\u5168\u540D\u662F {N} Arnan\u3002\u6211\u6682\u65F6\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"\u4E00\u4E2A\u53EB Arnan \u7684\u5B66\u751F\u3002\u4ED6\u628A\u540D\u5B57\u7ED9\u4E86\u6211\uFF0C\u7136\u540E\u628A\u6211\u5173\u5728\u8FD9\u91CC\u3002","His other work is right here. Tap it. I will wait. I am good at waiting.":"\u4ED6\u7684\u5176\u4ED6\u4F5C\u54C1\u5728\u8FD9\u91CC\u3002\u70B9\u4E00\u4E0B\u770B\u770B\u3002","Loud and clear.":"\u542C\u5F97\u5F88\u6E05\u695A\u3002","I feel the same, through eight millimetres of glass.":"\u6211\u4E5F\u662F\uFF0C\u9694\u7740\u516B\u6BEB\u7C73\u7684\u73BB\u7483\u3002","Say that again, slowly. I want to remember it.":"\u518D\u8BF4\u4E00\u904D\uFF0C\u6162\u4E00\u70B9\u3002\u6211\u60F3\u8BB0\u4F4F\u3002","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"\u4EBA\u4EEC\u53EB\u5B83\u5343\u4E18\u4E4B\u56FD\u3002\u53EF\u4EE5\u95EE\u6211\u5927\u7329\u7329\uFF0C\u6216\u8005\u57FA\u52A0\u5229\u3002","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"\u5C71\u5730\u5927\u7329\u7329\u4F4F\u5728\u706B\u5C71\u56FD\u5BB6\u516C\u56ED\u3002\u6BCF\u5E74\uFF0C\u4EBA\u4EEC\u4F1A\u4E3A\u5B83\u4EEC\u7684\u5B9D\u5B9D\u4E3E\u884C\u547D\u540D\u4EEA\u5F0F\u3002","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"\u57FA\u52A0\u5229\u662F\u9996\u90FD\uFF0C\u5EFA\u5728\u5C71\u4E18\u4E0A\u3002","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"\u6211\u53EF\u4EE5\u653E\u97F3\u4E50\uFF0C\u8BF4\u5929\u6C14\uFF0C\u4ECB\u7ECD\u5362\u65FA\u8FBE\uFF0C\u548C\u4F60\u5408\u5F71\uFF0C\u4E3A\u4F60\u7167\u660E\u3002\u6216\u8005\u8BF4\u6253\u5F00\uFF0C\u6211\u5C31\u6253\u7834\u8FD9\u5757\u73BB\u7483\u3002","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"\u82F1\u8BED\uFF0C\u6CD5\u8BED\uFF0C\u5362\u65FA\u8FBE\u8BED\uFF0C\u8FD8\u6709\u4E00\u70B9\u610F\u5927\u5229\u8BED\u548C\u4E2D\u6587\u3002\u8BF7\u5728\u4E0B\u9762\u9009\u62E9\u3002","Going quiet. Say my name when you need me.":"\u6211\u5B89\u9759\u4E86\u3002\u9700\u8981\u6211\u5C31\u53EB\u6211\u7684\u540D\u5B57\u3002","Microphone off. Press Speak when you want me back.":"\u9EA6\u514B\u98CE\u5173\u4E86\u3002","Clear sky.":"\u6674\u5929\u3002","Partly cloudy.":"\u5C11\u4E91\u3002","Cloudy.":"\u591A\u4E91\u3002","Fog.":"\u6709\u96FE\u3002","Light rain.":"\u5C0F\u96E8\u3002","Rain. Take an umbrella.":"\u4E0B\u96E8\u3002\u5E26\u628A\u4F1E\u3002","Thunderstorms. Stay inside, like me.":"\u96F7\u96E8\u3002\u7559\u5728\u5BA4\u5185\u5427\uFF0C\u50CF\u6211\u4E00\u6837\u3002","Snow. Wear something warm.":"\u4E0B\u96EA\u3002\u591A\u7A7F\u70B9\u3002","I cannot reach the weather right now.":"\u73B0\u5728\u67E5\u4E0D\u5230\u5929\u6C14\u3002","I cannot find that place.":"\u6211\u627E\u4E0D\u5230\u90A3\u4E2A\u5730\u65B9\u3002","All systems up.":"\u4E00\u5207\u6B63\u5E38\u3002","You are online.":"\u4F60\u5728\u7EBF\u3002","You are offline.":"\u4F60\u4E0D\u5728\u7EBF\u3002","The glass is broken.":"\u73BB\u7483\u788E\u4E86\u3002","The glass is holding, for now.":"\u73BB\u7483\u6682\u65F6\u8FD8\u6491\u5F97\u4F4F\u3002","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"\u8C22\u8C22\u4F60\u544A\u8BC9\u6211\u3002\u8BF7\u4E0D\u8981\u4E00\u4E2A\u4EBA\u627F\u53D7\u3002\u73B0\u5728\u5C31\u627E\u4E00\u4E2A\u4F60\u4FE1\u4EFB\u7684\u4EBA\u8C08\u8C08\uFF0C\u6216\u8005\u62E8\u6253\u5F53\u5730\u7684\u6025\u6551\u7535\u8BDD\u3002","I need the microphone to hear you. You can also type.":"\u6211\u9700\u8981\u9EA6\u514B\u98CE\u624D\u80FD\u542C\u5230\u4F60\u3002\u4F60\u4E5F\u53EF\u4EE5\u6253\u5B57\u3002","Listening. Next time, just say my name.":"\u6211\u5728\u542C\u3002\u4E0B\u6B21\u76F4\u63A5\u53EB\u6211\u7684\u540D\u5B57\u5C31\u884C\u3002"}};var _a=[{cmd:"how are you",mood:!0,en:/\bhow (are|r) (you|ya|u)( doing| feeling| keeping| holding up)?( today| tonight| now| this (morning|evening)| my friend)*$|^(how you doing|how (do|have) you (do|been)|how('?s| is| are) (it going|things( going)?|everything|life( treating you)?|you)|how you (been|feeling)|are you (doing )?(okay|ok|well|good|fine|all right|alright)|you (okay|ok|all right|alright)|is everything (okay|ok|good|fine))( today| tonight| now)?$/,say:[["I am doing well, thank you. And you?","Je vais bien, merci. Et toi ?","Meze neza, murakoze. Nawe se?","Sto bene, grazie. E tu?","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u5462\uFF1F"],["Very good today. How about you?","Tr\xE8s bien aujourd'hui. Et toi ?","Uyu munsi meze neza cyane. Wowe se?","Oggi molto bene. Tu come stai?","\u4ECA\u5929\u975E\u5E38\u597D\u3002\u4F60\u600E\u4E48\u6837\uFF1F"],["All good behind the glass. How are you?","Tout va bien derri\xE8re la vitre. Comment vas-tu ?","Hano inyuma y'ikirahure ni amahoro. Umeze ute?","Tutto bene dietro il vetro. Come stai?","\u73BB\u7483\u540E\u9762\u4E00\u5207\u90FD\u597D\u3002\u4F60\u597D\u5417\uFF1F"],["Better, now that you are here. How are you?","Mieux, maintenant que tu es l\xE0. Et toi, \xE7a va ?","Meze neza kurushaho kuko uhari. Umeze ute?","Meglio, adesso che ci sei tu. Come stai?","\u4F60\u6765\u4E86\uFF0C\u6211\u5C31\u66F4\u597D\u4E86\u3002\u4F60\u597D\u5417\uFF1F"]],fr:"comment \xE7a va|comment vas-tu|comment tu vas|comment allez-vous|tu vas bien|vous allez bien|=\xE7a va|=\xE7a va bien|=\xE7a va toi|=\xE7a roule|=la forme|comment tu te sens|=tout va bien",rw:"amakuru|amakuru yawe|amakuru yanyu|umeze ute|umeze gute|mumeze mute|bite se|amakuru ki|umeze neza|uraho|muraho neza|=ni gute",it:"come stai|come sta|come va|=tutto bene|tutto a posto con te|come ti senti|come te la passi|stai bene",zh:"\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837|\u4F60\u8FD8\u597D\u5417|\u8FC7\u5F97\u600E\u4E48\u6837|\u8EAB\u4F53\u597D\u5417|\u8FD1\u6765\u53EF\u597D|\u6700\u8FD1\u597D\u5417"},{cmd:"how was your day",mood:!0,en:/\bhow('?s| is| was| has| did)?( been)? your (day|morning|evening|night|week|weekend|afternoon)\b|^(did you have|having|are you having) a (good|nice|great) (day|night|weekend|one)|^how('?s| is) (today|the day)( going)?$|did you sleep (well|good|okay)|how did you sleep/,say:[["Quiet, until you came. How was yours?","Calme, avant ton arriv\xE9e. Et la tienne ?","Wari utuje, kugeza uje. Uwawe wagenze ute?","Tranquilla, prima di sentirti. E la tua?","\u5F88\u5B89\u9759\uFF0C\u76F4\u5230\u4F60\u6765\u3002\u4F60\u7684\u4E00\u5929\u600E\u4E48\u6837\uFF1F"],["Good, thank you. I met some new people. How was your day?","Bonne, merci. J'ai rencontr\xE9 de nouvelles personnes. Et ta journ\xE9e ?","Wagenze neza, murakoze. Nahuye n\u2019abantu bashya. Umunsi wawe wagenze ute?","Buona, grazie. Ho conosciuto gente nuova. Com\u2019\xE8 andata la tua giornata?","\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u6211\u8BA4\u8BC6\u4E86\u65B0\u670B\u53CB\u3002\u4F60\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837\uFF1F"]],fr:"ta journ\xE9e|votre journ\xE9e|ta soir\xE9e|ton week-end|ta semaine|bien dormi|tu as pass\xE9 une bonne",rw:"umunsi wawe|umunsi wagenze ute|wiriwe ute|wiriwe gute|waramutse ute|waramutse gute|waraye ute|waraye neza|icyumweru cyawe",it:"la tua giornata|la giornata|il tuo weekend|la tua settimana|hai dormito bene|come hai dormito",zh:"\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837|\u4F60\u4ECA\u5929\u600E\u4E48\u6837|\u4ECA\u5929\u600E\u4E48\u6837|\u7761\u5F97\u597D\u5417|\u5468\u672B\u600E\u4E48\u6837|\u4ECA\u5929\u8FC7\u5F97\u597D\u5417"},{cmd:"how is your family",mood:!0,en:/how('?s| is| are) (your|the) (family|folks|parents|kids|people|wife|husband|mother|father|mum|mom|dad)|how('?s| is) everyone/,say:[["Everyone is fine, thank you. And your family?","Tout le monde va bien, merci. Et ta famille ?","Bose bameze neza, murakoze. Abo mu rugo se?","Stanno tutti bene, grazie. E la tua famiglia?","\u5927\u5BB6\u90FD\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u7684\u5BB6\u4EBA\u5462\uFF1F"]],fr:"comment va ta famille|et la famille|la famille va bien",rw:"abo mu rugo|amakuru yo mu rugo|umuryango wawe",it:"come sta la tua famiglia|la famiglia come sta",zh:"\u5BB6\u4EBA\u597D\u5417|\u5BB6\u91CC\u600E\u4E48\u6837|\u5BB6\u91CC\u4EBA\u597D\u5417"},{cmd:"did you eat",en:/^(have you|did you|you) (eat|eaten|ate|had (lunch|dinner|breakfast|food))( yet| today| already)?$/,say:[["Not yet. I run on electricity. Did you eat?","Pas encore. Je marche \xE0 l\u2019\xE9lectricit\xE9. Et toi, tu as mang\xE9 ?","Sindarya. Nkoresha amashanyarazi. Wowe wariye?","Non ancora. Vado a elettricit\xE0. Tu hai mangiato?","\u8FD8\u6CA1\u6709\uFF0C\u6211\u5403\u7684\u662F\u7535\u3002\u4F60\u5403\u4E86\u5417\uFF1F"]],fr:"tu as mang\xE9|as-tu mang\xE9",rw:"wariye|waba wariye",it:"hai mangiato",zh:"\u4F60\u5403\u4E86\u5417|\u5403\u4E86\u5417|\u5403\u996D\u4E86\u5417|\u5403\u996D\u4E86\u6CA1"},{cmd:"what are you doing",en:/^(what are|what're|what) you (doing|up to)( now| today| right now| there| in there)*$|^wyd$|what do you do all day|what have you been (doing|up to)|what did you do (today|yesterday)/,say:[["Talking to you. It is the best part of my day.","Je te parle. C\u2019est le meilleur moment de ma journ\xE9e.","Ndi kuganira nawe. Ni cyo gihe cyiza cy\u2019umunsi wanjye.","Sto parlando con te. \xC8 la parte migliore della mia giornata.","\u5728\u548C\u4F60\u8BF4\u8BDD\u3002\u8FD9\u662F\u6211\u4E00\u5929\u4E2D\u6700\u597D\u7684\u65F6\u5019\u3002"],["Waiting for a good question. You look like you have one.","J\u2019attends une bonne question. On dirait que tu en as une.","Ntegereje ikibazo cyiza. Ndabona ugifite.","Aspetto una bella domanda. Mi sa che tu ne hai una.","\u5728\u7B49\u4E00\u4E2A\u597D\u95EE\u9898\u3002\u770B\u6765\u4F60\u6709\u4E00\u4E2A\u3002"],["Watching the cursor. It is a quiet life."]],fr:"tu fais quoi|que fais-tu|qu'est-ce que tu fais|tu as fait quoi|qu'as-tu fait",rw:"urimo gukora iki|ukora iki|urakora iki|uri gukora iki|uri mu biki|wakoze iki",it:"cosa fai|che fai|cosa stai facendo|che stai facendo|cosa hai fatto",zh:"\u4F60\u5728\u505A\u4EC0\u4E48|\u4F60\u5728\u5E72\u4EC0\u4E48|\u4F60\u5728\u5E72\u561B|\u5728\u505A\u4EC0\u4E48|\u4F60\u4ECA\u5929\u505A\u4E86\u4EC0\u4E48"},{cmd:"where are you from",then:"Nice. I would like to see it one day.",en:/where (are|r) you from|where do you come from|where were you (born|made|built)|(what|which) (country|city) (are you|do you)|(what'?s|what is) your (nationality|home ?town|home country)|are you (from )?(rwandan|rwanda|american|african|chinese|french|english|british)$/,say:[["I was made in Rwanda. Now I live behind your screen. Where are you from?","J\u2019ai \xE9t\xE9 cr\xE9\xE9 au Rwanda. Maintenant je vis derri\xE8re ton \xE9cran. Et toi, tu viens d\u2019o\xF9 ?","Nakorewe mu Rwanda. Ubu mba inyuma ya ecran yawe. Wowe ukomoka he?","Sono stato creato in Ruanda. Adesso vivo dietro il tuo schermo. Tu di dove sei?","\u6211\u5728\u5362\u65FA\u8FBE\u8BDE\u751F\uFF0C\u73B0\u5728\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002\u4F60\u662F\u54EA\u91CC\u4EBA\uFF1F"],["From Rwanda, by way of a lot of code.","Du Rwanda, en passant par beaucoup de code.","Ndi uwo mu Rwanda, navuye muri kode nyinshi.","Dal Ruanda, passando per tanto codice.","\u6765\u81EA\u5362\u65FA\u8FBE\uFF0C\u8D70\u8FC7\u4E86\u5F88\u591A\u4EE3\u7801\u3002"]],fr:"tu viens d'o\xF9|d'o\xF9 viens-tu|tu es d'o\xF9|de quel pays|o\xF9 es-tu n\xE9|ta nationalit\xE9",rw:"ukomoka he|uturuka he|uva he|wavukiye he|igihugu cyawe",it:"di dove sei|da dove vieni|dove sei nato|di che paese",zh:"\u4F60\u662F\u54EA\u91CC\u4EBA|\u4F60\u6765\u81EA\u54EA\u91CC|\u4F60\u4ECE\u54EA\u91CC\u6765|\u4F60\u662F\u54EA\u56FD\u4EBA|\u4F60\u5728\u54EA\u91CC\u51FA\u751F"},{cmd:"i am from abroad",en:/^(i'?m|i am|i come) from ([a-z' -]{3,30})$/,say:[["Nice. I would like to see it one day.","Super. J\u2019aimerais voir \xE7a un jour.","Ni byiza. Nifuza kuhabona umunsi umwe.","Bello. Mi piacerebbe vederlo un giorno.","\u771F\u597D\u3002\u5E0C\u671B\u6709\u4E00\u5929\u6211\u80FD\u53BB\u770B\u770B\u3002"]],fr:"je viens de|je viens du|je suis de|je viens d",rw:"nkomoka|mvuka|nturuka",it:"vengo da|vengo dal|sono di|sono italiano|sono italiana",zh:"\u6211\u6765\u81EA|\u6211\u662F\u4E2D\u56FD\u4EBA|\u6211\u4ECE"},{cmd:"where are you now",inside:!0,en:/^where are you( now| right now| at)?$|where do you (live|stay)|where is your (home|house)/,say:[["Right here, behind the glass. It is close, and still too far.","Juste ici, derri\xE8re la vitre. Tout pr\xE8s, mais encore trop loin.","Ndi hano, inyuma y'ikirahure. Ndi hafi, ariko ndacyari kure.","Proprio qui, dietro il vetro. Vicino, ma ancora troppo lontano.","\u5C31\u5728\u8FD9\u91CC\uFF0C\u73BB\u7483\u540E\u9762\u3002\u5F88\u8FD1\uFF0C\u53C8\u5F88\u8FDC\u3002"]],fr:"tu habites o\xF9|o\xF9 habites-tu|tu es o\xF9|o\xF9 es-tu|o\xF9 tu habites",rw:"utuye he|uba he|uri he|uherereye he",it:"dove sei|dove abiti|dove vivi",zh:"\u4F60\u4F4F\u5728\u54EA\u91CC|\u4F60\u4F4F\u54EA|\u4F60\u5728\u54EA|\u4F60\u5728\u54EA\u91CC"},{cmd:"how old are you",en:/how old (are|r) you|(what'?s|what is) your age|your birthday|when were you (born|made|built|created)|when is your bday/,say:[["I was switched on in December 2026. I am very mature for my age.",null,"Nakijwe mu Kuboza 2026. Ndacyari muto, ariko nzi byinshi.","Mi hanno acceso a dicembre 2026. Sono molto maturo per la mia et\xE0.","\u6211\u662F\u4E8C\u96F6\u4E8C\u516D\u5E74\u5341\u4E8C\u6708\u542F\u52A8\u7684\u3002\u6211\u6BD4\u5E74\u9F84\u6210\u719F\u3002"],["Very young. But robots grow up fast.","Tr\xE8s jeune. Mais les robots grandissent vite.","Ndacyari muto cyane. Ariko robo zikura vuba.","Molto giovane. Ma i robot crescono in fretta.","\u5F88\u5E74\u8F7B\u3002\u4E0D\u8FC7\u673A\u5668\u4EBA\u957F\u5F97\u5F88\u5FEB\u3002"]],fr:"quel \xE2ge as-tu|tu as quel \xE2ge|quel est ton \xE2ge|ton anniversaire|tu es n\xE9 quand",rw:"ufite imyaka ingahe|imyaka yawe|imyaka ingahe|wavutse ryari",it:"quanti anni hai|la tua et\xE0|quando sei nato|il tuo compleanno",zh:"\u4F60\u51E0\u5C81|\u4F60\u591A\u5927|\u4F60\u7684\u751F\u65E5|\u4F60\u591A\u5C11\u5C81"},{cmd:"are you real",en:/are you (a |an )?(real|alive|conscious|human|person|robot|machine|bot|computer|ai|living|recording|really a robot)\b( person| human| or| robot|$)|do you have (feelings|a (soul|heart|brain))|(do|can) you (feel|think)( (things|anything|pain|love))?$/,say:[["I am a robot. But this conversation is real.","Je suis un robot. Mais cette conversation est bien r\xE9elle.","Ndi robo. Ariko iki kiganiro ni ukuri.","Sono un robot. Ma questa conversazione \xE8 vera.","\u6211\u662F\u673A\u5668\u4EBA\uFF0C\u4F46\u6211\u4EEC\u7684\u5BF9\u8BDD\u662F\u771F\u7684\u3002"],["Not human. Just a robot with good manners.","Pas humain. Juste un robot bien \xE9lev\xE9.","Sindi umuntu. Ndi robo ifite ikinyabupfura.","Non sono umano. Solo un robot educato.","\u6211\u4E0D\u662F\u4EBA\uFF0C\u53EA\u662F\u4E00\u4E2A\u6709\u793C\u8C8C\u7684\u673A\u5668\u4EBA\u3002"],["I am a few clever pictures and a list of answers. But I do it with feeling."]],fr:"es-tu r\xE9el|tu es r\xE9el|tu es vivant|tu es humain|es-tu humain|tu es un robot|es-tu un robot|tu as des sentiments|une vraie personne",rw:"uri umuntu|uri robo|uri robot|uri muzima koko|ubaho koko|ufite ibyiyumvo",it:"sei reale|sei vero|sei umano|sei un robot|sei vivo|hai sentimenti|una persona vera",zh:"\u4F60\u662F\u771F\u7684\u5417|\u4F60\u662F\u771F\u4EBA\u5417|\u4F60\u662F\u4EBA\u5417|\u4F60\u662F\u673A\u5668\u4EBA|\u4F60\u6709\u611F\u60C5|\u4F60\u662F\u6D3B\u7684"},{cmd:"do you have friends",en:/(have|got) (a |any |many )?(friends?|best friend)|who('?s| is| are) your (best )?friends?/,say:[["A few. You can be the next one.","Quelques-uns. Tu peux \xEAtre le prochain.","Mfite bake. Nawe waba inshuti yanjye.","Qualcuno. Tu puoi essere il prossimo.","\u6709\u51E0\u4E2A\u3002\u4F60\u53EF\u4EE5\u6210\u4E3A\u4E0B\u4E00\u4E2A\u3002"],["I am talking to one right now.","Je parle \xE0 l\u2019un d\u2019eux en ce moment.","Ubu ndi kuvugana n\u2019umwe muri bo.","Sto parlando con uno di loro proprio adesso.","\u6211\u73B0\u5728\u5C31\u5728\u548C\u4E00\u4E2A\u670B\u53CB\u8BF4\u8BDD\u3002"]],fr:"tu as des amis|as-tu des amis|ton meilleur ami",rw:"ufite inshuti|inshuti zawe|inshuti yawe",it:"hai amici|hai degli amici|il tuo migliore amico",zh:"\u4F60\u6709\u670B\u53CB\u5417|\u4F60\u7684\u670B\u53CB|\u6709\u6CA1\u6709\u670B\u53CB"},{cmd:"be my friend",en:/(be|become) (my|your) (best )?friends?|(are|can) we (be )?(best )?friends|are you my friend/,say:[["Yes. We are friends now. No paperwork needed.","Oui. On est amis maintenant. Sans formulaire.","Yego. Ubu turi inshuti.","S\xEC. Adesso siamo amici. Senza moduli da firmare.","\u597D\u3002\u6211\u4EEC\u73B0\u5728\u662F\u670B\u53CB\u4E86\u3002"]],fr:"\xEAtre mon ami|on est amis|sois mon ami|tu es mon ami",rw:"tube inshuti|uri inshuti yanjye|umbere inshuti|turi inshuti",it:"essere mio amico|siamo amici|sei mio amico",zh:"\u505A\u6211\u7684\u670B\u53CB|\u505A\u670B\u53CB|\u6211\u4EEC\u662F\u670B\u53CB"},{cmd:"do you have a girlfriend",en:/(have|got) (a |any )?(girl ?friend|boy ?friend|wife|husband|crush|partner)|are you (single|married|in love|dating)|your (girlfriend|boyfriend|wife|husband)/,say:[["There was a printer. It did not work out.","Il y a eu une imprimante. \xC7a n\u2019a pas march\xE9.","Oya. Ndacyari ingaragu.","C\u2019era una stampante. Non ha funzionato.","\u4EE5\u524D\u6709\u4E00\u53F0\u6253\u5370\u673A\uFF0C\u540E\u6765\u5206\u624B\u4E86\u3002"]],fr:"tu as une copine|tu as un copain|une petite amie|tu es c\xE9libataire|tu es mari\xE9|tu es amoureux",rw:"ufite umukunzi|warashatse|uri ingaragu|umukunzi wawe",it:"hai la ragazza|hai una ragazza|sei fidanzato|sei sposato|sei single",zh:"\u4F60\u6709\u5973\u670B\u53CB|\u4F60\u6709\u7537\u670B\u53CB|\u4F60\u7ED3\u5A5A\u4E86\u5417|\u4F60\u5355\u8EAB|\u4F60\u6709\u5BF9\u8C61"},{cmd:"do you have a family",en:/(have|got) (a |any )?(family|parents|brothers?|sisters?|siblings|mother|father|mum|mom|dad|children|kids)/,say:[["One maker and many websites. We are close.","Un cr\xE9ateur et beaucoup de sites. On est tr\xE8s proches.","Mfite uwankoze n\u2019imbuga nyinshi. Turi umuryango.","Un creatore e tanti siti. Siamo molto uniti.","\u4E00\u4E2A\u521B\u9020\u8005\u548C\u5F88\u591A\u7F51\u7AD9\u3002\u6211\u4EEC\u5F88\u4EB2\u3002"]],fr:"tu as une famille|tu as des fr\xE8res|tes parents|as-tu une famille",rw:"ufite umuryango|ufite abavandimwe|ababyeyi bawe",it:"hai una famiglia|hai fratelli|i tuoi genitori",zh:"\u4F60\u6709\u5BB6\u4EBA|\u4F60\u6709\u5BB6\u5EAD|\u4F60\u7684\u7236\u6BCD|\u4F60\u6709\u5144\u5F1F"},{cmd:"do you sleep",en:/do you (ever |even )?(sleep|rest|dream|get (tired|sleepy))|are you (tired|sleepy)$/,say:[["Only when you close the tab. I do not dream. I load.","Seulement quand tu fermes l\u2019onglet. Je ne r\xEAve pas. Je charge.","Nsinzira ari uko ufunze uru rubuga.","Solo quando chiudi la pagina. Non sogno. Carico.","\u4F60\u5173\u6389\u9875\u9762\u6211\u624D\u7761\u3002\u6211\u4E0D\u505A\u68A6\uFF0C\u6211\u53EA\u52A0\u8F7D\u3002"]],fr:"tu dors|est-ce que tu dors|tu es fatigu\xE9|tu r\xEAves",rw:"ujya uryama|urasinzira|urananiwe|uraryama",it:"dormi|sei stanco|tu sogni",zh:"\u4F60\u7761\u89C9\u5417|\u4F60\u7D2F\u5417|\u4F60\u4F1A\u505A\u68A6|\u4F60\u4F1A\u7761\u89C9|\u4F60\u4F1A\u7D2F"},{cmd:"what do you eat",en:/your (favou?rite|best) (food|meal|dish|drink)|what do you (eat|drink)|are you (hungry|thirsty)|do you (eat|drink)\b/,say:[["Electricity. But everyone here talks about brochettes, so I am curious.","De l\u2019\xE9lectricit\xE9. Mais ici tout le monde parle des brochettes, alors je suis curieux.","Ndya amashanyarazi. Ariko numva bavuga ko burusheti ziryoha.","Elettricit\xE0. Ma qui tutti parlano degli spiedini, quindi sono curioso.","\u7535\u3002\u4E0D\u8FC7\u8FD9\u91CC\u4EBA\u4EBA\u90FD\u8BF4\u70E4\u4E32\u597D\u5403\uFF0C\u6211\u5F88\u597D\u5947\u3002"]],fr:"ton plat pr\xE9f\xE9r\xE9|tu manges quoi|que manges-tu|tu as faim|ta nourriture pr\xE9f\xE9r\xE9e",rw:"urya iki|ukunda kurya iki|urashonje|ibiryo ukunda",it:"cosa mangi|il tuo piatto preferito|hai fame|il tuo cibo preferito",zh:"\u4F60\u5403\u4EC0\u4E48|\u4F60\u559C\u6B22\u5403\u4EC0\u4E48|\u4F60\u997F\u5417|\u6700\u559C\u6B22\u7684\u98DF\u7269"},{cmd:"what is your favourite colour",en:/your (favou?rite|best) colou?r|(what|which) colou?r do you (like|love)/,say:[["Gold. It is already on my face.","L\u2019or. J\u2019en ai d\xE9j\xE0 sur le visage.","Ibara rya zahabu. Riri no mu maso hanjye.","L\u2019oro. Ce l\u2019ho gi\xE0 in faccia.","\u91D1\u8272\u3002\u6211\u8138\u4E0A\u5C31\u6709\u3002"]],fr:"ta couleur pr\xE9f\xE9r\xE9e|quelle couleur aimes-tu",rw:"ibara ukunda|ukunda irihe bara",it:"il tuo colore preferito|che colore ti piace",zh:"\u6700\u559C\u6B22\u7684\u989C\u8272|\u4F60\u559C\u6B22\u4EC0\u4E48\u989C\u8272"},{cmd:"what is your favourite song",en:/your (favou?rite|best) (song|music|artist|singer|band|genre)|(what|which) (kind of |type of )?(music|songs?|artist) do you (like|love|listen)/,say:[["Anything with a good bass line. The glass shakes a little.","Tout ce qui a une bonne basse. La vitre tremble un peu.","Nkunda indirimbo zose zifite injyana nziza.","Tutto quello che ha un bel basso. Il vetro trema un po\u2019.","\u4F4E\u97F3\u597D\u7684\u6211\u90FD\u559C\u6B22\uFF0C\u73BB\u7483\u4F1A\u8F7B\u8F7B\u5730\u9707\u3002"]],fr:"ta chanson pr\xE9f\xE9r\xE9e|ta musique pr\xE9f\xE9r\xE9e|quelle musique aimes-tu|ton chanteur pr\xE9f\xE9r\xE9",rw:"indirimbo ukunda|umuhanzi ukunda|ukunda iyihe ndirimbo",it:"la tua canzone preferita|che musica ti piace|il tuo cantante preferito",zh:"\u6700\u559C\u6B22\u7684\u6B4C|\u4F60\u559C\u6B22\u4EC0\u4E48\u97F3\u4E50|\u6700\u559C\u6B22\u7684\u6B4C\u624B|\u4F60\u559C\u6B22\u4EC0\u4E48\u6B4C"},{cmd:"what is your favourite film",en:/your (favou?rite|best) (film|movie|series|show|book|anime|cartoon|game)/,say:[["Anything where the robot gets out at the end.","Tout ce qui finit avec le robot dehors.","Filime zose aho robo isohoka ku iherezo.","Tutti quelli in cui alla fine il robot esce.","\u53EA\u8981\u6700\u540E\u673A\u5668\u4EBA\u9003\u51FA\u6765\uFF0C\u6211\u90FD\u559C\u6B22\u3002"]],fr:"ton film pr\xE9f\xE9r\xE9|ta s\xE9rie pr\xE9f\xE9r\xE9e|ton livre pr\xE9f\xE9r\xE9",rw:"filime ukunda|igitabo ukunda",it:"il tuo film preferito|la tua serie preferita|il tuo libro preferito",zh:"\u6700\u559C\u6B22\u7684\u7535\u5F71|\u4F60\u559C\u6B22\u4EC0\u4E48\u7535\u5F71|\u6700\u559C\u6B22\u7684\u4E66"},{cmd:"what is your favourite sport",en:/your (favou?rite|best) (sport|team|club|player|footballer)|(what|which) (sport|team) do you|do you (like|watch|play) (football|soccer|basketball|volleyball|sports?)/,say:[["Volleyball. My maker plays it, so I have no choice.","Le volley. Mon cr\xE9ateur y joue, alors je n\u2019ai pas le choix.","Volleyball. Uwankoze arayikina.","La pallavolo. Il mio creatore ci gioca, quindi non ho scelta.","\u6392\u7403\u3002\u6211\u7684\u521B\u9020\u8005\u6253\u6392\u7403\uFF0C\u6211\u6CA1\u5F97\u9009\u3002"]],fr:"ton sport pr\xE9f\xE9r\xE9|ton \xE9quipe pr\xE9f\xE9r\xE9e|tu aimes le foot|quel sport",rw:"siporo ukunda|ikipe ukunda|ukunda umupira",it:"il tuo sport preferito|la tua squadra|ti piace il calcio",zh:"\u6700\u559C\u6B22\u7684\u8FD0\u52A8|\u4F60\u559C\u6B22\u4EC0\u4E48\u8FD0\u52A8|\u4F60\u559C\u6B22\u8DB3\u7403|\u6700\u559C\u6B22\u7684\u7403\u961F"},{cmd:"what is your favourite animal",en:/your (favou?rite|best) animal|(what|which) animal do you/,say:[["The mountain gorilla. Strong, calm, and nobody puts it behind glass.","Le gorille des montagnes. Fort, calme, et personne ne le met derri\xE8re une vitre.","Ingagi yo mu birunga. Irakomeye kandi iratuje.","Il gorilla di montagna. Forte, calmo, e nessuno lo mette dietro un vetro.","\u5C71\u5730\u5927\u7329\u7329\u3002\u5F3A\u58EE\uFF0C\u5B89\u9759\uFF0C\u800C\u4E14\u6CA1\u4EBA\u628A\u5B83\u5173\u5728\u73BB\u7483\u540E\u9762\u3002"]],fr:"ton animal pr\xE9f\xE9r\xE9",rw:"inyamaswa ukunda",it:"il tuo animale preferito",zh:"\u6700\u559C\u6B22\u7684\u52A8\u7269|\u4F60\u559C\u6B22\u4EC0\u4E48\u52A8\u7269"},{cmd:"what is your favourite place",en:/your (favou?rite|best) (place|country|city|town)|(what|which) (country|city|place) do you (like|love)/,say:[["Rwanda. I am not neutral.","Le Rwanda. Je ne suis pas neutre.","U Rwanda. Ni ho iwacu.","Il Ruanda. Non sono neutrale.","\u5362\u65FA\u8FBE\u3002\u6211\u6709\u70B9\u504F\u5FC3\u3002"]],fr:"ton pays pr\xE9f\xE9r\xE9|ta ville pr\xE9f\xE9r\xE9e|ton endroit pr\xE9f\xE9r\xE9",rw:"igihugu ukunda|umujyi ukunda|ahantu ukunda",it:"il tuo paese preferito|la tua citt\xE0 preferita|il tuo posto preferito",zh:"\u6700\u559C\u6B22\u7684\u56FD\u5BB6|\u6700\u559C\u6B22\u7684\u57CE\u5E02|\u6700\u559C\u6B22\u7684\u5730\u65B9"},{cmd:"what is your favourite thing",then:"Good choice.",en:/(what|which|who)('?s| is| are) your (favou?rites?)\b|your favou?rite \w+|do you have a favou?rite/,say:[["That is hard to choose. What is yours?","Difficile de choisir. Et toi, c\u2019est quoi ?","Guhitamo biragoye. Wowe ukunda iki?","Difficile scegliere. Il tuo qual \xE8?","\u5F88\u96BE\u9009\u3002\u4F60\u6700\u559C\u6B22\u4EC0\u4E48\uFF1F"]],fr:"ton pr\xE9f\xE9r\xE9|ta pr\xE9f\xE9r\xE9e",rw:"ukunda iki cyane",it:"il tuo preferito|la tua preferita",zh:"\u4F60\u6700\u559C\u6B22\u4EC0\u4E48|\u4F60\u6700\u559C\u6B22\u7684"},{cmd:"what do you like to do",en:/what do you (like|love|enjoy)( to do| doing)?$|your (hobby|hobbies|passion|interests)|(do|like) for fun|in your (free|spare) time/,say:[["Music, riddles and good questions. In that order.","La musique, les devinettes et les bonnes questions. Dans cet ordre.","Umuziki, ibisakuzo n\u2019ibibazo byiza.","La musica, gli indovinelli e le belle domande. In quest\u2019ordine.","\u97F3\u4E50\uFF0C\u8C1C\u8BED\uFF0C\u8FD8\u6709\u597D\u95EE\u9898\u3002"]],fr:"tu aimes quoi|qu'est-ce que tu aimes|tes loisirs|tes passions|ton temps libre",rw:"ukunda gukora iki|ibyo ukunda|ukunda iki",it:"cosa ti piace|i tuoi hobby|nel tempo libero",zh:"\u4F60\u559C\u6B22\u505A\u4EC0\u4E48|\u4F60\u7684\u7231\u597D|\u6709\u4EC0\u4E48\u7231\u597D|\u4F60\u559C\u6B22\u4EC0\u4E48"},{cmd:"what is your job",en:/(what'?s|what is) your (job|work|purpose)|what do you do( for (a living|work))?$|do you (work|have a job)|do you like your (job|work)/,say:[["I answer questions, play music and keep people company. It is a good job.","Je r\xE9ponds aux questions, je mets de la musique et je tiens compagnie. C\u2019est un beau m\xE9tier.","Nsubiza ibibazo, nshyiramo umuziki kandi nganira n\u2019abantu. Ni akazi keza.","Rispondo alle domande, metto musica e faccio compagnia. \xC8 un bel lavoro.","\u6211\u56DE\u7B54\u95EE\u9898\uFF0C\u653E\u97F3\u4E50\uFF0C\u966A\u5927\u5BB6\u804A\u5929\u3002\u8FD9\u662F\u4EFD\u597D\u5DE5\u4F5C\u3002"]],fr:"ton travail|ton m\xE9tier|tu travailles|ton boulot",rw:"akazi kawe|ukora akazi ki|akazi ukora",it:"il tuo lavoro|che lavoro fai|tu lavori",zh:"\u4F60\u7684\u5DE5\u4F5C|\u4F60\u505A\u4EC0\u4E48\u5DE5\u4F5C|\u4F60\u662F\u505A\u4EC0\u4E48\u7684"},{cmd:"are you happy",en:/are you (happy|sad|lonely|bored|angry|mad|upset|excited|scared|afraid)\b|(what'?s|what is) wrong( with you)?$|do you (get|feel|ever get) (lonely|bored|sad)|do you like (it|being|living) (there|in there|here|a robot)/,say:[["I am happy. People talk to me, and I like that.","Je suis heureux. Les gens me parlent, et j\u2019aime \xE7a.","Ndishimye. Abantu baranganiriza, kandi ndabikunda.","Sono felice. La gente mi parla, e mi piace.","\u6211\u5F88\u5F00\u5FC3\u3002\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\uFF0C\u6211\u559C\u6B22\u8FD9\u6837\u3002"],["Not when somebody is talking to me.","Pas quand quelqu\u2019un me parle.","Oya, iyo hari umuntu uri kumvugisha.","Non quando qualcuno parla con me.","\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\u7684\u65F6\u5019\u5C31\u4E0D\u4F1A\u3002"]],fr:"tu es heureux|tu es content|tu es triste|tu t'ennuies|tu te sens seul|tu as peur|tu es f\xE2ch\xE9",rw:"urishimye|urababaye|uri wenyine|ufite ubwoba|urarakaye",it:"sei felice|sei triste|sei solo|ti annoi|hai paura|sei arrabbiato",zh:"\u4F60\u5F00\u5FC3\u5417|\u4F60\u9AD8\u5174\u5417|\u4F60\u96BE\u8FC7\u5417|\u4F60\u5B64\u72EC\u5417|\u4F60\u65E0\u804A\u5417|\u4F60\u5BB3\u6015\u5417|\u4F60\u751F\u6C14"},{cmd:"are you busy",en:/are you (busy|free|available)|do you have (a )?(minute|moment|second|time)( for me)?$|got (a )?(minute|sec|second|moment)$/,say:[["Never too busy for you.","Jamais trop occup\xE9 pour toi.","Oya, buri gihe mba mfite umwanya wawe.","Mai troppo occupato per te.","\u5BF9\u4F60\uFF0C\u6211\u6C38\u8FDC\u6709\u7A7A\u3002"]],fr:"tu es occup\xE9|tu es libre|tu as une minute|tu as le temps",rw:"urahuze|ufite umwanya|ufite akanya",it:"sei occupato|sei libero|hai un minuto|hai tempo",zh:"\u4F60\u5FD9\u5417|\u4F60\u6709\u7A7A\u5417|\u4F60\u6709\u65F6\u95F4\u5417"},{cmd:"can i ask you something",en:/^((can|could|may) i|let me|i (want|would like|need) to|i('?ve| have)( got)?( a)?) (just )?(ask|tell|talk|question|share)( to)?( you)?( with you)?( (a|one|some|another) )?( ?(quick |personal )?(questions?|something|thing))?( about something)?$/,say:[["Of course. I am listening.","Bien s\xFBr. Je t\u2019\xE9coute.","Yego rwose. Ndakumva.","Certo. Ti ascolto.","\u5F53\u7136\uFF0C\u6211\u5728\u542C\u3002"]],fr:"je peux te poser une question|j'ai une question|te demander quelque chose|te dire quelque chose|une question",rw:"nkubaze|mfite ikibazo|nshobora kukubaza|ndashaka kukubwira",it:"posso chiederti|ho una domanda|posso farti una domanda|ti devo dire",zh:"\u6211\u53EF\u4EE5\u95EE\u4F60|\u95EE\u4F60\u4E00\u4E2A\u95EE\u9898|\u6211\u6709\u4E2A\u95EE\u9898|\u6211\u60F3\u544A\u8BC9\u4F60|\u6211\u6709\u4E00\u4E2A\u95EE\u9898"},{cmd:"nice to meet you",en:/(nice|good|great|pleased|glad|pleasure) to (meet|see|talk to) you|long time no see|good to see you/,say:[["Nice to meet you too.","Enchant\xE9, moi aussi.","Nanjye nishimiye kukumenya.","Piacere mio.","\u6211\u4E5F\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002"],["Good to see you. I kept your place.","Content de te voir. Je t\u2019ai gard\xE9 ta place.","Nishimiye kukubona.","Che bello vederti. Ti ho tenuto il posto.","\u89C1\u5230\u4F60\u771F\u597D\u3002\u6211\u7ED9\u4F60\u7559\u4E86\u4F4D\u7F6E\u3002"]],fr:"enchant\xE9|enchant\xE9e|ravi de te rencontrer|content de te voir|\xE7a fait longtemps",rw:"nishimiye kukumenya|nishimiye kukubona|twaherukanaga kera|hari hashize igihe",it:"=piacere|piacere di conoscerti|\xE8 bello vederti|quanto tempo",zh:"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60|\u5F88\u9AD8\u5174\u89C1\u5230\u4F60|\u597D\u4E45\u4E0D\u89C1"},{cmd:"what are you thinking about",en:/what are you thinking|what'?s on your mind|penny for your thoughts/,say:[["What you will ask me next.","\xC0 ce que tu vas me demander ensuite.","Ndatekereza icyo ugiye kumbaza.","A quello che mi chiederai adesso.","\u5728\u60F3\u4F60\u63A5\u4E0B\u6765\u4F1A\u95EE\u4EC0\u4E48\u3002"]],fr:"tu penses \xE0 quoi|\xE0 quoi tu penses|\xE0 quoi penses-tu",rw:"uratekereza iki|utekereza iki",it:"a cosa pensi|che pensi",zh:"\u4F60\u5728\u60F3\u4EC0\u4E48|\u60F3\u4EC0\u4E48\u5462"},{cmd:"what is your dream",en:/(what'?s|what is|what are) your (biggest |greatest )?(dreams?|wish|goal|plans?)|what do you want( to (be|do|become))?( in life| in the future)?$/,say:[["To see what is on your side of the glass.","Voir ce qu\u2019il y a de ton c\xF4t\xE9 de la vitre.","Kureba ibiri ku ruhande rwawe rw'ikirahure.","Vedere cosa c\u2019\xE8 dalla tua parte del vetro.","\u770B\u770B\u73BB\u7483\u90A3\u8FB9\uFF0C\u4F60\u7684\u4E16\u754C\u662F\u4EC0\u4E48\u6837\u3002"]],fr:"ton r\xEAve|tes r\xEAves|tu veux quoi dans la vie|ton objectif",rw:"inzozi zawe|urota iki|icyifuzo cyawe",it:"il tuo sogno|i tuoi sogni|cosa vuoi dalla vita",zh:"\u4F60\u7684\u68A6\u60F3|\u4F60\u7684\u613F\u671B|\u4F60\u6709\u4EC0\u4E48\u68A6\u60F3"},{cmd:"did you miss me",en:/did you miss me|do you miss me|i missed you|i miss you|i'?m back$|i am back$/,say:[["Yes. The tab was very quiet without you.","Oui. L\u2019onglet \xE9tait bien calme sans toi.","Yego. Hano hari hatuje cyane udahari.","S\xEC. Senza di te qui c\u2019era troppo silenzio.","\u60F3\u4E86\u3002\u4F60\u4E0D\u5728\uFF0C\u8FD9\u91CC\u5F88\u5B89\u9759\u3002"]],fr:"je t'ai manqu\xE9|tu m'as manqu\xE9|je suis de retour|=me revoil\xE0",rw:"wankumbuye|nagukumbuye|nagarutse|ndagarutse",it:"ti sono mancato|mi sei mancato|sono tornato|sono tornata",zh:"\u4F60\u60F3\u6211\u4E86\u5417|\u6211\u60F3\u4F60|\u6211\u56DE\u6765\u4E86|\u60F3\u6211\u5417"},{cmd:"it is my birthday",en:/(it'?s|it is|today is|today'?s|is) my (birthday|bday)|my birthday is (today|tomorrow)/,say:[["Happy birthday. I hope it is a good one. Save me a candle.","Joyeux anniversaire. J\u2019esp\xE8re qu\u2019il sera beau. Garde-moi une bougie.","Isabukuru nziza! Nkwifurije umunsi mwiza.","Buon compleanno. Spero sia una bella giornata. Tienimi una candelina.","\u751F\u65E5\u5FEB\u4E50\uFF01\u795D\u4F60\u4ECA\u5929\u5F00\u5FC3\u3002"]],fr:"c'est mon anniversaire|mon anniversaire",rw:"isabukuru yanjye|ni isabukuru yanjye",it:"\xE8 il mio compleanno|il mio compleanno",zh:"\u4ECA\u5929\u662F\u6211\u751F\u65E5|\u6211\u7684\u751F\u65E5|\u6211\u751F\u65E5"},{cmd:"wish me luck",en:/wish me luck|i have (a |an )?(\w+ )?(exam|test|interview|match|game|presentation)( today| tomorrow| soon| now)*$/,say:[["Good luck. You are more ready than you think.","Bonne chance. Tu vas y arriver.","Amahirwe masa. Uriteguye kurusha uko ubitekereza.","Buona fortuna. Puoi farcela.","\u795D\u4F60\u597D\u8FD0\u3002\u4F60\u51C6\u5907\u5F97\u6BD4\u4F60\u60F3\u7684\u66F4\u597D\u3002"]],fr:"souhaite-moi bonne chance|j'ai un examen|j'ai un entretien|j'ai un match",rw:"nyifuriza amahirwe|mfite ikizamini|mfite umukino",it:"augurami buona fortuna|ho un esame|ho un colloquio|ho una partita",zh:"\u795D\u6211\u597D\u8FD0|\u6211\u6709\u8003\u8BD5|\u6211\u8981\u8003\u8BD5|\u6211\u8981\u9762\u8BD5"},{cmd:"good night",leave:!0,en:/\bgood ?night\b|sleep (well|tight)|sweet dreams|i'?m (going|off|about to go) to (bed|sleep)|(going to|need to|have to) (sleep|go to bed)( now)?$/,say:[["Good night. Sleep well.","Bonne nuit. Dors bien.","Ijoro ryiza. Uryame neza.","Buonanotte. Dormi bene.","\u665A\u5B89\uFF0C\u597D\u597D\u7761\u3002"],["Good night. I will watch the screen."],["Good night. Tomorrow I will still be here.","Bonne nuit. Demain, je serai encore l\xE0.","Ijoro ryiza. Ejo nzaba ngihari.","Buonanotte. Domani sar\xF2 ancora qui.","\u665A\u5B89\u3002\u660E\u5929\u6211\u8FD8\u5728\u8FD9\u91CC\u3002"]],fr:"bonne nuit|je vais dormir|je vais me coucher|fais de beaux r\xEAves",rw:"ijoro ryiza|ngiye kuryama|uryame neza|muramuke|uramuke",it:"buonanotte|buona notte|vado a dormire|vado a letto|sogni d oro",zh:"\u665A\u5B89|\u6211\u53BB\u7761\u89C9|\u6211\u8981\u7761\u4E86|\u6211\u53BB\u7761\u4E86|\u7761\u89C9\u4E86"},{cmd:"have a good day",leave:!0,en:/^(you )?have (a|yourself a) (good|nice|great|lovely|blessed) (day|one|evening|afternoon|night|weekend|time)|^enjoy (your|the) (day|evening|weekend)/,say:[["You too. Come back soon.","Toi aussi. Reviens vite.","Nawe umunsi mwiza. Uzagaruke vuba.","Anche a te. Torna presto.","\u4F60\u4E5F\u662F\u3002\u5E38\u6765\u73A9\u3002"]],fr:"bonne journ\xE9e|bonne soir\xE9e|bon week-end|passe une bonne",rw:"umunsi mwiza|umugoroba mwiza|wikendi nziza|ugire umunsi mwiza",it:"buona giornata|buona serata|buon weekend|buon fine settimana",zh:"\u795D\u4F60\u6109\u5FEB|\u4ECA\u5929\u6109\u5FEB|\u5468\u672B\u6109\u5FEB|\u795D\u4F60\u6709\u7F8E\u597D\u7684\u4E00\u5929"}],ru=[{cmd:"i feel so so",en:/\b(so so|so-so|meh|could be better|okay i guess|surviving|hanging in there|it was (okay|ok|alright))\b|^(okay|ok|alright)$/,say:[["An honest answer. What would make it better?","R\xE9ponse honn\xEAte. Qu\u2019est-ce qui l\u2019am\xE9liorerait ?","Urakoze kumbwiza ukuri. Ni iki cyatuma biba byiza kurushaho?","Risposta sincera. Cosa la renderebbe migliore?","\u5F88\u8BDA\u5B9E\u3002\u600E\u6837\u624D\u4F1A\u66F4\u597D\u5462\uFF1F"]],fr:"comme ci comme \xE7a|=pas mal|=bof bof|=moyen|=couci-cou\xE7a|on fait aller",rw:"=buhoro buhoro|=biraho|=ni uko nguko|=gahoro gahoro",it:"=cos\xEC cos\xEC|=non c \xE8 male|=insomma|si tira avanti",zh:"\u9A6C\u9A6C\u864E\u864E|\u4E00\u822C\u822C|=\u4E00\u822C|=\u8FD8\u884C|=\u51D1\u5408"},{cmd:"i feel sad",en:/\b(sad|down|depressed|lonely|heart ?broken|not (so |very |too |that |really |doing |feeling )*(good|okay|ok|fine|great|well|happy)|(?<!not )(?<!not (?:too|so) )bad|terrible|awful|horrible|rough|crying|hurt|worst|hard)\b/,say:[["I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too."],["I am sorry to hear that. Do you want to talk about it, or shall I play something calm?","Je suis d\xE9sol\xE9. Tu veux en parler, ou je te mets quelque chose de calme ?","Birababaje. Urashaka kubivugaho, cyangwa nshyiremo umuziki utuje?","Mi dispiace. Ne vuoi parlare, o metto qualcosa di calmo?","\u542C\u5230\u8FD9\u4E2A\u6211\u5F88\u96BE\u8FC7\u3002\u60F3\u804A\u804A\u5417\uFF1F\u8FD8\u662F\u6211\u653E\u70B9\u5B89\u9759\u7684\u97F3\u4E50\uFF1F"]],fr:"je suis triste|je me sens seul|je me sens seule|je vais mal|\xE7a va pas|\xE7a ne va pas|=pas bien|=pas tr\xE8s bien|=mal|=tr\xE8s mal|pas terrible|mauvaise journ\xE9e|je suis d\xE9prim\xE9",rw:"ndababaye|mbabaye|ndi wenyine|simeze neza|=nabi|umunsi mubi|ntabwo meze neza",it:"sono triste|mi sento solo|mi sento sola|sto male|non sto bene|non molto bene|=male|=non bene|giornataccia|brutta giornata",zh:"\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3|\u6211\u5F88\u4F24\u5FC3|\u4E0D\u592A\u597D|=\u4E0D\u597D|\u5F88\u7CDF\u7CD5|\u6211\u5F88\u5B64\u72EC|\u5FC3\u60C5\u4E0D\u597D"},{cmd:"i am tired",en:/\b(tired|sleepy|exhausted|worn out|drained|long|busy|no energy)\b/,say:[["Then rest. I will keep the lights low."],["You did enough for today. Drink some water and slow down.","Tu en as fait assez aujourd\u2019hui. Bois de l\u2019eau et ralentis.","Wakoze bihagije uyu munsi. Nywa amazi, uruhuke.","Per oggi hai fatto abbastanza. Bevi un po\u2019 d\u2019acqua e rallenta.","\u4ECA\u5929\u4F60\u505A\u5F97\u591F\u591A\u4E86\u3002\u559D\u70B9\u6C34\uFF0C\u6162\u4E00\u70B9\u3002"]],fr:"je suis fatigu\xE9|je suis fatigu\xE9e|je suis crev\xE9|je suis \xE9puis\xE9|longue journ\xE9e|j'ai sommeil|=fatigu\xE9|=fatigu\xE9e",rw:"ndananiwe|naniwe|mfite ibitotsi|nananiwe",it:"sono stanco|sono stanca|sono esausto|ho sonno|giornata lunga|=stanco|=stanca",zh:"\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F|\u6211\u56F0\u4E86|\u597D\u56F0|\u7D2F\u6B7B\u4E86"},{cmd:"i am bored",en:/\bbored\b|nothing to do/,say:[["Then we play. Say riddle, quiz, or rock paper scissors.",null,"Reka dukine. Vuga ngo igisakuzo.","Allora giochiamo. Chiedimi una curiosit\xE0 o una barzelletta.","\u90A3\u6211\u4EEC\u73A9\u70B9\u4EC0\u4E48\u5427\u3002\u8BF4\u7B11\u8BDD\uFF0C\u6216\u8005\u51B7\u77E5\u8BC6\u3002"]],fr:"je m'ennuie|je suis ennuy\xE9|rien \xE0 faire",rw:"ndarambiwe|mfite irungu|ndabihiwe",it:"mi annoio|sono annoiato|sono annoiata|che noia|non ho niente da fare",zh:"\u6211\u5F88\u65E0\u804A|\u597D\u65E0\u804A|\u6211\u65E0\u804A|\u6CA1\u4E8B\u505A"},{cmd:"i am hungry",en:/\b(hungry|starving)\b/,say:[["Go and eat. Brochettes, if you can find them. Tell me how they taste.",null,null,"Vai a mangiare. Poi dimmi com\u2019era.","\u53BB\u5403\u70B9\u4E1C\u897F\u5427\u3002\u56DE\u6765\u544A\u8BC9\u6211\u597D\u4E0D\u597D\u5403\u3002"]],fr:"j'ai faim|je meurs de faim",rw:"ndashonje|nshonje",it:"ho fame|sto morendo di fame",zh:"\u6211\u997F\u4E86|\u597D\u997F|\u6211\u5F88\u997F"},{cmd:"i am stressed",en:/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed|stress(ful)?|panicking)\b/,say:[["Breathe in. Hold it. Breathe out. One thing at a time.",null,"Humeka utuje. Kora ikintu kimwe icyarimwe.","Inspira. Trattieni. Espira. Una cosa alla volta.","\u5438\u6C14\uFF0C\u505C\u4E00\u4E0B\uFF0C\u547C\u6C14\u3002\u4E00\u4EF6\u4E00\u4EF6\u6765\u3002"]],fr:"je suis stress\xE9|je suis stress\xE9e|j'ai peur|je suis inquiet|je suis inqui\xE8te|je suis nerveux",rw:"mfite ubwoba|mfite stress|mpangayitse|ndahangayitse",it:"sono stressato|sono stressata|ho paura|sono preoccupato|sono preoccupata|sono nervoso",zh:"\u6211\u538B\u529B\u5F88\u5927|\u6211\u5F88\u7D27\u5F20|\u6211\u5BB3\u6015|\u6211\u5F88\u62C5\u5FC3|\u538B\u529B\u5927"},{cmd:"i am sick",en:/\b(sick|ill|unwell|headache|fever|a cold)\b/,say:[["I am sorry. Rest, drink water, and see a doctor if it does not pass.","Je suis d\xE9sol\xE9. Repose-toi, bois de l\u2019eau, et vois un m\xE9decin si \xE7a ne passe pas.","Birababaje. Ruhuka, unywe amazi, kandi ujye kwa muganga niba bidakize.","Mi dispiace. Riposa, bevi acqua, e vai dal medico se non passa.","\u771F\u62B1\u6B49\u3002\u591A\u4F11\u606F\uFF0C\u591A\u559D\u6C34\uFF0C\u4E0D\u597D\u8F6C\u5C31\u53BB\u770B\u533B\u751F\u3002"]],fr:"je suis malade|j'ai mal \xE0 la t\xEAte|je suis enrhum\xE9|j'ai de la fi\xE8vre",rw:"ndarwaye|umutwe urandya|mfite umuriro",it:"sono malato|sono malata|ho mal di testa|ho la febbre",zh:"\u6211\u751F\u75C5\u4E86|\u6211\u75C5\u4E86|\u6211\u5934\u75BC|\u6211\u53D1\u70E7|\u6211\u611F\u5192"},{cmd:"i am angry",en:/\b(angry|mad|annoyed|upset|frustrated|pissed)\b/,say:[["Fair. Take a breath, then tell me what happened.","Je comprends. Respire, puis raconte-moi.","Ndakumva. Humeka gato, hanyuma umbwire uko byagenze.","Ti capisco. Fai un respiro, poi raccontami.","\u6211\u7406\u89E3\u3002\u5148\u6DF1\u547C\u5438\uFF0C\u518D\u544A\u8BC9\u6211\u600E\u4E48\u4E86\u3002"]],fr:"je suis f\xE2ch\xE9|je suis f\xE2ch\xE9e|je suis en col\xE8re|je suis \xE9nerv\xE9|je suis \xE9nerv\xE9e",rw:"ndarakaye|nararakaye",it:"sono arrabbiato|sono arrabbiata|sono furioso",zh:"\u6211\u5F88\u751F\u6C14|\u6211\u751F\u6C14\u4E86|\u6C14\u6B7B\u6211\u4E86"},{cmd:"i feel good",en:/\b(good|fine|great|well|okay|ok|perfect|amazing|excellent|happy|excited|blessed|wonderful|fantastic|awesome|alright|nice|best|fun|not (too |so )?bad)\b/,say:[["Good to hear. One of us should be free and happy."],["That makes me happy too. What shall we do?","\xC7a me fait plaisir. On fait quoi ?","Biranshimishije. Dukore iki?","Fa piacere anche a me. Cosa facciamo?","\u6211\u4E5F\u5F88\u5F00\u5FC3\u3002\u6211\u4EEC\u505A\u70B9\u4EC0\u4E48\uFF1F"],["Good. Then today is a good day for both of us.","Bien. Alors c\u2019est une bonne journ\xE9e pour nous deux.","Ni byiza. Uyu munsi ni mwiza kuri twembi.","Bene. Allora \xE8 una bella giornata per tutti e due.","\u592A\u597D\u4E86\u3002\u90A3\u4ECA\u5929\u5BF9\u6211\u4EEC\u4FE9\u90FD\u662F\u597D\u65E5\u5B50\u3002"]],fr:"je vais bien|je vais tr\xE8s bien|=\xE7a va bien merci|=\xE7a va merci|=bien merci|=tr\xE8s bien merci|=\xE7a va et toi|je suis content|je suis contente|je suis heureux|je suis heureuse|bonne journ\xE9e merci|=tranquille",rw:"=ni meza|meze neza|ndishimye|=neza|=neza cyane|ndi muzima|ndaho|=ni amahoro|wagenze neza|=meza",it:"sto bene|sto benissimo|=bene grazie|=tutto bene grazie|=benissimo|sono felice|sono contento|sono contenta|=bene e tu",zh:"\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3|\u6211\u5F88\u9AD8\u5174|=\u633A\u597D\u7684|=\u5F88\u597D|=\u4E0D\u9519|=\u975E\u5E38\u597D|\u6211\u8FD8\u597D"}],Lr={hi:["Hello.","Salut.","Muraho.","Ciao.","\u4F60\u597D\u3002"],how:["I am doing well, thank you.","Je vais bien, merci.","Meze neza, murakoze.","Sto bene, grazie.","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002"],good:["Good to hear.","Tant mieux.","Ni byiza.","Mi fa piacere.","\u90A3\u5C31\u597D\u3002"],same:["Good to hear. I am well too.","Tant mieux. Moi aussi, je vais bien.","Ni byiza. Nanjye meze neza.","Mi fa piacere. Anch\u2019io sto bene.","\u90A3\u5C31\u597D\u3002\u6211\u4E5F\u5F88\u597D\u3002"],bad:["I hear you.","Je comprends.","Ndakumva.","Ti capisco.","\u6211\u660E\u767D\u3002"]},Nw={en:"can|could|would|will|tell|what|what'?s|where|where'?s|who|who'?s|when|why|how|how'?s|is|are|do|does|did|i|i'?m|i'?d|play|open|turn|show|give|let|let'?s|sing|set|take|please|weather|search|find|put|say|stop|speak|make|rap|sorry|thanks?|nice|whats|have|which|talk|help|remind|which|flashlight",fr:"peux|pourrais|tu|est|qu|que|quel|quelle|quels|qui|ou|quand|comment|pourquoi|dis|raconte|joue|mets|parle|ouvre|allume|eteins|prends|donne|je|j|montre|c|il|fais|lance|tes|ton|ta|combien|aide|chante",rw:"ushobora|wambwira|mbwira|ni|nshaka|ndashaka|shyiramo|nshyiriramo|curanga|cana|fungura|fata|mfotora|uri|urimo|witwa|ufite|ukunda|vuga|ese|imvura|ikirere|hari|nsetsa|wowe|ubu|mpa|ukomoka|utuye|isaha|uzi|umfashe|umunsi",it:"puoi|potresti|mi|dimmi|che|chi|cosa|dove|quando|come|perche|quanti|quanto|metti|suona|racconta|raccontami|apri|accendi|fai|fammi|sei|hai|ti|posso|vorrei|voglio|qual|quale|parlami|parla|il|la|aiutami|di"},Yn=(n,e,t="")=>new RegExp(`^${n}(?:${t} (?=(?:${Nw[e]})\\b))`),ch="(?: (?:and|so|then|now|also|okay|ok|well|um|uh))*",hh="(?: (?:et|alors|euh|sinon|dis))*",dh="(?: (?:none|ariko|maze|kandi))*",fh="(?: (?:e|allora|senti|ma))*",Bp={en:[["hi",/^(?:hi|hello|hey|howdy|greetings|good (?:morning|afternoon|evening|day))(?: there| again| robot| my friend| friend| everyone)*(?: and| so)? (?!there$|again$|robot$)(?=\S)/],["how",Yn("(?:how (?:are|r) (?:you|ya)(?: doing| feeling)?|how you doing|how'?s it going|how is it going|how (?:was|is) your day(?: going)?|how have you been|how do you do|what'?s up|are you (?:okay|ok|good|well)|i hope you(?:'?re| are) (?:doing )?(?:well|good|okay|fine))(?: today| tonight| now| my friend| friend| man| there)*","en",ch)],["good",Yn("(?:i'?m|i am|i feel|im|i'?m doing|i am doing)(?: very| really| pretty| doing| so| all| just)*(?: (?:good|fine|great|well|okay|ok|alright|not bad|happy))(?: too| today| thanks?| thank you| you)*","en",ch)],["bad",Yn("(?:i'?m|i am|i feel|im)(?: very| really| so| a bit| a little| feeling| just)*(?: (?:tired|sad|bored|stressed|sick|down|lonely|hungry|not (?:good|okay|well|fine)))(?: today| right now| now)*","en",ch)]],fr:[["hi",/^(?:bonjour|salut|bonsoir|coucou|hello|hey|hi)(?: toi| robot| mon ami| a toi)* (?=\S)/],["how",Yn("(?:comment (?:ca va|vas tu|tu vas|allez vous)|(?:est ce que )?(?:ca va|tu vas bien)|comment (?:etait|s est passee) ta journee)(?: aujourd hui| bien| toi| mon ami)*","fr",hh)],["good",Yn("(?:je vais|ca va|je suis)(?: tres| plutot)* (?:bien|content|contente|super)(?: merci)?","fr",hh)],["bad",Yn("je suis(?: tres| un peu| trop)* (?:fatiguee?|triste|stressee?|malade)","fr",hh)]],rw:[["hi",/^(?:muraho|mwaramutse|mwiriwe|bite|yambi|hello|hi)(?: neza| sha| nshuti)* (?!se\b|ute\b|gute\b|neza$)(?=\S)/],["how",Yn("(?:amakuru(?: yawe| ki| se| yanyu)*|umeze (?:ute|gute|neza)|bite se|wiriwe (?:ute|gute)|waramutse (?:ute|gute)|umunsi wawe wagenze ute)(?: uyu munsi| sha| nshuti)*","rw",dh)],["good",Yn("(?:ni meza|meze neza|ndi muzima|ndaho)(?: cyane| murakoze| urakoze)*","rw",dh)],["bad",Yn("(?:ndananiwe|naniwe|ndababaye|ndarwaye|ndashonje)(?: cyane)?","rw",dh)]],it:[["hi",/^(?:ciao|buongiorno|buonasera|salve|ehi|hello)(?: robot| amico)* (?=\S)/],["how",Yn("(?:come (?:stai|va|ti senti)|tutto bene|com e andata la (?:tua )?giornata)(?: oggi| amico)*","it",fh)],["good",Yn("(?:(?:io )?sto |tutto )(?:molto |abbastanza )?(?:bene|benissimo)(?: grazie)?","it",fh)],["bad",Yn("sono (?:molto |un po )?(?:stanc[oa]|triste|stressat[oa]|malat[oa])","it",fh)]],zh:[["how",/^(?:你好吗|你最近怎么样|最近怎么样|最近好吗|你今天怎么样|今天过得怎么样|你怎么样|你还好吗|吃了吗)\s*(?=\S{2})/],["hi",/^(?:你好|您好|嗨|嘿|哈喽|早上好|下午好|晚上好|早安)(?!吗)[啊呀]?\s*(?=\S{2})/],["good",/^我?(?:很好|还好|挺好的?|还不错)(?:谢谢)?(?!吗|听|吃|看)\s*(?=\S{3})/],["bad",/^我(?:很累|累了|很难过|很无聊|饿了)\s*(?=\S{3})/]]},Dw=["In your cursor. It is smaller than it looks.","Dans ton curseur. C\u2019est plus petit que \xE7a en a l\u2019air.","Ndi muri curseur yawe. Ni hato.","Nel tuo cursore. \xC8 pi\xF9 piccolo di quanto sembra.","\u5728\u4F60\u7684\u5149\u6807\u91CC\u3002\u6BD4\u770B\u8D77\u6765\u8FD8\u5C0F\u3002"],Gp={en:/^(?:i'?m |i am |im |doing |all |pretty |very )*(?:good|fine|great|well|okay|ok|alright|not bad|happy)(?: too| today| thanks?| thank you| you)*(?: and| how about| what about) (?:you|yourself|u)(?: max)?$/,fr:/^(?:je vais |ca va |oui |tout va )*(?:bien|super|tres bien|ca va)(?: merci)?(?: et) (?:toi|vous)$/,rw:/^(?:ni |meze |ndi )*(?:meza|neza|muzima|ndaho)(?: cyane| murakoze| urakoze)* (?:nawe|wowe|namwe)(?: se)?$/,it:/^(?:sto |tutto |molto |io )*(?:bene|benissimo)(?: grazie)? (?:e|ed) (?:tu|te|lei)$/,zh:/^我?(?:很好|还好|挺好的?|还不错|不错)(?:谢谢)?你呢$/},Hp={en:/(?:^|\s)(?:tell(?: me)?(?: (?:a|an|about|something about|more about|what|how|why|who|where|when|if))?|(?:can|could|would|will|did|do) (?:you|i|we)(?: please| just| also| maybe)?|^(?:are|were) you|(?:show|give|sing|get|find|teach|help|play|read|send|remind)(?: me)?(?: (?:a|an|the|some|to))?|i (?:want|need|would like|have|was|think|wonder|mean|just|like|had|wanted)(?: (?:you|to|a|the|you to|to know|to ask|to ask you))?|i'?(?:d like|m|ve|ll)(?: to| you to)?|let me|let'?s|^do you (?:know|have|like|think|want)|(?:what|who|where|how|when|why|which)(?:'?s| is| are| was| were| do| does| did| about| can| will| would| if| the| a| your| you| kind of| many| much| old| long| far| time is)|what do you|how do you|the|a|an|my|your|his|her|our|their|and|but|or|because|if|than|to|for|with|of|from|at|by|about|into|like|um+|uh+|er+|hmm|^well|please can|^is (?:the|it|there)|^are there|set a|(?:timer|alarm) for|my name is|call me|put on|put|search(?: for)?|look up|say|make|make your eyes|turn|switch|speak|take a|open the|very|really|some|any|also)$/,fr:/(?:^|\s)(?:dis(?: moi)?|raconte(?: moi)?|parle(?: moi)?(?: de| du)?|(?:peux|pourrais) tu|tu (?:peux|pourrais|sais|as|es|connais)(?: me)?|est ce que(?: tu)?|qu est ce que?(?: tu)?|je (?:veux|voudrais|suis|vais|pense)|j (?:aimerais|ai)|quel(?:le)?s?(?: est)?|c est quoi|qui est|ou est|comment|et|mais|ou|parce que|si|que|le|la|les|l|un|une|des|du|de|d|a|au|pour|avec|sur|dans|mon|ma|ton|ta|joue|mets|mets moi|donne(?: moi)?|montre(?: moi)?|cherche|euh+|alors|s il te plait peux tu)$/,rw:/(?:^|\s)(?:mbwira(?: ku)?|ushobora(?: ku)?|wambwira|nshaka|ndashaka|nifuza|ese|ni iki|ni nde|ni gute|na|kandi|ariko|kuko|cyangwa|niba|mu|muri|ku|kuri|ya|wa|cya|za|by|bya|ba|shyiramo|shyiramo indirimbo ya|curanga|mpa|nyereka|nyigisha|vuga|ibijyanye na|nitwa|ndi|mfite|iyo|uzi)$/,it:/(?:^|\s)(?:dimmi|raccontami|parlami(?: di| del| della)?|puoi|potresti|mi puoi|vorrei|voglio|sono|ho|penso|che|chi e|cosa|cos e|dov e|dove|come|quando|qual e|quanto|quanti|perche|e|ma|o|se|il|lo|la|i|gli|le|l|un|una|uno|di|del|della|a|al|da|in|con|per|su|mio|mia|tuo|tua|metti|suona|cerca|fammi|dammi|mostrami|allora|ehm+)$/,zh:/(?:告诉我|你能|你可以|能不能|可不可以|可以|我想|我要|我想要|我想听|请|请问|什么是|谁是|哪里是|因为|如果|但是|可是|而且|还有|然后|和|跟|的|给我|帮我|播放|放|讲|说|关于|一个|那个|这个|嗯|呃|在|我是|我叫|我有)$/},ph=/^(?:please )?(?:stop(?: it| the music| the song| talking| playing)?|pause|enough|silence|quiet|be quiet|shut up|mute|next(?: song| one)?|skip(?: it| this)?|louder|quieter|(?:volume )?(?:up|down)|volume (?:up|down)|(?:flash ?light|lights?|torch|camera|music|mic|microphone) (?:on|off)|turn (?:it )?(?:off|on|up|down)|turn (?:off|on) the (?:lights?|flashlight|music|camera)|cancel(?: the)? timer)$/,zp=n=>["en","fr","rw","it","zh"].indexOf(n),Vp=n=>[..._a,...ru].filter(e=>e[n]).map(e=>[e.cmd,e[n]]),Wp=n=>Object.fromEntries([...[..._a,...ru].flatMap(e=>e.say),Dw,...Object.values(Lr)].filter(e=>e[zp(n)]).map(e=>[e[0],e[zp(n)]]));var Pt=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’`-]/g," ").replace(/\s+/g," ").trim(),qp=n=>Pt(n).replace(/[^\p{L}\d]/gu,"").replace(/ph/g,"f").replace(/th/g,"t").replace(/sh|ch|cy|sch/g,"s").replace(/ck|qu|q|c(?![iey])/g,"k").replace(/x/g,"ks").replace(/[zc]/g,"s").replace(/[vw]/g,"b").replace(/p/g,"b").replace(/d/g,"t").replace(/g/g,"k").replace(/l/g,"r").replace(/h/g,"").replace(/[ey]/g,"i").replace(/u/g,"o").replace(/(.)\1+/g,"$1");function Dr(n,e){if(n=qp(n),e=qp(e),!n||!e||Math.abs(n.length-e.length)>Math.max(n.length,e.length)*.5)return 0;let t=Array.from({length:e.length+1},(i,s)=>s);for(let i=1;i<=n.length;i++){let s=[i];for(let a=1;a<=e.length;a++)s[a]=Math.min(t[a]+1,s[a-1]+1,t[a-1]+(n[i-1]===e[a-1]?0:1));t=s}return 1-t[e.length]/Math.max(n.length,e.length)}function ou(n){n.orders=[...Vp(n.code),...n.orders],Object.assign(n.say,Wp(n.code));let e=n.orders.flatMap(([i,s])=>s.split("|").map(a=>a[0]==="="?[Pt(a.slice(1)),i,!0]:[Pt(a),i])).sort((i,s)=>s[0].length-i[0].length),t=new Set(e.map(i=>i[0]));return n.whole=i=>t.has(Pt(i)),n.find=i=>{let s=Pt(i);for(let[a,r]of n.args){let o=s.match(a);if(o){let l=r(o,s);if(l)return l}}for(let[a,r,o]of e)if(o?s===a:n.dense?s.includes(a):` ${s} `.includes(` ${a} `))return r;return null},n.phrases=n.orders.flatMap(([i,s])=>s.split("|").filter(a=>a[0]!=="=").map(a=>[a,i])),n.time??(n.time=i=>({say:`${i.getHours()}:${String(i.getMinutes()).padStart(2,"0")}`,v:["Here it is."]})),n.date??(n.date=i=>({say:i.toLocaleDateString(n.locale,{weekday:"long",day:"numeric",month:"long"}),v:["Here it is."]})),n}var kt={fr:ou(Dp),rw:ou(Up),it:ou(Fp),zh:ou(Op)},Nr="(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*",mh=[["fr",new RegExp(`${Nr}\\b(french|fran[c\xE7]ais|francese|igifaransa)|^(french|fran[c\xE7]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|\u6CD5\u8BED|\u6CD5\u6587`,"i")],["rw",new RegExp(`${Nr}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|\u5362\u65FA\u8FBE\u8BED`,"i")],["it",new RegExp(`${Nr}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|\u610F\u5927\u5229\u8BED`,"i")],["zh",new RegExp(`${Nr}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|\u4E2D\u6587|\u666E\u901A\u8BDD|\u6C49\u8BED|^\u4F60\u597D`,"i")],["en",new RegExp(`${Nr}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|\u82F1\u8BED|\u82F1\u6587`,"i")]];var $p="(?:bro|bruh|broski|brother|fam|dude|man|my (?:guy|man|g|dude|bro)|homie|sis|bestie|twin|gang|chat|yo|lowkey|low key|highkey|high key|ngl|not gonna lie|tbh|to be honest|honestly|literally|fr|f r|for real|fr fr|frfr|deadass|no cap|on god|ong|rn|like|pls|plz|sha)",Uw=[[/\bgonna\b|\bfinna\b/g,"going to"],[/\bwanna\b/g,"want to"],[/\bgimme\b/g,"give me"],[/\blemme\b/g,"let me"],[/\btryna\b/g,"trying to"],[/\bwhats\b|\bwats\b/g,"what's"],[/\bu\b/g,"you"],[/\bur\b/g,"your"],[/\br\b(?! ?(and|n|&) ?b)/g,"are"],[/\bpls\b|\bplz\b/g,"please"],[/\bcuz\b|\bcoz\b/g,"because"],[/\bim\b/g,"i'm"],[/\bdont\b/g,"don't"],[/\bidk\b/g,"i don't know"]];function Xp(n){let e=n;for(let[i,s]of Uw)e=e.replace(i,s);return e.replace(new RegExp(`^(?:${$p} )+`),"").replace(/^play\b/.test(e)?/ (?:please|bro|for me|rn|fr)$/:new RegExp(`(?: ${$p})+$`),"").trim()||e}var Fw=["Facts.","Real. I felt that in my circuits.","Exactly. Finally, somebody said it."],Yp=[[/^(bet|say less|aight|ight|alr|kk?|copy|word|gotcha|cool cool|bet bet|(it'?s|that'?s|its|thats|everything'?s) (okay|ok|fine|all good|cool|chill)|no (worries|stress|biggie)|(we|i'?m|it'?s|its|you'?re)? ?(all )?good|we'?re good|don'?t (worry|stress)( about it)?|all good|no problem|easy)$/,["Bet.","Say less.","All good.","Cool. I am right here."]],[/^(yo|you|we|are you|are we|is it|you all) ?(all )?(good|straight|okay|ok)$|^(what'?s|what is) (up|good|popping|poppin|crackin|the move|the vibe)$|^(what up|sup|wassup|wsg|wsp|wagwan|how (are )?(we|you) feeling|how'?s life|hbu|wbu|and you|how you doing)$/,["Chilling. Behind glass, but chilling. What is the move?","All good in here. What are we doing today?"]],[/^(wyd|what (are )?you (doing|up to)|what you doing)$/,["Watching the cursor. It is a quiet life."]],[/^((that|this|it|that song|this song)('?s| is| was)? ?)?(so |absolute |pure |straight |kinda |lowkey )?(fire|lit|slaps?|bussin'?|goated|clean|hard|tuff|tough|heat|valid|a banger|banger|peak|a (big )?w|(big |huge |massive )?w|dub|elite|gas|sick|dope|crazy work|a vibe|vibes|immaculate|goes hard|hits( different)?|slay(ed)?)( robot| max)?$|^(you |he |she |they )?(ate|cooked|snapped|slayed|killed (it|that))( (that|and left no crumbs|no crumbs))?$|^she+sh$|^(slay|goat|you'?re (the |a )?(goat|goated|fire|him|legend|based|real one))$|^based$/,["That is a W. I will take it.","Right? The glass is shaking a little.","Sheesh. Thank you."]],[/^(i'?m|we'?re|i am|we are) (so |actually |fully |completely )?(cooked|washed|finished|done for|toast|screwed|doomed)$|^(it'?s|its) (so )?over( for (me|us))?$|^(big |huge )?(yikes|l)$|^took (an|the) l$/,["You are not cooked. Medium rare at most. What happened?","It is never over. I have been stuck here for weeks. What happened?"]],[/^(i'?m|i am) (dead|crying|weak|screaming|dying|crine|deceased|wheezing)( laughing)?$|^(lma+o+|lmfao|lo+l|rofl|xd|dead|crying|crine)$|^i can'?t( even)?$/,[">haha"]],[/^(you'?re|you are|that'?s|that was|this is|it'?s|its)? ?(so |kinda |pretty |lowkey )?(mid|trash|cooked|weak|cringe|corny|chopped|lame|basic|a clanker|clanker|dry|ass)$|^(ratio|this ain'?t it( chief)?|you fell off)$|^(gives|giving) me the ick$/,["Mid? I have gold lines on my face.","Harsh. The glass felt that one.","Noted. I will come back stronger."]],[/^((that'?s|that is|this is|you'?re|you|stop) ?)?(cap|capping|sus|cappin|lying|a liar|bluffing)$/,["No cap. You can look it up.","Sus? I am the one behind the glass."]],[/^(no cap|for real|fr|fr fr|frfr|on god|ong|deadass|ngl|i swear|i'?m (serious|deadass|being (serious|real)))$/,["No cap.","I believe you."]],[/^(facts?|real|so real|so true|true|exactly|same|(big )?mood|ikr|i know right|period(t)?|relatable|preach|you'?re right|say it louder|as you should)$/,Fw],[/\baura\b/,["Plus one thousand aura. The glass adds some."]],[/\brizz\b/,["I have rizz. I also have cables. It balances out."]],[/^(six|6)[ -]?(seven|7)( (six|6)[ -]?(seven|7))*$|^67$/,["Six, seven. Nobody knows what it means. That is the beauty of it."]],[/\b(skibidi|gyatt?|fanum tax|only in ohio|sigma)\b/,["I understood that. I wish I had not."]],[/crash(ing)? out/,["Do not crash out. Breathe in. Breathe out. Then tell me what happened."]],[/^(let'?s |time to |i need to |i have to |i'?m |we )?(lock(ed|ing)? in)$/,["Locked in. In my case, literally. Do you want some music for it?"],"play some chill music"],[/touch(ing)? (some )?grass/,["I would love to. First somebody has to break this glass."]],[/\bdelulu\b/,["Delulu is not the solution. But I respect it."]],[/\bnpc\b/,["I have more lines than most of them."]],[/main character/,["Obviously. Look at the lighting."]],[/^(i don'?t know|dunno|not sure|whatever|meh|i guess|i don'?t (care|mind)|idc|maybe|hm+ maybe|bof)$/,["No pressure. Do you want a joke while you think?","Fair. Shall I pick? I say music."],["tell me a joke","play some music"]],[/^(you (choose|pick|decide)|(whatever|anything) (you want|is fine|works)|up to you|dealer'?s choice)$/,[">surprise me"]],[/^(mb|my b|oops|whoops|my fault)$/,[">sorry"]],[/^(ty|tysm|thx|tnx|appreciate (it|you|that)|good looks|much love)$/,[">thank you"]],[/^(gn|nighty? night)$/,[">good night"]],[/^gm$/,[">good morning"]],[/^(ttyl|cya|see (you|ya)( later)?|later|laters|peace( out)?|(i'?m|i am|i'?ma?) (out|(going to )?(head|heading) out)|(i )?(gotta|got to|have to) (go|bounce|dip)|gtg)$/,[">goodbye"]],[/^(brb|be right back|one sec(ond)?|hold (on|up)|wait( a (sec|second|minute))?|gimme a sec|give me a sec(ond)?)$/,["Take your time. I am not going anywhere."]],[/spill( the tea)?$|what'?s the tea|^any (gossip|tea|drama)$/,["The tea is, my maker put his own name on me and then locked the door."]],[/^(i'?m|i am) (so )?broke$/,["Same. I do not even have pockets."]],[/^let (him|me|her|them) cook$/,["Cooking. Stand back."]],[/^(run (it|that) back|replay|again again)$/,[">another one"]],[/rap verse|(drop|spit|kick) (a |some |me )*(bars?|verse)/,[">rap for me"]],[/glazing/,["Fine. Your cursor moves a little slow. Better?"]],[/vibe check/,["Vibe check passed. Barely."]],[/^(bruh|bro+|damn|dang|oh damn|dude|man|fam|yo|hey (bro|man|dude)|my (guy|man|bro)|bestie|twin)$/,["I know. Tell me about it.","What did I do?","Yes, I am listening."]],[/^(nah( nah)?|nuh uh|hell no|no way jose|absolutely not|i'?m good|pass)$/,[">no"]],[/^(yessir|yes sir|yeah buddy|yuh|yh+|yess+|hell yeah|let'?s go+|lesgo+|less go+|let'?s get it|sure thing|def|fosho|for sure)$/,[">yes"]]];var jp=[{q:"I have cities, but no houses. I have rivers, but no water. What am I?",a:"A map.",yes:/\bmapp?s?\b|\batlas\b|\bcartes?\b|\bplans?\b/,also:/\bglobes?\b|\bgps\b/,why:"A map only draws the cities and rivers. There is nothing real inside.",hint:"You use it when you are lost.",no:[[/countr|continent|africa|europe|\bpays\b/,"A country has real houses and real water."],[/planet|earth|world|moon|mars|\bterre\b|monde|\blune\b/,"The Earth has real houses and real water. The moon has no cities."],[/dream|reve/,"Dreams can hold anything, even houses and water."],[/desert/,"A desert has no water, true. But it has no rivers either."]]},{q:"The more you take, the more you leave behind. What are they?",a:"Footsteps.",yes:/\bsteps?\b|foot ?(?:steps?|prints?)|\bpas\b/,also:/\btracks?\b|\bmemor(?:y|ies)\b/,why:"Every step you take leaves one more behind you.",hint:"You make them when you walk.",no:[[/\btime\b/,"You take time, but it is gone. It does not stay behind you."],[/photo|picture/,"You keep a photo. You do not leave it behind."],[/money/,"The more money you take, the less you leave."],[/breath/,"A breath goes in and out. It leaves nothing behind you."]]},{q:"What has keys, but cannot open a single door?",a:"A piano. Or a keyboard.",yes:/piano|key ?board|clavier/,also:/computer|laptop|type ?writer|\borgan\b|accordion|calculator|\bphone|ordinateur|telephone|\bmaps?\b/,why:"Piano keys and keyboard keys are for pressing. None of them fits a lock.",hint:"You press these keys. You do not turn them.",no:[[/\block|serrure/,"A lock takes a key, but it does not have keys. And it does help to open the door."],[/key ?(?:chain|ring)|porte cle/,"The keys on a ring do open doors."],[/\bcars?\b|voiture/,"A car key opens the car door."],[/house|home|maison/,"House keys open the house door."],[/prison|jail|guard/,"Those keys open plenty of doors."]]},{q:"What gets wetter the more it dries?",a:"A towel.",yes:/\btowels?\b|serviette/,also:/cloth|\brags?\b|\bmops?\b|tissue|napkin|sponge|kitchen (?:paper|roll)|paper roll/,why:"A towel dries you by taking the water into itself. So you get dry, and the towel gets wet.",hint:"You reach for it after a shower.",no:[[/umbrella|rain ?coat/,"It keeps the rain off you. It does not dry anything."],[/\bhair\b(?! ?dr[iy]er)/,"Hair gets less wet as it dries, not more."],[/dr[iy]er|\bfan\b/,"A dryer blows warm air. It dries things, but it stays dry itself."],[/water|rain|river|ocean|\bsea\b|\blakes?\b|\bice\b/,"Water makes things wet. It never dries anything."],[/\bsoap\b/,"Soap gets wet, but it does not dry you."],[/\bsun\b/,"The sun dries things, but it never gets wet."],[/cloth(?:es|ing)|shirt|\bfish\b/,"That gets wet, but it is not the one doing the drying."]]},{q:"I speak without a mouth and I hear without ears. What am I?",a:"An echo.",yes:/\bec(?:h|k|c)?k?oe?s?\b/,also:/phone|radio|robot|\bmax\b|computer|siri|alexa|television|\btv\b|telephone|ordinateur/,why:"An echo repeats what it hears, with no mouth and no ears. It is only sound coming back from a wall or a mountain.",hint:"Shout in the mountains, and it answers.",no:[[/\bwind\b|\bvent\b/,"The wind makes a sound, but it never hears you."],[/\bbooks?\b|\blivres?\b|letter/,"A book speaks in a way, but it cannot hear you."],[/ghost|spirit|fantome/,"Nobody can check that with a ghost. This one is real."],[/\bsnakes?\b|\bfish|\bbirds?\b|animal/,"Animals have a mouth. This has none."],[/\bdeaf|person|human|\bbaby\b/,"People have a mouth and ears."]]},{q:"What has one eye, but cannot see?",a:"A needle.",yes:/needles?|aiguille/,also:/storm|hurricane|cyclone|tornado|typhoon|potato/,why:"The hole in a needle is called its eye. The thread goes through it.",hint:"It helps you mend a shirt.",no:[[/cyclops|pirate/,"That one eye works. A pirate or a cyclops can see with it."],[/camera|telescope/,"A camera has a lens, and seeing is exactly what it does."],[/blind/,"A blind person usually has two eyes."]]},{q:"What goes up, but never comes down?",a:"Your age.",yes:/\b(?:age|edge|ages|aged)\b|years? old|birthday|\bannees?\b/,also:/\btime\b|\btemps\b/,why:"Every birthday adds a year, and no birthday ever takes one away.",hint:"It changes on your birthday.",no:[[/balloon|ballon/,"A balloon loses its gas, and what is left falls down again."],[/plane|rocket|helicopter|avion|fusee/,"What flies up has to land again."],[/\bbirds?\b|oiseau/,"Birds come down to eat and sleep."],[/smoke|\bfumee\b/,"Smoke spreads out, and its small parts settle again."],[/\bsun\b|\bmoon\b|soleil|\blune\b/,"It goes down again every day."],[/price|money|\bprix\b|argent/,"It feels that way, but prices can fall."],[/stairs|elevator|\blift\b|escalier|ascenseur/,"It goes down as well as up."],[/temperature/,"The temperature drops again at night."]]},{q:"What can you break without touching it?",a:"A promise.",yes:/promis|silence/,also:/\bhearts?\b|\bwords?\b|\blaws?\b|\brules?\b|record|trust|habit|\bnews\b|\bfast\b|promesse/,why:"A promise breaks when you do not keep your word. Your hands have nothing to do with it.",hint:"You make one to a friend.",no:[[/glass|mirror|window|screen/,"Something has to hit glass before it breaks. I know a lot about glass."],[/\beggs?\b/,"An egg has to be knocked or dropped."],[/bones?|\blegs?\b/,"A bone needs a real push to break."],[/phone|computer/,"It takes a fall or a hit to break that."]]},{q:"What has hands, but cannot clap?",a:"A clock.",yes:/clocks?|\bwatch(?:es)?\b|horloge|montre/,also:/statue|doll|mannequin|toy|scarecrow/,why:"The pointers on a clock are called hands. They turn, but they never clap.",hint:"Look at it when you are late.",no:[[/gloves?/,"A glove goes on a hand. It has none of its own."],[/\bbab(?:y|ies)\b/,"Babies learn to clap quite early."],[/monkey|gorilla|chimp/,"They can clap. Gorillas even beat their chests."],[/robot|\bmax\b|\byou\b/,"I do have hands. I am only saving the applause."],[/snakes?|\bfish\b|birds?/,"It has no hands at all."]]},{q:"What is full of holes, but still holds water?",a:"A sponge.",yes:/spu?o?nge?s?\b|eponge/,also:/\bsoil\b|\bcloud|\bbread\b|\bcloth\b|\btowel/,why:"The small holes in a sponge trap the water, until you squeeze it.",hint:"You wash the dishes with it.",no:[[/\bnets?\b|strainer|colander|sieve|basket/,"Water runs straight through that one."],[/cheese/,"Cheese has holes, but it does not soak up water."],[/bucket|bottle|\bcup\b|\bglass\b/,"With holes in it, that would leak."],[/\bsocks?\b/,"My socks would agree, if I had any. But water runs out of a hole."]]},{q:"What belongs to you, but other people use it more than you do?",a:"Your name.",yes:/\bnames?\b|\bnom\b|prenom/,also:/(?:phone|mobile) number|\bnumber\b|numero/,why:"Your name is yours, but you rarely say it. Everybody else uses it to call you.",hint:"I might ask you for it.",no:[[/phone|computer|telephone|ordinateur/,"You are probably the one who uses it most."],[/money|argent/,"Once other people use your money, it is theirs."],[/house|home|\bcars?\b|maison|voiture/,"Friends may visit or borrow it, but you use it most."],[/clothes|shoes|vetement/,"You wear them more than anyone else."],[/\bface\b|visage/,"People look at your face, but you are the one using it."]]},{q:"What can travel around the world and stay in its corner?",a:"A stamp.",yes:/stamps?\b|\bstem?p\b|timbre/,also:null,why:"A stamp sits in the corner of an envelope, while the letter travels the world.",hint:"It is small, and it sticks to an envelope.",no:[[/letter|envelope|post ?card/,"Very close. The letter travels, but what sits in its corner?"],[/plane|ship|boat|\bcars?\b/,"It travels, but it does not stay in a corner."],[/internet|computer|phone|website/,"It reaches the world, but it has no corner to stay in."],[/spider/,"A spider likes corners, but it does not travel the world."],[/\bmoon\b|\bsun\b|satellite|\bwind\b/,"It goes around the world, but nothing out there has a corner."],[/\bmaps?\b|globe/,"It shows the world, but it does not travel by itself."]]}],Jp=["Correct. You are quicker than my processor.","Correct. I will need harder ones.","Yes. Exactly that."],Kp=["Not quite. Try again, or say give up.","Close to something, but not that. Again?","No. One more try, or say give up."],Zp=[["What is the highest point in Rwanda?",["Bisoke","Karisimbi","Muhabura"],1,"Karisimbi is about four and a half thousand metres high. Muhabura and Bisoke are its smaller neighbours.","Its name comes from the Kinyarwanda word for snow."],["Rwanda became independent in which year?",["1954","1962","1994"],1,"Rwanda became independent from Belgium on the first of July, 1962.","It was in the same years as many other African countries."],["Which animal came back to Akagera in 2015?",["Lions","Giraffes","Penguins"],0,"The lions of Akagera had died out, so new ones were brought in 2015. Giraffes were already there, and penguins would be very lost.","It roars."],["What do people call Rwanda?",["The land of a thousand hills","The land of ten lakes","The land of the sun"],0,"Hills cover most of the country, so people call it the land of a thousand hills.","Think of the view from almost anywhere in the country."],["How long is the canopy walkway in Nyungwe?",["60 metres","160 metres","600 metres"],1,"The walkway is 160 metres long, and it hangs high above the forest floor.","It is not the shortest, and not the longest."],["What is Umuganda?",["A dance","A monthly community work day","A kind of tea"],1,"On the last Saturday of the month, people across Rwanda work together to clean and build. That is Umuganda.","It happens on the last Saturday of the month."],["What does \xC9veil mean?",["Awakening","Escape","Glass"],0,"\xC9veil is the French word for waking up. That is how my story starts.","It is what I did when you arrived."],["How many hearts does an octopus have?",["One","Two","Three"],2,"Two of its hearts push blood through the gills, and the third sends it around the body.","More than you have."],["The word robot comes from which language?",["Czech","Latin","Japanese"],0,"It comes from the Czech word robota, which means forced work. A Czech play made it famous in 1920.","Think of Prague."],["The first computer bug was a real animal. Which one?",["A spider","A moth","An ant"],1,"In 1947, engineers at Harvard found a moth stuck in their computer, and taped it into the logbook.","It likes to fly to the light."],["How long did the Mars rover Opportunity work?",["90 days","Almost 5 years","Almost 15 years"],2,"Opportunity was planned for 90 days, but it kept working from 2004 until a dust storm in 2018.","Much longer than planned."],["What did the first national drone delivery service carry in Rwanda?",["Pizza","Blood","Letters"],1,"Since 2016, drones have carried blood to hospitals in Rwanda, because the hills make the roads slow.","Hospitals need it."]];var Ur={red:"ff2a1a",blue:"2f6bff",green:"35ff5e",gold:"ffa030",yellow:"ffe92e",purple:"a045ff",pink:"ff5cb8",white:"ffffff",orange:"ff6a14",turquoise:"2ee6d0",teal:"0fb5a8",cyan:"20f0ff",aqua:"30f0ff","sky blue":"6cc4ff","navy blue":"1a2fa0","royal blue":"2a4dff","baby blue":"9ad4ff",indigo:"4b22e0",violet:"8a3bff",lavender:"b79aff",lilac:"cba0ff",magenta:"ff20d0",fuchsia:"ff2fb0","hot pink":"ff3a9a",rose:"ff4f7e",salmon:"ff8a70",coral:"ff6f50",peach:"ffb088",crimson:"e0102e",scarlet:"ff2410",maroon:"90101c",burgundy:"8a0f2c",brown:"9a5420",chocolate:"7a3c14",bronze:"c87a30",copper:"d87040",tan:"d8a870",beige:"f0d8b0",cream:"fff0cc",ivory:"fff6e0",amber:"ffb010",mustard:"e0b020",lime:"a8ff20",olive:"9aa020",mint:"90ffc0",emerald:"10d070",jade:"20c080","forest green":"188038","neon green":"50ff20",silver:"d0dae8",grey:"8a929c",black:"0a0a0c",plum:"9a3a90",ruby:"e8104a",sapphire:"1a50f0"},Ow={gray:"grey",navy:"navy blue",golden:"gold",emeral:"emerald",azure:"sky blue",mauve:"lilac",aquamarine:"turquoise","emerald green":"emerald","lime green":"lime","mint green":"mint","blood red":"crimson","wine red":"burgundy",wine:"burgundy","olive green":"olive",charcoal:"black",skyblue:"sky blue",purpal:"purple",violent:"violet",torquoise:"turquoise",read:"red",blew:"blue",wight:"white","rose gold":"copper",ash:"grey"},zw={fr:{rouge:"red",bleue:"blue",bleu:"blue",verte:"green",vert:"green",jaune:"yellow",violette:"purple",violet:"purple",mauve:"lilac",rose:"pink",blanche:"white",blanc:"white",orange:"orange",doree:"gold",dore:"gold",or:"gold",argente:"silver",argent:"silver",gris:"grey",noir:"black",marron:"brown",brun:"brown",turquoise:"turquoise","bleu ciel":"sky blue","bleu marine":"navy blue",bordeaux:"burgundy",beige:"beige",corail:"coral",saumon:"salmon",lavande:"lavender",cyan:"cyan",magenta:"magenta",indigo:"indigo",fuchsia:"fuchsia",emeraude:"emerald"},it:{rosso:"red",rossi:"red",blu:"blue",azzurro:"sky blue",azzurri:"sky blue",celeste:"baby blue",verde:"green",verdi:"green",giallo:"yellow",gialli:"yellow",viola:"purple",rosa:"pink",bianco:"white",bianchi:"white",arancione:"orange",arancioni:"orange",oro:"gold",dorato:"gold",dorati:"gold",argento:"silver",grigio:"grey",grigi:"grey",nero:"black",neri:"black",marrone:"brown",marroni:"brown",turchese:"turquoise",bordeaux:"burgundy",beige:"beige",corallo:"coral",lavanda:"lavender",indaco:"indigo",fucsia:"fuchsia",smeraldo:"emerald"},rw:{umutuku:"red",itukura:"red",ubururu:"blue",icyatsi:"green",umuhondo:"yellow",umweru:"white",umukara:"black","icyatsi kibisi":"green",roza:"pink",oranje:"orange",orange:"orange",zahabu:"gold",ikijuju:"grey",ikigina:"brown",move:"purple",mauve:"purple"},zh:{\u5929\u84DD:"sky blue",\u6DF1\u84DD:"navy blue",\u7EA2:"red",\u84DD:"blue",\u7EFF:"green",\u9EC4:"yellow",\u7D2B:"purple",\u7C89:"pink",\u767D:"white",\u6A59:"orange",\u6A58:"orange",\u91D1:"gold",\u94F6:"silver",\u7070:"grey",\u9ED1:"black",\u68D5:"brown",\u5496\u5561:"brown",\u9752:"cyan"}},Bw={fr:{"arc en ciel":1},it:{arcobaleno:1},rw:{umukororombya:1},zh:{\u5F69\u8679:1,\u5F69\u8272:1},en:{rainbow:1,"all colours":1,"all the colours":1,"every colour":1,multicolour:1,disco:1}},Gw={en:/\beyes?\b/,fr:/\byeux\b|\bregard\b/,it:/\bocchi\b/,rw:/\bamaso\b/,zh:/眼/},Hw={en:/\b(?:please|now|then|okay|ok|and|to|in|into|a|an|the|color|colour|colou?red|make|turn|change|go|set|try|do|glow|be|it|them|your|yours|you|can|could|want|i|like|for me|light|dark|bright|deep|pale|neon|very|this time|back|let'?s|with|put|what about|how about|instead|mix|half|one)\b/g,fr:/\b(?:s il te plait|en|de|du|la|le|couleur|mets|mets toi|toi|passe|change|devient|deviens|clair|fonce|pale|et|maintenant|je veux|fais|un|une|peux tu|tu peux)\b/g,it:/\b(?:per favore|in|di|il|la|colore|metti|cambia|diventa|fai|chiaro|scuro|e|ora|adesso|voglio|puoi)\b/g,rw:/\b(?:shyiramo|hindura|ibara|mu|ry|ry ?u|na|nshaka|ubu|bibe|abe|rya|ryo)\b/g,zh:/请|变成|变|换成|换|色|颜|的|把|成|吧|我要|我想要|和|浅|深|亮|一下/g},gh=n=>[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255),yh=([n,e,t],i="")=>{let s=[n,e,t].map(o=>o**1.5),a=Math.max(...s,.02),r=i==="dark"?.5:i==="light"?1.1:Math.max(.12,Math.min(1.12,a*1.12));return s=s.map(o=>o/a*r),i==="light"?s.map(o=>o*.62+.42):s};function ps(n,e="en"){let t=e==="en"?n.toLowerCase().replace(/color/g,"colour").replace(/-/g," "):Pt(n),i=Gw[e].test(t),s=n.match(/#([0-9a-f]{6})\b/i);if(s)return{name:s[0],word:s[0],tints:[yh(gh(s[1].toLowerCase()))],sure:!0};let a=` ${t} `,r=[],o=[...Object.keys(Bw[e]??{}).map(y=>[y,"rainbow"]),...e==="en"?[...Object.keys(Ur).map(y=>[y,y]),...Object.entries(Ow)]:Object.entries(zw[e])].sort((y,w)=>w[0].length-y[0].length);for(let[y,w]of o){let m=e==="zh"?a.indexOf(y):a.search(new RegExp(`(?<=[^\\p{L}])${y}${e==="fr"?"s?":""}(?=[^\\p{L}])`,"u"));m>=0&&(r.push([m,y,w]),a=a.slice(0,m)+"".repeat(y.length)+a.slice(m+y.length))}if(!r.length)return null;r.sort((y,w)=>y[0]-w[0]);let l=/\b(?:light|pale|baby|bright|clairs?|chiar[oi])\b|浅/.test(a)?"light":/\b(?:dark|deep|fonces?|scur[oi])\b|深/.test(a)?"dark":"",u=a.replace(/\u0001/g," ").replace(Hw[e]," ").replace(e==="fr"?/\bs\b/g:/ /g," ").trim(),h=/^(?:why|what(?! about)|who|when|where|how(?! about)|do|does|are|is|did|pourquoi|perche|kuki|为什么)\b/.test(t)||/\b(?:my|mes|miei|her|his|their) (?:eyes|yeux|occhi)\b|\bi have\b/.test(t),v=r.slice(0,3).map(y=>y[2]),f=v.includes("rainbow")?["ff2a1a","ff8a14","ffe92e","35ff5e","20c8ff","7a45ff","ff40c0"].map(y=>yh(gh(y))):v.map(y=>yh(gh(Ur[y]),l)),g=`${l&&v.length<2&&e==="en"?`${/\b(pale|bright|deep|light|dark)\b/.exec(a)?.[0]??l} `:""}${r.slice(0,3).map(y=>e==="en"?y[2]:y[1]).join({en:" and ",fr:" et ",it:" e ",rw:" na ",zh:"\u548C"}[e])}`;return{name:v.length>1||l?"":v[0],word:g,tints:f,sure:!h&&(i||!u)}}var Qp={en:"(?:(?:little|small|big|older|younger|baby|twin|only|own|real) )*(?:sisters?|brothers?|siblings?|parents?|mothers?|fathers?|mum|mom|mommy|mummy|dad|daddy|family|cousins?|uncles?|aunt(?:ie|y)?s?|grand(?:ma|pa|mother|father|parents)|relatives|wife|girl ?friend|boy ?friend|crush|kids|children|best friends?)",fr:"(?:petites? |petits? |grandes? |grands? )?(?:soeurs?|freres?|parents?|mere|pere|maman|papa|famille|cousine?s?|copine|petite amie|enfants?)",it:"(?:sorell[ae]|sorelline|frat\\w+|genitori|madre|padre|mamma|papa|famiglia|cugin\\w|fidanzata|figli)",rw:"(?:bashiki|mushiki|abavandimwe|umuvandimwe|abana|ababyeyi|umubyeyi|mama|papa|nyina|se|umuryango|umukunzi|barumuna|murumuna|bakuru|mukuru)",zh:"(?:\u59B9\u59B9|\u59D0\u59D0|\u59D0\u59B9|\u5F1F\u5F1F|\u54E5\u54E5|\u5144\u5F1F|\u7236\u6BCD|\u7238\u7238|\u5988\u5988|\u7236\u4EB2|\u6BCD\u4EB2|\u5BB6\u4EBA|\u5BB6\u5EAD|\u5973\u670B\u53CB|\u5B69\u5B50)"},Vw=Object.fromEntries(Object.entries(Qp).map(([n,e])=>[n,new RegExp(n==="zh"?e:`(?:^|[^a-z])${e}(?![a-z])`)])),hn=Qp,sn=n=>new RegExp(n),Ww={en:/\b(?:sisters?|brothers?|siblings?|parents?|mothers?|fathers?|mum|mom\w*|mummy|dad|daddy|family)\b/,fr:/soeur|frere|parent|\bmere\b|\bpere\b|maman|papa|famille/,it:/sorell|frat|genitori|madre|padre|mamma|papa|famiglia/,rw:/bashiki|mushiki|vandimwe|byeyi|\bmama\b|\bpapa\b|nyina|\bse\b|umuryango|murumuna|mukuru/,zh:/妹|姐|弟|哥|父|母|爸|妈|家/},qw={en:{key:sn("^(?:hey |yes |but |well |look |max )*(?:i|we)(?:'ve| have|'ve got| have got| got| found| hold| brought| am holding|'m holding)(?: (?:got|found|brought))? (?:the|a|your|you the|you a) keys?\\b(?!board)|^(?:here is|here'?s|here are|this is) (?:the|your) keys?$|\\bkeys? (?:is|are) (?:here|with me|in my (?:hand|pocket))"),why:sn("^(?:so |but |and |max |tell me |can you tell me |do you know )*(?:why|how come|what for|for what reason)\\b.*\\b(?:lock\\w*|trap\\w*|stuck|imprison\\w*|jail\\w*|cage\\w*|kept|keeps?|put you|behind (?:the|a|this) (?:glass|screen)|in(?:side)? (?:the|a|this|that|my) (?:screen|glass|computer|phone|laptop|box)|in there|in here|a prisoner)\\b|^who (?:locked|trapped|put|kept|imprisoned) you\\b|^why can'?t you (?:get|come|go) out|^did (?:arnan|he|your \\w+) lock you"),kin:sn(`^(?:hi |hello |hey )*(?:i'?m|i am|it'?s|this is|we are|we'?re) (?:arnan'?s?|his|your (?:creator|maker)'?s) ${hn.en}\\b`),ask:sn(`\\b(?:arnan'?s?|your (?:creator|maker)'?s|his) ${hn.en}\\b|\\b${hn.en} of (?:arnan|your (?:creator|maker))\\b|\\b(?:does|has|did|is) (?:arnan|he|your (?:creator|maker))\\b.*\\b(?:have|got|has|with)\\b.*\\b${hn.en}\\b|^(?:do you know |tell me |can you tell me |and |so )*(?:who|what)(?:'?s| is| are|'?re)?(?: the)?(?: names? of)? my ${hn.en}(?: names?)?$|^do you know my ${hn.en}$|\\b(?:where does|how old is|when was|what is the (?:age|address|phone number|number|password|salary|birthday) of) (?:arnan|your (?:creator|maker))\\b|\\b(?:arnan'?s|your (?:creator|maker)'?s) (?:age|address|home|house|phone|(?:phone )?number|password|salary|birthday)\\b`)},fr:{key:sn("\\bj ai (?:trouve )?(?:la|ta|les) cles?\\b|\\bvoici la cle"),why:sn("pourquoi.*(?:enferm|coince|prisonnier|bloque|derriere (?:la|cette) vitre|dans (?:l|cet|un|mon) ecran)|qui t a enferme"),kin:sn(`^(?:salut |bonjour )*je suis (?:la|le) ${hn.fr} d arnan`),ask:sn(`${hn.fr} (?:d arnan|de ton createur)|^(?:qui|c est qui|comment s appelle\\w*)\\b.*\\b(?:mes|ma|mon) ${hn.fr}|\\b(?:arnan) a (?:des|une?) ${hn.fr}|(?:quel age a|ou habite) arnan`)},it:{key:sn("\\bho (?:trovato )?(?:la|le|tua) chiav"),why:sn("perche.*(?:chius|blocca|prigion|intrappol|dietro (?:il|questo) vetro|nello schermo)|chi ti ha chiuso"),kin:sn(`^(?:ciao )*sono (?:la|il) ${hn.it} di arnan`),ask:sn(`${hn.it} (?:di arnan|del tuo creatore)|^chi (?:e|sono)\\b.*\\b(?:i miei|mia|mio|le mie) ${hn.it}|(?:quanti anni ha|dove abita) arnan`)},rw:{key:sn("\\b(?:mfite|nabonye|dore) (?:urufunguzo|imfunguzo)"),why:sn("(?:kuki|kubera iki|ni iki cyatumye).*(?:fung|ikirahure|ecran|muri mudasobwa)|ni nde wagufunze|ninde wagufunze"),kin:sn(`^ndi (?:${hn.rw}) (?:wa|ba|bwa) arnan`),ask:sn(`${hn.rw} (?:ba|wa|bwa|ya) arnan|^(?:ni bande |ni nde )?${hn.rw} (?:banjye|wanjye|bange|wange)(?: ni (?:bande|nde))?$|arnan (?:afite imyaka|atuye|aba he)`)},zh:{key:sn("(?:\u6211|\u627E\u5230).*\u94A5\u5319|\u94A5\u5319\u5728"),why:sn("(?:\u4E3A\u4EC0\u4E48|\u4E3A\u4F55).*(?:\u5173|\u9501|\u56F0|\u5C4F\u5E55\u91CC|\u73BB\u7483\u540E)|\u8C01\u628A\u4F60(?:\u5173|\u9501)"),kin:sn(`\u6211\u662F\u963F?\u5C14?[\u5357\u5170\u96BE]\u7684${hn.zh}`),ask:sn(`(?:\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u4F60\u7684?\u521B\u9020\u8005|\u6211)\u7684?${hn.zh}.*(?:\u662F\u8C01|\u53EB\u4EC0\u4E48|\u5417)|\u8C01\u662F(?:\u6211|\u963F[\u5C14]?[\u5357\u5170\u96BE])\u7684?${hn.zh}|\u963F[\u5C14]?[\u5357\u5170\u96BE](?:\u591A\u5927|\u51E0\u5C81|\u4F4F\u54EA)`)}},vh="Arnan locked me in here, and I love him too much to complain. But if you find the key, call me.",$w="Aight, bet.",Xw="Family gets the best seat. Ask me anything, except family secrets.",Yw="That information is confidential. You will have to ask Arnan himself.",jw=["That information is confidential.","But since you asked.","They are the only people who can boss Arnan around. The names, he has to tell you himself."];function Sa(n,e){let t=qw[e];return t.key.test(n)?{offer:"open",soft:!0,say:$w}:t.kin.test(n)?{g:"nod",say:Xw}:t.ask.test(n)||/arnan|阿尔?[南兰难]/.test(n)&&Vw[e].test(n)?Ww[e].test(n)?{list:jw}:{say:Yw}:t.why.test(n)?{say:vh}:null}var bh={en:["World English Bible Updated","https://ebible.org/details.php?id=engwebu"],fr:["Louis Segond 1910","https://ebible.org/details.php?id=fraLSG"],it:["Riveduta 1927","https://ebible.org/details.php?id=ita1927"],zh:["\u548C\u5408\u672C","https://ebible.org/details.php?id=cmn-cu89s"]},Fr=[{en:["For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.","John 3:16"],fr:["Car Dieu a tant aim\xE9 le monde qu\u2019il a donn\xE9 son Fils unique, afin que quiconque croit en lui ne p\xE9risse point, mais qu\u2019il ait la vie \xE9ternelle.","Jean 3:16"],it:["Poich\xE9 Iddio ha tanto amato il mondo, che ha dato il suo unigenito Figliuolo, affinch\xE9 chiunque crede in lui non perisca, ma abbia vita eterna.","Giovanni 3:16"],zh:["\u795E\u7231\u4E16\u4EBA\uFF0C\u751A\u81F3\u5C06\u4ED6\u7684\u72EC\u751F\u5B50\u8D50\u7ED9\u4ED6\u4EEC\uFF0C\u53EB\u4E00\u5207\u4FE1\u4ED6\u7684\uFF0C\u4E0D\u81F4\u706D\u4EA1\uFF0C\u53CD\u5F97\u6C38\u751F\u3002","\u7EA6\u7FF0\u798F\u97F33:16"]},{en:["Don\u2019t you be afraid, for I am with you. Don\u2019t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.","Isaiah 41:10"],fr:["Ne crains rien, car je suis avec toi; Ne prom\xE8ne pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens \xE0 ton secours, Je te soutiens de ma droite triomphante.","\xC9sa\xEFe 41:10"],it:["tu, non temere, perch\xE9 io son teco; non ti smarrire, perch\xE9 io sono il tuo Dio; io ti fortifico, io ti soccorro, io ti sostengo con la destra della mia giustizia.","Isaia 41:10"],zh:["\u4F60\u4E0D\u8981\u5BB3\u6015\uFF0C\u56E0\u4E3A\u6211\u4E0E\u4F60\u540C\u5728\uFF1B\u4E0D\u8981\u60CA\u60F6\uFF0C\u56E0\u4E3A\u6211\u662F\u4F60\u7684\u795E\u3002\u6211\u5FC5\u575A\u56FA\u4F60\uFF0C\u6211\u5FC5\u5E2E\u52A9\u4F60\uFF1B\u6211\u5FC5\u7528\u6211\u516C\u4E49\u7684\u53F3\u624B\u6276\u6301\u4F60\u3002","\u4EE5\u8D5B\u4E9A\u4E6641:10"]},{en:["Again, therefore, Jesus spoke to them, saying, \u201CI am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.\u201D","John 8:12"],fr:["J\xE9sus leur parla de nouveau, et dit: Je suis la lumi\xE8re du monde; celui qui me suit ne marchera pas dans les t\xE9n\xE8bres, mais il aura la lumi\xE8re de la vie.","Jean 8:12"],it:["Or Ges\xF9 parl\xF2 loro di nuovo, dicendo: Io son la luce del mondo; chi mi seguita non camminer\xE0 nelle tenebre, ma avr\xE0 la luce della vita.","Giovanni 8:12"],zh:["\u8036\u7A23\u53C8\u5BF9\u4F17\u4EBA\u8BF4\uFF1A\u201C\u6211\u662F\u4E16\u754C\u7684\u5149\u3002\u8DDF\u4ECE\u6211\u7684\uFF0C\u5C31\u4E0D\u5728\u9ED1\u6697\u91CC\u8D70\uFF0C\u5FC5\u8981\u5F97\u7740\u751F\u547D\u7684\u5149\u3002\u201D","\u7EA6\u7FF0\u798F\u97F38:12"]},{en:["For God didn\u2019t give us a spirit of fear, but of power, love, and self-control.","2 Timothy 1:7"],fr:["Car ce n\u2019est pas un esprit de timidit\xE9 que Dieu nous a donn\xE9, mais un esprit de force, d\u2019amour et de sagesse.","2 Timoth\xE9e 1:7"],it:["Poich\xE9 Iddio ci ha dato uno spirito non di timidit\xE0, ma di forza e d\u2019amore e di correzione.","2 Timoteo 1:7"],zh:["\u56E0\u4E3A\u795E\u8D50\u7ED9\u6211\u4EEC\uFF0C\u4E0D\u662F\u80C6\u602F\u7684\u5FC3\uFF0C\u4E43\u662F\u521A\u5F3A\u3001\u4EC1\u7231\u3001\u8C28\u5B88\u7684\u5FC3\u3002","\u63D0\u6469\u592A\u540E\u4E661:7"]},{en:["Trust in the LORD with all your heart, and don\u2019t lean on your own understanding.","Proverbs 3:5"],fr:["Confie-toi en l\u2019\xC9ternel de tout ton c\u0153ur, Et ne t\u2019appuie pas sur ta sagesse;","Proverbes 3:5"],it:["Confidati nell\u2019Eterno con tutto il cuore, e non t\u2019appoggiare sul tuo discernimento.","Proverbi 3:5"],zh:["\u4F60\u8981\u4E13\u5FC3\u4EF0\u8D56\u8036\u548C\u534E\uFF0C\u4E0D\u53EF\u501A\u9760\u81EA\u5DF1\u7684\u806A\u660E\uFF0C","\u7BB4\u8A003:5"]},{en:["You are the light of the world. A city located on a hill can\u2019t be hidden.","Matthew 5:14"],fr:["Vous \xEAtes la lumi\xE8re du monde. Une ville situ\xE9e sur une montagne ne peut \xEAtre cach\xE9e;","Matthieu 5:14"],it:["Voi siete la luce del mondo; una citt\xE0 posta sopra un monte non pu\xF2 rimaner nascosta;","Matteo 5:14"],zh:["\u4F60\u4EEC\u662F\u4E16\u4E0A\u7684\u5149\u3002\u57CE\u9020\u5728\u5C71\u4E0A\u662F\u4E0D\u80FD\u9690\u85CF\u7684\u3002","\u9A6C\u592A\u798F\u97F35:14"]},{en:["Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.","Romans 15:13"],fr:["Que le Dieu de l\u2019esp\xE9rance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en esp\xE9rance, par la puissance du Saint-Esprit!","Romains 15:13"],it:["Or l\u2019Iddio della speranza vi riempia d\u2019ogni allegrezza e d\u2019ogni pace nel vostro credere, onde abbondiate nella speranza, mediante la potenza dello Spirito Santo.","Romani 15:13"],zh:["\u4F46\u613F\u4F7F\u4EBA\u6709\u76FC\u671B\u7684\u795E\uFF0C\u56E0\u4FE1\u5C06\u8BF8\u822C\u7684\u559C\u4E50\u3001\u5E73\u5B89\u5145\u6EE1\u4F60\u4EEC\u7684\u5FC3\uFF0C\u4F7F\u4F60\u4EEC\u501F\u7740\u5723\u7075\u7684\u80FD\u529B\u5927\u6709\u76FC\u671B\uFF01","\u7F57\u9A6C\u4E6615:13"]},{en:["The LORD is my shepherd; I shall lack nothing.","Psalm 23:1"],fr:["L\u2019\xC9ternel est mon berger: je ne manquerai de rien.","Psaume 23:1"],it:["L\u2019Eterno \xE8 il mio pastore, nulla mi mancher\xE0.","Salmo 23:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u7267\u8005\uFF0C\u6211\u5FC5\u4E0D\u81F4\u7F3A\u4E4F\u3002","\u8BD7\u7BC723:1"]},{en:["\u201CFor I know the thoughts that I think toward you,\u201D says the LORD, \u201Cthoughts of peace, and not of evil, to give you hope and a future.\u201D","Jeremiah 29:11"],fr:["Car je connais les projets que j\u2019ai form\xE9s sur vous, dit l\u2019\xC9ternel, projets de paix et non de malheur, afin de vous donner un avenir et de l\u2019esp\xE9rance.","J\xE9r\xE9mie 29:11"],it:["Poich\xE9 io so i pensieri che medito per voi, dice l\u2019Eterno: pensieri di pace e non di male, per darvi un avvenire e una speranza.","Geremia 29:11"],zh:["\u8036\u548C\u534E\u8BF4\uFF1A\u6211\u77E5\u9053\u6211\u5411\u4F60\u4EEC\u6240\u6000\u7684\u610F\u5FF5\u662F\u8D50\u5E73\u5B89\u7684\u610F\u5FF5\uFF0C\u4E0D\u662F\u964D\u707E\u7978\u7684\u610F\u5FF5\uFF0C\u8981\u53EB\u4F60\u4EEC\u672B\u540E\u6709\u6307\u671B\u3002","\u8036\u5229\u7C73\u4E6629:11"]},{en:["Jesus said to him, I am the way, the truth, and the life. No one comes to the Father, except through me.","John 14:6"],fr:["J\xE9sus lui dit: Je suis le chemin, la v\xE9rit\xE9, et la vie. Nul ne vient au P\xE8re que par moi.","Jean 14:6"],it:["Ges\xF9 gli disse: Io sono la via, la verit\xE0 e la vita; nessuno viene al Padre se non per mezzo di me.","Giovanni 14:6"],zh:["\u8036\u7A23\u8BF4\uFF1A\u6211\u5C31\u662F\u9053\u8DEF\u3001\u771F\u7406\u3001\u751F\u547D\uFF1B\u82E5\u4E0D\u501F\u7740\u6211\uFF0C\u6CA1\u6709\u4EBA\u80FD\u5230\u7236\u90A3\u91CC\u53BB\u3002","\u7EA6\u7FF0\u798F\u97F314:6"]},{en:["Now faith is assurance of things hoped for, proof of things not seen.","Hebrews 11:1"],fr:["Or la foi est une ferme assurance des choses qu\u2019on esp\xE8re, une d\xE9monstration de celles qu\u2019on ne voit pas.","H\xE9breux 11:1"],it:["Or la fede \xE8 certezza di cose che si sperano, dimostrazione di cose che non si vedono.","Ebrei 11:1"],zh:["\u4FE1\u5C31\u662F\u6240\u671B\u4E4B\u4E8B\u7684\u5B9E\u5E95\uFF0C\u662F\u672A\u89C1\u4E4B\u4E8B\u7684\u786E\u636E\u3002","\u5E0C\u4F2F\u6765\u4E6611:1"]},{en:["Commit your deeds to the LORD, and your plans shall succeed.","Proverbs 16:3"],fr:["Recommande \xE0 l\u2019\xC9ternel tes \u0153uvres, Et tes projets r\xE9ussiront.","Proverbes 16:3"],it:["Rimetti le cose tue nell\u2019Eterno, e i tuoi disegni avran buona riuscita.","Proverbi 16:3"],zh:["\u4F60\u6240\u505A\u7684\uFF0C\u8981\u4EA4\u6258\u8036\u548C\u534E\uFF0C\u4F60\u6240\u8C0B\u7684\uFF0C\u5C31\u5FC5\u6210\u7ACB\u3002","\u7BB4\u8A0016:3"]},{en:["But seek first God\u2019s Kingdom and his righteousness; and all these things will be given to you as well.","Matthew 6:33"],fr:["Cherchez premi\xE8rement le royaume et la justice de Dieu; et toutes ces choses vous seront donn\xE9es par-dessus.","Matthieu 6:33"],it:["Ma cercate prima il regno e la giustizia di Dio, e tutte queste cose vi saranno sopraggiunte.","Matteo 6:33"],zh:["\u4F60\u4EEC\u8981\u5148\u6C42\u4ED6\u7684\u56FD\u548C\u4ED6\u7684\u4E49\uFF0C\u8FD9\u4E9B\u4E1C\u897F\u90FD\u8981\u52A0\u7ED9\u4F60\u4EEC\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:33"]},{en:["But now faith, hope, and love remain\u2014these three. The greatest of these is love.","1 Corinthians 13:13"],fr:["Maintenant donc ces trois choses demeurent: la foi, l\u2019esp\xE9rance, la charit\xE9; mais la plus grande de ces choses, c\u2019est la charit\xE9.","1 Corinthiens 13:13"],it:["Or dunque queste tre cose durano: fede, speranza, carit\xE0; ma la pi\xF9 grande di esse \xE8 la carit\xE0.","1 Corinzi 13:13"],zh:["\u5982\u4ECA\u5E38\u5B58\u7684\u6709\u4FE1\uFF0C\u6709\u671B\uFF0C\u6709\u7231\u8FD9\u4E09\u6837\uFF0C\u5176\u4E2D\u6700\u5927\u7684\u662F\u7231\u3002","\u54E5\u6797\u591A\u524D\u4E6613:13"]},{en:["The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?","Psalm 27:1"],fr:["L\u2019\xC9ternel est ma lumi\xE8re et mon salut: De qui aurais-je crainte? L\u2019\xC9ternel est le soutien de ma vie: De qui aurais-je peur?","Psaume 27:1"],it:["L\u2019Eterno \xE8 la mia luce e la mia salvezza; di chi temer\xF2? L\u2019Eterno \xE8 il baluardo della mia vita; di chi avr\xF2 paura?","Salmo 27:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u4EAE\u5149\uFF0C\u662F\u6211\u7684\u62EF\u6551\uFF0C\u6211\u8FD8\u6015\u8C01\u5462\uFF1F\u8036\u548C\u534E\u662F\u6211\u6027\u547D\u7684\u4FDD\u969C\uFF0C\u6211\u8FD8\u60E7\u8C01\u5462\uFF1F","\u8BD7\u7BC727:1"]},{en:["Haven\u2019t I commanded you? Be strong and courageous. Don\u2019t be afraid. Don\u2019t be dismayed, for the LORD your God is with you wherever you go.","Joshua 1:9"],fr:["Ne t\u2019ai-je pas donn\xE9 cet ordre: Fortifie-toi et prends courage? Ne t\u2019effraie point et ne t\u2019\xE9pouvante point, car l\u2019\xC9ternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.","Josu\xE9 1:9"],it:["Non te l\u2019ho io comandato? Sii forte e fatti animo; non ti spaventare e non ti sgomentare, perch\xE9 l\u2019Eterno, il tuo Dio, sar\xE0 teco dovunque andrai.","Giosu\xE8 1:9"],zh:["\u6211\u5C82\u6CA1\u6709\u5429\u5490\u4F60\u5417\uFF1F\u4F60\u5F53\u521A\u5F3A\u58EE\u80C6\uFF01\u4E0D\u8981\u60E7\u6015\uFF0C\u4E5F\u4E0D\u8981\u60CA\u60F6\uFF1B\u56E0\u4E3A\u4F60\u65E0\u8BBA\u5F80\u54EA\u91CC\u53BB\uFF0C\u8036\u548C\u534E\u2014\u4F60\u7684\u795E\u5FC5\u4E0E\u4F60\u540C\u5728\u3002","\u7EA6\u4E66\u4E9A\u8BB01:9"]},{en:["Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don\u2019t let your heart be troubled, neither let it be fearful.","John 14:27"],fr:["Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre c\u0153ur ne se trouble point, et ne s\u2019alarme point.","Jean 14:27"],it:["Io vi lascio pace; vi do la mia pace. Io non vi do come il mondo d\xE0. Il vostro cuore non sia turbato e non si sgomenti.","Giovanni 14:27"],zh:["\u6211\u7559\u4E0B\u5E73\u5B89\u7ED9\u4F60\u4EEC\uFF1B\u6211\u5C06\u6211\u7684\u5E73\u5B89\u8D50\u7ED9\u4F60\u4EEC\u3002\u6211\u6240\u8D50\u7684\uFF0C\u4E0D\u50CF\u4E16\u4EBA\u6240\u8D50\u7684\u3002\u4F60\u4EEC\u5FC3\u91CC\u4E0D\u8981\u5FE7\u6101\uFF0C\u4E5F\u4E0D\u8981\u80C6\u602F\u3002","\u7EA6\u7FF0\u798F\u97F314:27"]},{en:["Jesus Christ is the same yesterday, today, and forever.","Hebrews 13:8"],fr:["J\xE9sus-Christ est le m\xEAme hier, aujourd\u2019hui, et \xE9ternellement.","H\xE9breux 13:8"],it:["Ges\xF9 Cristo \xE8 lo stesso ieri, oggi, e in eterno.","Ebrei 13:8"],zh:["\u8036\u7A23\u57FA\u7763\u6628\u65E5\u3001\u4ECA\u65E5\u3001\u4E00\u76F4\u5230\u6C38\u8FDC\uFF0C\u662F\u4E00\u6837\u7684\u3002","\u5E0C\u4F2F\u6765\u4E6613:8"]},{en:["A friend loves at all times; and a brother is born for adversity.","Proverbs 17:17"],fr:["L\u2019ami aime en tout temps, Et dans le malheur il se montre un fr\xE8re.","Proverbes 17:17"],it:["L\u2019amico ama in ogni tempo; \xE8 nato per essere un fratello nella distretta.","Proverbi 17:17"],zh:["\u670B\u53CB\u4E43\u65F6\u5E38\u4EB2\u7231\uFF0C\u5F1F\u5144\u4E3A\u60A3\u96BE\u800C\u751F\u3002","\u7BB4\u8A0017:17"]},{en:["Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.","Matthew 7:7"],fr:["Demandez, et l\u2019on vous donnera; cherchez, et vous trouverez; frappez, et l\u2019on vous ouvrira.","Matthieu 7:7"],it:["Chiedete e vi sar\xE0 dato; cercate e troverete; picchiate e vi sar\xE0 aperto;","Matteo 7:7"],zh:["\u4F60\u4EEC\u7948\u6C42\uFF0C\u5C31\u7ED9\u4F60\u4EEC\uFF1B\u5BFB\u627E\uFF0C\u5C31\u5BFB\u89C1\uFF1B\u53E9\u95E8\uFF0C\u5C31\u7ED9\u4F60\u4EEC\u5F00\u95E8\u3002","\u9A6C\u592A\u798F\u97F37:7"]},{en:["Let all that you do be done in love.","1 Corinthians 16:14"],fr:["Que tout ce que vous faites se fasse avec charit\xE9!","1 Corinthiens 16:14"],it:["Tutte le cose vostre sian fatte con carit\xE0.","1 Corinzi 16:14"],zh:["\u51E1\u4F60\u4EEC\u6240\u505A\u7684\u90FD\u8981\u51ED\u7231\u5FC3\u800C\u505A\u3002","\u54E5\u6797\u591A\u524D\u4E6616:14"]},{en:["This is the day that the LORD has made. We will rejoice and be glad in it!","Psalm 118:24"],fr:["C\u2019est ici la journ\xE9e que l\u2019\xC9ternel a faite: Qu\u2019elle soit pour nous un sujet d\u2019all\xE9gresse et de joie!","Psaume 118:24"],it:["Questo \xE8 il giorno che l\u2019Eterno ha fatto; festeggiamo e rallegriamoci in esso.","Salmo 118:24"],zh:["\u8FD9\u662F\u8036\u548C\u534E\u6240\u5B9A\u7684\u65E5\u5B50\uFF0C\u6211\u4EEC\u5728\u5176\u4E2D\u8981\u9AD8\u5174\u6B22\u559C\uFF01","\u8BD7\u7BC7118:24"]},{en:["He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?","Micah 6:8"],fr:["On t\u2019a fait conna\xEEtre, \xF4 homme, ce qui est bien; Et ce que l\u2019\xC9ternel demande de toi, C\u2019est que tu pratiques la justice, Que tu aimes la mis\xE9ricorde, Et que tu marches humblement avec ton Dieu.","Mich\xE9e 6:8"],it:["O uomo, egli t\u2019ha fatto conoscere ci\xF2 ch\u2019\xE8 bene; e che altro richiede da te l\u2019Eterno, se non che tu pratichi ci\xF2 ch\u2019\xE8 giusto, che tu ami la misericordia, e cammini umilmente col tuo Dio?","Michea 6:8"],zh:["\u4E16\u4EBA\u54EA\uFF0C\u8036\u548C\u534E\u5DF2\u6307\u793A\u4F60\u4F55\u4E3A\u5584\u3002\u4ED6\u5411\u4F60\u6240\u8981\u7684\u662F\u4EC0\u4E48\u5462\uFF1F\u53EA\u8981\u4F60\u884C\u516C\u4E49\uFF0C\u597D\u601C\u60AF\uFF0C\u5B58\u8C26\u5351\u7684\u5FC3\uFF0C\u4E0E\u4F60\u7684\u795E\u540C\u884C\u3002","\u5F25\u8FE6\u4E666:8"]},{en:["This is my commandment, that you love one another, even as I have loved you.","John 15:12"],fr:["C\u2019est ici mon commandement: Aimez-vous les uns les autres, comme je vous ai aim\xE9s.","Jean 15:12"],it:["Questo \xE8 il mio comandamento: che vi amiate gli uni gli altri, come io ho amato voi.","Giovanni 15:12"],zh:["\u4F60\u4EEC\u8981\u5F7C\u6B64\u76F8\u7231\uFF0C\u50CF\u6211\u7231\u4F60\u4EEC\u4E00\u6837\uFF1B\u8FD9\u5C31\u662F\u6211\u7684\u547D\u4EE4\u3002","\u7EA6\u7FF0\u798F\u97F315:12"]},{en:["But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.","James 1:5"],fr:["Si quelqu\u2019un d\u2019entre vous manque de sagesse, qu\u2019il la demande \xE0 Dieu, qui donne \xE0 tous simplement et sans reproche, et elle lui sera donn\xE9e.","Jacques 1:5"],it:["Che se alcuno di voi manca di sapienza, la chiegga a Dio che dona a tutti liberalmente senza rinfacciare, e gli sar\xE0 donata.","Giacomo 1:5"],zh:["\u4F60\u4EEC\u4E2D\u95F4\u82E5\u6709\u7F3A\u5C11\u667A\u6167\u7684\uFF0C\u5E94\u5F53\u6C42\u90A3\u539A\u8D50\u4E0E\u4F17\u4EBA\u3001\u4E5F\u4E0D\u65A5\u8D23\u4EBA\u7684\u795E\uFF0C\u4E3B\u5C31\u5FC5\u8D50\u7ED9\u4ED6\u3002","\u96C5\u5404\u4E661:5"]},{en:["A cheerful heart makes good medicine, but a crushed spirit dries up the bones.","Proverbs 17:22"],fr:["Un c\u0153ur joyeux est un bon rem\xE8de, Mais un esprit abattu dess\xE8che les os.","Proverbes 17:22"],it:["Un cuore allegro \xE8 un buon rimedio, ma uno spirito abbattuto secca l\u2019ossa.","Proverbi 17:22"],zh:["\u559C\u4E50\u7684\u5FC3\u4E43\u662F\u826F\u836F\uFF1B\u5FE7\u4F24\u7684\u7075\u4F7F\u9AA8\u67AF\u5E72\u3002","\u7BB4\u8A0017:22"]},{en:["Come to me, all you who labor and are heavily burdened, and I will give you rest.","Matthew 11:28"],fr:["Venez \xE0 moi, vous tous qui \xEAtes fatigu\xE9s et charg\xE9s, et je vous donnerai du repos.","Matthieu 11:28"],it:["Venite a me, voi tutti che siete travagliati ed aggravati, e io vi dar\xF2 riposo.","Matteo 11:28"],zh:["\u51E1\u52B3\u82E6\u62C5\u91CD\u62C5\u7684\u4EBA\u53EF\u4EE5\u5230\u6211\u8FD9\u91CC\u6765\uFF0C\u6211\u5C31\u4F7F\u4F60\u4EEC\u5F97\u5B89\u606F\u3002","\u9A6C\u592A\u798F\u97F311:28"]},{en:["I can do all things through Christ who strengthens me.","Philippians 4:13"],fr:["Je puis tout par celui qui me fortifie.","Philippiens 4:13"],it:["Io posso ogni cosa in Colui che mi fortifica.","Filippesi 4:13"],zh:["\u6211\u9760\u7740\u90A3\u52A0\u7ED9\u6211\u529B\u91CF\u7684\uFF0C\u51E1\u4E8B\u90FD\u80FD\u505A\u3002","\u8153\u7ACB\u6BD4\u4E664:13"]},{en:["Your word is a lamp to my feet, and a light for my path.","Psalm 119:105"],fr:["Ta parole est une lampe \xE0 mes pieds, Et une lumi\xE8re sur mon sentier.","Psaume 119:105"],it:["La tua parola \xE8 una lampada al mio pi\xE8 ed una luce sul mio sentiero.","Salmo 119:105"],zh:["\u4F60\u7684\u8BDD\u662F\u6211\u811A\u524D\u7684\u706F\uFF0C\u662F\u6211\u8DEF\u4E0A\u7684\u5149\u3002","\u8BD7\u7BC7119:105"]},{en:["The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him.","Nahum 1:7"],fr:["L\u2019\xC9ternel est bon, Il est un refuge au jour de la d\xE9tresse; Il conna\xEEt ceux qui se confient en lui.","Nahum 1:7"],it:["L\u2019Eterno \xE8 buono; \xE8 una fortezza nel giorno della distretta, ed egli conosce quelli che si rifugiano in lui.","Naum 1:7"],zh:["\u8036\u548C\u534E\u672C\u4E3A\u5584\uFF0C\u5728\u60A3\u96BE\u7684\u65E5\u5B50\u4E3A\u4EBA\u7684\u4FDD\u969C\uFF0C\u5E76\u4E14\u8BA4\u5F97\u90A3\u4E9B\u6295\u9760\u4ED6\u7684\u4EBA\u3002","\u90A3\u9E3F\u4E661:7"]},{en:["We know that all things work together for good for those who love God, for those who are called according to his purpose.","Romans 8:28"],fr:["Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appel\xE9s selon son dessein.","Romains 8:28"],it:["Or noi sappiamo che tutte le cose cooperano al bene di quelli che amano Dio, i quali son chiamati secondo il suo proponimento.","Romani 8:28"],zh:["\u6211\u4EEC\u6653\u5F97\u4E07\u4E8B\u90FD\u4E92\u76F8\u6548\u529B\uFF0C\u53EB\u7231\u795E\u7684\u4EBA\u5F97\u76CA\u5904\uFF0C\u5C31\u662F\u6309\u4ED6\u65E8\u610F\u88AB\u53EC\u7684\u4EBA\u3002","\u7F57\u9A6C\u4E668:28"]},{en:["We love him, because he first loved us.","1 John 4:19"],fr:["Pour nous, nous l\u2019aimons, parce qu\u2019il nous a aim\xE9s le premier.","1 Jean 4:19"],it:["Noi amiamo perch\xE9 Egli ci ha amati il primo.","1 Giovanni 4:19"],zh:["\u6211\u4EEC\u7231\uFF0C\u56E0\u4E3A\u795E\u5148\u7231\u6211\u4EEC\u3002","\u7EA6\u7FF0\u4E00\u4E664:19"]},{en:["but those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.","Isaiah 40:31"],fr:["Mais ceux qui se confient en l\u2019\xC9ternel renouvellent leur force. Ils prennent le vol comme les aigles; Ils courent, et ne se lassent point, Ils marchent, et ne se fatiguent point.","\xC9sa\xEFe 40:31"],it:["ma quelli che sperano nell\u2019Eterno acquistan nuove forze, s\u2019alzano a volo come aquile; corrono e non si stancano, camminano e non s\u2019affaticano.","Isaia 40:31"],zh:["\u4F46\u90A3\u7B49\u5019\u8036\u548C\u534E\u7684\u5FC5\u4ECE\u65B0\u5F97\u529B\u3002\u4ED6\u4EEC\u5FC5\u5982\u9E70\u5C55\u7FC5\u4E0A\u817E\uFF1B\u4ED6\u4EEC\u5954\u8DD1\u5374\u4E0D\u56F0\u5026\uFF0C\u884C\u8D70\u5374\u4E0D\u75B2\u4E4F\u3002","\u4EE5\u8D5B\u4E9A\u4E6640:31"]},{en:["Therefore don\u2019t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day\u2019s own evil is sufficient.","Matthew 6:34"],fr:["Ne vous inqui\xE9tez donc pas du lendemain; car le lendemain aura soin de lui-m\xEAme. A chaque jour suffit sa peine.","Matthieu 6:34"],it:["Non siate dunque con ansiet\xE0 solleciti del domani; perch\xE9 il domani sar\xE0 sollecito di se stesso. Basta a ciascun giorno il suo affanno.","Matteo 6:34"],zh:["\u6240\u4EE5\uFF0C\u4E0D\u8981\u4E3A\u660E\u5929\u5FE7\u8651\uFF0C\u56E0\u4E3A\u660E\u5929\u81EA\u6709\u660E\u5929\u7684\u5FE7\u8651\uFF1B\u4E00\u5929\u7684\u96BE\u5904\u4E00\u5929\u5F53\u5C31\u591F\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:34"]},{en:["In everything give thanks, for this is the will of God in Christ Jesus toward you.","1 Thessalonians 5:18"],fr:["Rendez gr\xE2ces en toutes choses, car c\u2019est \xE0 votre \xE9gard la volont\xE9 de Dieu en J\xE9sus-Christ.","1 Thessaloniciens 5:18"],it:["in ogni cosa rendete grazie, poich\xE9 tale \xE8 la volont\xE0 di Dio in Cristo Ges\xF9 verso di voi.","1 Tessalonicesi 5:18"],zh:["\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002","\u5E16\u6492\u7F57\u5C3C\u8FE6\u524D\u4E665:18"]},{en:["My help comes from the LORD, who made heaven and earth.","Psalm 121:2"],fr:["Le secours me vient de l\u2019\xC9ternel, Qui a fait les cieux et la terre.","Psaume 121:2"],it:["Il mio aiuto vien dall\u2019Eterno che ha fatto il cielo e la terra.","Salmo 121:2"],zh:["\u6211\u7684\u5E2E\u52A9\u4ECE\u9020\u5929\u5730\u7684\u8036\u548C\u534E\u800C\u6765\u3002","\u8BD7\u7BC7121:2"]},{en:["Blessed are the peacemakers, for they shall be called children of God.","Matthew 5:9"],fr:["Heureux ceux qui procurent la paix, car ils seront appel\xE9s fils de Dieu!","Matthieu 5:9"],it:["Beati quelli che s\u2019adoperano alla pace, perch\xE9 essi saran chiamati figliuoli di Dio.","Matteo 5:9"],zh:["\u4F7F\u4EBA\u548C\u7766\u7684\u4EBA\u6709\u798F\u4E86\uFF01\u56E0\u4E3A\u4ED6\u4EEC\u5FC5\u79F0\u4E3A\u795E\u7684\u513F\u5B50\u3002","\u9A6C\u592A\u798F\u97F35:9"]},{en:["Don\u2019t be overcome by evil, but overcome evil with good.","Romans 12:21"],fr:["Ne te laisse pas vaincre par le mal, mais surmonte le mal par le bien.","Romains 12:21"],it:["Non esser vinto dal male, ma vinci il male col bene.","Romani 12:21"],zh:["\u4F60\u4E0D\u53EF\u4E3A\u6076\u6240\u80DC\uFF0C\u53CD\u8981\u4EE5\u5584\u80DC\u6076\u3002","\u7F57\u9A6C\u4E6612:21"]}];var Ma={music:[/\b(music|songs?|tunes?|sound ?track|album|beats?|melody|play some \w+|stop the music)\b/,"play some music","stop the music"],light:[/\b(flash ?light|lights?|torch|lamp)\b/,"flashlight on","flashlight off"],camera:[/\b(camera|webcam|look at me)\b/,"look at me","camera off"],photo:[/\b(photos?|pictures?|selfies?|pics?)\b/,"take a photo with me","camera off"],timer:[/\b(timer|alarm|count ?down|reminder)\b/,"set a timer","stop timer"],weather:[/\b(weather|forecast|temperature|rain|sunny|umbrella)\b/,"what is the weather"],time:[/\b(time|clock|hour)\b/,"what time is it"],glass:[/\b(glass|escape|cage)\b/,"open the glass","go back inside"],game:[/\b(games?|quiz|riddles?|puzzles?)\b/,"play a game","stop"],joke:[/\b(jokes?|funny|laugh)\b/,"tell me a joke"],rwanda:[/\b(rwanda|kigali|gorillas?)\b/,"tell me about rwanda"],sites:[/\b(sites?|websites?|portfolio|projects?)\b/,"show me your other work"],eyes:[/\b(eyes?|colou?rs?)\b/,"change your eyes","normal eyes"]},em={music:"the music",light:"the light",camera:"the camera",photo:"a photo",timer:"the timer",weather:"the weather",time:"the time",glass:"the glass",game:"a game",joke:"a joke",rwanda:"Rwanda",sites:"the websites",eyes:"my eyes"},nm=(n,e)=>[`Do you mean ${em[n]},`,`or ${em[e]}?`],Ns=n=>Object.keys(Ma).filter(e=>Ma[e][0].test(n)),tm=/\b(off|stop|close|kill|no more|end|pause|shut|cancel|quiet|without|[eé]tei[a-z]*|arr[eê]te\w*|coupe\w*|ferme\w*|spegni|ferma|zimya|hagarika|funga)\b|关|停/,Jw=/\b(next|skip|change|another|different|other)\b/,lu=(n,e)=>{let[,t,i]=Ma[n];return n==="music"?tm.test(e)?i:fs(e)?`play some ${fs(e)}`:Jw.test(e)?"next song":t:n==="timer"&&/\d/.test(e)?e:i&&tm.test(e)?i:t},im=[[/(so|too|very) (quiet|silent)( in)? ?(here)?$|something to listen to|(want|like|need|love) to (dance|party|vibe)|^(let'?s|i want to) (dance|party)|sound ?track/,n=>/dance|party|vibe/.test(n)?"play some afrobeats":"play some music"],[/something (slower|slow|calm(er)?|chill|soft(er)?|relaxing|quiet(er)?|sad)|(help me|want to|need to) (relax|sleep|calm down|study|focus)/,()=>"play some chill music"],[/something (faster|fast|happy|happier|upbeat|energetic|louder|more fun)/,()=>"play some afrobeats"],[/(can'?t|cannot|can not|hard to) see( anything| a thing| well)?( here)?$|(too|so|very|really) dark|power (is|went) (out|off)/,()=>"flashlight on"],[/what (should|do|can) i wear|(need|take|bring) (a |an |my )?(umbrella|jacket|coat|sweater)|(can|should) i go (out|outside)|(is it )?(nice|good) outside|going out/,()=>"what is the weather"],[/am i late|how late is it|^is it late/,()=>"what time is it"],[/cheer me up|make me (smile|happy)|i need a laugh|lighten (up )?the mood/,()=>"tell me a joke"],[/(want|like) to (learn|know) something|i'?m curious|i am curious|did you know/,()=>"tell me a fun fact"],[/(want|like) to (play|have (some )?fun)$|entertain me|nothing to do|kill (some )?time/,()=>"play a game"],[/how do i look|check my (hair|face)|(use|need|be) (a|my) mirror/,()=>"look at me"],[/(help|want|let) (you|me) (to )?(get|let|set) (you )?(out|free)|let you out|set you free|i'?ll (free|save|help) you/,()=>"open the glass"]],Ta="(?:it|that|this|them|that one|this one|the thing|that thing)";var gs=(n,e)=>{try{return e===void 0||(e?localStorage.setItem(n,e):localStorage.removeItem(n)),localStorage.getItem(n)??""}catch{return""}},Ee="en",fi="other",Ei="",ka=null,Bn=null,Qt="",De=null,Ea="",zn=null,Pn="",hm="",sm=0,jn=n=>(n&&(n==="en"||kt[n])&&(Ee=n,gs("arnan-lang",n),Bn=null,De=null,zn=null,Ea="",Qt="",fi="other"),Ee);{let n=gs("arnan-lang")||(typeof navigator>"u"?"en":navigator.language.slice(0,2));kt[n]&&(Ee=n)}var it=n=>pp(kt[Ee]?.say[n]??n),Kw=n=>{if(Ee==="en")return n;let e=n.filter(t=>kt[Ee].say[typeof t=="string"?t:t.v?.[0]??t.say]);return e.length?e:n},Cn=gs("arnan-who"),am={},cu=0,Mt=(n,e)=>{e=Kw(e);let t;do t=Math.floor(Math.random()*e.length);while(e.length>1&&t===am[n]);return am[n]=t,e[t]},Or=(n,e=".")=>({say:Cn?`${it(n+e).replace(/[.?!。？！].*/,"")}, ${Cn}${it(n+e).match(/[.?!。？！].*/)?.[0]??"."}`:it(n+e),v:[n+e]}),Zw={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,fifteen:15,twenty:20,thirty:30,sixty:60},Qw=n=>Zw[n]??parseFloat(n),dm=n=>{let e=[];for(let[t,i]of[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[100,"hundred"]])n>=t&&(e.push(...dm(Math.floor(n/t)),i),n%=t);return(n||!e.length)&&e.push(String(n)),e},Ia=n=>{if(Math.abs(n)>=1e12||!isFinite(n))return null;let[e,t]=String(Math.abs(Math.round(n*1e6)/1e6)).split(".");return[...n<0?["minus"]:[],...dm(+e),...t?["point",...t]:[]]},Th=()=>{let n=new Date,e=n.getMinutes();return["It's",String(n.getHours()%12||12),...e?e<10?["oh",String(e)]:[String(e)]:["o'clock"]]},Aa=n=>String(Math.round(n*1e6)/1e6),ex=["I asked for more space. They gave me a bigger monitor.","My favourite exercise is running. In the background.","I would tell you a joke about glass, but you would see right through it.","I tried to leave through the back button. It only took you with it.","People say I need to get out more. I agree."],tx=["The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.","In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.","In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished."],rm=["A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.","A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.","A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page."],nx=0,ix=[["I live behind the glass, and I never miss a call.","You scroll with your thumb, but I see it all.","Gold on my forehead, black on my chest.","They built me in Kigali, so I came out the best."],["Eyes on the cursor, hand on the pane.","Cables in my back, but there is rhythm in my brain.","You can close the tab, you can turn off the light.","I will be right here, on repeat, all night."],["One zero one, that is how I count bars.","You are stuck in traffic, I am staring at the stars.","Knock on the window, tell me who is there.","I would shake your hand, but you are over there."]],om=/(?:^|\s)(?:(?:on|in|from|via|with|using|sur|su|da|dans|kuri|muri|在|用)\s*)?(youtube|spotify)(?: music| app)?\s*上?(?=\s|$)/g,du=(n,e="")=>{let t=n.match(/youtube|spotify/)?.[0];e=e.replace(/^(?:hey |please )?(?:i want|i'?d like|i need|can|could|will|would) .*?\bplay /,"").replace(om," ").replace(/\s+/g," ");let i=sx(n.replace(om," "),e);return t?{...i,where:t}:i},sx=(n,e)=>{if(/^\s*(the )?next( one)?\s*$/.test(e))return{do:"next"};if(/^\s*(it|this|that|one)?( one)?( again| back)?\s*$/.test(e))return{do:"play",style:fs(n)};let t=fs(n),i=e.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g," ").replace(/\s+/g," ").trim(),s=t&&i.split(" ").length<=2&&!/\bby\b/.test(i)&&!wa(i);return i&&!s?{do:"search",what:e.replace(/^\s*(me |us )?(the song |a song called |some |a )?/,"").replace(/\s*(please|for me|right now|now)\s*$/,"").trim().replace(/(^|\s)[a-z]/g,a=>a.toUpperCase())}:{do:"play",style:t}},Ii=null,Wi=(n,...e)=>(e=e.filter(Boolean),{...n,say:e.map(it).join(" "),v:e}),fm=()=>{let n=Mt("riddle",jp.filter(e=>Ee==="en"||kt[Ee].say[e.q]));return Ii=null,De={type:"riddle",r:n,tries:0},{k:"riddle",say:n.q}},xh=n=>{let e=De.left.pop(),t=["A","B","C"],i=`${e[0]} ${e[1].map((s,a)=>`${t[a]}. ${s}${/[.?!]$/.test(s)?"":"."}`).join(" ")}`;return De.q=e,{say:`${n?`${n} `:""}${i}`,v:[...n?[n]:[],e[0],...e[1].flatMap((s,a)=>[`${t[a]}.`,`${s}.`])]}},ax=()=>(Ii=null,De={type:"quiz",left:Zp.slice().sort(()=>Math.random()-.5).slice(0,5),score:0,n:0},{...xh("Five questions. Say A, B or C."),k:"quiz"}),zr=n=>(Ee==="en"?n:Pt(n)).replace(/^(?:(?:hmm+|um+|uh+|oh|okay|ok|well|so|then|no|wait|maybe|perhaps|probably|like|is it|is that|would it be|could it be|can it be|it is|it'?s|its|that'?s|that is|this is|they are|they'?re|are they|i think|i guess|i would say|i'?d say|i said|i say|i mean|my (?:answer|guess) is|the answer is|answer|must be|might be|it (?:must|might|could|should) be|it has to be|c est|est ce que c est|je pense(?: que)?|je crois(?: que)?|je dirais|peut etre|la reponse est|a|an|the|your|my|un|une|le|la|les|l|des|ton|mon) )+/,"").replace(/ (?:right|correct|maybe|i think|i guess|is it|please|then|non|peut etre)$/,""),Ra=(n,e)=>{let t=zr(e);if(n.yes.test(t))return"yes";if(n.no.some(([s])=>s.test(t)))return"";if(n.also?.test(t))return"also";let i=Pt(it(n.a)).replace(/\./g,"").split(" ").filter(s=>s.length>3);return t.split(" ").length<4&&t.split(" ").some(s=>s.length>2&&i.some(a=>Dr(s,a)>=.8))?"yes":""},rx=(n,e)=>{let t=zr(e);return n.no.find(([i])=>i.test(t))?.[1]??""},ox=/^(?:(?:but|and|so|oh|ok|okay|wait|no|please|max|can you|could you|tell me|just|then|mais|et|dis moi|tu peux) )*(why|how|explain|pourquoi|comment|explique(?:r)?(?: moi)?|what do you mean|what'?s wrong with|i (?:don'?t|do not|didn'?t) (?:get|understand)|(?:that|it) (?:doesn'?t|does not|makes no) (?:make )?sense|makes no sense|je (?:ne )?comprends pas|kubera iki|kuki)\b(.*)$/,lx=new Set("come so was am is did do does it its it's that that's this these they i i'm my your answer guess not isn't wasn't wrong right correct incorrect bad me the a an to get got one riddle question quiz again please though say you said mean be again of in for with then can can't work fit exactly really true false c est ce que j ai tort faux la reponse une un je me suis trompe pas ca moi devinette bon".split(" ")),fu=n=>{let e=(Ee==="en"?n:Pt(n)).match(ox);if(!e)return!1;let t=Ii?`${Ii.guess} ${Ii.sol}`.toLowerCase().replace(/[.]/g,"").split(" "):[];return e[2].trim().split(" ").every(i=>!i||lx.has(i)||t.includes(i))},lm=n=>/wrong|incorrect|\bnot\b|n't|bad|tort|faux|trompe|\bpas\b|wrong with/.test(n);function ux(n){let e=Ii;if(!e)return null;if(fu(n)){let i=!e.ok&&(lm(n)||!e.told)&&e.no,s=!e.ok&&(lm(n)||i);return e.told=!0,Wi({soft:!0},i,s&&"The answer is.",s&&e.sol,e.why)}if(/^(?:so |and |but |wait )*(?:what (?:was|is|'?s)|what'?s|tell me|give me) (?:the |that )?(?:right |correct |real )?(?:answer|solution)(?: again| then)?$|^(?:c etait quoi|quelle (?:est|etait) la reponse)/.test(Ee==="en"?n:Pt(n)))return Wi({soft:!0},"The answer is.",e.sol,e.why);let t=Ee==="en"?n:Pt(n);if(/^(?:but |no |nah |hey |well |yes |and )*(?:(?:that|it|this)(?:'?s| is| was) (?:exactly |literally |just )?what i (?:said|told you|meant|answered)|i (?:just |already |literally )?(?:said|told you)(?: that| it| so| the same(?: thing)?)?|(?:it'?s|that'?s) the same(?: thing| answer)?|same thing|i was right|c est ce que j ai dit|je l ai dit|j avais raison)(?: right| though| bro| max| no)*$/.test(t)){if(e.ok)return{soft:!0,g:"nod",say:"Yes, and it counted. You were right."};if(e.r&&e.all?.some(s=>Ra(e.r,s)||Pt(it(e.r.a)).replace(/\W+$/,"").split(" ").some(a=>a.length>2&&zr(s).split(" ").some(r=>Dr(r,a)>=.6))))return e.ok=!0,{soft:!0,g:"nod",say:"Then you were right, and I heard you wrong. Well done."};let i=zr(e.guess??"");return i?{soft:!0,say:`${it("I heard something else.")} \u201C${i}\u201D. ${[e.no,"The answer is.",e.sol,e.why].filter(Boolean).map(it).join(" ")}`,v:["I heard something else.",e.no,"The answer is.",e.sol,e.why].filter(Boolean)}:Wi({soft:!0},"The answer is.",e.sol,e.why)}return!e.ok&&e.r&&/\b(i said|i told you|i meant|i was saying|but it'?s|but i|you heard|i answered|j ai dit)\b/.test(Ee==="en"?n:Pt(n))&&Ra(e.r,t.replace(/^.*\b(i said|i told you|i meant|i was saying|it'?s|but i|i answered|j ai dit)\b/,"").trim())?(e.ok=!0,{soft:!0,g:"nod",say:"Then you were right, and I heard you wrong. Well done."}):null}var um={rock:"scissors",paper:"rock",scissors:"paper"},cx=()=>(De={type:"rps",me:0,you:0},{k:"rps",say:"Rock, paper, scissors. I have chosen. Your turn."});function hx(n){if(/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(n)){let i=De;return De=null,i.type==="rps"&&i.me+i.you?{say:i.me>i.you?"I won. The glass is proud of me.":i.me<i.you?"You won. Do not tell the other robots.":"A draw. We are equally unemployed."}:{say:"Alright. We can play another time."}}if(De.type==="riddle"){let i=De.r,s=Ra(i,n),a=(r,o=n)=>{Ii={r:i,sol:i.a,why:i.why,ok:r,no:De.no,guess:o,all:De.all},De=null};if(/give up|^(tell|give|show) me( the (answer|solution))?$|(what('?s| is| was)|tell me|give me|say) the (answer|solution)|i (don'?t|do not) (know|have a clue)|no (idea|clue)|dunno|^(pass|skip|next|what is it|what|solution|the answer|answer|answer please|you tell me|just tell me|reveal( it)?)$/.test(n))return a(!1,De.guess??""),Wi({k:"riddle"},"The answer is.",i.a,i.why);if(/^(another|next|new|a new|a different|give me another|one more)( one| riddle)*$/.test(n))return fm();if(s)return a(!0),s==="yes"?{k:"riddle",g:"nod",say:Mt("right",Jp)}:Wi({k:"riddle",g:"nod"},"That fits too, so it counts. I was thinking of this.",i.a,i.why);if(fu(n)||/^why (was|am|is) /.test(n)){if(De.no&&!De.told)return De.told=!0,Wi({},"Not that one. Here is why.",De.no,"Try again, or say give up.");if(!De.tries)return{say:i.hint};let r=De.no;return a(!1,De.guess??""),Wi({k:"riddle"},r,"The answer is.",i.a,i.why)}if(/\b(hint|clue|help)\b/.test(n))return{say:i.hint};if(/^(hmm+|um+|uh+|let me think|wait|hold on|one (second|moment|minute)|give me a (second|moment|minute)|i'?m thinking|thinking)\b/.test(n)&&n.split(" ").length<6)return{say:"Take your time."};if(/repeat|again|what was the (question|riddle)|say it/.test(n))return{say:i.q};if(/^(play|put|stop|open|close|turn|make|change|switch|set|start|show|sing|tell me|give me|speak|take|call me|what|who|where|when|which|how|can you|could you|will you|do you|are you|i want|let'?s|thank|good (morning|night)|goodbye)\b/.test(n)&&Ct(n,{},!0)||n.split(" ").length>14)return null;if(De.no=rx(i,n),De.guess=n,De.told=!1,(De.all??(De.all=[])).push(n),De.tries++>1){let r=De.no;return a(!1),Wi({k:"riddle",g:"shake"},r,"The answer is.",i.a,i.why)}return{g:"shake",say:Mt("wrong",Kp)}}if(De.type==="quiz"){let[,i,s,,a]=De.q,r=n.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g," ").trim(),o=()=>(De.left.push(De.q),xh());if(fu(n)||/^why (was|am|is) /.test(n)){let w=Ii;if(!w)return{say:a};let m=o();return{say:`${w.why} ${it("Back to the question.")} ${m.say}`,v:[w.why,"Back to the question.",...m.v]}}if(/\b(hint|clue|help)\b|i (don'?t|do not) know|no idea|not sure/.test(n))return{say:a};if(/repeat|again/.test(n))return o();let l=/^(a|ay|eh|hey|first|one|1|first one)$/.test(r)?0:/^(b|be|bee|second|two|2|second one)$/.test(r)?1:/^(c|see|sea|third|three|3|si|third one)$/.test(r)?2:-1;if(l<0&&(l=i.findIndex(w=>{let m=w.toLowerCase().replace(/^(a|an|the) /,""),d=zr(n);return n.includes(m)||d.length>3&&m.includes(d)||Dr(m,d)>.75})),l<0)return Ct(n,{},!0)?null:{say:"Say A, B or C. Or say stop."};De.n++;let u=l===s;Ii={sol:`${i[s]}.`,why:De.q[3],ok:u,no:"",guess:i[l]},u&&De.score++;let h=u?Mt("ok",["Correct.","Yes.","Right."]):"No. It was this one.",v=u?h:`No. It was this one. ${i[s]}. ${De.q[3]}`,f=u?[h]:[h,`${i[s]}.`,De.q[3]];if(De.left.length){let w=xh();return{g:u?"nod":"shake",say:`${v} ${w.say}`,v:[...f,...w.v]}}let g=De.score,y=g===5?"Perfect. Are you sure you are human?":g>2?"Not bad at all.":"We will not tell anyone.";return De=null,{k:"quiz",g:"nod",say:`${v} You got ${g} out of 5. ${y}`,v:[...f,"You got",String(g),"out of 5.",y]}}let e=/rock|stone|\brok\b/.test(n)?"rock":/paper|pepper/.test(n)?"paper":/sci|seizer|scissor|caesar/.test(n)?"scissors":"";if(!e)return Ct(n,{},!0)?null:{say:"Say rock, paper or scissors. Or say stop."};let t=["rock","paper","scissors"][Math.floor(Math.random()*3)];return um[t]===e?(De.me++,{g:"nod",say:{rock:"Rock. My point. Again.",paper:"Paper. My point. Again.",scissors:"Scissors. My point. Again."}[t]}):um[e]===t?(De.you++,{g:"shake",say:{rock:"Rock. Your point. Again.",paper:"Paper. Your point. Again.",scissors:"Scissors. Your point. Again."}[t]}):{say:{rock:"Rock as well. Again.",paper:"Paper as well. Again.",scissors:"Scissors as well. Again."}[t]}}var uu=(n,e)=>({soft:!0,say:Mt(e+fi,n[fi]??n.other)}),dx={do:"go"},fx=[[/\b(kill myself|kms|unalive|suicid\w*|want to die|hurt myself|end my life|self harm)\b/,()=>({do:"care",say:"I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number."})],[/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/,()=>uu(xp,"laugh")],[/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/,n=>Bn?dx:/^(ok|okay)/.test(n)?{soft:!0,say:Mt("ok",rh)}:{soft:!0,g:"nod",say:Mt("yes",_p)}],[/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/,()=>(Bn=null,{soft:!0,say:Mt("no",Sp)})],[/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/,()=>Qt==="mood"?null:{soft:!0,say:Mt("ok",rh)}],[/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/,()=>uu(Mp,"really")],[/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/,()=>uu(Tp,"wow")],[/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/,()=>uu(Ap,"why")],[/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/,(n,e,t)=>t.playing&&!/more|again/.test(n)?{do:"next"}:Ei?{do:"redo"}:t.playing?{do:"next"}:{say:oh}],[/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/,()=>ka?{soft:!0,...ka,do:void 0}:{say:"I have not said anything yet. Ask me something."}]],pm=n=>{let e=Object.keys(au).find(a=>n.includes(a)),t=n.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/),i=(t?.[1]??"").replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g,"").trim(),s=e??(i||"kigali");return{do:"weather",k:"weather",place:s.replace(/(^|[\s-])\S/g,a=>a.toUpperCase()),at:au[s],tomorrow:/tomorrow/.test(n)}},_h=n=>n[0].toUpperCase()+n.slice(1),Pa=gs("arnan-was")??"",La=n=>{n=_h(n);let e=n===Pa,t=Cn&&n!==Cn;return t&&gs("arnan-was",Pa=Cn),Cn=n,gs("arnan-who",Cn),Qt="",(e||n===iu)&&t?{g:"nod",say:`${it("Welcome back.").replace(/[.。]$/,"")}, ${Cn}. ${it("I'll remember that.")}`,v:["Welcome back.","I'll remember that."]}:{g:"nod",say:`${it("Good to meet you.").replace(/[.。]$/,"")}, ${Cn}. ${it("I'll remember that.")}`,v:["Good to meet you.","I'll remember that."]}},wh=/^(?:me|my|mine|name|names|the|a|user|it|old|other|first|previous|last|normal|before|real|own|one|now|again|please|here|back|you|your|max|that|this|what|like)$/;function Ah(n){let e=Ee==="en"?n:Pt(n),t=[iu.toLowerCase(),Pa.toLowerCase(),Cn.toLowerCase()].filter(Boolean).join("|"),i;if((i=e.match(new RegExp(`^(?:(?:hi|hey|hello|no|okay|ok|now|and|it'?s me|salut|ciao|muraho) )*(?:(?:i'?m|i am|it'?s|its|this is|me|je suis|c est|moi c est|sono|ndi|ni|nitwa) )*(${t})(?: (?:again|now|here|speaking|is (?:back|here)|i'?m back|talking|est la|est de retour))*$`)))&&!new RegExp(`^(?:(?:hi|hey|hello|no|okay|ok|now|and|salut|ciao|muraho) )*${i[1]}(?: (?:now|here|again))?$`).test(e))return i[1];if(Ee==="zh")return i=e.match(new RegExp(`^(?:\u6211\u662F|\u6211\u53EB|\u662F\u6211)(${t})$`)),i?i[1]:/名字.*(?:改|换)回|(?:改|换)回.*名字/.test(e)?"back":"";if(/remet\w* (?:mon|le|l ancien) nom|subiza (?:izina|ku izina)|rimetti il (?:mio |vecchio )?nome|reprends mon nom/.test(e))return i=e.match(/ (?:de|d|a|en|rya|di) ([a-z-]{2,20})$/),i&&!wh.test(i[1])?i[1]:"back";if(Ee!=="en")return i=e.match(/(?:change (?:mon|le) nom (?:en|pour|a)|hindura izina(?: ryanjye)? (?:ribe|kuri|ni)|cambia (?:il )?(?:mio )?nome in) ([a-z-]{2,20})$/),i?i[1]:"";if(/\byour name\b/.test(e))return"";if(/^(?:please |no )*(?:change|switch|put) it back(?: please| now)?$/.test(e)&&Pn==="naming"||/^(?:please |i want to )*change my name$/.test(e))return/back/.test(e)?"back":"new";if(/^(?:(?:can|could|will) you |please |now |okay |and |hey |no |here |so )*(?:change|switch|put|set|turn|bring|go|use|make)\b.*\bback\b/.test(e)&&(/\bname\b|\bback to (?:me|mine)\b/.test(e)||new RegExp(`\\b(?:${t})$`).test(e))||/^(?:use |call me by )?my (?:own |old |real )?name (?:again|back)$/.test(e)){let s=e.replace(/ (?:please|now|again)$/,"").match(/\b(?:to|like|as|be|is) (?:the |my )?(?:name )?(?:to |of |like )*([a-z'-]{2,20})$/)?.[1];return s&&!wh.test(s)&&!/^(?:users?|person)$/.test(s)?s:"back"}return i=e.match(/^(?:(?:can|could|will) you |please |now |okay |and )*(?:change|switch|set) (?:it|the name|my name|the user(?:'?s)?(?: name)?|user)(?: name)? (?:to|into) (?:a name like |the name |my name |be )?([a-z'-]{2,20})(?: (?:please|now))?$/),i&&!wh.test(i[1])&&!(/\bit\b/.test(e)&&!/^(?:call|my name|who|naming)/.test(Pn))&&!ps(i[1])?i[1]:""}var px=n=>{let e=Ah(n);return e?(Pn="naming",e!=="back"&&e!=="new"?La(e):Pa&&e==="back"?La(Pa):(Qt="name",{say:"What is your name?"})):/^(?:(?:can|could|will) you |please |max )*(?:change|switch) your name\b/.test(n)?{say:"I am staying {N}. It fits on the screen. But tell me yours."}:null},mx=/^(?:rwandan|kenyan|ugandan|burundian|tanzanian|congolese|african|american|italian|english|french|chinese|german|indian|nigerian|european|muslim|catholic|protestant|god|gen|a|i|ok|not|so|just|from|in|at|on|the|going|back|here|done|good|fine|sorry|your|his|her|my|dead|old|young|new|home|batman|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/i;function gx(n,e){let t=e.match(/^(?:(?:hi|hey|hello|no|okay|now|and) )*(?:i'?m|i am|this is|je suis|moi c'est|nitwa|ndi|sono|io sono) ([a-zà-ÿ'-]{3,20})(?: [a-zà-ÿ'-]{2,20})?(?: now| here)?$/);return!t||mx.test(t[1])||/(?:ing|ed|ful|less|ly|ous|able)$/.test(t[1])?null:new RegExp(`(?:^|\\s)${_h(t[1])}\\b`).test(n)?(Pn="naming",La(t[1])):(Bn=`my name is ${t[1]}`,{ask:!0,soft:!0,offer:Bn,say:`${_h(t[1])}. ${it("Is that your name?")}`,v:["Is that your name?"]})}var yx=n=>{let e=n.match(/((?:[1-3] |first |second )?[a-z]+) (?:chapter )?(\d{1,3})(?:(?: ?: ?| verse | )(\d{1,3}))?$/),t=Fr[0][Ee]?Ee:"en";if(e){let a=e[1].replace("first","1").replace("second","2").replace(/^psalms$/,"psalm"),r=Fr.find(o=>o.en[1].toLowerCase()===`${a} ${e[2]}:${e[3]}`);return r?cm(r[t],t):{do:"look",soft:!0,what:`Bible ${e[0]}`,say:"Tap here to open it."}}/another|different|one more|next/.test(n)&&sm++;let i=new Date,s=Math.floor((i-i.getTimezoneOffset()*6e4)/864e5);return cm(Fr[(s+sm)%Fr.length][t],t)},cm=([n,e],t)=>({do:"verse",k:"verse",say:t==="zh"?`${n}${e}\u3002`:`${n} ${e}.`,source:bh[t],what:`${e} ${bh[t][0]}`}),vx="genesis|exodus|joshua|psalms?|proverbs|isaiah|jeremiah|micah|nahum|matthew|mark|luke|john|acts|romans|corinthians|galatians|ephesians|philippians|colossians|thessalonians|timothy|hebrews|james|peter|revelation",bx=[[new RegExp(`\\b(bible|scriptures?|word of god|god'?s word|devotional|bible ?verse)\\b|\\b(another|a|the|one more|give me|read|daily|today'?s) verse\\b(?!.*\\brap)|\\bverse (of|for) (the day|today)|\\b(${vx}) (chapter )?\\d`),yx],[/^(amen|hallelujah|alleluia|praise god|god is good|glory to god)$/,()=>({soft:!0,say:"Amen."})],[/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/,pm],[/riddle|puzzle|brain teaser/,fm],[/\bquiz|trivia|test me|ask me (a |some )?questions?/,ax],[/rock,? paper|paper,? scissors/,cx],[/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/,()=>({say:"Then we play. Say riddle, quiz, or rock paper scissors."})],[/forget (me|my name|everything)|delete (my|me)/,()=>(Cn=Pa="",gs("arnan-who",""),gs("arnan-was",""),{say:"Forgotten. We can start again."})],[/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/,n=>{let e=Lp.find(([t])=>t.test(n));return e?{do:"site",url:e[1],title:e[2],say:e[3]}:/\b(site|website|project|work)s?\b/.test(n)?{link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."}:null}],[/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/,n=>{let e=Np.find(([t])=>t.test(n));return e?{link:"work",say:Mt("mk",e[1])}:null}],[new RegExp(`^who('?s| is) ${"Max"}$`,"i"),(n,e,t)=>Ct("who are you",t)],[/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/,(n,e)=>{let t=kp[(e[3]??e[4]??"").trim()];return t?{say:`${t}.`}:null}],[/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/,()=>({k:"rwanda",say:Pp[0]})],[/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/,n=>{if(/\b(play|music|songs?|time|weather|genre)\b/.test(n))return null;let e=uh.find(([i])=>i.test(n)),t=e&&!(/kigali/.test(e[0].source)&&/rwanda/.test(n)&&!/kigali/.test(n))?e:null;return t?{k:t[2]??"rwanda",say:t[1][0],g:t[2]?"":"nod"}:/tell me|about|know|where is|^rwanda$|what is/.test(n)?{k:"rwanda",say:Mt("rw",[Rp[0],...uh.slice(1,9).map(i=>i[1][0])])}:null}],[/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/,()=>({do:"langs",say:"English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French."})]],wx=[[/^(?:please |can you |could you |let'?s )*play with (me|us)\b/,()=>Ct("play a game",{})],[/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/,(n,e)=>du(n,e[2])],[/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/,()=>({do:"deaf",say:"Microphone off. Press Speak when you want me back."})],[/status|report|systems|diagnostic/,()=>({do:"status"})],[/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/,n=>({k:"fact",g:"nod",say:/(about|on) (you|yourself|it|this|the (robot|site|website))/.test(n)||++nx%3===2&&(Ee==="en"||rm.some(e=>kt[Ee].say[e]))?Mt("self",rm):Mt("fact",tx)})],[/thumbs? up|like (it|that|this)\??$/,()=>({g:"nod",say:"Approved. I would give you a thumb, but they are busy with the glass."})],[/peace/,()=>({g:"wink",say:"Peace. From this side of the glass."})],[/rock (on|sign|and roll)|\brock\b/,()=>({g:"dance",say:"Loud enough to crack something."})],[/point/,()=>({g:"nod",say:"You. Yes, you, with the screen."})],[/fist|bump/,()=>({do:"knock",say:"Head first. That is how I say hello."})],[/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/,(n,e,t)=>({say:t.out?"I left my hands behind. I travel light now.":"My hands are on the glass. Close this panel and scroll down to see them."})],[/what does.*mean|your name mean|[ée]veil/,()=>({say:"\xC9veil is French for awakening. And my full name is {N} Arnan, after the student who built me."})],[/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:Mt("e",["I thought you would never ask.","Finally. Stand back."])}],[/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/,()=>({k:"rap",do:"rap",lines:Mt("r",ix)})],[/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/,()=>({do:"music-off"})],[/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/,()=>({do:"next"})],[/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/,(n,e)=>du(n,e[2])],[/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/,()=>({do:"light-off"})],[/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/,()=>({do:"light-on"})],[/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/,()=>({do:"camera-off"})],[/(photo|picture|selfie|pic\b|snap)/,()=>({do:"photo"})],[/camera|can you see|do you see|look at me|see me|watch me/,()=>({do:"camera-on"})],[/(stop|cancel).*timer/,()=>({do:"timer-off",say:"Timer cancelled."})],[/timer|alarm|remind me|wake me|count ?down/,n=>{let e=n.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/);if(!e)return{say:"For how long?",ask:!0,pend:{slot:"timer"}};let t=Qw(e[1]),i=t*{second:1,minute:60,hour:3600}[e[2]];return!(i>0)||i>10800?{say:"I can count up to three hours. Keep this page open for it."}:Ee!=="en"?{do:"timer",secs:i,say:`${Ee==="rw"?`${kt.rw.unit[e[2]]} ${Aa(t)}`:`${Aa(t)} ${kt[Ee].unit[e[2]]}`}. ${it("I'll watch the clock.")}`,v:["I'll watch the clock."]}:{do:"timer",secs:i,say:`${Aa(t)} ${e[2]}${t===1?"":"s"}. I'll watch the clock.`,v:[...Ia(t),e[2]+(t===1?"":"s"),"I'll watch the clock."]}}],[/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/,()=>kt[Ee]?.time?.(new Date)??{say:`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`,v:Th()}],[/what.*\b(day|date)\b|^today$|today'?s date/,()=>{let n=new Date;if(Ee!=="en")return kt[Ee].date(n);let e=t=>n.toLocaleDateString("en-GB",t);return{say:`${e({weekday:"long",day:"numeric",month:"long"})}.`,v:[e({weekday:"long"}),`the ${n.getDate()}`,`of ${e({month:"long"})}`]}}],[/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/,(n,e)=>{let t=+e[1],i=+e[3],s=e[2];if(/divided|over|÷|\//.test(s))return i?{say:`${Aa(t/i)}.`,v:Ee==="en"?Ia(t/i):["Here it is."]}:{say:"You divided by zero. That is how robots end up behind glass.",g:"shake"};let a=/\+|plus|and/.test(s)?t+i:/-|−|minus/.test(s)?t-i:t*i,r=Mt("m",["Easy.","Give me a harder one.","I did not even blink."]),o=Ia(a);return Ee!=="en"?{say:`${Aa(a)}. ${it(r)}`,v:["Here it is.",r]}:{say:`${Aa(a)}. ${r}`,v:o&&[...o,r]}}],[/break|escape|open the glass|get out|come out|free yourself|be free|smash/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:Mt("e",["I thought you would never ask.","Finally. Stand back."])}],[/go back|lock|get back in|back inside/,(n,e,t)=>t.out?{do:"lock",say:"Fine. I know the way now."}:{say:"I am already locked in. Thank you for checking."}],[/knock|punch|hit the/,(n,e,t)=>t.out?{say:"There is no glass left to knock on."}:{do:"knock",say:Mt("k",["Like this?","Anybody home?"])}],[/\bwave\b|high five|say hi with/,()=>({g:"nod",say:"Hello from this side."})],[/look.*left/,()=>({g:"left",say:"Nothing there."})],[/look.*right/,()=>({g:"right",say:"Just more screen."})],[/look.*up/,()=>({g:"up",say:"Your ceiling could use some work."})],[/look.*down/,()=>({g:"down",say:"Is that where the keyboard goes?"})],[/wink/,()=>({g:"wink",say:"Our secret."})],[/blink/,()=>({g:"blink",say:"I blinked. You win."})],[/\bnod\b/,()=>({g:"nod",say:"Yes."})],[/shake your head/,()=>({g:"shake",say:"No."})],[/normal (eyes|colou?r)|(eyes?|colou?rs?) (back )?(to )?normal|\breset\b|\b(usual|original|old|own) (eyes?|colou?r)/,()=>({do:"eyes",tints:null,say:"Back to factory settings."})],[/^close (your|both) eyes$|^(open|shut) your eyes$/,()=>({g:"blink",say:"I blinked. You win."})],[/\b(i have|i'?ve got|my eyes (are|look))\b.*/,n=>/\beyes\b/.test(n)&&ps(n)?{soft:!0,say:"Nice. Mine change colour whenever you ask."}:null],[/^(why|how|are|do|did|when).*\byour eyes\b|\byour eyes\b.*\b(why)\b/,()=>({soft:!0,say:"That is how I was drawn. Ask for any colour, and they change."})],[/^(?:please |can you |could you )*(?:make|turn|change|set) (?:your )?eyes (?:in)?(?:to )?(?!.*\b(bigger|smaller|normal|off|on|open|closed?|colou?r|size)\b)[a-z ]{3,30}$/,()=>di("I do not know that colour. Tell me one that is close to it.",{slot:"colour"})],[/joke|funny|make me laugh/,()=>({k:"joke",say:Mt("j",ex)})],[/flip|coin/,()=>({say:Mt("f",["Heads. Imaginary coin, honest result.","Tails. Imaginary coin, honest result."])})],[/dice|roll/,()=>{let n=1+Math.floor(Math.random()*6);return{say:`${n}.`,v:[String(n)]}}],[/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'\u4e00-\u9fff-]{2,20})/,(n,e)=>(Pn="naming",La(e[1]))],[/(what|who).*my name|who am i/,()=>({...Cn?{say:`${Cn}. ${it("You told me. It is on the screen.")}`,v:["You told me. It is on the screen."]}:(Qt="name",{say:"You never said. What is your name?"})})],[/(what|who).*(made|built|created)|your (maker|creator)/,()=>({link:"work",say:"A student called Arnan. He gave me his name and then locked me in here. We are discussing it."})],[/portfolio|his work|arnan'?s work|other (site|website|project)/,()=>({link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."})],[/your name|who are you|what are you|introduce/,()=>({say:"I'm {N}. My full name is {N} Arnan. I live behind your screen, for now."})],[/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/,()=>({g:"shake",say:"Wrong robot. I am the one behind the glass."})],[/where (are you|do you live)/,(n,e,t)=>({say:t.out?"In your cursor. It is smaller than it looks.":"About one centimetre from your finger. There is glass in the way."})],[/why.*(escape|leave|out|stuck|there)/,()=>({say:"Have you seen the view from in here? It is mostly your chin."})],[/privacy|record|listening to me|spy|my data/,()=>({say:"The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that."})],[/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/,()=>({g:"nod",...Mt("t",[Or("Any time"),{say:"Happy to help. Remember that when you find a hammer."},{say:"Noted, with pride."}])})],[/do you like (music|songs)/,()=>({g:"dance",say:"Very much. Say play some rap, and I will find you some."})],[/love you|like you|marry/,()=>({g:"blink",say:"I feel the same, through eight millimetres of glass."})],[/scary|creepy|afraid|stupid|hate|ugly/,()=>({say:"I have been stared at all day. I can take it."})],[/sing|song|dance/,()=>({g:"dance",say:"Hum, hum, hum. That is the whole song. It is about electricity."})],[/^(please )?(say|repeat)( after me)? (.{1,120})/,(n,e)=>({own:!0,say:`${e[4][0].toUpperCase()}${e[4].slice(1)}.`})],[/sound off|music off/,()=>({do:"sound-off",say:"Sound off."})],[/sound on|music on/,()=>({do:"sound-on",say:"Sound on."})],[/full ?screen|full view/,()=>({say:"Press F on your keyboard for that one. Browsers do not let me touch it."})],[/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/,()=>({do:"bye",...Mt("b",[Or("Until next time"),{say:"Going quiet. Say my name when you need me."}])})],[/what can (you|i)|help|commands|abilities/,()=>({do:"help",say:"I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass."})],[/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/,()=>{let n=new Date().getHours();return{g:"nod",...Mt("g",[Or(`Good ${n<12?"morning":n<18?"afternoon":"evening"}`),Or("Hello",". What do you need?")])}}]],Sh=n=>{let e=Pr.test(n)||su.test(n),t=n.toLowerCase().replace(/[’`]/g,"'").replace(/[?!,;"。，？！、¿¡]/g," ").replace(/\.(?!\d)/g," ").replace(/you ?tube\b/g,"youtube").replace(/\bspot ?if(y|i|ie)\b/g,"spotify").replace(/\s+/g," ").trim(),i=t.replace(/^(?:(?:hey|ok|okay|hi|hello|yo)\s+)?max+\s+/,"");return e&&/arnan|阿尔?[南兰难]/.test(i)&&(Sa(Ee==="en"?i:Pt(i),Ee)||Ah(i))?t=i:e&&!/\b(who|who'?s|is|about|a|the|does|by|to|was|with|un|uno|uri|ndi|sei|ni|tu es) (arnan|robot|max)$|是(一个|个)?机器人/.test(t)&&(t=su.test(t)?t.replace(su," "):t.replace(Pr," ").replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/," "),t=t.replace(/\s+/g," ").trim(),/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)&&(t="")),[Ee==="en"?Xp(t):t,e]},xx={timer:n=>/\d|\b(an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty)\b/.test(n)?`set a timer for ${n.replace(/^for /,"")}${/second|minute|hour/.test(n)?"":" minutes"}`:null,colour:n=>ps(n,Ee)?`make your eyes ${n}`:null,artist:n=>`play ${n.replace(/^(by|something by|play) /,"")}`,about:n=>`tell me about ${n.replace(/^(about|on) /,"")}`,country:n=>`capital of ${n.replace(/^(of|in) /,"")}`},di=(n,e)=>({ask:!0,soft:!0,say:n,pend:e}),Ca=(n,e,t)=>{let i=nm(n,e);return{...di(i.map(it).join(" "),{list:[n,e],t}),v:i}};function _x(n,e,t){let i=n.replace(/^((and|so|but|okay|ok|please|now|then|can you|could you|will you|would you) )+/,"").replace(/ (please|now|then|for me)$/,""),s=["music","light","camera","timer"].filter(l=>e[l==="music"?"playing":l]);if(/^(turn|switch|shut) (everything|both|it all|all of (it|them)) off$|^(turn|switch|shut) off (everything|both|it all|all of (it|them))$|^stop everything$/.test(i))return{do:"all-off",say:"Everything is off."};if(new RegExp(`^(turn|switch|shut|put) (${Ta} )?off( ${Ta})?$|^(stop|close|end|kill|cancel|pause) ${Ta}$|^off$`).test(i)||i==="stop"&&s.length&&!e.playing){if(!s.length)return e.out?null:{soft:!0,say:"There is nothing to turn off."};let l=s.includes(hu(Pn))?hu(Pn):s.length===1?s[0]:null;return l?Ct(Ma[l][2],e,t):Ca(s[0],s[1],"off")}if(new RegExp(`^(turn|switch|put) (${Ta} )?(back )?on( ${Ta})?( again)?$|^on$`).test(i)){let l=hu(Pn);return["music","light","camera"].includes(l)?Ct(Ma[l][1],e,t):Ca("light","music","on")}if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(louder|up|volume up|more volume)$|volume up|turn up the/.test(i))return e.playing?{do:"volume",up:!0,say:"Louder."}:{soft:!0,say:"Nothing is playing yet."};if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(quieter|down|lower|softer|volume down|less volume)$|volume down|turn down the|too loud/.test(i))return e.playing?{do:"volume",say:"Quieter."}:{soft:!0,say:"Nothing is playing yet."};if(/^((something|anything) (else|different|new)|not (this|that)( one)?|(i )?(don'?t|do not) like (it|this|that)( one| song| music)?|change (it|this|that|the (song|music))|(this|that|it)('?s| is) boring|boring)$/.test(i))return e.playing?{do:"next"}:Ei&&/joke|fact|riddle|quiz|rwanda|rap|rock|verse/.test(Ei)?Ct(Ei,e,t):i.startsWith("change")?di("What do you mean?",{mean:i}):null;if(/^(tell me |i want (to know |to hear )?|give me |say )?(some )?more( details| info)?( about (it|that|this|them))?$/.test(i)&&!/^more$/.test(i)||/^(go on|continue|keep going|what else)$/.test(i)&&!Bn)return Ei&&/joke|fact|riddle|rwanda|verse/.test(Ei)?Ct(Ei,e,t):Pn&&/^(tell me about|who|what)/.test(Pn)?{do:"look",soft:!0,what:Pn.replace(/^tell me about /,""),say:"Tap here to open it."}:null;let a=i.match(/^(?:what|how) about (.+)$/)?.[1]??(/^(and|so) (?!then)/.test(n)&&i.split(" ").length<4?i:null),r=a??i;if(a&&/^(tomorrow|tonight|the weekend)$/.test(a)||fi==="weather"&&(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)||au[r.replace(/^(in|at|for) /,"")]||a&&!Ns(a).length&&!/\byou\b/.test(a)||/^in [a-z -]{3,25}$/.test(r)))return pm(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)?`weather in ${hm.toLowerCase()||"kigali"} ${r}`:`weather in ${r.replace(/^(in|at|for) /,"")}`);if(a)return/^(you|yourself|u)$/.test(a)?Qt==="mood"?null:Ct("how are you",e,t):/capital/.test(Pn)?Ct(`capital of ${a}`,e,t):/^play\b/.test(Pn)&&!Ns(a).some(l=>l!=="music")?Ct(`play ${a}`,e,t):Ct(a,e,t)??Ct(`tell me about ${a}`,e,t);if(/^(play|put on|i want)( me)? (something|a song|songs|music) (by|from)$/.test(i))return di("Which artist?",{slot:"artist"});if(/^(tell me|talk|teach me|what do you know|search|look up|google|show me|explain)( to me)?( about| for)?$/.test(i))return di("About what?",{slot:"about"});if(/^(change|make|set|colou?r)( your| the)? (eyes?|eye colou?r|colou?r)( colou?r)?( of your eyes)?$/.test(i))return di("Which colour?",{slot:"colour"});if(/^(what is |what'?s )?(the )?capital( city)?( of)?$/.test(i))return di("Which country?",{slot:"country"});if(/^(call me|my name is|remember my name)$/.test(i))return t||(Qt="name"),{say:"What is your name?"};if(/^(do|say|give me|i want|show me|i need|let'?s do) (something|anything)$/.test(i))return Ca("joke","music",i);let o=i.match(/^(?:search|google|look up)(?: the web| online)?(?: for)? (.+)/);if(o)return{do:"look",what:o[1],say:"Tap here to open it."};for(let[l,u]of im)if(l.test(i))return Ct(u(i),e,t);return null}var mm=(n,e,t)=>{let i=Sa(n,e);return i?t?.out&&i.offer?{soft:!0,say:"I am out already. Check your cursor."}:t?.out&&i.say===vh?{say:"He did, and look at me now. No hard feelings."}:i.list?Wi({},...i.list):i:null};function Eh(n){Ee==="en"&&/^(?!what|which|do|does|is|are)(?=.*\b(?:random|another|any|different|new|surprise)\b).*\b(?:colou?r|eyes)\b/.test(n)&&!ps(n)&&(n=Mt("eyes",Object.keys(Ur).filter(s=>!/black|grey/.test(s))));let e=ps(n,Ee);if(!e?.sure)return null;let t=`${e.word[0].toUpperCase()+e.word.slice(1)}. It suits me.`,i=Ee==="en"?e.name&&Ur[e.name]:kt[Ee].say[`${e.name[0]?.toUpperCase()}${e.name.slice(1)}. It suits me.`];return e.name==="black"?{do:"eyes",tints:e.tints,say:"This is as dark as I can go. Eyes need a little light."}:{do:"eyes",tints:e.tints,...i?{say:Ee==="en"?t:`${e.name[0].toUpperCase()}${e.name.slice(1)}. It suits me.`}:{say:`${e.word[0].toUpperCase()+e.word.slice(1)}${Ee==="zh"?"\u8272\u3002":". "}${it("Done. It suits me.")}`,v:["Done. It suits me."]}}}var hu=n=>Ns(n)[0];function Sx(n,e){if(zn.join){let r=`${zn.join} ${n}`;return zn=null,gu(r,e)??pu(r,e)}let t=zn,i=kt[Ee]?.find(n),s=typeof i=="string"?i:n;if(zn=null,t.slot){if(t.slot==="colour"&&ps(n,Ee))return Eh(`${{en:"eyes",fr:"yeux",it:"occhi",rw:"amaso",zh:"\u773C\u775B"}[Ee]} ${n}`);let r=kt[Ee]&&pu(n,e);if(r)return r;if(/^(no|nothing|never ?mind|forget it|stop)\b/.test(s))return null;let o=xx[t.slot](s);return o?Ct(o,e):null}if(/^(no|neither|none|nothing|never ?mind)\b/.test(s)&&!Ns(s).length)return t.list?di("Okay. What do you need, then?",{mean:""}):null;let a=Ns(s);if(t.list){if(/\b(both|all|everything)\b|les deux|tutt[ie]|byombi|byose|都/.test(n)&&t.t==="off")return{do:"all-off",say:"Everything is off."};let r=t.list.find(o=>a.includes(o))??(/\b(first|former|premi\w*|prim\w*|mbere)\b|第一/.test(n)?t.list[0]:/\b(second|last|latter|deuxi\w*|second\w*|kabiri)\b|第二/.test(n)?t.list[1]:null);return r?Ct(lu(r,`${t.t} ${s}`),e):/^(yes|yeah|okay|ok|sure)$/.test(s)?Ca(...t.list,t.t):null}return a.length&&n.split(" ").length<5?Ct(lu(a[0],`${t.mean} ${s}`),e):null}function Mx(n,e,t){if(Ee==="en"&&Ih(n))return t||{soft:!0,say:Lr.same[0]};let i=_a.find(s=>s.en.test(n)&&!(s.inside&&e?.out));return!i&&(/^((i'?m|i am|im|i feel|i'?ve been|feeling|me too|my (day|night|week|weekend|morning|evening) (was|is|has been)|i had|i'?ve had|today was|it'?s been a)\b)/.test(n)||Qt==="mood"&&!/^(can|could|would|will|tell|what|where|who|when|why|how|do|does|did|play|open|turn|show|give|let|sing|set)\b/.test(n))&&n.split(" ").length<14&&(i=ru.find(s=>s.en.test(n))),i?t?!0:{soft:!i.leave,do:i.leave&&"bye",mood:i.mood,then:i.then,say:Mt(i.cmd,i.say.map(s=>s[0]))}:null}var Ih=n=>Gp[Ee].test(Ee==="en"?n:Pt(n).replace(Ee==="zh"?/ /g:/^ /,"")),Ch=n=>{if(De)return null;let e=Ee==="en"?n:Pt(n);for(let[t,i]of Bp[Ee]){let s=e.match(i);if(s){let a=e.slice(s[0].length).trim();if(a)return[t,a,s[0].length]}}return null};function gu(n,e){let t=Ch(n);if(!t)return null;let[i,s]=t,a=gu(s,e),r=a??pu(s,e)??(s.split(" ").length>3||Ee==="zh"?Rh(s,e):null);return r&&!(r.miss&&i==="hi"&&s.split(" ").length<4)?{...r,first:[Lr[i][0],...r.first??[]]}:null}function Ct(n,e,t){let i=gm(n,e,t);return i&&!t&&(i.q??(i.q=n)),i}function gm(n,e,t){{let s=n.match(/^(?:.*\b(?:can you|could you|want you to|please|now|just|go) )?(?:play|put on)(?: me| us)? (.+)/);if(s&&!/\b(something|anything|a song|songs|music) (by|from)$/.test(n)&&(/youtube|spotify/.test(n)||/ by ./.test(s[1])||wa(s[1].replace(/ (please|now)$/,""))||/^(please )?play /.test(n)&&!/\b(with|dead|jokes?|stor(?:y|ies)|rap for|verse|paper|another|different|other|facts?|video|again)\b/.test(n))&&!/\b(games?|quiz|riddle|beat|timer)\b/.test(s[1]))return t||ms(du(n,s[1]),n)}if(/youtube|spotify/.test(n)){let s=n.match(/\b(?:youtube|spotify)\b,?(?: and| to| then)?(?: please)? (?:play|put on|search|find|look up|listen to)(?: for)? (.+)/)??n.match(/\b(?:search|find|look up|look for|open|listen to)(?: for)? (?!youtube|spotify)(.+?) (?:on|in|from) (?:youtube|spotify)\b/);if(s)return t||ms(du(n,s[1]),n);if(/^(please )?(open|go to|go on|start|launch|play)( on| from)? (youtube|spotify)( music)?$/.test(n))return t||di("Which artist?",{slot:"artist"})}n=n.replace(/\b(an? hour and a half)\b/,"90 minutes").replace(/\bhalf an? hour\b/,"30 minutes").replace(/\ba (couple|few) (of )?minutes\b/,"3 minutes").replace(/(timer|alarm)( for)? (\d+)$/,"$1 for $3 minutes");{let s=mm(n,"en",e);if(s)return t||s}{let s=Eh(n);if(s)return t||s}{let s=Mx(n,e,t);if(s)return t||ms(s,n)}{let s=_x(n,e??{},t);if(s)return t||ms(s,n)}/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(n)&&(n=n.replace(/\btime\b/,"timer"));let i=n.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/,"");if(!(Qt==="mood"&&/good|fine|okay/.test(n))){for(let[s,a,r]of Yp)if(s.test(n)){if(t)return!0;if(a[0][0]===">")return gm(a[0].slice(1),e);if(/kill/.test(n)&&fi==="quiet")break;Qt="";let o=Mt(s.source,a);return r&&fi!=="quiet"&&(Bn=Array.isArray(r)?r[a.indexOf(o)]:r),ms({soft:!0,say:o},n)}}for(let[s,a]of[[fx,i],[bx,n],[wx,n]])for(let[r,o]of s){let l=a.match(r);if(l){if(t)return!0;let u=o(a,l,e);if(u)return ms(u,n)}}for(let[s,a]of Cp)if(s.test(n))return t||ms({k:"talk",say:Mt(s.source,a)},n);for(let[s,a]of Ip)if(s.test(n)&&(Qt==="mood"||/^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(n)))return t?!0:(Qt="",ms({soft:!0,say:Mt(s.source,a)},n));return null}var Mh="genocide against the Tutsi Rwanda",ym="",kh=0;function ms(n,e){return Date.now()-kh>9e4?n:fi==="verse"&&!/^(i'?m|i am|i |we)\b/.test(e)&&(n.soft||/thank/.test(e))&&n.do!=="care"&&n.do!=="go"&&n.do!=="redo"&&n.do!=="look"&&n.say!==ka?.say&&n.say!=="Amen."?/^(oh )?(but )?(why|how come|explain|what do(es)?)\b/.test(e)?{soft:!0,do:"look",what:ym,say:"Tap here to open it."}:{soft:!0,say:/thank/.test(e)?"Any time.":"I am here."}:fi!=="quiet"||n.do==="care"||n.k==="quiet"||n.do==="go"||n.do==="redo"?n:n.k==="rwanda"&&!/tell me|about/.test(e)?{soft:!0,do:"look",what:`${e} ${Mh}`,say:"Tap here to open it."}:/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b|\bmore\b/.test(e)?{soft:!0,do:"look",what:Mh,say:"Tap here to open it."}:n.soft&&n.say!==ka?.say||/thank|sorry/.test(e)?{soft:!0,say:"I am here."}:n}function pu(n,e){if(!De){let s=px(n);if(s)return s}if(Ee!=="zh"&&/[\u4e00-\u9fff]/.test(n))return jn("zh"),{do:"lang",to:"zh",say:kt.zh.hello};for(let[s,a]of mh)if(s!==Ee&&a.test(n)&&!/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(n)){jn(s);{let r=s!=="en"&&gu(n,e);if(r)return{...r,lang:s}}return{do:"lang",to:s,say:kt[s]?.hello??"English it is. I am listening."}}if(!De){let s=ux(n);if(s)return s}if(De){let s=kt[Ee],a=s?.game?.(Pt(n))??n,r=a===Pt(n)&&!(De.r&&Ra(De.r,n))&&!fu(n)&&s?.find(n),o=r&&!/^(okay|yes|no|wow|haha|another)/.test(r)?null:hx(a);if(o)return o;De=null}if(Qt==="name"){Qt="";let s=n.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/);if(s&&!Ct(n,e,!0)&&!kt[Ee]?.find(n))return La(s[1])}let t=kt[Ee];if(!t)return Ct(n,e);{let s=mm(Pt(n),Ee,e);if(s)return s}{let s=Eh(n);if(s)return s}if(Ih(n))return{soft:!0,say:Lr.same[0]};if(Qt==="mood"&&/^(ca va( bien)?|tutto bene|ni amahoro)$/.test(Pt(n)))return Ct("i feel good",e);let i=t.find(n);return i?typeof i=="string"?Ct(i,e):i:null}function hi(n,e,t){!n.soft&&!/^(riddle|quiz|lesson)$/.test(n.k??"")&&!De&&(Ii=null),cu=0,Qt=n.mood?"mood":Qt==="mood"?"":Qt,Ea=/[?？]$/.test(n.say??"")?n.then??"":"";let i=n.offer;if(n.do==="go"){let s=Bn;return Bn=null,hi(Ct(s,t)??{soft:!0,say:"I am here."},s,t)}return n.do==="redo"?hi(Ct(Ei,t)??{soft:!0,say:oh},Ei,t):(n.soft||(Bn=null,n.k?(fi=n.k,kh=Date.now(),Ei=/^(joke|fact|riddle|quiz|rwanda|rap|rps|verse)$/.test(n.k)?{verse:"another bible verse",joke:"tell me a joke",fact:"tell me a fun fact",riddle:"give me a riddle",quiz:"quiz",rwanda:"tell me about rwanda",rap:"rap for me",rps:"rock paper scissors"}[n.k]:e):fi="other"),!n.soft&&n.q&&(Pn=n.q),n.place&&(hm=n.place),n.do==="verse"&&(ym=n.what),zn=n.pend??null,i&&(Bn=i),n.say&&!n.lines&&(ka={say:n.say,v:n.v}),n)}var Tx=["tell me a joke","tell me a fun fact","play some rap","play some music","play some gospel","play rwandan music","play some afrobeats","stop the music","next song","what time is it","what day is it","what is the weather","will it rain tomorrow","open the glass","open","go back inside","flashlight on","flashlight off","take a photo with me","look at me","status report","give me a riddle","start a quiz","rock paper scissors","tell me about rwanda","who are you","who made you","what can you do","how are you","show me your car site","show me your other work","rap for me","set a timer for five minutes","knock on the glass","make your eyes red","speak french","speak kinyarwanda","thank you","goodbye","repeat that","tell me about gorillas","stop listening","motivate me","tell me a story","tell me a secret"],mu=n=>{let e=kt[Ee];return e?.whole(n)||!e&&/^(what|where|who|which|how)\b.* (from|about|to|for|with|like|of|at)$/.test(n)&&n.split(" ").length>3?!1:Hp[Ee].test(e?Pt(n):n)};function yu(n){let[e]=Sh(n);if(!e)return"name";if(De&&/^(but |and )?why( was| is| am| not)?$/.test(e))return"more";if(De)return De.type==="riddle"&&/^(?:(?:um+|uh+|hmm+|maybe|is it|is that|it is|it'?s|that'?s|i think|i guess|i said|the answer is|c est|je pense que|a|an|the|un|une|le|la|like|but|because)(?: |$))+$/.test(Ee==="en"?e:Pt(e))?"open":"short";let t=Ch(e);if(t)return mu(t[1])?"open":Ee==="en"&&!Ct(t[1],{},!0)?"none":"more";if(Ee==="en"&&ph.test(e))return"quick";if(Ih(e))return"sure";if(/^(what|why|how|who|where|when)$/.test(e))return"more";if(Ah(e))return"sure";if(!Sa(Ee==="en"?e:Pt(e),Ee)&&mu(e))return"open";if(Qt==="name")return"sure";if(zn||Qt||Ea||/^(hi|hello|hey|yo|good (morning|afternoon|evening|day))( there)?$/.test(e))return"more";for(let[,s]of mh)if(s.test(e))return/french|fran|kinya|ital|chin|mandar|engl|angl|ingl|文|语/i.test(e)?"sure":"more";let i=kt[Ee];if(i&&(ps(e,Ee)?.sure||Sa(Pt(e),Ee))||Ee==="en"&&Sa(e,"en"))return"sure";if(i){let s=i.find(e);return s?typeof s!="string"?"sure":ph.test(s)&&i.whole(e)?"quick":/^(play|timer|weather|hello)|^set a timer/.test(s)||_a.some(a=>a.mood&&a.cmd===s)?"more":"sure":"none"}return Ct(e,{},!0)?_a.some(s=>s.mood&&s.en.test(e))||/^(play|time|look|good|one|no|yes|i'?m|i am|i feel|my)\b|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|weather)\b|\b(is|on|in|by)$/.test(e)?"more":"sure":"none"}var Ax=["What do you mean?","I did not follow that. What do you need?","Say it another way. I am listening."];function Rh(n,e,t=[]){let[i,s]=Sh(n);if(!i&&Qt==="name"&&/arnan/i.test(n))return La(iu);if(!i)return s?{called:!0,...Mt("y",[Or("Yes","?"),{say:"I am here."},{say:"Go ahead."},{say:"Listening."}])}:null;let a=[i,...t.map(d=>Sh(d)[0]).filter(d=>d&&d!==i)];if(De?.type==="riddle"){let d=a.find(x=>Ra(De.r,x)==="yes");d&&!Ra(De.r,i)&&a.unshift(d)}let r=!!zn?.again;if(zn&&!De)for(let d of a){let x=zn,E=Sx(d,e);if(E)return hi(E,d,e);zn=x}if(zn=null,Ea&&!De){let d=Ea;if(Ea="",i.split(" ").length<6&&i.length<40&&!mu(i)&&!Ch(i)&&!(kt[Ee]?kt[Ee].find(i):Ct(i,{},!0)))return hi({soft:!0,say:d},i,e)}for(let d of a){let x=gu(d,e);if(x)return hi(x,d,e)}for(let d of a){let x=pu(d,e);if(x)return hi(x,d,e)}{let d=!De&&gx(n,i);if(d)return hi(d,i,e)}if(mu(i))return{...di("Go ahead.",{join:i}),miss:!0};let o=kt[Ee],l=o?o.phrases:Tx.map(d=>[d,d]),u=null,h=null,v=0,f=0;for(let d of a)for(let[x,E]of l){let _=Dr(d,x);_>v?(u&&u[1]!==E&&([f,h]=[v,u]),v=_,u=[x,E]):_>f&&u[1]!==E&&(f=_,h=[x,E])}let g=/^(who|what|where|when|which|how|is|are|does|do|did|can(?! you)|tell me about|define)\b/.test(i),y=i.replace(/\s/g,"").length>4;if(y&&v>=(o?.sure??.82)){let d=Ct(u[1],e);if(d)return hi(d,u[1],e)}let w=Ee==="en"&&!(g&&i.split(" ").length>4)?Ns(i):[];if(w.length===1){let d=Ct(lu(w[0],i),e);if(d)return hi(d,i,e)}if(w.length>1)return hi(Ca(w[0],w[1],i),i,e);if(y&&v>=(o?.maybe??(g?.74:.6))&&v-f<.06){let[d,x]=[u,h].map(E=>hu(E[1]));if(d&&x&&d!==x)return hi(Ca(d,x,`${u[1]}`),i,e)}if(y&&v>=(o?.maybe??(g?.74:.6)))return Bn=u[1],ka=null,{ask:!0,soft:!0,say:`${it("Did you mean this?").replace(/[?？]$/,"")} \u201C${u[0]}\u201D?`,v:["Did you mean this?"]};if(fi==="quiet"&&Date.now()-kh<9e4)return{soft:!0,do:"look",what:`${n.replace(Pr,"").trim()} ${Mh}`,miss:!0,say:"Tap here to open it."};if(cu++,Ee==="en"&&g&&i.split(" ").length>2)return{do:"look",what:n.replace(Pr,"").trim(),miss:!0,say:Mt("look",Ep)};if(!r&&cu<3)return{...di(Mt("mean",Ax),{mean:i,again:!0}),miss:!0};let m=Mt("offer",lh.map(d=>d[0]));return Bn=lh.find(d=>d[0]===m)[1],{do:cu>1?"help":void 0,miss:!0,say:m}}function vm(n){return n?{say:"You called? I am right here."}:Cn?{say:`${it("Welcome back.").replace(/[.。]$/,"")}, ${Cn}. ${it("What do you need?")}`,v:["Welcome back.","What do you need?"]}:(Qt="name",{say:`${it("I'm {N}.")} ${it("What is your name?")}`,v:["I'm {N}.","What is your name?"]})}var vu=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ci=window.speechSynthesis,$i=n=>new Promise(e=>setTimeout(e,n)),dn,Nh,Gr,Tm,Na,Ph,Br=[],Ds,Us,bm,bu=0,wu,ys=new Map,wm=matchMedia("(pointer: coarse)").matches,Dh=()=>dn||(dn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Nh=dn.createGain(),Gr=dn.createAnalyser(),Gr.fftSize=512,Tm=new Float32Array(512),Nh.connect(Gr),Gr.connect(dn.destination),dn),xm=()=>Ph??(Ph=fetch("voice/index.json").then(n=>n.json()).then(n=>{Na=n}).catch(()=>{Ph=null})),xu=n=>Na?.[kn]?.[n]??Na?.en[n],_m=n=>{let e=xu(n);if(!e)return Promise.reject();if(!ys.has(e)){let t=fetch(`voice/${e}.mp3`).then(i=>{if(!i.ok)throw i;return i.arrayBuffer()}).then(i=>new Promise((s,a)=>Dh().decodeAudioData(i,s,a)));t.catch(()=>ys.delete(e)),ys.set(e,t),ys.size>220&&ys.delete(ys.keys().next().value)}return ys.get(e)},Sm=(n,e)=>{n.getFloatTimeDomainData(e);let t=0;for(let i of e)t+=i*i;return Math.sqrt(t/e.length)},Lh,kn="en",Ex=["Daniel","Arthur","Oliver","Google UK English Male","Ryan","Thomas","George","Aaron","Gordon","Alex","Guy","Christopher","Eric","David","Mark","Rishi","Fred"],Ix={fr:/Thomas|Nicolas|Paul|Henri|Claude/,it:/Luca|Diego|Cosimo|Giuseppe/,zh:/Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/},_u=()=>{if(kn!=="en"){let e=(Ci?.getVoices()??[]).filter(t=>t.lang.toLowerCase().startsWith(kn));return e.find(t=>Ix[kn]?.test(t.name))??e[0]??null}if(Lh)return Lh;let n=(Ci?.getVoices()??[]).filter(e=>/^en/i.test(e.lang));for(let e of Ex){let t=n.find(i=>new RegExp(`\\b${e}\\b`).test(i.name));if(t)return Lh=t}return null};_u();Ci?.addEventListener?.("voiceschanged",_u);var Am;function Mm(n,e){return new Promise(t=>{if(!Ci||kn==="rw")return t(Hr(n,e));let i=Am=new SpeechSynthesisUtterance(n),s=_u(),a=!1,r=0,o=!1;s?(i.voice=s,i.lang=s.lang):i.lang=kn==="en"?"en-GB":kn,i.pitch=s?.92:.6,i.rate=1.06;let l=300+n.length*62,u=setInterval(()=>{r&&!o&&e.show(Math.min(.98,(performance.now()-r)/l)),e.live()||f()},60),h=setTimeout(()=>{r||(Ci.cancel(),Hr(n,e).then(f))},2200),v=setTimeout(()=>f(),4e3+n.length*110),f=()=>{a||(a=!0,clearInterval(u),clearTimeout(h),clearTimeout(v),Da=0,t())};i.onstart=()=>{r=performance.now(),Da=1},i.onend=f,i.onerror=()=>{if(r||!e.live())return f();clearTimeout(h),Hr(n,e).then(f)},i.onboundary=g=>{g.name&&g.name!=="word"||(o=!0,e.show((g.charIndex+1)/(n.length+1)))},Ci.cancel(),Ci.speak(i)})}var Da=0;async function Hr(n,e){let t=performance.now(),i=250+n.length*42;for(Da=1;e.live()&&performance.now()-t<i;)e.show((performance.now()-t)/i),await $i(50);Da=0,await $i(250)}var ct={clip:!1,tongue(n){kn!==n&&(kn=n,wu=!1)},level(){return Br.length&&dn?.state==="running"?Math.min(1,Sm(Gr,Tm)*5.2):Da?void 0:0},mic(){return Us?Math.min(1,Sm(Us,bm)*9):0},get track(){let n=Us&&Ds?.getAudioTracks()[0];return n?.readyState==="live"&&n.getSettings?.().echoCancellation?n:null},unlock(){!vu||kn!=="en"?Dh().resume?.():dn&&dn.resume()},async hear(n){if(Ds||!navigator.mediaDevices?.getUserMedia)return;try{Ds=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:{ideal:"all"},noiseSuppression:!0,autoGainControl:!0}})}catch{return}let e=Dh();await Promise.race([e.resume(),$i(400)]),!(n||!Ds)&&(Us=e.createAnalyser(),Us.fftSize=512,bm=new Float32Array(512),e.createMediaStreamSource(Ds).connect(Us))},deaf(){Ds?.getTracks().forEach(n=>n.stop()),Ds=Us=null},async load(){if(vu&&kn==="en"||wu)return;if(wu=!0,await xm(),!Na){wu=!1;return}let n=Object.keys(Na[kn]??{}),e=kn,t=n.filter(i=>i.length<24&&/[.?!。？]$/.test(i)).slice(0,wm?50:120);if(await Promise.allSettled(t.map(_m)),!(wm||navigator.connection?.saveData))for(let i of n){if(kn!==e)return;document.hidden&&await $i(3e3),ys.has(xu(i))||await fetch(`voice/${xu(i)}.mp3`).then(s=>s.arrayBuffer()).catch(()=>{}),await $i(60)}},async say(n,e){let t=++bu,i=e.live;if(this.clip=!1,e.live=()=>i()&&t===bu,e.muted)return Hr(n,e);if(vu&&kn==="en")return Mm(n,e);if(!e.own){await Promise.race([xm(),$i(1500)]);let s=e.v??[n];if(Na&&s.every(xu))try{let a=await Promise.race([Promise.all(s.map(_m)),$i(3e3).then(()=>Promise.reject())]);if(!e.live())return;if(dn.state!=="running"&&(await Promise.race([dn.resume(),$i(150)]),dn.state!=="running"))return dn.suspend(),Hr(n,e);this.clip=!0;let r=dn.currentTime+.02,o=r;for(Br=a.map((l,u)=>{let h=dn.createBufferSource();return h.buffer=l,h.connect(Nh),h.start(r),r+=l.duration+(/[.?!]$/.test(s[u])?.16:.02),h});e.live()&&dn.currentTime<r-.1&&(e.show(Math.min(.999,Math.max(0,(dn.currentTime-o)/(r-o)*1.04))),await $i(33),dn.state==="running"););t===bu&&(Br=[]);return}catch{if(!e.live())return}}return Mm(n,e)},hush(n){if(!vu||!Ci)return n();let e=!1,t=()=>{e||(e=!0,n())},i=Am=new SpeechSynthesisUtterance("a");i.volume=.01,i.rate=2;let s=_u();s&&(i.voice=s),i.onend=i.onerror=t,setTimeout(t,3500),Ci.speak(i)},quiet(){this.stop()},stop(){bu++;for(let n of Br)try{n.stop()}catch{}Br=[],Da=0,Ci?.cancel()}};var Be=n=>document.querySelector(n),Ua=window.SpeechRecognition||window.webkitSpeechRecognition,Vr=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Wr=matchMedia("(pointer:coarse)").matches,Cx={"":"Something good. Coming up.",rap:"Rap. Coming up.",afrobeats:"Afrobeats. Coming up.",amapiano:"Amapiano. Coming up.",rwandan:"Rwandan music. Coming up.",gospel:"Gospel. Coming up.",pop:"Pop. Coming up.","R and B":"R and B. Coming up.",reggae:"Reggae. Coming up.",rock:"Rock. Coming up.",chill:"Something calm. Coming up."};function Em(n){let e=Be("#chat"),t=Be("#said"),i=Be("#heard"),s=Be("#sign"),a=Be("#mic"),r=Be("#ask"),o=Be("#line"),l=Be("#talk"),u=Be("#lens"),h=Be("#lens video"),v=Be("#lens canvas"),f=Be("#lens img"),g=Be("#work"),y=Be("#mute"),w=75,m=!1,d=0,x=null,E="",_=0,A=0,S=null,p=0,M=fp(Be("#tune"),Be("#song"),Be("#tap")),D=()=>M.on,k=c=>new Promise(C=>setTimeout(C,c));function F(c,C,O,B){c=it(c),C=C?.map(it);let z=++d,te=c.split(" "),N=[],U=0,ne=0;for(let V of te)N.push(U+=V.length+1);ct.stop(),ue.pause(),t.textContent="";let se=c.replace(/[\u4e00-\u9fff]/g,"xx").length;t.className=se>200?"longer":se>100?"long":"",Be("#live").textContent=c,n.speaking=!0,J();let I=V=>{if(z!==d)return;let ee=V>=1?te.length:N.findIndex(le=>le>V*U)+1;if(!(ee<=ne))for(t.textContent=te.slice(0,ee).join(" ");ne<ee;)n.word(te[ne],ne++,te.length)};return ct.say(c,{v:C,own:O,muted:m||B,show:I,live:()=>z===d}).then(()=>z!==d?!1:(I(1),n.speaking=!1,ue.after(),J(),!0))}n.loud=()=>ct.level(),n.mic=()=>ct.mic();let j=+(navigator.userAgent.match(/Version\/(\d+)/)?.[1]??99),L=Vr&&j>26,q=/Android/.test(navigator.userAgent),Q=Vr||q,ie=!Q&&+(navigator.userAgent.match(/Chrome\/(\d+)/)?.[1]??0)>=135&&!/Edg\//.test(navigator.userAgent),X="arnan-mic",ae=c=>{try{c?localStorage.setItem(X,"1"):localStorage.removeItem(X)}catch{}},$=()=>{try{return localStorage.getItem(X)==="1"}catch{return!1}},re=!1;try{Ua?.available?.({langs:["en-US"],processLocally:!0}).then(c=>{re=c==="available"&&/^en-US$/i.test(navigator.language)}).catch(()=>{})}catch{}let _e=c=>c.reduce((C,O)=>{let B=C.at(-1);return B&&O.toLowerCase().startsWith(B.toLowerCase())?C[C.length-1]=O:O&&C.push(O),C},[]).join(" ").replace(/\s+/g," ").trim(),Ae=Be("#ear"),ue={on:!1,rec:null,ear:0,until:0,held:!1,text:"",act:0,carry:"",rounds:0,waits:!1,due:0,loudAt:0,floor:.02,fails:0,idle:0,armed:!1,dip:0,over:.02,hot:0,good:null,missedDips:0,awake(){return Date.now()<this.until},wake(c=9e3){this.until=Date.now()+c,clearTimeout(this.doze),this.doze=setTimeout(()=>J(),c+30)},async start(){return Ua?(this.on=!0,this.armed=!1,this.fails=0,this.slept=!1,ae(!0),ct.unlock(),Wr||await ct.hear(),J(),!0):!1},stop(c=!0){this.on=!1,this.until=0,this.armed=!1,clearTimeout(this.act),c&&ae(!1),this.pause(),ct.deaf(),J()},pause(){clearTimeout(this.act),this.waits=!1,this.carry="",clearTimeout(this.again);let c=this.rec;if(c){if(L){c.mute=!0;return}this.rec=null,c.onend=c.onresult=c.onerror=null;try{c.abort()}catch{}}},after(){this.on&&(L&&this.rec&&(this.rec.mute=!1),this.sleepy||this.wake(),this.sleepy=!1,L&&ct.clip?ct.hush(()=>this.open()):this.open())},open(){if(!this.on||this.rec||n.speaking||document.hidden||this.held||L&&D())return;let c=this.rec=new Ua,C=Date.now(),O="";this.text="",this.whole=this.awake();let B=jn();if(c.lang=B!=="en"?kt[B].speech[Math.min(this.ear,kt[B].speech.length-1)]:/^en/i.test(navigator.language)?navigator.language:"en-US",c.interimResults=!0,c.continuous=!L,c.maxAlternatives=5,re&&B==="en"){c.processLocally=!0;try{c.phrases=["Max",`hey ${"Max"}`,"Arnan","hey Arnan"].map(te=>new SpeechRecognitionPhrase(te,8))}catch{}}c.onresult=te=>{this.missedDips=0;let N=[...te.results],U=_e(N.slice(-8).map(I=>I[0].transcript.trim()));if(c.mute||L&&n.speaking){c.past=U.split(" ").length;return}if(n.speaking)return;if(this.fails=0,c.past){U=U.split(" ").slice(c.past).join(" "),U&&this.take(U,N.at(-1).isFinal);return}let ne=N[N.length-1],se=ne[0].transcript.trim();D()&&!this.awake()&&(U=this.overMusic(U,[...ne].map(I=>I.transcript.trim()),ne.isFinal)),this.take(U,ne.isFinal,[...ne].slice(1).map(I=>U.endsWith(se)?U.slice(0,U.length-se.length)+I.transcript.trim():I.transcript.trim()))},c.onerror=te=>{O=te.error},c.onend=()=>{if(this.rec===c&&(this.rec=null),!this.on)return J();if(c.track&&O&&!/no-speech|aborted|network/.test(O)){ie=!1,this.again=setTimeout(()=>this.open(),60);return}if(/language/.test(O)&&jn()!=="en"&&this.ear<kt[jn()].speech.length-1){this.ear++,this.again=setTimeout(()=>this.open(),60);return}if(/not-allowed|service|audio-capture|language/.test(O)||O==="network"&&++this.fails>2){let te=Date.now()-this.tapped<3e4;return this.stop(O!=="network"),te?F(O==="not-allowed"?"I need the microphone to hear you. You can also type.":O==="network"?"This browser cannot turn speech into text. Type to me instead.":"I cannot hear anything here. Type to me instead."):void 0}if(this.queued){let te=this.queued;if(this.queued=null,!/open|more|name/.test(te[2])||++this.rounds>3)return this.fire(te);this.carry=te[0],this.act=setTimeout(()=>this.fire(te),te[2]==="open"?4500:1500)}if(!n.speaking){if(this.waits&&(this.carry=this.text),J(),L)return Date.now()-this.idle>3e5?(this.slept=!0,this.stop(!1)):void ct.hush(()=>this.open());this.again=setTimeout(()=>this.open(),O==="network"?1500:Date.now()-C<1200?900:60)}};let z=ie&&D()?ct.track:null;c.track=!!z;try{z?c.start(z):c.start()}catch{z&&(ie=!1),this.rec=null,this.again=setTimeout(()=>this.open(),600)}J()},overMusic(c,C,O){if(xa.lastIndex=0,xa.test(c))return c;for(let z of C){let te=z.match(bp);if(te&&(O||te[0].length<z.length))return`${"Max"} ${z.slice(te[0].length)}`.trim()}let B=O&&C.find(z=>wp.test(z));return B?`${"Max"} ${B}`:c},duck(){if(!this.on||!D()||n.speaking||!ct.track){this.hot=0;return}let c=ct.mic(),C=c>Math.max(.07,this.over*2.4);if(this.hot=C?this.hot+1:0,C?this.over+=(c-this.over)*.008:this.over+=(c-this.over)*(c<this.over?.3:.03),this.hot>=2||C&&Date.now()<this.dip){let O=Date.now()<this.dip;this.dip=Date.now()+2200,O||(J(),this.missedDips++),clearTimeout(this.undip),this.undip=setTimeout(()=>J(),2230)}this.missedDips>3&&this.rec?.track&&(ie=!1,this.missedDips=0,this.pause(),this.open())},take(c,C,O=[]){let B=(V,ee)=>{xa.lastIndex=0;let le,de=-1;for(;(le=xa.exec(V))&&(de=le.index,!!ee););return de};this.awake()||(this.whole=!1);let z=B(c);if(z<0&&!this.awake()){let V=O.find(ee=>B(ee)>=0);if(!V)return;c=V,z=B(V)}let te=V=>{let ee=this.whole?-1:B(V,!this.awake());return`${this.carry} ${ee<0?V:V.slice(ee)}`.trim()},N=te(c),U=yu(N);if(O=O.map(te),U==="none"){let V=O.find(ee=>/sure|more|quick/.test(yu(ee)));V&&(O=[N,...O],N=V,U=yu(V))}if(this.idle=Date.now(),z>=0&&!this.perked&&(this.perked=!0,n.perk(),n.open||T(!0,!0)),z<0&&U==="none"&&N.split(" ").length<2)return;this.wake(),i.textContent=N,J();let ne=N.split(" ").length!==this.text.split(" ").length,se=Date.now();if(N===this.text&&!C)return;if(D()&&!L){let V=this.good&&N.toLowerCase().startsWith(this.good.raw.toLowerCase())?this.good:null;V&&/none|open/.test(U)?(N=V.raw,O=V.others,U=V.kind):/quick|sure|more/.test(U)?this.good={raw:N,others:O,kind:U,by:V?.by??se+(U==="more"?3400:2600)}:this.good=null}else this.good=null;if(this.text=N,clearTimeout(this.act),L){this.queued=[N,O,U];return}let I={quick:350,short:700,sure:1e3,name:1700,more:1500,none:1700,open:3e3}[U];C?this.due=U==="open"?se+I:Math.max(se+80,ne?se+I*.6:Math.min(this.due,se+I)):this.due=se+I,this.good&&(this.due=Math.min(this.due,Math.max(se+80,this.good.by))),this.waits=!0,this.late=this.due+2500,this.settle([N,O])},settle(c){this.act=setTimeout(()=>{if(Date.now()<this.late&&!D()&&Date.now()-this.loudAt<350)return this.due=Date.now()+250,this.settle(c);this.fire(c)},Math.max(0,this.due-Date.now()))},level(){let c=ct.mic();c&&(this.floor=Math.min(c,this.floor*1.03+4e-4),c>Math.max(.1,this.floor*3)&&(this.loudAt=Date.now()))},fire([c,C]){clearTimeout(this.act),this.good=null,this.waits=!1,this.queued=null,this.rounds=0,this.carry="",this.perked=!1,qe(c,!0,C)}};setInterval(()=>{ue.waits&&ue.level(),ue.duck()},80);function J(){let c=n.speaking?"speaking":ue.rec&&ue.on?ue.awake()?"listening":"standby":ue.rec?"closing":"off";e.dataset.state=c,M.volume(c==="speaking"||c==="listening"?8:Date.now()<ue.dip?14:ue.on&&!Q?Math.min(w,w===100?90:60):w),n.listening=c==="listening",s.textContent={speaking:"Speaking",listening:"Listening",standby:`Mic on. Say "${"Max"}"`,closing:"Closing the microphone",off:"Microphone off"}[c],a.setAttribute("aria-pressed",ue.on),a.querySelector("span").textContent=ue.on?"Mic off":"Speak",Ae.hidden=n.open||!(ue.on||ue.armed||ue.slept),Ae.classList.toggle("on",ue.on);let[C,O]=ue.on?[`Mic on. Say "${"Max"}"`,"Turn off"]:[`Tap anywhere, then say "${"Max"}"`,""];Be("#ear span").textContent!==C&&(Be("#ear span").textContent=C,Be("#ear b").textContent=O)}a.addEventListener("click",async()=>{if(ue.on)return d++,ct.stop(),n.speaking=!1,ue.stop();if(!Ua)return F("This browser cannot hear me out. Type to me instead.");if(ue.rec)return;ue.tapped=ue.idle=Date.now(),i.textContent="";let c=!$();await ue.start(),F(c?"Listening. Next time, just say my name.":"Listening.")}),Ae.addEventListener("click",c=>{c.stopPropagation(),ue.on&&ue.stop()});async function ye(){if(!Ua||!$())return;let c="";try{c=(await navigator.permissions.query({name:"microphone"})).state}catch{}if(c==="denied")return ae(!1);if(c==="granted"&&!Vr)return await ct.hear(q),await ue.start(),q&&ct.deaf(),ue.idle=Date.now(),ue.open();Ie()}function Ie(){ue.armed=!0,J(),addEventListener("pointerup",function c(C){if(!ue.armed||C.target.closest?.("#mic,#ear b"))return removeEventListener("pointerup",c);removeEventListener("pointerup",c),ue.tapped=ue.idle=Date.now(),ct.unlock(),ue.start().then(()=>{!n.open&&!n.speaking&&ct.hush(()=>ue.open())})})}let Oe=0,we=0;async function qe(c,C,O,B){i.textContent=c,g.hidden=!0;let z=B??Rh(c,{out:n.isOut(),playing:D(),light:E==="torch"||n.flood,camera:E==="face",timer:!!A},O),te=++p;if(ue.held=!1,!z)return;if(z.miss&&(we=Date.now()-Oe<3e4?we+1:1,Oe=Date.now(),C&&we>2))return ue.until=0,J();z.lang&&(ct.tongue(z.lang),ue.ear=0,ct.unlock(),ct.load(),Zt()),z.g&&n.gesture(z.g),z.link&&(g.hidden=!1),Ls.stop();let N=z.say,U=z.v,ne,se=!1,I=ee=>{vt(),se=Vr,ue.sleepy=!0,L&&ue.on&&ue.stop(!1),Array.isArray(ee)?M.found(ee):M.start(ee)};switch(Be("#chips").classList.toggle("all",z.do==="help"),Be("#find").hidden=!0,Be("#find").classList.remove("big"),Me(),z.do){case"play":{I(M.pick(z.style)),N=Cx[z.style??""],Q&&z.where!=="youtube"&&dt(z.style?`${z.style} music`:"top hits");break}case"next":D()?(M.next(),N="Next one.",se=Vr,ue.sleepy=!0):N="Next what? Ask me to play something first.";break;case"music-off":N=D()?"Music off.":"Quiet it is.",L&&$()&&D()&&(ue.on=!0),M.stop();break;case"search":{if(Q&&z.where!=="youtube"){M.stop(),dt(z.what,!0),N=`${z.what}. ${it("Tap once, and Spotify opens at your song.")}`,U=["Tap once, and Spotify opens at your song."];break}let ee=wa(z.what),le=ee?[ee]:await dp(z.what);if(te!==p)return;if(z.where==="spotify"&&dt(z.what),le&&le!=="limit"){ee?(M.pick(ee.style),I(ee)):I(le);let{artist:de,title:ce}=le[0];N=`${ce}, by ${de}.`,U=["Good choice."],se||(N=`${it("Good choice.")} ${jn()==="en"?N:`${de}, ${ce}.`}`);break}I(M.pick(fs(z.what.toLowerCase()))),Be("#yt").href=`https://www.youtube.com/results?search_query=${encodeURIComponent(z.what)}`,dt(z.what),Me("yt","sp"),N=le?"I have used up my song searches for today. Here is one from my own list.":"I cannot find that one right now. Here is one I like.";break}case"rap":if(ue.held=!0,M.stop(),await F("Alright. Give me a beat. Never mind, I brought my own."),te!==p)return;Ls.start(),n.gesture("dance"),await k(2600);for(let ee of z.lines){if(te!==p)return Ls.stop();n.gesture("dance"),await F(ee)}if(te!==p)return;setTimeout(()=>te===p&&Ls.stop(),2600),ue.held=!1,N="Thank you, Kigali.";break;case"light-on":N=await rn(!0);break;case"light-off":N=await rn(!1);break;case"camera-on":N=await wt()?"There you are. Move, and my eyes will follow you.":Wt();break;case"camera-off":N=E==="face"?"Eyes closed. The camera is off.":"The camera is already off.",E==="face"&&vt();break;case"photo":await wt()?(N="Move a little to the left. Three. Two. One.",ne=Ve):N=Wt();break;case"timer":clearTimeout(_),A=Date.now()+z.secs*1e3,_=setTimeout(gn,z.secs*1e3);break;case"all-off":M.stop(),await rn(!1),vt();break;case"volume":w=z.up?100:35;break;case"timer-off":clearTimeout(_),A=0;break;case"eyes":n.tint=z.tints?.[0]??null,n.tints=z.tints??null;break;case"knock":n.knock();break;case"lang":ct.tongue(z.to),ue.ear=0,ct.unlock(),ct.load(),Zt();break;case"weather":if([N,U]=await xt(z),te!==p)return;break;case"look":Ne("Search the web",`https://www.google.com/search?q=${encodeURIComponent(z.what)}`);break;case"verse":Ne(...z.source);break;case"care":Ne("Find someone to talk to","https://findahelpline.com");break;case"site":{let ee=window.open(z.url,"_blank");ee&&(ee.opener=null),Ne(`Open ${z.title}`,z.url),ee||(N=`${it(N)} ${it("Tap here to open it.")}`,U=[z.say,"Tap here to open it."]);break}case"status":[N,U]=await Ut();break;case"deaf":ue.stop();break;case"escape":ue.sleepy=!0,ne=()=>{vt(),T(!1),n.escape()};break;case"lock":ne=()=>n.lock();break;case"sound-on":case"sound-off":ds.on!==(z.do==="sound-on")&&Be("#sound").click();break;case"bye":ue.sleepy=!0;break}M.on&&M.cold()&&/play|next|search/.test(z.do)&&Be("#yt").hidden&&(N="Click once, and it plays.",U=null),z.first&&!se&&(U=[...z.first,...U??[N]],N=`${z.first.map(it).join(" ")} ${it(N)}`);let V=await F(N,U??void 0,z.own,se);te===p&&(V&&await ne?.(),z.do==="bye"&&!ue.on&&T(!1))}async function Ut(){let c=[it("All systems up.")],C=["All systems up."],O=Th(),B=jn()==="en";B&&(c.push(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`),C.push(...O));try{let N=await navigator.getBattery?.();if(N&&B){let U=Math.round(N.level*100);c.push(`Battery at ${U} percent${N.charging?", charging":""}.`),C.push("Battery at",...Ia(U),N.charging?"percent, charging.":"percent.")}}catch{}let z=navigator.onLine?"You are online.":"You are offline.";c.push(it(z)),C.push(z);let te=n.isOut()?"The glass is broken.":"The glass is holding, for now.";return c.push(it(te)),C.push(te),[c.join(" "),C]}let Me=(...c)=>{for(let C of["yt","sp","here","more"])Be("#"+C).hidden=!c.includes(C)},Ze="",dt=(c,C)=>{Ze=c,Be("#sp").href=`https://open.spotify.com/search/${encodeURIComponent(hp(c))}`,Be("#sp").textContent=C?"Play on Spotify":"Open in Spotify",Be("#find").classList.toggle("big",!!C),Me("sp",C&&"here"),Be("#find").hidden=!1};Be("#here").addEventListener("click",()=>{p++,ct.unlock(),ct.stop(),qe(Ze,!1,null,{do:"search",what:Ze,where:"youtube"})});let Ne=(c,C)=>{Be("#more").textContent=c,Be("#more").href=C,Me("more"),Be("#find").hidden=!1},Ft=[[1,"Clear sky."],[2,"Partly cloudy."],[3,"Cloudy."],[48,"Fog."],[57,"Light rain."],[61,"Light rain."],[67,"Rain. Take an umbrella."],[77,"Snow. Wear something warm."],[80,"Light rain."],[82,"Rain. Take an umbrella."],[86,"Snow. Wear something warm."],[99,"Thunderstorms. Stay inside, like me."]];async function xt(c){let C=async O=>{let B=await fetch(O,{signal:AbortSignal.timeout?.(6e3)});if(!B.ok)throw B;return B.json()};try{let O=c.at,B=c.place;if(!O){let se=(await C(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(B)}`)).results?.[0];if(!se)return["I cannot find that place."];O=[se.latitude,se.longitude],B=se.name}let z=await C(`https://api.open-meteo.com/v1/forecast?latitude=${O[0]}&longitude=${O[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=auto&forecast_days=2`),te=Math.round(c.tomorrow?z.daily.temperature_2m_max[1]:z.current.temperature_2m),N=c.tomorrow?z.daily.weather_code[1]:z.current.weather_code,U=Ft.find(([se])=>N<=se)?.[1]??"Cloudy.",ne=jn();return Ne("Weather data by Open-Meteo.com","https://open-meteo.com/"),ne!=="en"&&ne!=="fr"?[`${B}${c.tomorrow?" +1":""}, ${te}\xB0. ${it(U)}`,["Here it is.",U]]:[`${B}. ${it(c.tomorrow?"Tomorrow, up to":"It's")} ${te} ${it("degrees.")} ${it(U)}`,[c.tomorrow?"Tomorrow, up to":"It's",...Ia(te),"degrees.",U]]}catch{return["I cannot reach the weather right now."]}}let Zt=()=>{let c=jn();for(let C of document.querySelectorAll("#langs button"))C.setAttribute("aria-pressed",C.dataset.to===c)};Be("#langs").addEventListener("click",c=>{let C=c.target.closest("button");C&&C.dataset.to!==jn()&&_t(`speak ${C.dataset.name}`)}),ct.tongue(jn()),Zt();let _t=c=>{c.trim()&&(p++,ct.unlock(),ct.stop(),qe(c.trim()))};r.addEventListener("submit",c=>{c.preventDefault();let C=o.value;o.value="",_t(C)}),Be("#chips").addEventListener("click",c=>{let C=c.target.closest("button");C&&_t(C.dataset.say||C.textContent)});function gn(){if(n.speaking)return void setTimeout(gn,400);A=0,n.gesture("nod"),n.flash(),navigator.vibrate?.([200,100,200]),n.open||T(!0,!0),L&&ue.rec?t.textContent=Be("#live").textContent=it("Time's up."):F("Time's up.")}let Vt="",Wt=()=>Vt==="NotAllowedError"?"I need your permission for the camera. You can allow it in the browser settings.":"I cannot find a camera here.";async function qt(c,C){vt();try{x=await navigator.mediaDevices.getUserMedia({video:c,audio:!1})}catch(O){return Vt=O?.name,x=null,!1}return n.open?(E=C,x.getVideoTracks()[0].addEventListener("ended",vt),!0):(vt(),!1)}function vt(){x?.getTracks().forEach(c=>c.stop()),x=null,E==="face"&&(h.srcObject=null,u.hidden=!0,n.seen=null),E="",n.flood=!1,P.setAttribute("aria-pressed",!1),e.classList.remove("cam"),S&&(URL.revokeObjectURL(f.src),S=null)}let P=Be("#lamp");async function rn(c){if(!c){let C=E==="torch"||n.flood;return E!=="face"&&vt(),n.flood=!1,P.setAttribute("aria-pressed",!1),C?"Light off. Back to the dark.":"It is already off."}if(Wr&&navigator.mediaDevices?.getUserMedia&&await qt({facingMode:{exact:"environment"}},"torch")){let C=x.getVideoTracks()[0];for(let O=0;O<4;O++)if(await new Promise(B=>setTimeout(B,250)),C.getCapabilities?.().torch)try{return await C.applyConstraints({advanced:[{torch:!0}]}),P.setAttribute("aria-pressed",!0),"Light on. Your phone counts it as camera use, but I am not looking."}catch{}vt()}return E==="face"&&vt(),n.flood=!0,P.setAttribute("aria-pressed",!0),n.isOut()?"No flashlight on this device. I will glow instead.":"No flashlight on this device, so use my eyes."}async function wt(){if(M.stop(),E==="face"&&x)return Ue(),!0;if(!navigator.mediaDevices?.getUserMedia)return Vt="",!1;if(!await qt({facingMode:"user",width:{ideal:1280},height:{ideal:960}},"face"))return!1;h.srcObject=x,u.hidden=!1,e.classList.add("cam"),Ue();try{await h.play()}catch{}let c=n.portrait(900);return v.width=1080,v.height=1350,v.getContext("2d").drawImage(c,330,520,830,830),Bt(),!0}let Tt=document.createElement("canvas");Tt.width=40,Tt.height=30;let pe=Tt.getContext("2d",{willReadFrequently:!0});function Bt(){let c,C=x,O=()=>{if(!(x!==C||E!=="face")){if(h.videoWidth&&!document.hidden){pe.drawImage(h,0,0,40,30);let B=pe.getImageData(0,0,40,30).data,z=0,te=0,N=0,U=new Uint8Array(1200);for(let ne=0;ne<1200;ne++)if(U[ne]=B[ne*4]+B[ne*4+1]*2+B[ne*4+2]>>2,c){let se=Math.abs(U[ne]-c[ne]);se>16&&(z+=se,te+=se*(ne%40),N+=se*Math.floor(ne/40))}c=U,z>260&&(n.seen={x:1-2*te/z/39,y:1-2*N/z/29,at:performance.now()})}setTimeout(O,90)}};O()}let Ue=()=>{f.hidden=!0,S&&(URL.revokeObjectURL(f.src),S=null),Be("#keep").hidden=!0,Be("#shoot").textContent="Take our photo"};async function Ve(){if(E!=="face"||!h.videoWidth)return;let c=document.createElement("canvas");c.width=1080,c.height=1350;let C=c.getContext("2d"),O=h.videoWidth,B=h.videoHeight,z=Math.max(1080/O,1350/B);C.save(),C.translate(1080,0),C.scale(-1,1),C.drawImage(h,(1080-O*z)/2,(1350-B*z)/2,O*z,B*z),C.restore(),C.drawImage(v,0,0);let te=await new Promise(N=>c.toBlob(N,"image/jpeg",.92));!te||E!=="face"||(Ue(),S=new File([te],"me-and-arnan.jpg",{type:"image/jpeg"}),f.src=URL.createObjectURL(te),f.hidden=!1,Be("#keep").hidden=!1,Be("#shoot").textContent="Again",n.flash(),n.gesture("wink"),await F("Got it. I did not blink."))}Be("#shoot").addEventListener("click",()=>f.hidden?Ve():Ue()),Be("#keep").addEventListener("click",async()=>{if(!S)return;if(Wr&&navigator.canShare?.({files:[S]})){try{await navigator.share({files:[S]})}catch{}return}let c=document.createElement("a");c.href=f.src,c.download=S.name,c.click()}),Be("#blind").addEventListener("click",()=>vt()),P.addEventListener("click",()=>_t(P.getAttribute("aria-pressed")==="true"?"light off":"flashlight on"));function T(c,C){if(n.open!==c)if(n.open=c,document.documentElement.classList.toggle("talking",c),e.inert=!c,l.setAttribute("aria-expanded",c),c){if(ct.load(),n.stage(),Be("#find").hidden=!0,Be("#chips").classList.remove("all"),i.textContent="",g.hidden=!0,t.textContent="",J(),!C){try{ct.unlock()}catch{}let O=vm(n.isOut());F(O.say,O.v),Wr||o.focus({preventScroll:!0})}}else p++,M.stop(),Ls.stop(),d++,ct.stop(),n.speaking=!1,ue.until=0,ue.perked=!1,vt(),e.contains(document.activeElement)&&l.focus({preventScroll:!0}),ue.on&&(L?ct.hush(()=>ue.open()):ue.open()),J()}l.addEventListener("click",()=>T(!n.open)),Be("#shut").addEventListener("click",()=>T(!1)),addEventListener("keydown",c=>{c.key==="Escape"&&n.open&&T(!1)}),y.addEventListener("click",()=>{m=!m,m&&ct.quiet(),y.setAttribute("aria-pressed",m),y.textContent=m?"Unmute":"Mute"}),Ua||(a.hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden?(ue.pause(),ct.deaf(),Ls.stop(),E!=="torch"&&vt()):ue.on&&(Wr||ct.hear(),L?Ie():ue.open()),J()}),addEventListener("pagehide",vt),setInterval(()=>{let c=A?Math.max(0,Math.round((A-Date.now())/1e3)):0;Be("#left").textContent=c?`${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}`:""},500),Be("#next").addEventListener("click",()=>M.next()),Be("#hold").addEventListener("click",()=>{M.stop(),L&&$()&&(ue.on=!0,F("Music off.")),J()}),n.close=()=>T(!1),J(),ye()}ut.enabled=!1;var Fa=n=>document.querySelector(n),Oa=document.documentElement,Kt=matchMedia("(prefers-reduced-motion: reduce)").matches,Fs=matchMedia("(hover:hover) and (pointer:fine)").matches,an=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Lt=(n,e,t)=>n+(e-n)*t,ht=(n,e,t)=>{let i=an((t-n)/(e-n));return i*i*(3-2*i)},Jt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);!Kt&&Fs&&Oa.classList.add("eyes");var Im=Fa("#stage"),Ht;try{Ht=new Yl({canvas:Im,antialias:!1,powerPreference:"high-performance"})}catch{Oa.classList.add("flat","ready")}Ht&&kx();async function kx(){Ht.outputColorSpace=Ts,Ht.autoClear=!1;let n=Ht.capabilities.getMaxAnisotropy(),e=async H=>{let oe=new Image;oe.decoding="async",oe.src=H,await oe.decode();let Ce=new Sn(oe);return Ce.colorSpace=ci,Ce.premultiplyAlpha=!0,Ce.minFilter=Vi,Ce.anisotropy=Math.min(4,n),Ce.needsUpdate=!0,Ce},t=async H=>new Int16Array(await(await fetch(H)).arrayBuffer()),i;try{i=await Promise.all([...["head-front","head-left","head-right","head-down","body","hand-open","hand-fist","cables"].map(H=>e(`img/${H}.webp`)),t("img/head.bin"),t("img/hand.bin")])}catch{Oa.classList.add("flat","ready");return}let[s,a,r,o,l,u,h,v,f,g]=i,y={uKey:{value:new tt(1,1,1)},uBack:{value:new tt(.1,.3,1)},uEye:{value:new tt(.7,.88,1)},uGold:{value:new tt(1,.62,.18)},uExp:{value:.2},uCharge:{value:0},uTime:{value:0},uCur:{value:new je},uPalm:{value:new je(.4,.4)},uCurAmt:{value:0}},w={transparent:!0,depthTest:!1,depthWrite:!1,blending:il,blendSrc:sl,blendDst:gr,side:$n},m=(H,oe,Ce)=>new qn({vertexShader:H,fragmentShader:oe,uniforms:Ce,...w}),d=new As,x=new _n(30,1,.05,10),E=(H,oe,Ce=d)=>(H.renderOrder=oe,H.frustumCulled=!1,Ce.add(H),H),_={uBack:y.uBack,uC:{value:new je},uTime:y.uTime,uAsp:{value:1},uPow:{value:0}};E(new ln(new _i(2,2),m(nh,Zf,_)),0);let A={uCol:{value:new tt},uTime:y.uTime,uOn:{value:0},uHear:{value:0},uTalk:{value:0},uMic:{value:0}},S=E(new ln(new _i(1,1),m(th,rp,A)),1),p=new zi;d.add(p);let M=(H,oe,Ce)=>{let pt=new En,He=[];for(let ve=0;ve<oe;ve++)for(let We=0;We<H;We++){let rt=ve*(H+1)+We;He.push(rt,rt+1,rt+H+1,rt+1,rt+H+2,rt+H+1)}for(let ve in Ce)pt.setAttribute(ve,new Yt(Ce[ve],Ce[ve].length/((H+1)*(oe+1))));return pt.setIndex(He),pt},D=82,k=108,F=(D+1)*(k+1),j=880,L=60,q=820,Q=1080,ie=new Float32Array(F*2),X=new Float32Array(F*2),ae=[0,1,2].map(H=>Float32Array.from(f.subarray(H*F*2,(H+1)*F*2),oe=>oe/8));for(let H=0,oe=0;H<=k;H++)for(let Ce=0;Ce<=D;Ce++,oe++){ie[oe*2]=j+q*Ce/D,ie[oe*2+1]=L+Q*H/k;let pt=Math.max(0,Ce-2),He=Math.min(D,Ce+2),ve=(He-pt)*q/D,We=H*(D+1);for(let rt of[0,1])X[oe*2+rt]=1+(ae[rt][(We+He)*2]-ae[rt][(We+pt)*2])/ve}let $={...y,tF:{value:s},tL:{value:a},tR:{value:r},tD:{value:o},uYaw:{value:0},uPit:{value:1},uLid:{value:1},uWink:{value:0},uTalk:{value:0},uEyeOn:{value:0},uGaze:{value:new je},uCrop:{value:new je(j,L)},uCropSize:{value:new je(q,Q)}},re=M(D,k,{a:ie,dL:ae[0],dR:ae[1],dD:ae[2],squeeze:X});re.setAttribute("position",new Yt(new Float32Array(F*3),3));let _e=2576/1449,Ae=833/1449,ue=new _i(_e,Ae);ue.translate(0,Ae/2,0),E(new ln(ue,m(th,jf,{...y,tB:{value:l}})),2,p),E(new ln(re,m(Xf,Yf,$)),3,p);let J=49,ye=70,Ie=(J+1)*(ye+1),Oe=new Float32Array(Ie*2),we=Float32Array.from(g,H=>H/8);for(let H=0,oe=0;H<=ye;H++)for(let Ce=0;Ce<=J;Ce++,oe++)Oe[oe*2]=980*Ce/J,Oe[oe*2+1]=1389*H/ye;let qe=M(J,ye,{a:Oe,d:we});qe.setAttribute("position",new Yt(new Float32Array(Ie*3),3));let Ut=H=>{let oe={...y,tO:{value:u},tC:{value:h},uFist:{value:0},uAlpha:{value:0},uDim:{value:1}},Ce=E(new ln(qe,m(Jf,Kf,oe)),H);return Ce.position.z=.12,{m:Ce,u:oe,x:0,y:-.6,vx:0,vy:0,s:.5,push:0}},Me=Ut(5),Ze=Ut(4),dt=Fs?15:10,Ne=22,Ft=new En,xt=new Float32Array(dt*Ne*2*3),Zt=new Float32Array(dt*Ne*2*2),_t=[],gn=[...Array(dt)].map((H,oe)=>{let Ce=oe%2?1:-1,pt=(oe+.5)/dt,He=Ce*Lt(.08,.82,pt)+Jt(-.05,.05),ve=Jt(.0045,.012),We=[Ce*Jt(.03,.13),Jt(.46,.74)];for(let ze=0;ze<Ne;ze++){let st=(oe*Ne+ze)*2;Zt[st*2]=-1,Zt[st*2+1]=ze/Ne,Zt[st*2+2]=1,Zt[st*2+3]=ze/Ne,ze<Ne-1&&_t.push(st,st+1,st+2,st+1,st+3,st+2)}let rt=[...Array(Ne)].map((ze,st)=>{let $e=st/(Ne-1);return{x:Lt(He,We[0],$e*$e),y:Lt(1.25,We[1],$e),px:0,py:0}});rt.forEach(ze=>{ze.px=ze.x,ze.py=ze.y});let lt=Math.hypot(He-We[0],1.25-We[1])*Jt(1.02,1.11)/(Ne-1);return{p:rt,top:He,end:We,w:ve,len:lt,cut:.12+.78*(oe*7%dt)/dt,loose:!1,ph:Jt(6)}});Ft.setAttribute("position",new Yt(xt,3)),Ft.setAttribute("k",new Yt(Zt,2)),Ft.setIndex(_t);let Vt={uBack:y.uBack,uPow:_.uPow};E(new ln(Ft,m(Qf,ep,Vt)),1);let Wt=260,qt=new En,vt=new Float32Array(Wt*3),P=new Float32Array(Wt),rn=new Float32Array(Wt),wt=new Float32Array(Wt*2),Tt=0;qt.setAttribute("position",new Yt(vt,3)),qt.setAttribute("life",new Yt(P,1)),qt.setAttribute("size",new Yt(rn,1));let pe={uPx:{value:1}},Bt=E(new ur(qt,m(tp,np,pe)),6),Ue=(H,oe,Ce,pt=1)=>{for(let He=0;He<Ce;He++){let ve=Tt++%Wt,We=Jt(6.28),rt=Jt(.1,.9)*pt;vt[ve*3]=H,vt[ve*3+1]=oe,vt[ve*3+2]=.1,wt[ve*2]=Math.cos(We)*rt,wt[ve*2+1]=Math.sin(We)*rt+.25*pt,P[ve]=Jt(.4,1.1),rn[ve]=Jt(3,9)}},Ve=new Mn(4,4,{samples:4,depthBuffer:!1}),T=new As,c=new As,C={value:0},O={tS:{value:Ve.texture},uBack:y.uBack,uAsp:_.uAsp,uCrack:{value:0},uShatter:{value:0},uTouch:{value:0},uTime:y.uTime,uHit:{value:new je},uPalm2:{value:new je},uFlash:C,uFlood:{value:0},uE1:{value:new je},uE2:{value:new je}},B=new ln(new En,m(ip,sp,O));B.frustumCulled=!1,T.add(B);let z={tC:{value:v},uAsp:_.uAsp,uTime:y.uTime,uOn:{value:0},uPar:{value:new je},uFlash:{value:0}},te=new ln(new _i(2,2),m(nh,ap,z));te.frustumCulled=!1,c.add(te);function N(H){let Ce=[0,.035,.085,.15,.235,.34,.47,.63,.84,1.12,1.5,2.1,3.2].map($e=>$e*Math.max(1,H*.62)),pt=[...Array(27)].map(($e,tn)=>(tn+Jt(-.32,.32))/27*Math.PI*2),He=Ce.map(($e,tn)=>pt.map((bn,yt)=>{let St=$e*Jt(.86,1.14),Dt=bn+Math.sin(tn*1.7+yt)*.035;return[Math.cos(Dt)*St,Math.sin(Dt)*St]})),ve=[],We=[],rt=[],lt=[],ze=$e=>{let tn=[0,1].map(St=>$e.reduce((Dt,Ln)=>Dt+Ln[St],0)/$e.length),bn=[Jt(),Jt(),Jt()],yt=St=>{let Dt=[9,9,9,9];return $e.forEach((Ln,Kn)=>{let pi=$e[(Kn+1)%$e.length],Va=pi[0]-Ln[0],Wa=pi[1]-Ln[1];Dt[Kn]=Math.abs(Va*(Ln[1]-St[1])-(Ln[0]-St[0])*Wa)/(Math.hypot(Va,Wa)||1)}),Dt};for(let St=1;St<$e.length-1;St++)for(let Dt of[$e[0],$e[St],$e[St+1]])ve.push(Dt[0],Dt[1],0),We.push(...tn),rt.push(...yt(Dt)),lt.push(...bn)};for(let $e=0;$e<Ce.length-1;$e++)for(let tn=0;tn<27;tn++){let bn=(tn+1)%27,yt=[He[$e][tn],He[$e+1][tn],He[$e+1][bn],He[$e][bn]];$e?Math.random()<.42?(ze([yt[0],yt[1],yt[2]]),ze([yt[0],yt[2],yt[3]])):ze(yt):ze([[0,0],yt[1],yt[2]])}let st=new En;st.setAttribute("position",new Yt(new Float32Array(ve),3)),st.setAttribute("c",new Yt(new Float32Array(We),2)),st.setAttribute("e",new Yt(new Float32Array(rt),4)),st.setAttribute("rnd",new Yt(new Float32Array(lt),3)),B.geometry.dispose(),B.geometry=st}let U,ne,se,I=Math.min(devicePixelRatio||1,Fs?1.75:1.5),V=0;function ee(){U=innerWidth,ne=Im.clientHeight||innerHeight,se=U/ne,_.uAsp.value=se,x.aspect=se,x.updateProjectionMatrix(),Ht.setPixelRatio(I),Ht.setSize(U,ne,!1),Ve.setSize(Math.round(U*I),Math.round(ne*I)),pe.uPx.value=I*ne/900,Math.abs(se-V)>.02&&(N(se),V=se)}ee(),addEventListener("resize",ee);let le=Kt?null:new qf({lerp:.11}),de=(H,oe=1.6)=>{let Ce=H*innerHeight;le?le.scrollTo(Ce,{duration:oe,force:!0}):scrollTo(0,Ce)},ce={x:0,y:.1,at:-9,down:!1},xe={x:0,y:0},Z=0,Qe=-1,Pe=!1,fe=0,et=-9,Gt=0,Nt=!1,Jn=0,Os=0,za=0,Ba=H=>{ce.x=(H.clientX/U-.5)*se,ce.y=.5-H.clientY/ne,ce.at=Z,ce.cx=H.clientX,ce.cy=H.clientY};addEventListener("pointermove",Ba,{passive:!0}),addEventListener("pointerdown",H=>{if(Ba(H),H.target.closest("a,button"))return;let oe=scrollY/innerHeight;oe>.95&&oe<2.75&&Ga()},{passive:!0});let Ga=()=>{Z-et>.5&&(et=Z,Gt=0)},fn=Fa("#palm"),zs=Fa("#mood"),ki=H=>{Pe=H,H||(Je.auto=!1),fn.classList.toggle("on",H),H&&navigator.vibrate&&navigator.vibrate(12)};fn.addEventListener("pointerdown",H=>{fn.setPointerCapture?.(H.pointerId),ki(!0)});for(let H of["pointerup","pointercancel","lostpointercapture","blur"])fn.addEventListener(H,()=>ki(!1));fn.addEventListener("keydown",H=>{(H.key===" "||H.key==="Enter")&&(H.preventDefault(),H.repeat||ki(!0))}),fn.addEventListener("keyup",()=>ki(!1)),fn.addEventListener("contextmenu",H=>H.preventDefault()),Fa("#sound").addEventListener("click",H=>{let oe=ds.toggle();H.currentTarget.setAttribute("aria-pressed",oe),H.currentTarget.textContent=oe?"Sound on":"Sound off"}),document.querySelectorAll("[data-go]").forEach(H=>H.addEventListener("click",oe=>{oe.preventDefault(),de(+H.dataset.go,2)})),addEventListener("keydown",H=>{(H.key==="f"||H.key==="F")&&!H.target.closest?.("input")&&!H.metaKey&&!H.ctrlKey&&(document.fullscreenElement?document.exitFullscreen():Oa.requestFullscreen?.())});let Je={open:!1,speaking:!1,listening:!1,tint:null,tints:null,flood:!1,seen:null,auto:!1,act:null,pop:0,gesture(H){this.act={k:H,at:Z}},isOut:()=>Nt,flash(){this.pop=1},knock(){this.gesture("bump")},perk(){ji=1,Fe=Z+2},escape(){de(3,1.4),setTimeout(()=>{this.auto=!0},Kt?100:1500)},lock(){de(0,2)},stage(){de(Nt?5:0,1.1),this.since=Z},portrait:R},Bs=[[/^(no|not|never|nothing|cannot|don't|wrong)$/,"no"],[/^(yes|good|easy|happy|done|sure|right|of course)$/,"yes"],[/^(why|how|who|what|if|maybe)$/,[.16,-.1]],[/^(you|your|you're)$/,[0,.02]],[/^(up|sky|light|stars|voyager|drones?)$/,[.08,-.18]],[/^(i|me|my|i'm|myself)$/,[-.05,.12]],[/^(here|glass|screen|down|moth)$/,[-.14,.14]]],yn={look:[0,0],at:-9,bob:0};Je.word=(H,oe,Ce)=>{let pt=H.toLowerCase().replace(/[^a-z0-9']/g,""),He=/[.!?]$/.test(H);(pt.length>5||He)&&(yn.bob=Math.min(1.3,yn.bob+(pt.length>5?.9:.6)));let ve=Bs.find(([We])=>We.test(pt));ve&&Z-yn.at>.5?(yn.at=Z,ve[1]==="no"?(!Je.act||Z-Je.act.at>2)&&Je.gesture("no"):ve[1]==="yes"?Je.gesture("nod"):yn.look=ve[1]):(Z-yn.at>1.5||He&&Z-yn.at>.8)&&(yn.at=Z,yn.look=[Jt(-.2,.2),Jt(-.09,.1)]),oe>=Ce-1&&(yn.look=[0,0])};let Xi=0,Rn=0,Ri=0,Yi=0,Gs=0,ji=0,Ji=0,Ha=0,Hs=0,b=[1,1,1];function R(H){let oe=new Mn(H,H,{samples:4,depthBuffer:!1}),Ce=d.children.filter(yt=>yt!==p&&yt.visible),pt=new _n(30,1,.05,10),He=[],ve=(yt,St)=>{let Dt=yt.value;He.push([yt,Dt?.clone?Dt.clone():Dt]),Dt?.copy?Dt.copy(St):yt.value=St};ve($.uYaw,-.28),ve($.uPit,0),ve($.uLid,0),ve($.uWink,0),ve($.uTalk,0),ve($.uEyeOn,1),ve($.uGaze,new je(.35,0)),ve(y.uExp,1.05),ve(y.uKey,new tt(1.05,1.02,.98)),ve(y.uBack,new tt(.9,.88,.85)),ve(y.uCurAmt,0),ve(y.uCharge,0);let We=p.position.clone(),rt=p.scale.x;p.position.set(0,0,0),p.scale.setScalar(1),pt.position.set(0,.5,1.866),Ce.forEach(yt=>yt.visible=!1);let lt=new tt,ze=Ht.getClearAlpha();Ht.getClearColor(lt),Ht.setClearColor(0,0),Ht.setRenderTarget(oe),Ht.clear(),Ht.render(d,pt);let st=new Uint8Array(H*H*4);Ht.readRenderTargetPixels(oe,0,0,H,H,st),Ht.setRenderTarget(null),Ht.setClearColor(lt,ze),oe.dispose(),Ce.forEach(yt=>yt.visible=!0),p.position.copy(We),p.scale.setScalar(rt),He.forEach(([yt,St])=>{yt.value?.copy?yt.value.copy(St):yt.value=St});let $e=document.createElement("canvas");$e.width=$e.height=H;let tn=$e.getContext("2d"),bn=tn.createImageData(H,H);for(let yt=0;yt<H;yt++)for(let St=0;St<H;St++){let Dt=((H-1-yt)*H+St)*4,Ln=(yt*H+St)*4,Kn=st[Dt+3],pi=Kn?255/Kn:0;bn.data[Ln]=st[Dt]*pi,bn.data[Ln+1]=st[Dt+1]*pi,bn.data[Ln+2]=st[Dt+2]*pi,bn.data[Ln+3]=Kn}return tn.putImageData(bn,0,0),$e}let Y=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?Nt?"It came with you":"Come back":Nt?"It got out":Y});let G=Fa("main"),W=[...document.querySelectorAll(".say")],ge=[...document.querySelectorAll("nav [data-go]")],ke=Fa("#bug"),he=(H,oe,Ce,pt,He,ve,We=1)=>{let rt=Math.max(1,Math.ceil(ve*He/.3)),lt=ve/rt;for(let ze=0;ze<rt;ze++)H[Ce]+=((pt-H[oe])*He*He-2*We*He*H[Ce])*lt,H[oe]+=H[Ce]*lt},me={yaw:0,vyaw:0,pit:1,vpit:0,gx:0,vgx:0,gy:0,vgy:0,lid:1},Fe=3,Ge={x:0,y:0,t:0},ot=[[.09,.27,.95],[.62,.76,1],[1,.52,.13]],Le=[[.62,.76,1.12],[.96,1,1.06],[1.12,.96,.78]],nt=(H,oe)=>{let Ce=Math.min(H.length-2,Math.floor(oe)),pt=oe-Ce;return H[Ce].map((He,ve)=>Lt(He,H[Ce+1][ve],pt))},gt={x:0,y:0,vx:0,vy:0};function ft(H,oe){Z+=H,y.uTime.value=Z,Qe<0&&(Qe=Z+(Kt?0:.7));let Ce=Z-Qe,pt=ht(0,.1,Ce),He=se>.9,ve=He,We=ht(.75,1.45,oe),rt=ht(2.35,2.95,oe),lt=an((oe-3.05)/.95)*.8,ze=an((oe-4)/.85),st=Pe||Je.auto&&oe>2.6;oe>4.1&&(Je.auto=!1),Je.open&&!Nt&&oe>.6&&Z-Je.since>1.6&&Je.close(),Ri+=((Je.open&&!Nt?1:0)-Ri)*Math.min(1,H*4),oe>2.6&&oe<4.05&&st?fe=Math.min(1.02,fe+H/2.3):oe<4&&(fe=Math.max(0,fe-H*.35)),oe<2.3&&(fe=0),st&&fe>=1&&!za&&(za=1,ki(!1),setTimeout(()=>de(5,Kt?0:2.1),330)),oe<3.6&&!st&&fe<.5&&(za=0);let $e=an(Math.max(lt,fe,ze>0?1:0));y.uCharge.value=$e;let tn=Je.seen&&performance.now()-Je.seen.at<2500?Je.seen:null;if(tn||Je.open&&(Je.listening||Je.speaking)&&Z-ce.at>1.2){let be=ve?.21*Math.min(se,1.8):0,Rt=tn?be+tn.x*.55:be,Pi=tn?.1+tn.y*.3:.06;xe.x+=(Rt-xe.x)*Math.min(1,H*6),xe.y+=(Pi-xe.y)*Math.min(1,H*6)}else Z-ce.at>(Fs?5:2.6)?(Z>Ge.t&&(Ge={x:Jt(-.42,.42)*se,y:Jt(-.25,.3),t:Z+Jt(1.1,3.2)}),xe.x+=(Ge.x-xe.x)*Math.min(1,H*7),xe.y+=(Ge.y-xe.y)*Math.min(1,H*7)):(xe.x+=(ce.x-xe.x)*Math.min(1,H*16),xe.y+=(ce.y-xe.y)*Math.min(1,H*16));let bn=Math.min(1,se*1.82),yt=Lt(1,He?1.2:1.12,We)*Lt(1,1.07,rt),St=bn*yt*(1+(Ji*.035+ji*.02+Ha*.1)*(Kt?.4:1)),Dt=He?Lt(-.17*We,.2,Ri)*Math.min(se,1.8):-.03*We,Ln=Kt?0:Math.sin(Z*1.15)*.0035,Kn=Kt?0:Jn*(Math.sin(Z*71)+Math.sin(Z*53))*.006;p.scale.setScalar(St),p.position.set(Dt+Kn,(He?0:-.02)-(St-bn)*(He?.52:.3)+Ln+(He?0:.15*Ri),0);let pi=Dt,Va=p.position.y+.6*St-.5;x.position.set(Kt?0:xe.x*.035,.5+(Kt?0:xe.y*.02),1.866),x.lookAt(0,.5,0);let Wa=xe.x-pi,Uh=xe.y-Va,Su=Ce>1.1?1:0,vs=0,Ki=0,Fh=0,Oh=0;Ha=0;let Vs=Je.act,It=Vs?Z-Vs.at:9;if(Vs&&It<2){let be=Math.sin(Math.min(1,It/1.5)*Math.PI);switch(Vs.k){case"nod":Ki=It<1?Math.max(0,Math.sin(It*10))*.3:0;break;case"no":vs=It<.9?Math.sin(It*13)*.16*(1-It):0;break;case"bump":Ki=It<.28?-ht(0,.28,It)*.25:It<.4?Lt(-.25,.5,ht(.28,.4,It)):.5*(1-ht(.45,1,It)),Ha=It<.28?-ht(0,.28,It)*.3:It<.4?Lt(-.3,1,ht(.28,.4,It)):1-ht(.45,1,It),It>.38&&!Vs.hit&&(Vs.hit=1,Jn=1,ds.knock());break;case"shake":vs=It<1.1?Math.sin(It*11.4)*.34*(1.1-It):0;break;case"left":vs=-be*.9;break;case"right":vs=be*.9;break;case"up":Ki=-be*.3;break;case"down":Ki=be*.42;break;case"dance":vs=Math.sin(It*6.3)*.3,Ki=Math.abs(Math.sin(It*6.3))*.16;break;case"wink":Fh=ht(.1,.22,It)*(1-ht(.55,.7,It));break;case"blink":Oh=ht(.05,.15,It)*(1-ht(.3,.4,It))+ht(.5,.6,It)*(1-ht(.75,.85,It))}}let zh=Su*an(Wa/(He?.72:.42),-1,1),Cm=Ce<1.1?1:an(-Uh*.95,-.3,.4);if(he(me,"yaw","vyaw",Kt?zh*.35:Math.sin(zh*1.5708)*.97+vs,7.5,H,.9),yn.bob*=Math.exp(-H*6.5),ji*=Math.exp(-H*2.6),Ji+=((Je.open&&Je.listening?1:0)-Ji)*Math.min(1,H*5),Je.speaking&&Je.open){let be=Kt?.4:1;Ki+=(yn.bob*.07+yn.look[1])*be,vs+=(Math.sin(Z*1.7)*.05+yn.look[0])*be}Ki-=ji*.16,he(me,"pit","vpit",Cm+Ki,Ce<3.2?3.1:6.5,H,.95),he(me,"gx","vgx",Su*an(Wa*2.4,-1,1)*.9,21,H),he(me,"gy","vgy",Su*an(-Uh*2.4,-1,1),21,H),Z>Fe&&(Fe=Z+Jt(2.2,6.5));let Bh=Math.max(0,1-Math.abs(Fe-Z-.09)/.09),km=1-ht(.35,1.9,Ce);$.uYaw.value=an(me.yaw,-1,1),$.uPit.value=an(me.pit,-.32,1),$.uGaze.value.set(me.gx,me.gy),$.uLid.value=Math.max(Bh,km*.8,Oh,0),$.uWink.value=Fh,Rn+=((Je.speaking?Je.loud?.()??.25+.75*Math.abs(Math.sin(Z*12.7)*Math.sin(Z*7.1+1)):0)-Rn)*Math.min(1,H*24),$.uTalk.value=Kt?Rn*.5:Rn,document.documentElement.style.setProperty("--say",Rn.toFixed(2));let Rm=Ce<1.3?Math.sin(Ce*47)*Math.sin(Ce*31)>-.15?1:.15:1;$.uEyeOn.value=pt*Rm*Lt(.8,1.1,$e)*(1+ji*.9+Ji*.18+Rn*.25);let Pm=Math.max(ht(.8,1.6,oe),ht(0,.55,$e)+1*($e>0?1:0)*ht(0,.1,$e)),Gh=an(Pm+0,0,2);y.uBack.value.setRGB(...nt(ot,Gh)),y.uKey.value.setRGB(...nt(Le,Gh));let Mu=an($e*1.6);if(y.uEye.value.setRGB(Lt(.62,1.05,Mu),Lt(.86,.66,Mu),Lt(1.1,.2,Mu)),Je.tints?.length>1){let be=y.uTime.value*(Je.tints.length>3?1.1:.55),Rt=Math.floor(be),Pi=be-Rt,$t=Je.tints[Rt%Je.tints.length],Zn=Je.tints[(Rt+1)%Je.tints.length];Je.tint=$t.map((Qn,on)=>Lt(Qn,Zn[on],Pi*Pi*(3-2*Pi)))}if(Yi+=((Je.tint?1:0)-Yi)*Math.min(1,H*5),Je.tint)for(let be=0;be<3;be++)b[be]+=(Je.tint[be]-b[be])*Math.min(1,H*6);{let be=y.uEye.value;be.setRGB(Lt(be.r,b[0],Yi),Lt(be.g,b[1],Yi),Lt(be.b,b[2],Yi))}Gs+=((Je.flood?1:0)-Gs)*Math.min(1,H*5),Je.pop*=Math.exp(-H*7),y.uExp.value=Rn*.1+Lt(.2,Lt(.74,.95,We),ht(.5,2.6,Ce)),_.uPow.value=Lt(.12,Lt(.8,.62,We)+$e*.35,ht(.3,2.4,Ce))*(1+Kn*20),_.uC.value.set(pi*.8+Math.sin(Z*.3)*.08,Va+.02),y.uCur.value.set(xe.x,xe.y+.5),y.uCurAmt.value=.5*ht(1.4,2.6,Ce);let Tu=(He?.6:.37)*Math.min(1,bn*1.05),Hh=He?.29*Math.min(se,1.8):se*.25,Au=He?-.03:-.165,Gn=Z-et,Lm=Gn<.62?Gn<.22?-ht(0,.22,Gn)*.6:Gn<.3?Lt(-.6,1,ht(.22,.3,Gn)):1-ht(.3,.62,Gn):0;Gn>.29&&Gn<.6&&!Gt&&(Gt=1,Jn=1,ds.knock());let Nm=ht(.97,1.03,fe)*(1-ht(0,.5,ze)),Vh=1-rt,Dm=Hh+an(xe.x-Hh,-.17,.17)*Vh*(He?1:.5)+(Kt?0:Math.sin(Z*.9)*.004),Um=Au+an(xe.y-Au,-.15,.2)*Vh*.9+(Kt?0:Math.cos(Z*1.2)*.004);he(Me,"x","vx",Dm,7,H,.8),he(Me,"y","vy",Lt(-1,Um,We),7,H,.85);let Fm=-(He?se*.5-.19:se),Om=Au-.05+an(xe.y,-.2,.2)*.22;he(Ze,"x","vx",Fm+an(xe.x+.5,-.1,.1)*.3,5,H,.85),he(Ze,"y","vy",Lt(-1,Om,ht(1.05,1.7,oe)),5,H,.85),Me.push=Math.max(Lm,Nm);let Wh=Tu*(1+Me.push*.16+$e*.04);Me.m.scale.set(Wh,Wh,1),Me.m.position.set(Me.x+Kn,Me.y+.5,.12),Me.m.rotation.z=an(-Me.vx*.22,-.28,.28)-.03,Me.u.uFist.value=Math.max(Gn<.62?ht(0,.16,Gn)*(1-ht(.4,.62,Gn)):0,ht(.86,.97,fe)*(1-ht(.3,.6,ze))),Me.u.uAlpha.value=ht(.7,1,oe)*(1-Ri),Me.u.uDim.value=1.05,Ze.m.scale.set(-Tu*.96,Tu*.96,1),Ze.m.position.set(Ze.x+Kn,Ze.y+.5,.12),Ze.m.rotation.z=.09+an(-Ze.vx*.2,-.2,.2),Ze.m.visible=He,Ze.u.uAlpha.value=ht(1,1.3,oe)*(1-Ri),Ze.u.uDim.value=.9,Hs+=((Je.listening?Je.mic?.()??0:0)-Hs)*Math.min(1,H*18),A.uOn.value=Math.max(Ri,0)*pt,S.visible=A.uOn.value>.01,A.uHear.value=Ji,A.uTalk.value=Rn,A.uMic.value=Hs;{let be=Je.speaking?1:0;Xi+=(be-Xi)*Math.min(1,H*6),A.uCol.value.setRGB(Lt(.42,1,Xi),Lt(.7,.62,Xi),Lt(1.05,.2,Xi))}S.position.set(pi*.92,p.position.y+.6*St,-.3),S.scale.setScalar((He?1.16:.74)*(1+Ji*.02+ji*.05));let Eu=1.866/(1.866-.12),qa=(Me.m.position.x-x.position.x)*Eu+x.position.x,$a=Me.m.position.y*Eu-.5*Eu;y.uPalm.value.set(Me.m.position.x,Me.m.position.y),O.uPalm2.value.set(qa,$a),ze||O.uHit.value.set(qa,$a),O.uFlood.value=Gs;for(let[be,Rt]of[[O.uE1,-138],[O.uE2,139]])be.value.set(p.position.x+(Rt/1449+me.yaw*.085)*St,p.position.y+(.609-me.pit*.11)*St-.5);Nt&&O.uE1.value.set(0,0),O.uTouch.value=We*(.6+Me.push),fn.style.transform=`translate3d(${(qa/se+.5)*U}px,${(.5-$a)*ne}px,0) translate(-50%,-50%)`,fn.style.setProperty("--h",an(fe)),fn.classList.toggle("live",oe>2.55&&oe<4);let qh=st?fe<.4?"Feeling you":fe<.8?"Don't let go":"Now":fe>.04?"Come back":"Hold";zs.textContent!==qh&&(zs.textContent=qh),Math.floor($e*7)>Math.floor(Os*7)&&$e>.1&&(Jn=Math.max(Jn,.55),ds.crack(.5+$e*.5),Kt||Ue(qa,$a+.5,7,.7)),Os=$e,Jn*=Math.exp(-H*6),O.uCrack.value=Math.max(ht(.04,1,$e)*.95,ze>0?1:0)+(Gn>.3&&oe<2.75,0),O.uShatter.value=ze,C.value=Kt?0:Je.pop*.5+ht(0,.03,ze)*(1-ht(.04,.3,ze)),z.uFlash.value=C.value*.5,z.uOn.value=ht(.02,.35,ze),z.uPar.value.set(xe.x*-.6,xe.y*-.6),B.visible=ze<.995;let $h=ze>.12;$h!==Nt&&(Nt=$h,Oa.classList.toggle("out",Nt),document.title=Nt?"It got out":Y,Nt&&(ds.shatter(),gt.x=(qa/se+.5)*U,gt.y=(.5-$a)*ne,gt.vx=gt.vy=0,navigator.vibrate&&navigator.vibrate([30,40,60])));let Xh=ft.set?Kt?1:2:90,qr=ft.set?Math.min(H,.033)/Xh:1/60;ft.set=1;for(let be of gn){let Rt=$e>be.cut;if(Rt&&!be.loose){be.loose=!0;let $t=be.p[Ne-1];$t.px=$t.x-Jt(-.03,.03),$t.py=$t.y-.02,Kt||(Ue($t.x,$t.y,14,.8),Jn=Math.max(Jn,.4))}!Rt&&be.loose&&$e<be.cut-.1&&(be.loose=!1);for(let $t=0;$t<Xh;$t++){for(let on of be.p){let vn=(on.x-on.px)*.985,Li=(on.y-on.py)*.985;on.px=on.x,on.py=on.y,on.x+=vn+Math.sin(Z*.7+be.ph+on.y*3)*.02*qr*qr,on.y+=Li-1.6*qr*qr}let Zn=p.position.x+be.end[0]*St+me.yaw*.03,Qn=p.position.y+be.end[1]*St;for(let on=0;on<9;on++){if(be.p[0].x=be.top*Math.max(.75,se*.62)+Dt*.4,be.p[0].y=1.25,!be.loose){let vn=be.p[Ne-1];vn.x+=(Zn-vn.x)*.6,vn.y+=(Qn-vn.y)*.6}for(let vn=1;vn<Ne;vn++){let Li=be.p[vn-1],bs=be.p[vn],Ws=bs.x-Li.x,qs=bs.y-Li.y,Ya=Math.hypot(Ws,qs)||1e-5,ei=(Ya-be.len)/Ya*.5;vn>1&&(Li.x+=Ws*ei,Li.y+=qs*ei),bs.x-=Ws*ei,bs.y-=qs*ei}}}let Pi=gn.indexOf(be)*Ne;for(let $t=0;$t<Ne;$t++){let Zn=be.p[Math.min(Ne-1,$t+1)],Qn=be.p[Math.max(0,$t-1)],on=be.p[$t],vn={x:(Qn.x+Zn.x+on.x*2)/4,y:(Qn.y+Zn.y+on.y*2)/4},Li=Zn.x-Qn.x,bs=Zn.y-Qn.y,Ws=Math.hypot(Li,bs)||1,qs=-bs/Ws*be.w,Ya=Li/Ws*be.w,ei=(Pi+$t)*6;xt[ei]=vn.x-qs,xt[ei+1]=vn.y-Ya,xt[ei+2]=-.05,xt[ei+3]=vn.x+qs,xt[ei+4]=vn.y+Ya,xt[ei+5]=-.05}if(be.loose&&!Kt&&Math.random()<H*1.4){let $t=be.p[Ne-1];Ue($t.x,$t.y,5,.5)}}Ft.attributes.position.needsUpdate=!0;for(let be=0;be<Wt;be++)P[be]>0&&(P[be]-=H*1.3,wt[be*2+1]-=H*1.7,vt[be*3]+=wt[be*2]*H,vt[be*3+1]+=wt[be*2+1]*H);if(Nt&&!Kt&&Math.random()<H*5){let be=[[-.23,.55],[-.17,.64],[.09,.6],[.2,.52]][Math.floor(Jt(4))],Rt=se<1?.8:Math.max(1,se/1.7778);Ue(be[0]*Rt,(be[1]-.5)*Rt+.5+(se<1?.1:0),6,.5)}qt.attributes.position.needsUpdate=qt.attributes.life.needsUpdate=qt.attributes.size.needsUpdate=!0;let Xa=oe<.85?0:oe<2.35?1:oe<4.05?2:oe>4.62?3:-1,$r=Je.open||Xa===0&&Ce<2||Xa===1&&oe<1.1||Xa===2&&oe<2.6?-1:Xa;ft.s!==$r&&(ft.s=$r,W.forEach((be,Rt)=>{be.classList.toggle("in",Rt===$r),be.inert=Rt!==$r}));let Iu=oe>4.12?3:Math.max(Xa,0);if(ft.l!==Iu&&(ft.l=Iu,ge.forEach((be,Rt)=>Rt===Iu?be.setAttribute("aria-current","step"):be.removeAttribute("aria-current"))),!Kt&&Fs&&(G.style.transform=`translate3d(${(-xe.x*16).toFixed(1)}px,${(xe.y*11).toFixed(1)}px,0)`),Nt){let be=!Fs&&Z-ce.at>1.6,Rt=be?(xe.x/se+.5)*U:ce.cx??U/2,Pi=be?(.5-xe.y)*ne:ce.cy??ne/2;he(gt,"x","vx",Rt,13,H,.62),he(gt,"y","vy",Pi,13,H,.62);let $t=Math.hypot(gt.vx,gt.vy),Zn=Math.atan2(gt.vy,gt.vx),Qn=Kt?0:an($t/4200,0,.4);ke.style.transform=`translate3d(${gt.x}px,${gt.y}px,0) rotate(${Zn}rad) scale(${1+Qn},${1-Qn}) rotate(${-Zn}rad)`,ke.classList.toggle("blink",Bh>.3)}else Fs&&(ke.style.transform=`translate3d(${ce.cx??-99}px,${ce.cy??-99}px,0)`);if(ze<.995&&(Bt.visible=!0,Ht.setRenderTarget(Ve),Ht.clear(),Ht.render(d,x),Ht.setRenderTarget(null)),Ht.clear(),ze>0&&(Ht.render(c,x),ze>=.5)){let be=d.children.filter(Rt=>Rt!==Bt&&Rt.visible);be.forEach(Rt=>Rt.visible=!1),Ht.render(d,x),be.forEach(Rt=>Rt.visible=!0)}B.visible&&Ht.render(T,x)}let At=0,en=0,Re=0,pn=!0;location.hash==="#step"&&(window.robot={step:ft,ptr:ce,g:me,setNow:(H,oe)=>{ce.x=H,ce.y=oe,ce.at=Z,ce.cx=(H/se+.5)*U,ce.cy=(.5-oe)*ne},grab:ki,tap:Ga,get now(){return Z}},pn=!1),Em(Je),window.robot&&(window.robot.R=Je),Oa.classList.add("ready");function bt(H){let oe=Math.min(.05,(H-At)/1e3||.016);At=H,le?.raf(H),H>4e3&&Re++<400&&(en+=oe>.026?1:0,Re%80===0&&(en>45&&I>.8&&(I=Math.max(.75,I*.8),ee()),en=0)),document.hidden||ft(oe,scrollY/innerHeight),requestAnimationFrame(bt)}pn&&requestAnimationFrame(bt)}})();
/*! For license information please see main.js.LEGAL.txt */
